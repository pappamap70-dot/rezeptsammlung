// Service Worker der Rezeptsammlung: macht die App installierbar und startet sie auch ohne Verbindung zum NAS
const SHELL_CACHE = 'rezepte-shell-v16';
const IMG_CACHE = 'rezepte-img-v1';
const SHARE_CACHE = 'rezepte-share';   // zuletzt mit „Teilen“ an die App geschickte Bilder/Texte (holt app.js ab)
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  const keep = [SHELL_CACHE, IMG_CACHE, SHARE_CACHE];
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => !keep.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Android „Teilen → Rezeptsammlung“ (share_target im Manifest): Inhalt zwischenspeichern, dann Import öffnen
  if (req.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share-target')) {
    e.respondWith(receiveShare(req));
    return;
  }
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  // Daten nie aus dem Speicher: Die App hält ihre Offline-Kopie selbst (IndexedDB) und muss erkennen können,
  // ob das NAS wirklich erreichbar ist.
  if (url.pathname.endsWith('/api.php')) return;

  // Bilder ändern sich nie (eindeutige Dateinamen) → aus dem Speicher
  if (url.pathname.includes('/images/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(IMG_CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  // App-Dateien: sofort aus dem Speicher (unterwegs würde die Anfrage ans NAS sonst ins Leere laufen) und nebenbei
  // beim NAS nachfragen. Neue Versionen kommen über einen neuen Service Worker; die App lädt sich dann selbst neu.
  // no-cache: beim NAS nachfragen, ob sich die Datei geändert hat (sonst nimmt der Browser evtl. tagelang die alte)
  const net = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(SHELL_CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
    .then(r => r || net)
    .catch(() => Response.error()));
});

// Geteilte Inhalte ablegen (vorherige Teilung wird ersetzt) und die App auf der Import-Seite öffnen
async function receiveShare(req) {
  try {
    const fd = await req.formData();
    const c = await caches.open(SHARE_CACHE);
    for (const k of await c.keys()) await c.delete(k);
    const files = fd.getAll('images').filter(f => f && typeof f !== 'string' && f.size && /^image\//.test(f.type));
    const meta = { title: String(fd.get('title') || ''), text: String(fd.get('text') || ''), url: String(fd.get('url') || ''), files: files.length, at: Date.now() };
    for (let i = 0; i < files.length; i++) await c.put(`share/file-${i}`, new Response(files[i], { headers: { 'content-type': files[i].type } }));
    await c.put('share/meta', new Response(JSON.stringify(meta), { headers: { 'content-type': 'application/json' } }));
  } catch { /* App öffnet trotzdem und meldet, dass nichts angekommen ist */ }
  return Response.redirect(new URL('./#/import/share', self.registration.scope).href, 303);
}

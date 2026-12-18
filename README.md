# Rezeptsammlung

Eine private Rezept-App fürs Handy und den PC: Rezepte sammeln, durchsuchen, kochen. Ohne Konto und ohne Werbung. **Alle Rezepte bleiben auf deinem Gerät.**

**➜ App öffnen: https://pappamap70-dot.github.io/rezeptsammlung/**

## Installieren

- **Android (Chrome):** Link öffnen und oben auf **„📲 Installieren“** tippen, alternativ Menü ⋮ → **„App installieren“**.
- **iPhone/iPad (Safari):** Link öffnen → Teilen-Symbol → **„Zum Home-Bildschirm“**.
- **PC (Chrome/Edge):** Link öffnen → Installieren-Symbol in der Adresszeile.

Nach dem ersten Öffnen funktioniert die App auch ohne Internet.

## Was sie kann

- Rezepte anlegen und bearbeiten, mit Fotos, Zwischenüberschriften, Tipps und Quelle
- Suche über Titel, Zutaten und Stichworte; Filter nach Kategorie, Zeit, Schwierigkeit, Bewertung, „enthält“ und „ohne“ Zutaten
- Portionen umrechnen, Zutaten und Schritte abhaken, Kochmodus mit großer Schrift, Timer aus Zeitangaben
- Einkaufsliste: Zutaten aus Rezepten übernehmen, abhaken, teilen (z. B. an Bring! oder WhatsApp)
- Import: Rezepttext einfügen (auch mehrere, getrennt durch `===`), Dateien (.json, .txt, .md, .html), Sicherungen
- Export: einzelne Rezepte oder die ganze Sammlung als Datei, als Text kopieren, drucken

### Mit KI (optional)

- **✨ Was koche ich?** Du gibst ein, was du im Haus hast, und bekommst ein passendes Rezept.
- **📷 Rezept vom Foto** schreibt Kochbuchseiten, handgeschriebene Rezeptkarten oder Screenshots ab.

Dafür brauchst du einen eigenen Schlüssel bei einem dieser Anbieter. Du trägst ihn in der App unter **Mehr → KI-Assistent** ein:

| Anbieter | Kosten | Schlüssel |
|---|---|---|
| **Gemini** (Google) | kostenlose Stufe mit Tageslimit* | https://aistudio.google.com/apikey |
| **Claude** (Anthropic) | Guthaben nötig, meist wenige Cent pro Rezept | https://console.anthropic.com/settings/keys |
| **ChatGPT** (OpenAI) | Guthaben nötig, meist wenige Cent pro Rezept | https://platform.openai.com/api-keys |

\* In der kostenlosen Stufe darf Google Eingaben zur Verbesserung seiner Dienste verwenden.

Der Schlüssel bleibt nur auf deinem Gerät und wird ausschließlich an den gewählten Anbieter geschickt. Leg beim Anbieter am besten ein monatliches Ausgabenlimit fest.

## Rezepte von Instagram & Co.

Instagram gibt den Text eines Beitrags nicht über den Link heraus. So kommt das Rezept trotzdem in die App:

- **Langer Screenshot:** Beschreibung mit „mehr“ aufklappen, Screenshot machen und nach unten verlängern (Android: „Mehr erfassen“ / „Scroll-Aufnahme“). Dann **Importieren → 📷 Foto**. Lange Bilder zerlegt die App automatisch in lesbare Abschnitte.
- **Text:** Beschreibung markieren und kopieren (am PC oder im Browser auf instagram.com), dann **Importieren → Text einfügen → „✨ Mit KI ordnen“**. Die KI entfernt Emojis, Hashtags und Werbung und gliedert das Rezept.
- **Teilen (nur Android):** In der installierten App erscheint „Rezeptsammlung“ im Teilen-Menü – für Screenshots aus der Galerie und für markierten Text. Auf dem iPhone gibt es das nicht; dort den Knopf **„Aus Zwischenablage einfügen“** nehmen oder Screenshots über **📷 Foto → Aus Galerie** wählen.

## ⚠️ Sicherung nicht vergessen

Deine Rezepte liegen **nur auf deinem Gerät**. Wird die App gelöscht, der Browser zurückgesetzt oder geht das Handy verloren, sind sie weg. Speichere deshalb regelmäßig unter **Mehr → Sicherung mit Bildern** eine Datei, z. B. in Google Drive, iCloud oder per Mail an dich selbst. Die App erinnert dich einmal im Monat daran.

Eine Sicherung kannst du unter **Import → Datei** wieder einlesen, auch auf einem neuen Handy. So kannst du auch Rezepte mit Freunden tauschen.

## Datenschutz

Die App ist eine reine Webseite ohne Server: Es gibt keine Anmeldung, keine Statistik und keine Werbung. Rezepte, Fotos und Einkaufsliste werden im Speicher deines Browsers abgelegt. Nur wenn du eine KI-Funktion nutzt, gehen Text bzw. Foto an den gewählten KI-Anbieter.

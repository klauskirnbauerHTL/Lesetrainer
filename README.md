# Lesetrainer 🦉

Lesetraining für die 3. Klasse Volksschule, besonders für Kinder mit Aufholbedarf – mit Lilli der Leseeule, Sternen, Abzeichen und einer Lesereise durch Österreich.

Die ausführliche Planung mit allen Ausbaustufen steht in [SPEC.md](SPEC.md).

## Übungen

Jede Übung gibt es in drei Schwierigkeitsstufen (Stern 1 bis 3), 8 Aufgaben pro Runde.

- **🟦🟥 Silbenlesen:** Wort in blauen und roten Silben lesen und das passende Bild wählen, oder Silben in die richtige Reihenfolge tippen. Auf Stern 3 gibt es die Farben nur mit der Silbenhilfe.
- **⚡ Blitzlesen:** Ein Wort blitzt kurz auf (1,6 s / 1,1 s / 0,7 s), danach wählt das Kind aus 4 ähnlichen Wörtern (Maus, Haus, Laus, Mais).
- **🖼️ Wort & Bild:** Zum Bild das richtige Wort finden (Hose, Rose, Dose, Nase); auf Stern 3 einen Satz lesen und das passende Bild finden.
- **🪨 Stolperwörter:** Im Satz steckt ein Wort, das nicht passt. Das Kind tippt es an.
- **📖 Lesetexte:** 18 Sachtexte (ca. 65 / 130 / 200 Wörter) Abschnitt für Abschnitt lesen, mit Lesefokus und größerer Schrift; danach Fragen, Lesezeit in Wörtern pro Minute.
- **🎤 Lautlesen:** Einen Text laut vorlesen, Stoppuhr selbst starten und stoppen, Verleser zählen; Ergebnis in (richtigen) Wörtern pro Minute.
- **🧩 Lesepfad:** Die Sätze einer Geschichte in die richtige Reihenfolge bringen (3 / 4 / 5 Sätze).

## Funktionen

- **Mehrere Kinderprofile** auf einem Gerät (Vorname + Spielfigur)
- **Spielfiguren & Kleiderschrank** 👕: 11 gezeichnete Tiere, Lesemünzen für jede Runde und ein Shop mit 135 Teilen, viele davon österreichisch (Kipferl-Krone, Lederhose, Dirndl, Tiroler Hut …); besondere Teile werden auf der Lesereise und mit Abzeichen freigeschaltet
- **6 Sachunterricht-Welten** (Wald, Bauernhof, Österreich, Jahreszeiten, Mein Körper, Jause & Essen) mit eigenen Farben; passende Wörter und Texte kommen bevorzugt dran
- **Automatische Stufenanpassung** nach zwei Runden mit 3 Sternen bzw. 1 Stern
- **Lehrkraft-Ansicht** mit PIN: Klassenübersicht, Sterne je Übung, Lesetempo mit Kurve, schwierige Wörter, letzte Runden, Stufe festlegen
- **Vorlesehilfe** 🔊 nur mit Stimmen, die auf dem Gerät laufen (kein Text geht ins Internet)
- **Fortschrittskurve** 📈 für Kinder und Lehrkraft
- **Editor** ✏️ für eigene Wörter, Stolpersätze, Lesetexte mit Fragen und Geschichten
- **Sicherung** 💾 aller Daten als Datei, zum Laden auf einem anderen Gerät
- **Offline-App:** über GitHub Pages installierbar, läuft danach ohne Internet
- **Zweiter Versuch** bei Fehlern, danach zeigt die App die Lösung
- **Schwierige Wörter kommen wieder**, bis sie zweimal richtig gelesen wurden
- **Sterne** je Runde (1–3), **Tagesbonus**, Punkte mit Serien-Bonus, Konfetti
- **Lesereise durch Österreich:** mit Sternen von Burgenland bis Wien, mit einem kurzen Lesetext zu jedem Bundesland
- **23 Abzeichen**
- **Stufenempfehlung** von Lilli nach jeder Runde
- **Österreichischer Wortschatz:** Jause, Sackerl, Paradeiser, Kipferl, Schwammerl, Hausübung, Jänner …
- Töne ohne Audiodateien, mit 🔊 abschaltbar

## Datenschutz

Alle Daten bleiben im `localStorage` des Geräts. Es gibt keinen Server, keine Anmeldung und keine Abfragen an fremde Dienste; auch die Schriften liegen im Repo.

## Starten

Kein Server und kein Build nötig: `index.html` im Browser öffnen. Veröffentlichung über GitHub Pages wie beim MatheTrainer (Settings → Pages → Branch `main`, Ordner `/`).

## Inhalte ergänzen

Wörter, Sätze und die Lesereise stehen in `js/data.js`, Welten, Lesetexte und Geschichten in `js/welten.js`. Silben werden mit `-` getrennt (`Pa-ra-dei-ser|🍅`), Stolperwörter mit `#` markiert.

## Dateien

- `index.html` – Aufbau der Seiten
- `css/style.css` – Gestaltung
- `js/data.js` – Wörter, Sätze, Lesereise
- `js/welten.js` – Welten, Lesetexte mit Fragen, Geschichten
- `js/app.js` – Spiellogik, Profile, Sterne, Abzeichen, Töne, Lehrkraft-Ansicht
- `js/extras.js` – Vorlesen, Lautlesen, Fortschrittskurve, Editor, Sicherung
- `sw.js`, `manifest.webmanifest`, `icons/` – Offline-App
- `fonts/` – Baloo 2 und Andika (SIL Open Font License 1.1)

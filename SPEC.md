# Lesetrainer – Spezifikation

Lesetraining als WebApp für österreichische Volksschulkinder der **3. Klasse**, besonders für Kinder mit **Aufholbedarf**, aber mit Schwierigkeitsstufen auch für schon sichere Leserinnen und Leser.

Stand: Dezember 2026 · Status: Stufen 1 bis 3 fertig, Stufe 4 (Spielfiguren & Kleiderschrank) umgesetzt

---

## 1. Grundsätze

| Grundsatz | Bedeutung |
|---|---|
| **Keine Cloud** | Reine WebApp (HTML, CSS, JavaScript). Alle Daten bleiben im `localStorage` des Geräts. Es gibt keine Anmeldung, keinen Server, keine Analyse-Tools und keine Daten, die das Gerät verlassen. |
| **Keine externen Abrufe** | Schriften liegen im Repo (keine Google-Fonts-Abfrage), Bilder sind Emojis, Spielfiguren und Kleidung sind im Code gezeichnete SVG-Grafiken. Die App funktioniert auch offline, sobald sie geladen ist. |
| **Kein Build** | `index.html` öffnen genügt. Veröffentlichung über GitHub Pages möglich (wie beim MatheTrainer). |
| **Spielerisch** | Optik und Belohnungen im Stil des MatheTrainers: Spielfigur, Sterne, Abzeichen, Konfetti, Töne. |
| **Kurze Einheiten** | Eine Runde dauert 3 bis 5 Minuten (8 Aufgaben), eine Sitzung 5 bis 10 Minuten. |
| **Ermutigend** | Fehler werden freundlich korrigiert, das Kind bekommt einen zweiten Versuch. Es gibt keine roten Kreuze und keine Strafpunkte. |
| **Österreich-Bezug** | Österreichischer Wortschatz (Jause, Sackerl, Paradeiser, Erdäpfel, Kipferl, Schwammerl …) und Themen aus dem Sachunterricht. |
| **Gut lesbar** | Leseschrift **Andika** (für Leseanfänger entwickelt: einstöckiges a, unterscheidbares I/l), große Schrift, viel Abstand, Silben in Blau/Rot. |
| **Datenschutz** | Kinderprofile enthalten nur einen frei gewählten Vornamen oder Spitznamen und eine Spielfigur. |

## 2. Zielgruppe

- Kinder der 3. Klasse Volksschule (8 bis 9 Jahre)
- Schwerpunkt: Kinder mit Aufholbedarf beim Lesen (Leseflüssigkeit, Worterkennung, Sinnentnahme)
- Einsatz: in der Schule am Tablet oder PC (mehrere Kinder an einem Gerät) und zu Hause
- Lehrkraft: legt Profile an, schaut den Fortschritt an (ab Stufe 2 eigene Lehrkraft-Ansicht)

## 3. Schwierigkeitsstufen

Jede Übung gibt es in drei Stufen, im Spiel als **Stern 1 bis 3** dargestellt.

| Stufe | Wörter | Hilfen | Ziel |
|---|---|---|---|
| ⭐ **Stern 1** | Kurze, lautgetreue Wörter mit 1 bis 2 Silben (Hose, Igel, Sonne) | Silben immer farbig, viel Zeit | Sicheres Erlesen einfacher Wörter |
| ⭐⭐ **Stern 2** | Wörter mit 2 bis 3 Silben, auch mit sch, ch, ei, ie, ck (Schultasche, Paradeiser) | Silbenfarben, kürzere Zeit | Flüssigeres Lesen, ähnliche Wörter unterscheiden |
| ⭐⭐⭐ **Stern 3** | Lange und zusammengesetzte Wörter, ganze Sätze (Eichhörnchen, Palatschinke, „Im Sackerl sind drei Paradeiser.“) | Silbenhilfe nur auf Knopfdruck, kurze Zeit | Sinnentnehmendes Lesen von Sätzen |

Silben werden als **Sprechsilben** gegliedert (I-gel, O-ma), so wie es beim Silbenlesen in der Volksschule üblich ist.

**Stufenempfehlung (ab Stufe 1):** Nach einer Runde mit 3 Sternen schlägt die App die nächsthöhere Stufe vor, nach einer Runde mit nur 1 Stern die nächstniedrigere. Das Kind (oder die Lehrkraft) entscheidet. In Ausbaustufe 2 kommt die automatische Anpassung dazu.

## 4. Übungsarten

### 4.1 Silbenlesen 🟦🟥 (Stufe 1)
Wörter sind abwechselnd **blau und rot** in Silben gegliedert.
- **Variante A – Lesen und Bild finden:** Das Kind liest ein Silbenwort und tippt das passende Bild (4 Bilder zur Auswahl).
- **Variante B – Silben ordnen:** Ein Bild ist zu sehen, die Silben liegen durcheinander. Das Kind tippt sie in der richtigen Reihenfolge an.
- Stern 1: 1 bis 2 Silben, Stern 2: 2 bis 3 Silben, Stern 3: 3 und mehr Silben (Farben erst nach Tipp auf „Silbenhilfe“).

### 4.2 Blitzlesen ⚡ (Stufe 1)
Ein Wort blitzt kurz auf und verschwindet. Danach wählt das Kind aus 4 ähnlich aussehenden Wörtern (Maus, Haus, Laus, Mais) das gesehene Wort.
- Anzeigedauer: Stern 1 ca. 1,6 s, Stern 2 ca. 1,1 s, Stern 3 ca. 0,7 s
- Einmal „Nochmal zeigen“ pro Aufgabe ist erlaubt.
- Trainiert die schnelle Worterkennung (Sichtwortschatz).

### 4.3 Wort-Bild-Zuordnung 🖼️ (Stufe 1)
- Stern 1 und 2: Ein Bild ist zu sehen, das Kind wählt das richtige Wort aus 4 ähnlichen Wörtern (Hose, Rose, Dose, Nase).
- Stern 3: Das Kind liest einen ganzen Satz und wählt das passende Bild.

### 4.4 Stolperwörter 🪨 (Stufe 1)
In einem Satz steckt ein Wort, das nicht hineinpasst („Zur Jause esse ich eine **Wolke** Semmel.“). Das Kind tippt das Stolperwort an.
- Stern 1: kurze Sätze mit 4 bis 6 Wörtern, Stolperwort fällt deutlich auf
- Stern 2: Sätze mit 6 bis 9 Wörtern
- Stern 3: längere Sätze, Stolperwort passt grammatisch, aber nicht vom Sinn her

### 4.5 Lesetexte – sinnentnehmendes Lesen 📖 (Stufe 2)
Sachtexte zu den Sachunterricht-Welten, je Welt einer pro Stern (18 Texte):
- Stern 1: ca. 65 Wörter, 3 Fragen · Stern 2: ca. 130 Wörter, 4 Fragen · Stern 3: ca. 200 Wörter, 5 Fragen
- Das Kind wählt einen Text (Texte der gewählten Welt stehen oben, noch nicht gelesene sind vorausgewählt).
- Gelesen wird **Abschnitt für Abschnitt** mit Weiter- und Zurück-Knopf.
- Lesehilfen: **Lesefokus** (immer nur ein Satz hervorgehoben, Tippen führt zum nächsten Satz) und **größere Schrift**.
- Die **Lesezeit** wird gemessen und als Wörter pro Minute angezeigt. Über 220 Wörter pro Minute fragt Lilli freundlich nach, ob wirklich alles gelesen wurde.
- Danach Fragen: Auswahlfragen und „Stimmt / Stimmt nicht“. Das Kind darf jederzeit **im Text nachschauen**.
- Silbenfarben gibt es bei den langen Texten bewusst nicht: Eine automatische Silbentrennung wäre bei zusammengesetzten Wörtern oft falsch. Dafür gibt es den Lesefokus.

### 4.6 Lesepfad – Geschichte ordnen 🧩 (Stufe 2)
3 (Stern 1), 4 (Stern 2) oder 5 (Stern 3) Sätze einer kurzen Geschichte liegen durcheinander und werden in die richtige Reihenfolge getippt. 4 Geschichten pro Runde.

### 4.7 Lautlesen mit Stoppuhr 🎤 (Stufe 3)
Das Kind wählt einen der Lesetexte, liest ihn laut vor und startet und stoppt selbst die Stoppuhr. Danach kann ein Erwachsener eintragen, wie oft sich das Kind verlesen hat. Die App zeigt Wörter pro Minute und **richtig gelesene Wörter pro Minute**. Ein neuer Rekord beim selben Text bringt 3 Sterne, sonst 2. Es gibt keine Normwerte und keinen Vergleich mit anderen Kindern, nur mit sich selbst.

## 5. Spielwelt und Motivation (Stufe 1)

- **Spielfigur:** Das Kind wählt eine Figur (seit Stufe 4 gezeichnete Tiere zum Anziehen, siehe Kleiderschrank).
- **Lilli, die Leseeule 🦉** begleitet das Kind, erklärt Übungen und lobt.
- **Lesereise durch Österreich:** Mit gesammelten Sternen reist das Kind durch die 9 Bundesländer, von Burgenland bis Wien. Jedes Bundesland hat ein eigenes Symbol (Neusiedler See, Kürbis, Wörthersee, Berge, Käse, Mozart, Donau, Burg, Riesenrad).
- **Sterne:** Jede Runde bringt 1 bis 3 Sterne (nach Anzahl der Fehler).
- **Abzeichen:** z. B. „Erste Runde“, „Blitzleser“, „Silbenprofi“, „10 Runden“, „Ohne Fehler“, „Wien erreicht“.
- **Serien:** Richtige Antworten in Folge geben Bonuspunkte und Konfetti.
- **Töne:** mit WebAudio erzeugt (keine Audiodateien), abschaltbar.
- **Tagesbonus:** Die erste Runde des Tages bringt einen Extrastern.

## 6. Kinderprofile (Stufe 1)

- Beliebig viele Profile auf einem Gerät (Name + Spielfigur)
- Profilauswahl beim Start, Wechsel jederzeit
- Je Profil gespeichert: Sterne, Bestwerte je Übung und Stufe, Abzeichen, Rundenzahl, schwierige Wörter
- Löschen eines Profils nur mit Bestätigung

## 7. Lernlogik

- **8 Aufgaben pro Runde.**
- Falsche Antwort: freundlicher Hinweis, zweiter Versuch. Beim zweiten Fehler zeigt die App die Lösung.
- **Schwierige Wörter kommen wieder:** Falsch gelesene Wörter werden je Profil gemerkt und in späteren Runden häufiger gezeigt, bis sie zweimal richtig gelöst wurden.
- Sterne einer Runde: 0 Fehler = 3 Sterne, 1 bis 2 Fehler = 2 Sterne, sonst 1 Stern.

## 8. Wortschatz und Inhalte

Alle Inhalte stehen in einer eigenen Datei (`js/data.js`), damit sie leicht ergänzt werden können.

- **Österreichisch:** Jause, Sackerl, Paradeiser, Erdapfel, Kipferl, Semmel, Palatschinke, Schwammerl, Gurkerl, Häferl, Zuckerl, Würstel, Eierspeis, Kukuruz, Hendl, Schi, Polster, Sessel, Stiege, Jänner …
- **Sachunterricht:** Wald (Igel, Fuchs, Eichhörnchen, Reh, Eule), Bauernhof (Kuh, Schwein, Traktor), Körper (Nase, Zahn, Ohr), Jahreszeiten (Schneemann, Blatt, Sonne), Österreich (Berg, Riesenrad, Donau, Burg), Verkehr (Radl, Bus, Zug)
- Bilder: Emojis (keine Bilddateien, keine Urheberrechtsfragen)

## 9. Ausbaustufen

### Stufe 1 – Start
- Lernwelt im MatheTrainer-Stil mit Spielfigur, Leseeule, Sternen, Abzeichen und Lesereise durch Österreich
- Übungen: Silbenlesen, Blitzlesen, Wort-Bild-Zuordnung, Stolperwörter
- 3 Schwierigkeitsstufen je Übung mit Stufenempfehlung
- Mehrere Kinderprofile, Fortschritt im `localStorage`
- Schriften lokal, funktioniert ohne Internet

### Stufe 2 – Ausbau ✅ umgesetzt
- **Sachunterricht-Welten:** Wald, Bauernhof, Österreich, Jahreszeiten, Mein Körper, Jause & Essen. Jede Welt färbt die App ein. Wörter, Sätze und Geschichten, die zur Welt passen, kommen bevorzugt dran; Lesetexte gibt es je Welt und Stern.
- Ursprünglicher Plan – **Sachunterricht-Welten:** Wald, Bauernhof, Wien, Jahreszeiten, Mein Körper; jede Welt mit eigenem Wortschatz, eigenen Sätzen und Lesetexten. Das Kind wählt eine Welt, alle Übungen nutzen dann deren Wörter.
- **Sinnentnehmendes Lesen** mit kurzen Texten und Fragen
- **Lesepfad:** Geschichten ordnen
- **Automatische Stufenanpassung:** nach zwei Runden hintereinander mit 3 Sternen eine Stufe hinauf, nach zwei Runden mit 1 Stern eine hinunter
- **Lehrkraft-Ansicht** (4-stelliger PIN, nur lokal): Klassenübersicht; je Kind beste Sterne je Übung und Stufe, gelesene Texte mit Wörtern pro Minute, schwierige Wörter, letzte 10 Runden; Stufe automatisch oder fest (Stern 1, 2 oder 3); Kinder anlegen und löschen; PIN ändern. Der PIN schützt nur vor neugierigen Kindern, nicht vor jemandem mit Zugriff auf die Browserdaten.

### Stufe 3 – Extras ✅ umgesetzt
- **Vorlesefunktion** 🔊 als Hilfe auf Knopfdruck: liest Aufgaben, Fragen und bei den Lesetexten Satz für Satz vor (der vorgelesene Satz ist markiert). Es werden **nur Stimmen verwendet, die auf dem Gerät laufen** (`localService`); Online-Stimmen, die den Text an einen Server schicken würden, sind ausgeschlossen. Gibt es keine lokale deutsche Stimme, ist die Funktion unsichtbar. Wer beim Lesetext die Vorlesehilfe nutzt, bekommt keine Lesezeit eingetragen. Die Lehrkraft kann das Vorlesen ausschalten. Bei den Wortübungen gibt es nur das Vorlesen der Anleitung, damit die Lösung nicht verraten wird.
- **Fortschrittskurve** 📈 für Kind (Menü „Fortschritt“) und Lehrkraft: Wörter pro Minute beim Lautlesen und bei den Lesetexten über die Zeit, mit Tabelle.
- **Editor** ✏️ in der Lehrkraft-Ansicht für eigene Silbenwörter (mit Emoji), Stolpersätze (# vor dem Stolperwort), Lesetexte mit Fragen und Geschichten für den Lesepfad. Eingaben werden geprüft.
- **Sicherung** 💾 als JSON-Datei speichern und laden: „Dazuladen“ ergänzt fehlende Kinder und eigene Inhalte, „Alles ersetzen“ überschreibt alles.
- **Offline-App:** Manifest und Service Worker. Über GitHub Pages geöffnet, lässt sich der Lesetrainer installieren und funktioniert danach ohne Internet.
- Ursprünglicher Plan:
- **Vorlesefunktion** über die Sprachausgabe des Browsers (Web Speech API, deutsche Stimme) als Hilfe auf Knopfdruck
- **Lautlesen mit Stoppuhr**, Wörter pro Minute und **Fortschrittskurven**
- **Editor** für eigene Wörter, Sätze und Texte (bleibt im `localStorage`, als Datei exportierbar)
- **Export und Import** des Fortschritts und der eigenen Inhalte als JSON-Datei (z. B. für Gerätewechsel), ganz ohne Cloud
- Optional: Installierbar als App (PWA mit Offline-Cache)

### Stufe 4 – Spielfiguren & Kleiderschrank ✅ umgesetzt
- **11 Spielfiguren** als SVG gezeichnet (keine Bilddateien): Eule, Igel, Fuchs, Murmeltier, Drache, Hase, Katze, Pinguin, Kuh, Einhorn, Bär. Das Tier kann jederzeit gratis gewechselt werden.
- **Lesemünzen 🪙** am Ende jeder Runde: 1 Münze je gleich richtiger Antwort, 2 je Stern, 5 mit dem Tagesbonus, beim Lautlesen 6 extra. Eine gute Runde bringt etwa 15 Münzen.
- **Shop und Kleiderschrank** mit 135 Teilen in 10 Bereichen: Hüte, Gesicht, Hals, Gewand, Rücken, Schuhe, In der Hand, Freunde, Hintergrund, Fellfarbe. Preise 8 bis 80 Münzen. Jedes Teil kann vor dem Kauf anprobiert werden.
- **Österreich-Teile** (rot-weiß-rotes Fähnchen), z. B. Kipferl-Krone, Lederhose, Dirndl, Tiroler Hut mit Gamsbart, Haferlschuhe, Lebkuchenherz, Kuhglocke, Mozart-Perücke, Sachertorten-Hut, Leberkässemmel, Eis-Stanitzel, Hasen-Patschen, Krampus-Hörner, Prater-Riesenrad, Christkindlmarkt.
- **Freischalten über die Lesereise:** Jedes Bundesland schaltet passende Teile frei (Burgenland Storchennest, Steiermark Kürbis-Hut, Kärnten Taucherbrille und Wörthersee, Tirol Tiroler Hut und Ski, Vorarlberg Käse-Hut und Kuhglocke, Salzburg Mozart-Perücke und Geige, Oberösterreich Kapitänsmütze, Niederösterreich Ritterrüstung, Wien Sachertorten-Hut, Opernball-Gewand und Riesenrad).
- **Seltene Teile über Abzeichen:** z. B. Goldener Lese-Umhang (Superleser), Lilli als Begleiterin (Leseratte), Goldschuhe (Lesefeuer), Raumanzug und Raumhelm (Entdecker), Gold- und Regenbogen-Fell.
- Neue Abzeichen: Erster Einkauf, Modeprofi (10 Teile), Sammelkönig (30 Teile).
- Die Figur jubelt auf dem Ergebnisbildschirm mit. **Foto** speichert ein PNG der Figur auf dem Gerät.
- **Lehrkraft:** sieht Figur, Münzen und Anzahl der Teile je Kind und kann 10 Münzen schenken.
- **Bestehende Profile** bekommen beim ersten Start ein Willkommensgeschenk (20 Münzen plus 2 je bisher gesammeltem Stern). Profile mit Fuchs, Hase, Katze, Drache, Einhorn oder Bär bekommen gleich die passende Figur; die anderen suchen sich ihre Figur im Kleiderschrank aus.
- Alles bleibt im `localStorage` und ist in der Sicherung enthalten.

## 10. Technik

| Thema | Lösung |
|---|---|
| Aufbau | `index.html`, `css/style.css`, `js/data.js` (Wörter und Sätze), `js/welten.js` (Welten, Lesetexte, Geschichten), `js/figuren.js` (Spielfiguren und Kleidung als SVG), `js/app.js` (Logik), `js/shop.js` (Kleiderschrank & Shop), `js/extras.js` (Stufe 3), `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/` |
| Speicher | `localStorage`, Schlüssel `lesetrainer.v1`, ein JSON-Objekt mit allen Profilen; Versionsfeld für spätere Migration |
| Geräte | Tablet und PC, Bedienung per Touch und Maus; ab 360 px Breite |
| Browser | aktuelle Versionen von Chrome, Edge, Safari, Firefox |
| Veröffentlichung | GitHub Pages, optional eigene Domain (z. B. lesen.kirn.at) |
| Schriften | Baloo 2 (Oberfläche) und Andika (Lesetexte), beide SIL Open Font License, lokal eingebunden |

## 11. Offene Fragen

- Soll eine eigene Domain (z. B. `lesen.kirn.at`) wie beim MatheTrainer eingerichtet werden?
- Silbenfarben Blau/Rot oder lieber Silbenbögen unter den Wörtern?
- Soll die Lehrkraft die Stufe je Übung festlegen können (derzeit gilt die Festlegung für alle Übungen)?
- Sollen Silbenfarben für die Stern-1-Texte von Hand ergänzt werden?

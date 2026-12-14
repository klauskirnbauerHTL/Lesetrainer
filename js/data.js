/* =========================================================
   Lesetrainer – Inhalte
   Hier können Wörter und Sätze leicht ergänzt werden.
   Silben werden mit "-" getrennt (Sprechsilben, z. B. I-gel).
   ========================================================= */

/* ---------- Silbenwörter (mit Bild) ----------
   Format: 'Sil-ben|Emoji'  – Stufe 1: 1–2 Silben, Stufe 2: 2–3 Silben, Stufe 3: 3+ Silben */
const SILBEN_WOERTER = {
  1: [
    'Ho-se|👖', 'I-gel|🦔', 'Son-ne|☀️', 'Na-se|👃', 'Ro-se|🌹', 'Ha-se|🐇',
    'Kat-ze|🐈', 'Ap-fel|🍎', 'En-te|🦆', 'Lö-we|🦁', 'Bir-ne|🍐', 'Tor-te|🎂',
    'Kä-se|🧀', 'Tul-pe|🌷', 'Bie-ne|🐝', 'Wol-ke|☁️', 'Hen-dl|🐔', 'Ka-mel|🐪',
    'Kuh|🐄', 'Maus|🐁', 'Hund|🐕', 'Fuchs|🦊', 'Ball|⚽', 'Baum|🌳', 'Mond|🌙',
    'Fisch|🐟', 'Zug|🚂', 'Bus|🚌', 'Schi|🎿', 'Ei|🥚', 'Eis|🍦', 'Uhr|⏰',
    'Hut|🎩', 'Zahn|🦷', 'Ohr|👂', 'Reh|🦌', 'Rad|🚲', 'Schaf|🐑'
  ],
  2: [
    'Kip-ferl|🥐', 'Gur-kerl|🥒', 'Zu-ckerl|🍬', 'Hä-ferl|☕', 'Würs-tel|🌭',
    'Sa-ckerl|🛍️', 'Schne-cke|🐌', 'Ba-na-ne|🍌', 'Eu-le|🦉', 'Ka-rot-te|🥕',
    'Trak-tor|🚜', 'Ki-wi|🥝', 'Zi-tro-ne|🍋', 'Ra-ke-te|🚀', 'Pin-gu-in|🐧',
    'Schul-ta-sche|🎒', 'Schnee-mann|☃️', 'Blu-me|🌼', 'Ku-ku-ruz|🌽',
    'Ei-er-speis|🍳', 'Schwam-merl|🍄', 'Bril-le|👓', 'Schlan-ge|🐍',
    'Stie-fel|👢', 'Gei-ge|🎻', 'Ker-ze|🕯️', 'Zie-ge|🐐', 'Krap-fen|🍩',
    'Kür-bis|🎃', 'Flug-zeug|✈️', 'Pfer-de|🐎', 'Frö-sche|🐸'
  ],
  3: [
    'Pa-ra-dei-ser|🍅', 'Pa-lat-schin-ke|🥞', 'Eich-hörn-chen|🐿️', 'Rie-sen-rad|🎡',
    'Erd-ap-fel|🥔', 'Schmet-ter-ling|🦋', 'Schild-krö-te|🐢', 'Re-gen-bo-gen|🌈',
    'Stra-ßen-bahn|🚋', 'Feu-er-wehr-au-to|🚒', 'Hub-schrau-ber|🚁',
    'Weih-nachts-baum|🎄', 'Ma-ri-en-kä-fer|🐞', 'Son-nen-blu-me|🌻',
    'E-le-fant|🐘', 'Kro-ko-dil|🐊', 'Schnee-flo-cke|❄️', 'Zahn-bürs-te|🪥',
    'Ta-schen-lam-pe|🔦', 'Te-le-fon|☎️', 'Re-gen-wurm|🪱', 'Gi-tar-re|🎸',
    'Lo-ko-mo-ti-ve|🚂', 'Scho-ko-la-de|🍫', 'Re-gen-schirm|☂️', 'Erd-bee-re|🍓'
  ]
};

/* ---------- Ähnliche Wörter (Blitzlesen und Wort-Bild) ----------
   Format: ['Zielwort', 'Emoji', ['ähnlich1', 'ähnlich2', 'ähnlich3']] */
const AEHNLICHE_WOERTER = {
  1: [
    ['Maus', '🐁', ['Haus', 'Laus', 'Mais']],
    ['Hose', '👖', ['Rose', 'Dose', 'Nase']],
    ['Rose', '🌹', ['Hose', 'Dose', 'Reise']],
    ['Nase', '👃', ['Hase', 'Vase', 'Nadel']],
    ['Hase', '🐇', ['Nase', 'Vase', 'Hose']],
    ['Ball', '⚽', ['Fall', 'Stall', 'Bank']],
    ['Baum', '🌳', ['Raum', 'Saum', 'Bauch']],
    ['Mond', '🌙', ['Mund', 'Hund', 'Bund']],
    ['Hund', '🐕', ['Mund', 'Hand', 'Hut']],
    ['Hand', '✋', ['Hund', 'Band', 'Wand']],
    ['Fisch', '🐟', ['Tisch', 'Fass', 'Fichte']],
    ['Eis', '🍦', ['Ei', 'Reis', 'Eins']],
    ['Ei', '🥚', ['Eis', 'Brei', 'Eule']],
    ['Kuh', '🐄', ['Schuh', 'Ruh', 'Kuss']],
    ['Zahn', '🦷', ['Zahl', 'Hahn', 'Kahn']],
    ['Hut', '🎩', ['Mut', 'Hupe', 'Haut']],
    ['Uhr', '⏰', ['Ohr', 'Uhu', 'Ufer']],
    ['Ohr', '👂', ['Uhr', 'Rohr', 'Tor']],
    ['Zug', '🚂', ['Zeug', 'Krug', 'Zaun']],
    ['Torte', '🎂', ['Tore', 'Karte', 'Tante']],
    ['Käse', '🧀', ['Kasse', 'Käfer', 'Vase']],
    ['Biene', '🐝', ['Bohne', 'Birne', 'Beine']],
    ['Birne', '🍐', ['Biene', 'Beine', 'Bühne']],
    ['Tulpe', '🌷', ['Tube', 'Puppe', 'Tüte']],
    ['Igel', '🦔', ['Engel', 'Iglu', 'Nagel']],
    ['Ente', '🦆', ['Ernte', 'Ende', 'Tante']],
    ['Wolke', '☁️', ['Wolle', 'Wolf', 'Welle']],
    ['Fuchs', '🦊', ['Fuß', 'Fluss', 'Luchs']],
    ['Reh', '🦌', ['Weh', 'Rad', 'Zeh']],
    ['Rad', '🚲', ['Bad', 'Rabe', 'Rand']],
    ['Schaf', '🐑', ['Schal', 'Schiff', 'Schaum']],
    ['Schi', '🎿', ['Schiff', 'Schild', 'Sieb']]
  ],
  2: [
    ['Kipferl', '🥐', ['Gipfel', 'Kiefer', 'Kittel']],
    ['Zuckerl', '🍬', ['Zucker', 'Deckel', 'Zettel']],
    ['Sackerl', '🛍️', ['Socken', 'Dackel', 'Sattel']],
    ['Gurkerl', '🥒', ['Gurt', 'Gürtel', 'Gockel']],
    ['Häferl', '☕', ['Hafer', 'Käfer', 'Hebel']],
    ['Würstel', '🌭', ['Würfel', 'Wurzel', 'Bürste']],
    ['Schnecke', '🐌', ['Schnee', 'Decke', 'Stecker']],
    ['Banane', '🍌', ['Bande', 'Bohne', 'Sahne']],
    ['Karotte', '🥕', ['Karte', 'Kassette', 'Kröte']],
    ['Traktor', '🚜', ['Tresor', 'Trommel', 'Doktor']],
    ['Rakete', '🚀', ['Paket', 'Raupe', 'Kette']],
    ['Pinguin', '🐧', ['Pinsel', 'Pinzette', 'Pumpe']],
    ['Schultasche', '🎒', ['Schulhof', 'Schulbus', 'Taschentuch']],
    ['Schneemann', '☃️', ['Schneeball', 'Schneider', 'Seemann']],
    ['Blume', '🌼', ['Blase', 'Pflaume', 'Bluse']],
    ['Brille', '👓', ['Grille', 'Brise', 'Brücke']],
    ['Schlange', '🐍', ['Stange', 'Schlinge', 'Schlamm']],
    ['Stiefel', '👢', ['Stiel', 'Spiegel', 'Stängel']],
    ['Geige', '🎻', ['Feige', 'Ziege', 'Geier']],
    ['Ziege', '🐐', ['Fliege', 'Wiege', 'Zange']],
    ['Kerze', '🕯️', ['Herz', 'Kerbe', 'Kasse']],
    ['Frosch', '🐸', ['Frost', 'Frisch', 'Floß']],
    ['Schwammerl', '🍄', ['Schwamm', 'Schwalbe', 'Schimmel']],
    ['Eule', '🦉', ['Beule', 'Keule', 'Eile']],
    ['Hendl', '🐔', ['Hemd', 'Hand', 'Herd']],
    ['Krapfen', '🍩', ['Krampus', 'Kragen', 'Karpfen']],
    ['Kürbis', '🎃', ['Korb', 'Kübel', 'Kurbel']],
    ['Semmel', '', ['Sessel', 'Himmel', 'Schimmel']],
    ['Jause', '', ['Pause', 'Jacke', 'Laus']],
    ['Polster', '', ['Pflaster', 'Posten', 'Polizei']],
    ['Stiege', '', ['Fliege', 'Stange', 'Ziege']]
  ],
  3: [
    ['Paradeiser', '🍅', ['Paradies', 'Parade', 'Papagei']],
    ['Palatschinke', '🥞', ['Palette', 'Palast', 'Pantoffel']],
    ['Eichhörnchen', '🐿️', ['Eichenblatt', 'Einhorn', 'Eisbärchen']],
    ['Riesenrad', '🎡', ['Riesenrutsche', 'Rasenmäher', 'Reiseradio']],
    ['Erdapfel', '🥔', ['Erdbeere', 'Apfelbaum', 'Eierbecher']],
    ['Schmetterling', '🦋', ['Schmetterball', 'Sperling', 'Schmuckstück']],
    ['Schildkröte', '🐢', ['Schilfrohr', 'Schlittschuh', 'Schulbrote']],
    ['Regenbogen', '🌈', ['Regenwurm', 'Regenmantel', 'Rosenbogen']],
    ['Regenschirm', '☂️', ['Regenwurm', 'Rasenschere', 'Bildschirm']],
    ['Straßenbahn', '🚋', ['Straßenfest', 'Seilbahn', 'Strandbad']],
    ['Hubschrauber', '🚁', ['Schraubenzieher', 'Hufschmied', 'Hausschuhe']],
    ['Marienkäfer', '🐞', ['Maikäfer', 'Mariazell', 'Marmelade']],
    ['Sonnenblume', '🌻', ['Sonnenbrille', 'Sommerblume', 'Sonnenbad']],
    ['Sonnenbrille', '🕶️', ['Sonnenblume', 'Sonnencreme', 'Sonnenuhr']],
    ['Krokodil', '🐊', ['Krokus', 'Kokosnuss', 'Kreisel']],
    ['Elefant', '🐘', ['Element', 'Elfmeter', 'Elend']],
    ['Schokolade', '🍫', ['Schublade', 'Marmelade', 'Schokokuss']],
    ['Weihnachtsbaum', '🎄', ['Weihnachtsmarkt', 'Weidenbaum', 'Weihnachtsstern']],
    ['Zahnbürste', '🪥', ['Zahnpasta', 'Haarbürste', 'Zahnlücke']],
    ['Taschenlampe', '🔦', ['Taschentuch', 'Tischlampe', 'Taschenmesser']],
    ['Feuerwehrauto', '🚒', ['Feuerwehrhaus', 'Feuerwerk', 'Feuerwehrmann']],
    ['Gitarre', '🎸', ['Gitter', 'Zigarre', 'Gießkanne']],
    ['Telefon', '☎️', ['Teleskop', 'Teller', 'Trompete']],
    ['Rauchfangkehrer', '', ['Rauchfang', 'Rasenmäher', 'Raumfahrer']],
    ['Hausübung', '', ['Haustür', 'Hausschuh', 'Ausflug']]
  ]
};

/* ---------- Sätze zu Bildern (Wort-Bild, Stufe 3) ----------
   s = Satz, a = richtiges Bild, d = andere Bilder */
const BILD_SAETZE = [
  { s: 'In meinem Sackerl sind drei Paradeiser.', a: '🍅', d: ['🥔', '🥒', '🍎'] },
  { s: 'Der Igel schläft im Winter unter dem Laub.', a: '🦔', d: ['🐿️', '🦊', '🦉'] },
  { s: 'Zur Jause gibt es ein Kipferl mit Butter.', a: '🥐', d: ['🥞', '🍌', '🥨'] },
  { s: 'Im Herbst finden wir viele Schwammerl.', a: '🍄', d: ['🍓', '🌷', '🐌'] },
  { s: 'Am Sonntag essen wir Palatschinken mit Marmelade.', a: '🥞', d: ['🍕', '🥐', '🍦'] },
  { s: 'Das Eichhörnchen versteckt Nüsse für den Winter.', a: '🐿️', d: ['🦔', '🐇', '🦉'] },
  { s: 'Im Winter bauen wir einen großen Schneemann.', a: '☃️', d: ['🏖️', '🌻', '🪁'] },
  { s: 'Mit dem Riesenrad fahren wir hoch über Wien.', a: '🎡', d: ['🚂', '🏰', '⛵'] },
  { s: 'Der Traktor zieht einen Anhänger voller Heu.', a: '🚜', d: ['🚒', '🚌', '🚲'] },
  { s: 'Die Kuh steht auf der Alm und frisst Gras.', a: '🐄', d: ['🐖', '🐑', '🐴'] },
  { s: 'Im Sommer schwimmen wir im Neusiedler See.', a: '🏊', d: ['⛷️', '🚴', '⚽'] },
  { s: 'Auf dem Berg liegt viel Schnee. Wir fahren Schi.', a: '🎿', d: ['⚽', '🚲', '🛶'] },
  { s: 'Die Eule sitzt in der Nacht auf einem Ast.', a: '🦉', d: ['🦆', '🐔', '🐧'] },
  { s: 'Nach dem Regen sehen wir einen bunten Regenbogen.', a: '🌈', d: ['🌙', '⛄', '🔥'] },
  { s: 'Zum Geburtstag bekomme ich eine Torte mit Kerzen.', a: '🎂', d: ['🍕', '🍩', '🍌'] },
  { s: 'Der Marienkäfer hat rote Flügel mit schwarzen Punkten.', a: '🐞', d: ['🐝', '🦋', '🐌'] },
  { s: 'Im Schulhof spielen die Kinder mit dem Ball.', a: '⚽', d: ['🪁', '🎸', '📚'] },
  { s: 'Am Abend putze ich mir mit der Zahnbürste die Zähne.', a: '🪥', d: ['🔦', '✂️', '🖍️'] },
  { s: 'Die Schnecke kriecht langsam über das Salatblatt.', a: '🐌', d: ['🐸', '🐢', '🐞'] },
  { s: 'In der Nacht leuchtet der Mond am Himmel.', a: '🌙', d: ['☀️', '🌈', '⚡'] },
  { s: 'Die Feuerwehr fährt mit Blaulicht zum Einsatz.', a: '🚒', d: ['🚜', '🚋', '🚁'] },
  { s: 'Im Frühling summen die Bienen um die Blumen.', a: '🐝', d: ['🐞', '🐛', '🦋'] }
];

/* ---------- Stolperwörter ----------
   Das Stolperwort ist mit # markiert. */
const STOLPER_SAETZE = {
  1: [
    'Die Katze #Tisch trinkt Milch.',
    'Ich esse #Fenster eine Semmel.',
    'Der Hund #Wolke bellt laut.',
    'Mama kauft #Sonne Paradeiser.',
    'Das Radl ist #essen rot.',
    'Wir spielen #Gabel im Garten.',
    'Der Igel hat viele #Zug Stacheln.',
    'Im Winter #Ofen schneit es.',
    'Die Kuh gibt #Buch Milch.',
    'Ich trinke #Schuh Kakao.',
    'Oma backt #Bus einen Kuchen.',
    'Der Vogel #Hose singt schön.',
    'Die Sonne #Löffel scheint hell.',
    'Ich gehe #Apfel in die Schule.',
    'Papa fährt #Nase mit dem Zug.'
  ],
  2: [
    'Zur Jause esse ich eine #Wolke Semmel mit Käse.',
    'Im Herbst fallen bunte Blätter #Zahnbürste von den Bäumen.',
    'Am Wochenende fahren wir #Bleistift mit dem Radl zum See.',
    'Der Bauer füttert am Morgen die #Mond Schweine im Stall.',
    'Meine Schultasche ist heute #Krokodil sehr schwer.',
    'Im Sackerl sind zwei #singen Gurkerl und ein Kipferl.',
    'Das Eichhörnchen springt #Teller flink von Ast zu Ast.',
    'Im Jänner ist es draußen oft #Badehose kalt.',
    'Wir trinken heißen Tee #Radiergummi aus einem Häferl.',
    'Der Fuchs schleicht leise #Kühlschrank durch den Wald.',
    'Opa liest am Abend #Rakete ein spannendes Buch.',
    'Die Feuerwehr kommt mit #Kipferl lautem Tatütata.',
    'Im Sommer essen wir gerne ein #Polster kaltes Eis.',
    'Nach der Schule mache ich #Gurke meine Hausübung.'
  ],
  3: [
    'Am Markt kaufen wir Paradeiser, Erdäpfel und #Schneeschaufeln für die Suppe.',
    'Das Eichhörnchen sammelt im Herbst Nüsse und versteckt sie in der #Waschmaschine.',
    'Wenn es kalt ist, ziehen wir eine warme Haube, Handschuhe und eine #Badehose an.',
    'Der Igel rollt sich zu einer stacheligen Kugel zusammen, wenn er #Geburtstag hat.',
    'In Wien fahren wir mit der Straßenbahn zum Prater und dort mit dem #Kühlschrank.',
    'Zur Jause packt Mama ein Kipferl, einen Apfel und ein #Fahrrad in meine Schultasche.',
    'Die Kuh frisst auf der Alm saftiges Gras und gibt jeden Tag frische #Limonade.',
    'Im Frühling blühen auf der Wiese bunte Blumen und die Bienen sammeln #Steine.',
    'Nach dem Turnen sind wir so durstig, dass wir eine ganze Flasche #Sand trinken.',
    'Der Rauchfangkehrer steigt auf das Dach und putzt den #Teich.',
    'Wenn ich krank bin, bringt mir Mama einen warmen #Schneemann ans Bett.',
    'Unsere Lehrerin liest uns eine spannende Geschichte aus einem dicken #Kochtopf vor.',
    'Der Bauer fährt mit dem Traktor auf das Feld, um den Kukuruz zu #bügeln.',
    'Im Winter fahren wir in die Berge, weil wir dort Schi fahren und #Erdbeeren pflücken.'
  ]
};

/* ---------- Lesereise durch Österreich ----------
   need = Sterne, die man für dieses Bundesland braucht */
const REISE = [
  { name: 'Burgenland', e: '🍇', need: 0, text: 'Im Burgenland liegt der Neusiedler See. Dort wachsen viele Weintrauben.' },
  { name: 'Steiermark', e: '🎃', need: 5, text: 'Die Steiermark heißt das grüne Herz Österreichs. Aus Kürbiskernen macht man hier Kernöl.' },
  { name: 'Kärnten', e: '🏊', need: 12, text: 'Kärnten hat viele warme Badeseen. Der bekannteste ist der Wörthersee.' },
  { name: 'Tirol', e: '⛷️', need: 21, text: 'In Tirol gibt es sehr hohe Berge. Im Winter fahren dort viele Menschen Schi.' },
  { name: 'Vorarlberg', e: '🧀', need: 32, text: 'Vorarlberg liegt ganz im Westen am Bodensee. Dort macht man guten Bergkäse.' },
  { name: 'Salzburg', e: '🎻', need: 45, text: 'In der Stadt Salzburg wurde Wolfgang Amadeus Mozart geboren.' },
  { name: 'Oberösterreich', e: '🚢', need: 60, text: 'Durch Oberösterreich fließt die Donau. Die Hauptstadt heißt Linz.' },
  { name: 'Niederösterreich', e: '🏰', need: 78, text: 'Niederösterreich ist das größte Bundesland. Hier gibt es viele Burgen und Schlösser.' },
  { name: 'Wien', e: '🎡', need: 100, text: 'Wien ist die Hauptstadt von Österreich. Im Prater steht das Riesenrad.' }
];

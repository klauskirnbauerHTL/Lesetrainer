/* =========================================================
   Lesetrainer – Sachunterricht-Welten, Lesetexte, Geschichten
   ========================================================= */

/* ---------- Welten ----------
   woerter = Schlüsselwörter: Wörter und Sätze, die eines davon enthalten,
   gehören zu dieser Welt und kommen dort bevorzugt dran. */
const WELTEN = {
  alle: { name: 'Alle Welten', icon: '🌍', woerter: [] },
  wald: {
    name: 'Wald', icon: '🌲',
    woerter: ['Wald', 'Igel', 'Fuchs', 'Eichhörnchen', 'Reh', 'Eule', 'Baum', 'Bäumen', 'Schwammerl', 'Specht',
      'Schnecke', 'Laub', 'Blätter', 'Nüsse', 'Marienkäfer', 'Regenwurm', 'Schmetterling', 'Frosch', 'Frösche',
      'Biene', 'Bienen', 'Ameise', 'Hirsch', 'Tanne', 'Fichte', 'Raupe', 'Vogel', 'Ast']
  },
  bauernhof: {
    name: 'Bauernhof', icon: '🐄',
    woerter: ['Kuh', 'Schaf', 'Schwein', 'Schweine', 'Pferd', 'Pferde', 'Hendl', 'Ente', 'Ziege', 'Traktor', 'Bauer',
      'Bäuerin', 'Stall', 'Heu', 'Milch', 'Alm', 'Kukuruz', 'Feld', 'Hahn', 'Katze', 'Hund', 'Ei', 'Eier', 'Kalb',
      'Erdapfel', 'Erdäpfel', 'Kürbis', 'Gras']
  },
  oesterreich: {
    name: 'Österreich', icon: '🎡',
    woerter: ['Wien', 'Riesenrad', 'Prater', 'Straßenbahn', 'Donau', 'Berg', 'Berge', 'Schi', 'Schloss', 'Burg',
      'Mozart', 'See', 'Zug', 'Bus', 'Rad', 'Radl', 'Österreich', 'Salzburg', 'Tirol', 'Rauchfangkehrer', 'Neusiedler',
      'Lokomotive', 'Hubschrauber', 'Feuerwehr', 'Feuerwehrauto', 'Seilbahn']
  },
  jahreszeiten: {
    name: 'Jahreszeiten', icon: '❄️',
    woerter: ['Sonne', 'Schnee', 'Schneemann', 'Schneeflocke', 'Regen', 'Regenbogen', 'Regenschirm', 'Winter',
      'Sommer', 'Herbst', 'Frühling', 'Jänner', 'Wolke', 'Blume', 'Blumen', 'Tulpe', 'Sonnenblume', 'Weihnachtsbaum',
      'Kerze', 'Kerzen', 'Stiefel', 'Haube', 'Badehose', 'Krapfen', 'Rose', 'Mond', 'Christkind']
  },
  koerper: {
    name: 'Mein Körper', icon: '👃',
    woerter: ['Nase', 'Ohr', 'Zahn', 'Zähne', 'Hand', 'Hände', 'Auge', 'Augen', 'Fuß', 'Bein', 'Beine', 'Mund',
      'Zahnbürste', 'Brille', 'Kopf', 'Bauch', 'Herz', 'krank', 'Arzt', 'Ärztin', 'Haare', 'Finger', 'Hose', 'Turnen']
  },
  jause: {
    name: 'Jause & Essen', icon: '🥐',
    woerter: ['Jause', 'Semmel', 'Kipferl', 'Paradeiser', 'Gurkerl', 'Erdapfel', 'Erdäpfel', 'Palatschinke',
      'Palatschinken', 'Würstel', 'Eierspeis', 'Zuckerl', 'Krapfen', 'Apfel', 'Birne', 'Banane', 'Karotte', 'Käse',
      'Torte', 'Schokolade', 'Häferl', 'Kakao', 'Kiwi', 'Zitrone', 'Erdbeere', 'Marmelade', 'Suppe', 'Markt',
      'Sackerl', 'Kuchen', 'Eis']
  }
};
const WELT_IDS = Object.keys(WELTEN).filter(w => w !== 'alle');

/* ---------- Lesetexte ----------
   Stern 1 ca. 70–80 Wörter, Stern 2 ca. 150, Stern 3 ca. 250.
   teile = Abschnitte (werden nacheinander gezeigt)
   fragen: { q, a, d } = Auswahl (a richtig, d falsch) · { q, jn: true/false } = Stimmt / Stimmt nicht */
const TEXTE = [
  /* ===== Wald ===== */
  {
    id: 'igel', welt: 'wald', stufe: 1, titel: 'Der Igel', e: '🦔',
    teile: [
      'Im Garten wohnt ein Igel. Er hat viele spitze Stacheln. Am Tag schläft der Igel unter einem Haufen Laub. Erst am Abend wird er munter.',
      'Dann sucht er Futter. Er frisst gerne Käfer, Würmer und Schnecken. Im Herbst frisst der Igel besonders viel. Er braucht ein dickes Fettpolster.',
      'Im Winter hält er nämlich einen langen Winterschlaf. Erst im Frühling wacht er wieder auf.'
    ],
    fragen: [
      { q: 'Der Igel schläft am Tag.', jn: true },
      { q: 'Was frisst der Igel gerne?', a: 'Käfer und Würmer', d: ['Gras und Heu', 'Nüsse und Zapfen'] },
      { q: 'Wann wacht der Igel aus dem Winterschlaf auf?', a: 'im Frühling', d: ['im Herbst', 'im Winter'] }
    ]
  },
  {
    id: 'eichhoernchen', welt: 'wald', stufe: 2, titel: 'Das Eichhörnchen', e: '🐿️',
    teile: [
      'Das Eichhörnchen lebt im Wald und in großen Parks. Sein Fell ist rotbraun oder fast schwarz. Am auffälligsten ist sein langer, buschiger Schwanz.',
      'Eichhörnchen sind tolle Kletterer. Mit ihren scharfen Krallen halten sie sich an der Rinde fest. Von Ast zu Ast springen sie sehr weit. Dabei hilft ihnen der Schwanz, das Gleichgewicht zu halten.',
      'Im Herbst hat das Eichhörnchen viel zu tun. Es sammelt Nüsse, Bucheckern und Samen aus Zapfen. Diese Vorräte versteckt es in kleinen Löchern im Boden. Im Winter holt es sich die Vorräte wieder. Viele Verstecke findet es aber nicht mehr. Aus manchen vergessenen Nüssen wachsen im Frühling neue Bäume.',
      'Sein Nest heißt Kobel. Das Eichhörnchen baut es hoch oben in einer Astgabel aus Zweigen, Moos und Blättern.'
    ],
    fragen: [
      { q: 'Wie heißt das Nest des Eichhörnchens?', a: 'Kobel', d: ['Bau', 'Horst'] },
      { q: 'Der Schwanz hilft dem Eichhörnchen beim Springen.', jn: true },
      { q: 'Wo versteckt das Eichhörnchen seine Vorräte?', a: 'in kleinen Löchern im Boden', d: ['in seinem Kobel', 'unter großen Steinen'] },
      { q: 'Das Eichhörnchen findet alle seine Verstecke wieder.', jn: false }
    ]
  },
  {
    id: 'foersterin', welt: 'wald', stufe: 3, titel: 'Ein Tag mit der Försterin', e: '🌲',
    teile: [
      'Frau Huber ist Försterin. Ihr Arbeitsplatz ist der Wald. Schon früh am Morgen stapft sie mit ihren festen Schuhen los. Ihr Hund Bello läuft immer mit.',
      'Zuerst schaut sie sich die Bäume genau an. Sind sie gesund? Haben Käfer die Rinde beschädigt? Kranke Bäume markiert sie mit einem farbigen Punkt. Diese Bäume werden später gefällt, damit sich die Käfer nicht weiter ausbreiten.',
      'Danach pflanzt sie mit zwei Helfern junge Bäume. Wo ein alter Baum gefällt wurde, ist jetzt Platz für Neues. Frau Huber setzt Buchen, Tannen und Eichen. Ein Wald mit verschiedenen Bäumen ist nämlich stärker als ein Wald mit nur einer Baumart.',
      'Zu Mittag macht sie Jause auf einem Baumstumpf. Plötzlich raschelt es im Gebüsch. Ein Reh schaut neugierig heraus und verschwindet dann schnell wieder.',
      'Am Nachmittag besucht eine Schulklasse den Wald. Frau Huber erklärt den Kindern, warum man im Wald keinen Müll liegen lassen darf und warum man auf den Wegen bleiben soll. Die Kinder dürfen an einem Baumstumpf die Jahresringe zählen. Jeder Ring steht für ein Jahr. „Dieser Baum war 87 Jahre alt!“, ruft Lena.',
      'Am Abend ist Frau Huber müde, aber zufrieden. Sie weiß: Ohne Pflege könnte der Wald nicht so gesund bleiben.'
    ],
    fragen: [
      { q: 'Was ist der Beruf von Frau Huber?', a: 'Försterin', d: ['Gärtnerin', 'Lehrerin'] },
      { q: 'Warum markiert Frau Huber kranke Bäume?', a: 'Damit sie gefällt werden und sich die Käfer nicht ausbreiten.', d: ['Damit die Kinder sie leichter finden.', 'Damit die Rehe sie nicht anknabbern.'] },
      { q: 'Ein Wald mit verschiedenen Baumarten ist stärker.', jn: true },
      { q: 'Was zählen die Kinder am Baumstumpf?', a: 'die Jahresringe', d: ['die Äste', 'die Käfer'] },
      { q: 'Frau Huber sieht zu Mittag einen Fuchs.', jn: false }
    ]
  },

  /* ===== Bauernhof ===== */
  {
    id: 'kuh-resi', welt: 'bauernhof', stufe: 1, titel: 'Die Kuh Resi', e: '🐄',
    teile: [
      'Auf dem Bauernhof von Familie Gruber lebt die Kuh Resi. Sie ist braun und weiß gefleckt.',
      'Im Sommer ist Resi auf der Weide. Dort frisst sie den ganzen Tag frisches Gras. Am Abend kommt sie in den Stall. Zweimal am Tag wird Resi gemolken. Aus ihrer Milch macht man Butter, Käse und Joghurt.',
      'Im Winter frisst Resi Heu. Heu ist getrocknetes Gras. Der Bauer hat es im Sommer gemäht.'
    ],
    fragen: [
      { q: 'Resi ist ganz schwarz.', jn: false },
      { q: 'Wie oft am Tag wird Resi gemolken?', a: 'zweimal', d: ['einmal', 'fünfmal'] },
      { q: 'Was ist Heu?', a: 'getrocknetes Gras', d: ['frisches Gras', 'gemahlenes Getreide'] }
    ]
  },
  {
    id: 'morgen-hof', welt: 'bauernhof', stufe: 2, titel: 'Ein Morgen am Bauernhof', e: '🐓',
    teile: [
      'Auf dem Hof von Familie Gruber beginnt der Tag sehr früh. Um fünf Uhr kräht der Hahn. Dann steht die Bäuerin auf und geht in den Stall.',
      'Zuerst werden die Kühe gemolken. Das macht heute eine Melkmaschine. Die Milch fließt durch Schläuche in einen großen Tank. Jeden Tag holt ein Milchwagen die Milch ab und bringt sie in die Molkerei.',
      'Danach bekommen die Tiere ihr Frühstück. Die Kühe fressen Heu, die Schweine bekommen Getreide und die Hendl picken Körner.',
      'Paul ist acht Jahre alt und hilft vor der Schule mit. Er sammelt die Eier aus dem Hühnerstall. Heute findet er elf Eier. Vorsichtig legt er sie in einen Korb. Dann ist es Zeit für die Schule. Paul wäscht sich schnell die Hände, schnappt seine Schultasche und läuft zum Bus.'
    ],
    fragen: [
      { q: 'Wann kräht der Hahn?', a: 'um fünf Uhr', d: ['um acht Uhr', 'zu Mittag'] },
      { q: 'Wohin bringt der Milchwagen die Milch?', a: 'in die Molkerei', d: ['in die Schule', 'in den Hühnerstall'] },
      { q: 'Wie viele Eier findet Paul heute?', a: 'elf', d: ['acht', 'fünf'] },
      { q: 'Die Schweine fressen zum Frühstück Heu.', jn: false }
    ]
  },
  {
    id: 'korn-brot', welt: 'bauernhof', stufe: 3, titel: 'Vom Korn zur Semmel', e: '🌾',
    teile: [
      'Hast du schon einmal überlegt, wie lange es dauert, bis eine Semmel auf deinem Frühstückstisch liegt? Die Reise beginnt auf dem Feld.',
      'Im Herbst sät der Bauer Weizen oder Roggen. Die kleinen Körner liegen den ganzen Winter in der Erde. Im Frühling, wenn es wärmer wird, wachsen grüne Halme. Im Sommer werden die Ähren goldgelb. Jetzt ist das Getreide reif.',
      'Dann fährt der Mähdrescher über das Feld. Er schneidet die Halme ab und trennt die Körner vom Stroh. Die Körner kommen in einen Anhänger. Das Stroh wird später zu Ballen gepresst. Die Tiere im Stall schlafen darauf.',
      'Die Körner bringt man in die Mühle. Dort werden sie zwischen großen Walzen fein gemahlen. So entsteht Mehl.',
      'Der Bäcker mischt das Mehl mit Wasser, Salz und Hefe zu einem Teig. Der Teig muss ruhen, damit er schön aufgeht. Dann formt der Bäcker Semmeln, Kipferl und Brotlaibe und schiebt sie in den heißen Ofen. Schon in der Nacht arbeitet er, damit am Morgen alles frisch ist.',
      'Vom Säen bis zur fertigen Semmel vergeht fast ein ganzes Jahr. Daran kannst du denken, wenn du das nächste Mal in eine knusprige Semmel beißt.'
    ],
    fragen: [
      { q: 'Wann sät der Bauer das Getreide?', a: 'im Herbst', d: ['im Sommer', 'im Winter'] },
      { q: 'Was macht der Mähdrescher?', a: 'Er trennt die Körner vom Stroh.', d: ['Er mahlt die Körner zu Mehl.', 'Er bäckt das Brot.'] },
      { q: 'Wo entsteht das Mehl?', a: 'in der Mühle', d: ['in der Bäckerei', 'im Stall'] },
      { q: 'Die Tiere im Stall schlafen auf dem Stroh.', jn: true },
      { q: 'Vom Säen bis zur Semmel vergeht nur eine Woche.', jn: false }
    ]
  },

  /* ===== Österreich ===== */
  {
    id: 'riesenrad', welt: 'oesterreich', stufe: 1, titel: 'Das Riesenrad', e: '🎡',
    teile: [
      'In Wien gibt es einen großen Vergnügungspark. Er heißt Prater. Im Prater steht das Riesenrad. Es ist sehr alt und sehr groß. Es dreht sich ganz langsam.',
      'Man steigt in eine rote Gondel. Dann geht es hoch hinauf.',
      'Von oben sieht man über ganz Wien. Man sieht viele Dächer, Kirchen und die Donau. Ganz oben ist es ein bisschen aufregend!'
    ],
    fragen: [
      { q: 'Wie heißt der Park, in dem das Riesenrad steht?', a: 'Prater', d: ['Stadtpark', 'Tiergarten'] },
      { q: 'Das Riesenrad dreht sich sehr schnell.', jn: false },
      { q: 'Welche Farbe haben die Gondeln?', a: 'rot', d: ['blau', 'gelb'] }
    ]
  },
  {
    id: 'donau', welt: 'oesterreich', stufe: 2, titel: 'Die Donau', e: '🚢',
    teile: [
      'Die Donau ist der größte Fluss Österreichs. Sie fließt durch Oberösterreich, Niederösterreich und Wien.',
      'Die Donau fließt aber nicht nur durch Österreich. Sie entspringt in Deutschland, im Schwarzwald. Von dort fließt sie durch viele Länder, bis sie ins Schwarze Meer mündet. Insgesamt ist sie fast 3000 Kilometer lang.',
      'Auf der Donau fahren große Schiffe. Manche bringen Waren wie Holz oder Getreide. Andere sind Ausflugsschiffe für Touristen.',
      'Besonders schön ist die Wachau in Niederösterreich. Dort wachsen an den Hängen Weinreben und Marillenbäume. Im Frühling blühen die Marillenbäume weiß und rosa.',
      'In Wien gibt es die Donauinsel. Sie ist über 20 Kilometer lang. Im Sommer gehen dort viele Menschen baden, Rad fahren oder grillen.'
    ],
    fragen: [
      { q: 'Wo entspringt die Donau?', a: 'in Deutschland', d: ['in Wien', 'in Tirol'] },
      { q: 'Was wächst in der Wachau?', a: 'Marillen und Wein', d: ['Bananen und Kiwis', 'Orangen und Zitronen'] },
      { q: 'Die Donauinsel liegt in Salzburg.', jn: false },
      { q: 'Wohin mündet die Donau?', a: 'ins Schwarze Meer', d: ['in den Bodensee', 'in den Neusiedler See'] }
    ]
  },
  {
    id: 'reise-oesterreich', welt: 'oesterreich', stufe: 3, titel: 'Eine Reise durch Österreich', e: '🗺️',
    teile: [
      'Österreich hat neun Bundesländer. Jedes ist ein bisschen anders. Klara und ihr Bruder Jonas machen mit ihren Eltern in den Sommerferien eine Reise quer durchs Land.',
      'Sie starten im Burgenland, wo ihre Oma wohnt. Am Neusiedler See leihen sie sich ein Tretboot. Der See ist so seicht, dass man an vielen Stellen stehen kann. Rundherum wächst dichtes Schilf.',
      'Dann fahren sie in die Steiermark. Dort besuchen sie einen Bauernhof, auf dem Kürbisse wachsen. Die Bäuerin zeigt ihnen, wie aus den Kernen das dunkelgrüne Kernöl gepresst wird. Jonas probiert es auf einem Salat und findet es köstlich. In Kärnten springen sie in den Wörthersee. Das Wasser ist herrlich warm.',
      'Danach geht es in die Berge nach Tirol. Mit einer Seilbahn fahren sie hoch hinauf. Oben liegt sogar im Sommer noch ein bisschen Schnee. Klara baut einen winzigen Schneemann.',
      'In Salzburg besuchen sie das Haus, in dem Mozart geboren wurde. Mozart war ein berühmter Musiker. Schon als kleines Kind spielte er Klavier und Geige. Zum Schluss kommen sie nach Wien, in die Hauptstadt. Sie fahren mit dem Riesenrad und essen ein Stück Sachertorte.',
      'Am Abend fragt Papa: „Was war am schönsten?“ Jonas überlegt lange. „Das Kernöl!“, sagt er. Alle lachen. Klara meint: „Ich will nächstes Jahr die anderen Bundesländer sehen!“'
    ],
    fragen: [
      { q: 'Wie viele Bundesländer hat Österreich?', a: 'neun', d: ['sieben', 'zwölf'] },
      { q: 'Wo wohnt die Oma?', a: 'im Burgenland', d: ['in Tirol', 'in Wien'] },
      { q: 'Was macht man aus Kürbiskernen?', a: 'Kernöl', d: ['Marmelade', 'Mehl'] },
      { q: 'In Tirol liegt auf dem Berg im Sommer noch ein bisschen Schnee.', jn: true },
      { q: 'Was hat Jonas am besten gefallen?', a: 'das Kernöl', d: ['das Riesenrad', 'der Wörthersee'] }
    ]
  },

  /* ===== Jahreszeiten ===== */
  {
    id: 'erster-schnee', welt: 'jahreszeiten', stufe: 1, titel: 'Der erste Schnee', e: '☃️',
    teile: [
      'Heute ist es draußen ganz weiß. In der Nacht hat es geschneit! Mia zieht schnell ihre warme Jacke, die Haube und die Handschuhe an. Dann läuft sie in den Garten.',
      'Zusammen mit ihrem Bruder baut sie einen Schneemann. Er bekommt eine Karotte als Nase und zwei Steine als Augen.',
      'Danach machen die beiden eine Schneeballschlacht. Am Ende sind ihre Wangen ganz rot. Drinnen gibt es heißen Kakao.'
    ],
    fragen: [
      { q: 'Was bekommt der Schneemann als Nase?', a: 'eine Karotte', d: ['einen Stein', 'einen Ast'] },
      { q: 'Mia baut den Schneemann ganz allein.', jn: false },
      { q: 'Was trinken die Kinder am Ende?', a: 'heißen Kakao', d: ['kalte Limonade', 'Apfelsaft'] }
    ]
  },
  {
    id: 'jahreszeiten', welt: 'jahreszeiten', stufe: 2, titel: 'Die vier Jahreszeiten', e: '🍂',
    teile: [
      'Ein Jahr hat vier Jahreszeiten: Frühling, Sommer, Herbst und Winter. Jede Jahreszeit ist anders.',
      'Im Frühling wird es wärmer. Die Tage werden länger. Auf den Wiesen blühen die ersten Blumen, zum Beispiel Schneeglöckchen und Krokusse. Viele Vögel kommen aus dem Süden zurück und bauen Nester.',
      'Im Sommer ist es heiß. Die Sonne scheint lange und es wird erst spät dunkel. Jetzt sind Sommerferien. Viele Kinder gehen ins Freibad oder an einen See.',
      'Im Herbst werden die Blätter bunt: gelb, orange und rot. Dann fallen sie von den Bäumen. Die Bauern ernten Äpfel, Kürbisse und Kukuruz. Oft ist es neblig und windig. Das ist ideal, um einen Drachen steigen zu lassen!',
      'Im Winter ist es kalt. Manchmal schneit es. Die Tage sind kurz und es wird schon am Nachmittag dunkel. Viele Tiere halten Winterschlaf. Bald kommt das Christkind.'
    ],
    fragen: [
      { q: 'Welche Blumen blühen im Frühling als Erstes?', a: 'Schneeglöckchen und Krokusse', d: ['Sonnenblumen', 'Weihnachtssterne'] },
      { q: 'Im Sommer wird es schon früh dunkel.', jn: false },
      { q: 'Wann werden die Blätter bunt?', a: 'im Herbst', d: ['im Frühling', 'im Sommer'] },
      { q: 'Wofür ist der windige Herbst ideal?', a: 'um einen Drachen steigen zu lassen', d: ['um Schi zu fahren', 'um im See zu baden'] }
    ]
  },
  {
    id: 'tiere-winter', welt: 'jahreszeiten', stufe: 3, titel: 'Wie Tiere den Winter überstehen', e: '🐻',
    teile: [
      'Wenn es draußen kalt wird und Schnee die Wiesen bedeckt, finden viele Tiere kaum noch Futter. Jedes Tier hat seinen eigenen Trick, um gut durch den Winter zu kommen.',
      'Der Igel, die Haselmaus und das Murmeltier halten Winterschlaf. Sie fressen sich im Herbst ein dickes Fettpolster an. Dann verkriechen sie sich in eine geschützte Höhle oder unter einen Laubhaufen. Ihr Herz schlägt ganz langsam und ihr Körper kühlt ab. So verbrauchen sie kaum Kraft. Murmeltiere schlafen in den Bergen bis zu sechs Monate lang!',
      'Das Eichhörnchen hält dagegen nur Winterruhe. Es schläft viel, wacht aber immer wieder auf und holt sich Nüsse aus seinen Verstecken.',
      'Frösche und Eidechsen fallen in eine Winterstarre. Ihr Körper ist immer so warm oder so kalt wie ihre Umgebung. Bei Kälte können sie sich deshalb gar nicht mehr bewegen. Erst wenn es im Frühling wärmer wird, werden sie wieder munter.',
      'Rehe, Hasen und Füchse bleiben den ganzen Winter wach. Sie bekommen ein dichteres Winterfell. Der Schneehase wird sogar weiß. So ist er im Schnee gut getarnt. Viele Vögel, zum Beispiel Schwalben und Störche, fliegen im Herbst in den warmen Süden. Dort finden sie genug Insekten. Im Frühling kehren sie zu uns zurück.',
      'Du kannst Tieren im Winter auch helfen: Lass im Garten einen Laubhaufen für Igel liegen und häng ein Vogelhäuschen auf.'
    ],
    fragen: [
      { q: 'Wie nennt man es, wenn das Eichhörnchen viel schläft, aber immer wieder aufwacht?', a: 'Winterruhe', d: ['Winterschlaf', 'Winterstarre'] },
      { q: 'Welches Tier hält Winterschlaf?', a: 'das Murmeltier', d: ['das Reh', 'der Fuchs'] },
      { q: 'Frösche können sich bei großer Kälte nicht mehr bewegen.', jn: true },
      { q: 'Warum wird der Schneehase im Winter weiß?', a: 'Damit er im Schnee gut getarnt ist.', d: ['Weil er alt wird.', 'Weil er friert.'] },
      { q: 'Wohin fliegen die Schwalben im Herbst?', a: 'in den warmen Süden', d: ['in die Berge', 'in den kalten Norden'] }
    ]
  },

  /* ===== Mein Körper ===== */
  {
    id: 'zaehne', welt: 'koerper', stufe: 1, titel: 'Zähne putzen', e: '🪥',
    teile: [
      'Jeden Morgen und jeden Abend putzt Leon seine Zähne. Er nimmt eine Zahnbürste und ein bisschen Zahnpasta. Leon putzt zwei Minuten lang. Er putzt oben und unten, innen und außen.',
      'Zähne putzen ist wichtig. Sonst können Löcher in den Zähnen entstehen. Zuckerl und süße Getränke schaden den Zähnen besonders.',
      'Zweimal im Jahr geht Leon zur Zahnärztin. Sie schaut, ob alle Zähne gesund sind.'
    ],
    fragen: [
      { q: 'Wie lange putzt Leon seine Zähne?', a: 'zwei Minuten', d: ['zehn Minuten', 'eine Stunde'] },
      { q: 'Zuckerl sind gut für die Zähne.', jn: false },
      { q: 'Wie oft im Jahr geht Leon zur Zahnärztin?', a: 'zweimal', d: ['einmal', 'jeden Monat'] }
    ]
  },
  {
    id: 'sinne', welt: 'koerper', stufe: 2, titel: 'Unsere fünf Sinne', e: '👀',
    teile: [
      'Wir Menschen haben fünf Sinne. Mit ihnen erleben wir die Welt um uns herum.',
      'Mit den Augen sehen wir. Wir erkennen Farben, Formen und ob etwas nah oder weit weg ist. Wer nicht gut sieht, trägt oft eine Brille. Mit den Ohren hören wir. Wir hören Musik, das Zwitschern der Vögel oder die Glocke, die zur Pause läutet.',
      'Mit der Nase riechen wir. Wir riechen den Duft von frischem Kuchen, aber auch, wenn etwas angebrannt ist. Riechen kann uns also auch warnen.',
      'Mit der Zunge schmecken wir. Sie erkennt süß, sauer, salzig und bitter. Eine Zitrone schmeckt sauer, ein Zuckerl süß. Mit der Haut fühlen wir. Wir spüren, ob etwas warm oder kalt, weich oder hart ist.',
      'Alle Sinne arbeiten zusammen. Wenn du einen Apfel isst, siehst du ihn, riechst ihn, schmeckst ihn und spürst, wie knackig er ist.'
    ],
    fragen: [
      { q: 'Wie viele Sinne haben wir?', a: 'fünf', d: ['drei', 'zehn'] },
      { q: 'Womit schmecken wir?', a: 'mit der Zunge', d: ['mit den Ohren', 'mit der Haut'] },
      { q: 'Riechen kann uns auch vor Gefahr warnen.', jn: true },
      { q: 'Wie schmeckt eine Zitrone?', a: 'sauer', d: ['süß', 'salzig'] }
    ]
  },
  {
    id: 'laufen', welt: 'koerper', stufe: 3, titel: 'Was passiert, wenn wir laufen?', e: '🏃',
    teile: [
      'Beim Turnen spielt die Klasse 3b Fangen. Alle laufen kreuz und quer durch den Turnsaal. Nach ein paar Minuten bleibt Emil stehen und keucht: „Mein Herz klopft wie verrückt!“ Die Lehrerin erklärt, was im Körper passiert.',
      'Unser Körper hat viele Muskeln. Beim Laufen arbeiten vor allem die Muskeln in den Beinen. Sie ziehen sich zusammen und strecken sich wieder, viele Male hintereinander. Dafür brauchen sie Sauerstoff.',
      'Den Sauerstoff holen wir uns aus der Luft. Wir atmen ihn über die Nase oder den Mund in die Lunge ein. Wenn wir laufen, brauchen die Muskeln mehr Sauerstoff. Darum atmen wir schneller und tiefer.',
      'Das Herz ist auch ein Muskel, ungefähr so groß wie deine Faust. Es pumpt das Blut durch den ganzen Körper. Das Blut bringt den Sauerstoff zu den Muskeln. Beim Laufen muss das Herz viel schneller pumpen. Darum spürt Emil es so stark klopfen.',
      'Den Kindern wird auch warm. Manche haben rote Wangen. Auf der Stirn bildet sich Schweiß. Der Schweiß kühlt den Körper, damit er nicht zu heiß wird. Nach dem Spiel setzen sich alle auf die Bank und trinken Wasser. Langsam wird der Atem ruhiger und das Herz schlägt wieder normal.',
      '„Wer sich regelmäßig bewegt, hat ein starkes Herz“, sagt die Lehrerin. „Und dann wird man beim Fangenspielen auch nicht so schnell müde.“'
    ],
    fragen: [
      { q: 'Wie groß ist das Herz ungefähr?', a: 'so groß wie eine Faust', d: ['so groß wie ein Fußball', 'so groß wie eine Erbse'] },
      { q: 'Warum atmen wir beim Laufen schneller?', a: 'Weil die Muskeln mehr Sauerstoff brauchen.', d: ['Weil uns kalt ist.', 'Weil wir Hunger haben.'] },
      { q: 'Der Schweiß kühlt den Körper.', jn: true },
      { q: 'Was bringt den Sauerstoff zu den Muskeln?', a: 'das Blut', d: ['der Schweiß', 'die Haut'] },
      { q: 'Nach dem Spiel trinken die Kinder Limonade.', jn: false }
    ]
  },

  /* ===== Jause & Essen ===== */
  {
    id: 'jause', welt: 'jause', stufe: 1, titel: 'Die Jause', e: '🥪',
    teile: [
      'In der großen Pause packt Sara ihre Jause aus. Heute hat sie ein Vollkornweckerl mit Käse dabei. Dazu gibt es ein paar Paradeiser und eine Karotte. In ihrer Trinkflasche ist Wasser.',
      'Ihr Freund Ben hat ein Kipferl und einen Apfel mit. Sara gibt ihm einen Paradeiser. Ben gibt ihr ein Stück Apfel.',
      'Gemeinsam schmeckt die Jause am besten! Nach der Pause haben beide wieder viel Kraft zum Lernen.'
    ],
    fragen: [
      { q: 'Was ist in Saras Trinkflasche?', a: 'Wasser', d: ['Kakao', 'Apfelsaft'] },
      { q: 'Was hat Ben zur Jause mit?', a: 'ein Kipferl und einen Apfel', d: ['eine Semmel und eine Banane', 'ein Weckerl mit Käse'] },
      { q: 'Sara und Ben tauschen etwas von ihrer Jause.', jn: true }
    ]
  },
  {
    id: 'palatschinken', welt: 'jause', stufe: 2, titel: 'Wir backen Palatschinken', e: '🥞',
    teile: [
      'Am Sonntag darf Anna mit Opa Palatschinken backen. Zuerst waschen sich beide die Hände.',
      'Für den Teig braucht man Mehl, Milch, Eier und eine Prise Salz. Anna gibt alles in eine Schüssel. Mit dem Schneebesen rührt sie so lange, bis keine Klumpen mehr da sind. Der Teig muss jetzt zehn Minuten rasten.',
      'Opa stellt eine Pfanne auf den Herd und gibt ein wenig Öl hinein. Wenn die Pfanne heiß ist, gibt er mit einem Schöpfer Teig hinein. Er schwenkt die Pfanne, damit sich der Teig gut verteilt.',
      'Nach einer Minute ist die Unterseite goldbraun. Jetzt muss die Palatschinke umgedreht werden. Opa wirft sie mit Schwung in die Luft und fängt sie wieder auf. Anna klatscht begeistert.',
      'Zum Schluss streicht Anna Marillenmarmelade auf die Palatschinken und rollt sie ein. Darüber kommt ein bisschen Staubzucker. Mahlzeit!'
    ],
    fragen: [
      { q: 'Was braucht man für den Teig?', a: 'Mehl, Milch, Eier und Salz', d: ['Mehl, Zucker und Butter', 'Milch, Kakao und Honig'] },
      { q: 'Wie lange muss der Teig rasten?', a: 'zehn Minuten', d: ['eine Stunde', 'zwei Minuten'] },
      { q: 'Opa wirft die Palatschinke in die Luft.', jn: true },
      { q: 'Welche Marmelade streicht Anna auf die Palatschinken?', a: 'Marillenmarmelade', d: ['Erdbeermarmelade', 'Ribiselmarmelade'] }
    ]
  },
  {
    id: 'bauernmarkt', welt: 'jause', stufe: 3, titel: 'Ein Besuch am Bauernmarkt', e: '🧺',
    teile: [
      'Jeden Samstag ist am Hauptplatz Bauernmarkt. Heute darf Tim mit seiner Mama einkaufen gehen. Er trägt den Korb und die Einkaufsliste.',
      'Schon von weitem riecht es nach frischem Brot. Am ersten Stand verkauft eine Bäuerin Gemüse aus ihrem Garten: Paradeiser, Gurken, Zucchini, Karotten und Erdäpfel. Tim liest vor: „Ein Kilo Erdäpfel und fünf Paradeiser.“ Die Bäuerin wiegt die Erdäpfel auf einer Waage ab.',
      'Am nächsten Stand gibt es Obst. Im Sommer sind die Marillen und Kirschen besonders süß. Mama erklärt: „Am Markt gibt es meistens Obst und Gemüse, das gerade bei uns wächst. Erdbeeren gibt es zum Beispiel nur im Frühsommer. Im Winter findest du hier eher Äpfel, Birnen und Kraut.“',
      'Dann kaufen sie beim Bäcker ein großes Bauernbrot und zwei Kornspitz. Beim Käsestand darf Tim kosten. Der Bergkäse schmeckt kräftig, der Frischkäse mild.',
      'Tim fällt etwas auf: Viele Leute haben eigene Taschen und Körbe mit. „Warum nehmen die keine Plastiksackerl?“, fragt er. „Weil man so weniger Müll macht“, sagt Mama. „Und die Sachen haben keinen weiten Weg hinter sich. Das ist gut für die Umwelt.“',
      'Zu Hause kontrolliert Tim die Einkaufsliste. Alles ist abgehakt! Zur Belohnung bekommt er eine Scheibe frisches Brot mit Butter und Schnittlauch.'
    ],
    fragen: [
      { q: 'Wann ist der Bauernmarkt?', a: 'jeden Samstag', d: ['jeden Montag', 'nur im Winter'] },
      { q: 'Wie viele Paradeiser stehen auf der Einkaufsliste?', a: 'fünf', d: ['zehn', 'zwei'] },
      { q: 'Erdbeeren gibt es am Markt das ganze Jahr.', jn: false },
      { q: 'Warum haben viele Leute eigene Taschen mit?', a: 'Damit sie weniger Müll machen.', d: ['Weil Sackerl verboten sind.', 'Weil die Taschen schöner sind.'] },
      { q: 'Was bekommt Tim zur Belohnung?', a: 'ein Brot mit Butter und Schnittlauch', d: ['ein Zuckerl', 'ein Stück Bergkäse'] }
    ]
  }
];

/* ---------- Lesepfad: Geschichten ordnen ----------
   Sätze stehen hier in der richtigen Reihenfolge. */
const GESCHICHTEN = {
  1: [
    ['Lisa steckt einen Samen in die Erde.', 'Sie gießt ihn jeden Tag.', 'Bald wächst eine große Sonnenblume.'],
    ['Es beginnt zu regnen.', 'Tom spannt seinen Regenschirm auf.', 'So bleibt er trocken.'],
    ['Mama schlägt zwei Eier in die Pfanne.', 'Die Eierspeis brutzelt.', 'Jetzt können wir essen.'],
    ['Der Igel sucht im Herbst Futter.', 'Dann baut er sich ein Nest aus Laub.', 'Dort hält er seinen Winterschlaf.'],
    ['Am Morgen läutet der Wecker.', 'Ben steht auf und putzt die Zähne.', 'Dann geht er in die Schule.'],
    ['In der Nacht hat es geschneit.', 'Die Kinder bauen einen Schneemann.', 'Am Nachmittag scheint die Sonne und er schmilzt.']
  ],
  2: [
    ['Opa und Emma gehen in den Wald.', 'Unter einer Fichte finden sie viele Schwammerl.', 'Sie sammeln die Schwammerl in einen Korb.', 'Am Abend gibt es Schwammerlsuppe.'],
    ['Die Bäuerin sät im Frühling Kukuruz.', 'Im Sommer wachsen die Pflanzen hoch hinauf.', 'Im Herbst ist der Kukuruz reif.', 'Dann wird er geerntet.'],
    ['Paul packt seine Schultasche.', 'Er geht zur Bushaltestelle.', 'Der Bus kommt pünktlich.', 'In der Schule begrüßt ihn seine Lehrerin.'],
    ['Eine Raupe frisst viele Blätter.', 'Dann spinnt sie sich ein.', 'Nach einigen Wochen öffnet sich die Hülle.', 'Ein bunter Schmetterling fliegt heraus.'],
    ['Die Familie fährt mit dem Zug nach Wien.', 'Am Bahnhof steigen sie in die Straßenbahn um.', 'Sie fahren zum Prater.', 'Dort drehen sie eine Runde mit dem Riesenrad.'],
    ['Mia hat Bauchweh.', 'Mama ruft die Ärztin an.', 'Die Ärztin untersucht Mia.', 'Nach zwei Tagen im Bett geht es ihr wieder gut.']
  ],
  3: [
    ['Am Samstag wollte Jakob mit seinem Radl zum See fahren.', 'Doch im Keller sah er, dass ein Reifen platt war.', 'Zum Glück wusste Papa, wie man einen Schlauch flickt.', 'Gemeinsam pumpten sie den Reifen danach wieder auf.', 'Eine Stunde später sprang Jakob schon ins kühle Wasser.'],
    ['Der Rauchfangkehrer läutete an der Tür.', 'Er erklärte, dass er heute den Rauchfang putzen müsse.', 'Dafür stieg er über eine Leiter auf das Dach.', 'Mit einer langen Bürste schrubbte er den Ruß heraus.', 'Als er fertig war, war sein Gesicht ganz schwarz.'],
    ['Lena fand im Garten einen kleinen Vogel, der nicht fliegen konnte.', 'Vorsichtig legte sie ihn in eine Schachtel mit weichen Tüchern.', 'Dann brachte sie ihn mit Mama zur Tierärztin.', 'Diese stellte fest, dass ein Flügel verletzt war.', 'Nach einer Woche Pflege konnte der Vogel wieder davonfliegen.'],
    ['Die Klasse 3a plante ein Fest für die Eltern.', 'Zuerst schrieben die Kinder Einladungen.', 'In der Woche danach übten sie jeden Tag ein Lied.', 'Am Tag des Festes schmückten sie die Klasse mit Girlanden.', 'Als die Eltern kamen, sangen die Kinder ihr Lied so laut sie konnten.'],
    ['Im Herbst sammelten die Kinder bunte Blätter im Park.', 'In der Schule legten sie die Blätter zwischen dicke Bücher.', 'Nach ein paar Tagen waren die Blätter flach und trocken.', 'Daraus bastelten sie ein großes Bild von einem Igel.', 'Das Bild hängt jetzt neben der Klassentür.'],
    ['Familie Berger fuhr im Winter in die Berge nach Tirol.', 'Am ersten Tag lernte Sophie in der Schischule das Bremsen.', 'Am zweiten Tag fuhr sie schon allein den kleinen Hang hinunter.', 'Am letzten Tag durfte sie mit dem Schilift ganz nach oben fahren.', 'Zum Abschluss bekam sie stolz eine Medaille.']
  ]
};

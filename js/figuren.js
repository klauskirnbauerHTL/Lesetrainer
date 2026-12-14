/* Lesetrainer – Spielfiguren zum Anziehen.
   Alle Figuren und Kleidungsstücke sind als SVG im Code gezeichnet:
   keine Bilddateien, keine Abfragen ins Internet.
   Koordinaten: viewBox 0 0 200 250, Kopf bei (100|100), Bauch bei (100|186). */

const OL = '#3a2a4d';
const S3 = 'stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"';
const NS = 'stroke="none"';

function E(cx, cy, rx, ry, f, x = S3) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + x + '/>'; }
function C(cx, cy, r, f, x = S3) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '" ' + x + '/>'; }
function P(d, f, x = S3) { return '<path d="' + d + '" fill="' + f + '" ' + x + '/>'; }
function R(x, y, w, h, f, rx = 0, s = S3) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '" ' + s + '/>'; }
function L(d, col = OL, w = 3) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
function G(tr, inner) { return '<g transform="' + tr + '">' + inner + '</g>'; }
function T(x, y, size, col, text, extra = '') {
  return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + col + '" text-anchor="middle" font-family="Baloo 2, Arial, sans-serif" font-weight="800" ' + extra + '>' + text + '</text>';
}
function star(cx, cy, r, f, x = S3) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' ';
  }
  return P(d + 'Z', f, x);
}
function heart(x, y, s, f, ex = S3) {
  return P('M' + x + ' ' + (y + s * 0.9) + ' C' + (x - s * 1.5) + ' ' + (y - s * 0.1) + ' ' + (x - s * 0.8) + ' ' + (y - s * 1.1) + ' ' + x + ' ' + (y - s * 0.4) +
    ' C' + (x + s * 0.8) + ' ' + (y - s * 1.1) + ' ' + (x + s * 1.5) + ' ' + (y - s * 0.1) + ' ' + x + ' ' + (y + s * 0.9) + 'Z', f, ex);
}
function edelweiss(x, y, s = 1) {
  let o = '';
  for (let i = 0; i < 6; i++) o += E(x, y - 6 * s, 2.6 * s, 6 * s, '#fff', 'stroke="' + OL + '" stroke-width="1.5" transform="rotate(' + i * 60 + ' ' + x + ' ' + y + ')"');
  return o + C(x, y, 2.6 * s, '#ffd54f', 'stroke="' + OL + '" stroke-width="1"');
}
function flower(x, y, r, col) {
  let o = '';
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5;
    o += C((x + r * 0.7 * Math.cos(a)).toFixed(1), (y + r * 0.7 * Math.sin(a)).toFixed(1), r * 0.55, col, 'stroke="' + OL + '" stroke-width="1.5"');
  }
  return o + C(x, y, r * 0.42, '#ffd54f', 'stroke="' + OL + '" stroke-width="1.5"');
}
// Punkte auf einem Bogen (z. B. Blumenkranz, Kette)
function arcPoints(cx, cy, r, from, to, n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (from + (to - from) * i / (n - 1)) * Math.PI / 180;
    pts.push([+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]);
  }
  return pts;
}
const mirror = s => G('translate(200 0) scale(-1 1)', s);

/* =========================================================
   Figuren
   ========================================================= */
function igelStacheln() {
  let d = '';
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const a = (150 + 240 * i / n) * Math.PI / 180;
    const r = i % 2 ? 84 : 60;
    d += (i ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ' ' + (122 + r * Math.sin(a)).toFixed(1) + ' ';
  }
  return P(d + 'Z', '#7b5a44');
}

const ARTEN = {
  eule: {
    name: 'Eule', emoji: '🦉', c: '#a57c5b', c2: '#f3e2c7', feet: '#ffa726', mouth: true,
    ears: c => P('M58 74 L50 32 L86 56Z', c) + P('M142 74 L150 32 L114 56Z', c),
    face: (c, c2) => C(80, 100, 21, c2) + C(120, 100, 21, c2) + P('M92 116 L108 116 L100 130Z', '#ffa726'),
    belly: () => L('M86 176 l6 6 l6 -6 M102 176 l6 6 l6 -6 M94 192 l6 6 l6 -6 M86 208 l6 6 l6 -6 M102 208 l6 6 l6 -6', '#b8906c', 3)
  },
  igel: {
    name: 'Igel', emoji: '🦔', c: '#f0cfa8', c2: '#fff1df', feet: '#c99a74',
    back: () => igelStacheln(),
    ears: c => C(60, 62, 11, c) + C(140, 62, 11, c),
    head: () => P('M40 104 A62 62 0 0 1 160 104 L150 84 L138 92 L128 74 L114 86 L100 70 L86 86 L72 74 L62 92 L50 84Z', '#7b5a44'),
    face: () => E(100, 121, 19, 13, '#fff1df') + E(100, 114, 8, 6, OL)
  },
  fuchs: {
    name: 'Fuchs', emoji: '🦊', c: '#f28c38', c2: '#fff6ec', feet: '#5a3b2e',
    back: (c, c2) => P('M134 216 C178 222 198 178 182 136 C176 168 160 186 138 194Z', c) + P('M182 136 C192 150 194 166 189 178 C182 168 178 154 182 136Z', c2),
    ears: c => P('M50 84 L56 30 L92 60Z', c) + P('M150 84 L144 30 L108 60Z', c) + P('M58 66 L58 40 L76 56Z', OL, NS) + P('M142 66 L142 40 L124 56Z', OL, NS),
    face: (c, c2) => P('M47 104 Q58 150 100 150 Q142 150 153 104 Q132 126 100 117 Q68 126 47 104Z', c2) + E(100, 116, 7.5, 5.5, OL)
  },
  murmel: {
    name: 'Murmeltier', emoji: '🐿️', c: '#b08a6e', c2: '#efdcc9', feet: '#8a6450', mouth: true,
    ears: c => C(58, 64, 13, c) + C(58, 64, 6, '#8a6450', NS) + C(142, 64, 13, c) + C(142, 64, 6, '#8a6450', NS),
    face: (c, c2) => E(100, 123, 25, 17, c2) + E(100, 114, 8, 5.5, OL) + R(93, 128, 14, 12, '#fff', 3) + L('M100 129 v10', OL, 2) + L('M86 124 Q100 132 114 124')
  },
  drache: {
    name: 'Drache', emoji: '🐲', c: '#6cc070', c2: '#fff3a0', feet: '#4fa556',
    back: c => P('M62 170 L14 130 L22 152 L6 160 L28 172 L18 190 L60 188Z', '#4fa556') + mirror(P('M62 170 L14 130 L22 152 L6 160 L28 172 L18 190 L60 188Z', '#4fa556')) +
      P('M64 214 Q22 232 14 194 L2 198 L12 178 L26 190 Q30 208 64 200Z', c),
    ears: (c, c2) => P('M84 50 L90 28 L98 46 L104 26 L112 46 L120 30 L122 52Z', '#ff8a65') + P('M70 64 L60 30 L88 54Z', c2) + P('M130 64 L140 30 L112 54Z', c2),
    face: () => E(100, 120, 22, 13, '#8fd893') + C(93, 119, 2.8, OL, NS) + C(107, 119, 2.8, OL, NS),
    belly: () => L('M76 176 h48 M74 190 h52 M76 204 h48', '#e3c443', 3)
  },
  hase: {
    name: 'Hase', emoji: '🐰', c: '#f4f4f7', c2: '#ffc6d6', bauch: '#ffffff', feet: '#e6e6ee', mouth: true,
    ears: (c, c2) => G('rotate(-12 78 52)', E(78, 30, 13, 34, c) + E(78, 33, 6, 24, c2, NS)) + G('rotate(12 122 52)', E(122, 30, 13, 34, c) + E(122, 33, 6, 24, c2, NS)),
    face: () => P('M94 113 L106 113 L100 120Z', '#ff8fab') + L('M100 120 v4 M100 124 Q94 130 88 126 M100 124 Q106 130 112 126') + R(95, 127, 10, 8, '#fff', 2, 'stroke="' + OL + '" stroke-width="2"')
  },
  katze: {
    name: 'Katze', emoji: '🐱', c: '#a7b1bc', c2: '#eef1f4', feet: '#8c96a1', mouth: true,
    ears: c => P('M48 86 L54 34 L90 58Z', c) + P('M152 86 L146 34 L110 58Z', c) + P('M58 70 L60 46 L78 58Z', '#ffb3c1', NS) + P('M142 70 L140 46 L122 58Z', '#ffb3c1', NS),
    head: () => L('M100 46 v14 M86 48 l4 12 M114 48 l-4 12', '#6e7883', 4),
    face: (c, c2) => E(91, 122, 11, 8, c2, NS) + E(109, 122, 11, 8, c2, NS) + P('M95 113 L105 113 L100 119Z', '#ff8fab') +
      L('M38 112 L68 118 M38 126 L68 122 M162 112 L132 118 M162 126 L132 122', '#6e7883', 2) + L('M100 119 v4 M100 123 Q95 128 90 125 M100 123 Q105 128 110 125')
  },
  pinguin: {
    name: 'Pinguin', emoji: '🐧', c: '#40546a', c2: '#ffffff', feet: '#ffa726', mouth: true, bellyR: [33, 34],
    face: (c, c2) => C(81, 103, 25, c2, NS) + C(119, 103, 25, c2, NS) + E(100, 126, 32, 22, c2, NS) + P('M89 116 Q100 109 111 116 L100 131Z', '#ffa726')
  },
  kuh: {
    name: 'Kuh', emoji: '🐮', c: '#ffffff', c2: '#ffc4cf', bauch: '#fff3f5', feet: '#6d4c41', mouth: true,
    ears: c => G('rotate(-22 44 88)', E(44, 88, 17, 8, c)) + G('rotate(22 156 88)', E(156, 88, 17, 8, c)) +
      P('M68 60 Q56 40 64 24 Q72 42 84 52Z', '#f3e2c0') + P('M132 60 Q144 40 136 24 Q128 42 116 52Z', '#f3e2c0'),
    head: () => P('M116 44 Q152 44 158 74 Q140 86 124 72 Q112 60 116 44Z', OL, NS) + P('M40 108 Q60 100 68 118 Q62 142 40 138Z', OL, NS),
    face: (c, c2) => E(100, 125, 30, 17, c2) + E(89, 124, 4, 5.5, '#d4848f', NS) + E(111, 124, 4, 5.5, '#d4848f', NS) + L('M92 134 Q100 139 108 134'),
    belly: () => E(64, 172, 16, 11, OL, NS) + E(134, 206, 14, 10, OL, NS) + E(120, 160, 8, 6, OL, NS)
  },
  einhorn: {
    name: 'Einhorn', emoji: '🦄', c: '#fff6fb', c2: '#ffd1ea', bauch: '#ffffff', feet: '#e1bee7', mouth: true,
    ears: c => P('M58 76 L60 40 L88 58Z', c) + P('M142 76 L140 40 L112 58Z', c),
    top: () => C(72, 54, 11, '#ff8a80') + C(58, 64, 10, '#ffd180') + C(49, 80, 10, '#ffff8d') + C(46, 98, 9, '#b9f6ca') + C(48, 114, 8, '#80d8ff') + C(88, 50, 10, '#ea80fc') +
      P('M91 58 L100 8 L109 58Z', '#ffd54f') + L('M94 46 l12 -4 M96 33 l9 -3', '#e0a800', 2.5),
    face: (c, c2) => E(100, 125, 21, 12, c2) + C(93, 125, 2.5, '#c48', NS) + C(107, 125, 2.5, '#c48', NS) + L('M92 134 Q100 139 108 134')
  },
  baer: {
    name: 'Bär', emoji: '🐻', c: '#a9764f', c2: '#ecd0ae', feet: '#7d5638', mouth: true,
    ears: (c, c2) => C(58, 60, 16, c) + C(58, 60, 8, c2, NS) + C(142, 60, 16, c) + C(142, 60, 8, c2, NS),
    face: (c, c2) => E(100, 122, 23, 17, c2) + E(100, 114, 8.5, 6, OL) + L('M100 120 v5 M100 125 Q94 131 89 127 M100 125 Q106 131 111 127')
  }
};
const ART_IDS = Object.keys(ARTEN);
const EMOJI_ART = { '🦊': 'fuchs', '🐰': 'hase', '🐱': 'katze', '🐲': 'drache', '🦄': 'einhorn', '🐻': 'baer', '🦉': 'eule', '🦔': 'igel', '🐧': 'pinguin', '🐮': 'kuh' };

function figurFromEmoji(emoji) {
  return EMOJI_ART[emoji] ? { art: EMOJI_ART[emoji], an: {} } : null;
}

/* =========================================================
   Kleiderschrank: Bereiche
   ========================================================= */
const SLOTS = {
  hut: { icon: '🎩', name: 'Hüte', vb: '22 -6 156 116' },
  gesicht: { icon: '🕶️', name: 'Gesicht', vb: '34 60 132 90' },
  hals: { icon: '🧣', name: 'Hals', vb: '40 126 120 96' },
  gewand: { icon: '👕', name: 'Gewand', vb: '20 126 160 120' },
  ruecken: { icon: '🦸', name: 'Rücken', vb: '0 20 200 230' },
  schuhe: { icon: '👟', name: 'Schuhe', vb: '30 186 140 62' },
  hand: { icon: '🎈', name: 'In der Hand', vb: '104 84 96 150' },
  freund: { icon: '🐞', name: 'Freunde', vb: '-4 130 100 120' },
  bild: { icon: '🏞️', name: 'Hintergrund', vb: '0 0 200 250' },
  farbe: { icon: '🎨', name: 'Fellfarbe', vb: '0 0 200 250' }
};
const SLOT_IDS = Object.keys(SLOTS);

/* Freischalten: reise = Bundesland auf der Lesereise (Index in REISE), badge = Abzeichen */
const ITEMS = [];
function item(slot, id, name, price, art, extra = {}) {
  ITEMS.push(Object.assign({ slot, id, name, price, s: art }, extra));
}

/* ---------- Hüte ---------- */
const kipferl = (x, y, r) => G('translate(' + x + ' ' + y + ') rotate(' + r + ')',
  P('M-28 10 Q-30 -16 0 -19 Q30 -16 28 10 Q20 15 15 6 Q9 -5 0 -5 Q-9 -5 -15 6 Q-20 15 -28 10Z', '#e8a64c') +
  L('M-17 -12 Q-12 -6 -11 2 M-6 -17 Q-3 -10 -3 -5 M6 -17 Q3 -10 3 -5 M17 -12 Q12 -6 11 2', '#a8651c', 2.5) + L('M-8 -14 q4 -2 8 -1', '#ffe0a0', 2.5));

item('hut', 'kappe', 'Schirmkappe', 12, P('M52 80 Q52 38 100 38 Q148 38 148 80Z', '#e53935') + P('M118 74 Q160 66 184 80 Q160 90 120 84Z', '#c62828') + L('M100 42 V78', '#b71c1c', 2.5) + C(100, 38, 5, '#ffeb3b'));
item('hut', 'pudel', 'Pudelhaube', 18, P('M46 86 Q46 34 100 34 Q154 34 154 86Z', '#4fc3f7') + L('M70 44 V76 M86 38 V76 M100 36 V76 M114 38 V76 M130 44 V76', '#29a9e0', 3) + R(42, 72, 116, 18, '#0288d1', 9) + C(100, 28, 15, '#fff') + C(95, 23, 4, '#e3f2fd', NS));
item('hut', 'stroh', 'Strohhut', 20, E(100, 74, 80, 14, '#f5d77f') + P('M62 74 Q60 32 100 30 Q140 32 138 74Z', '#f5d77f') + P('M61 58 Q100 52 139 58 L139 68 Q100 62 61 68Z', '#e53935', NS) + flower(126, 62, 7, '#fff'));
item('hut', 'party', 'Partyhut', 15, G('rotate(12 100 60)', P('M76 66 L100 6 L124 66Z', '#ab47bc') + L('M86 46 l26 6 M92 28 l14 4', '#ffeb3b', 4) + C(100, 6, 7, '#ffeb3b')));
item('hut', 'koch', 'Kochmütze', 25, C(72, 40, 18, '#fff') + C(100, 28, 22, '#fff') + C(128, 40, 18, '#fff') + R(64, 40, 72, 38, '#fff', 4) + L('M76 68 h48', '#ddd', 2));
item('hut', 'bauhelm', 'Bauarbeiterhelm', 25, P('M50 78 Q50 34 100 34 Q150 34 150 78Z', '#ffca28') + R(40, 72, 120, 10, '#ffb300', 5) + R(92, 30, 16, 44, '#ffe082', 6));
item('hut', 'blumen', 'Blumenkranz', 25, arcPoints(100, 100, 50, 195, 345, 9).map(([x, y], i) => flower(x, y, 10, ['#ff8a80', '#fff176', '#ce93d8', '#80d8ff'][i % 4])).join(''));
item('hut', 'weihnacht', 'Weihnachtsmütze', 25, P('M50 76 Q58 22 110 24 Q150 30 172 70 L162 74 Q142 48 120 46 Q142 58 150 76Z', '#e53935') + R(46, 66, 110, 16, '#fff', 8) + C(168, 76, 10, '#fff'));
item('hut', 'zylinder', 'Zylinder', 40, R(70, 18, 60, 56, '#263238', 4) + E(100, 74, 54, 9, '#263238') + R(70, 58, 60, 10, '#e53935', 0));
item('hut', 'zauber', 'Zauberhut', 45, P('M58 74 L104 -4 L142 74Z', '#5e35b1') + star(100, 46, 9, '#ffd54f') + star(118, 26, 6, '#ffd54f') + star(84, 62, 5, '#fff59d') + E(100, 74, 62, 11, '#4527a0'));
item('hut', 'pirat', 'Piratenhut', 40, P('M34 78 Q56 30 100 34 Q144 30 166 78 Q100 62 34 78Z', '#263238') + C(100, 52, 8, '#fff', NS) + C(97, 51, 2, OL, NS) + C(103, 51, 2, OL, NS) + L('M88 62 L112 70 M112 62 L88 70', '#fff', 3));
item('hut', 'skihelm', 'Skihelm', 40, P('M44 102 Q44 34 100 34 Q156 34 156 102 L140 102 Q138 72 100 70 Q62 72 60 102Z', '#ff7043') + L('M100 36 V68', '#fff', 7));
item('hut', 'feuerwehr', 'Feuerwehrhelm', 45, P('M48 82 Q48 30 100 30 Q152 30 152 82Z', '#d32f2f') + R(40, 76, 120, 10, '#b71c1c', 5) + P('M94 24 Q100 14 106 24 L106 64 L94 64Z', '#ffd54f') + C(100, 58, 9, '#ffd54f') + star(100, 58, 5, '#e53935', NS));
item('hut', 'wikinger', 'Wikingerhelm', 50, P('M52 62 Q18 52 24 18 Q36 44 60 46Z', '#fff8e1') + P('M148 62 Q182 52 176 18 Q164 44 140 46Z', '#fff8e1') + P('M50 82 Q50 32 100 32 Q150 32 150 82Z', '#9e9e9e') + R(48, 72, 104, 12, '#8d6e63', 4) + L('M100 34 V72', '#757575', 5) + C(64, 78, 2.5, '#ffd54f', NS) + C(100, 78, 2.5, '#ffd54f', NS) + C(136, 78, 2.5, '#ffd54f', NS));
item('hut', 'krone', 'Goldkrone', 60, P('M56 76 L52 32 L76 54 L100 22 L124 54 L148 32 L144 76Z', '#ffd54f') + C(100, 62, 6, '#e53935') + C(76, 66, 5, '#42a5f5') + C(124, 66, 5, '#66bb6a') + C(52, 32, 5, '#ffd54f') + C(100, 22, 5, '#ffd54f') + C(148, 32, 5, '#ffd54f'));
item('hut', 'kipferl', 'Kipferl-Krone', 70, kipferl(68, 46, -22) + kipferl(132, 46, 22) + kipferl(100, 36, 0) + R(54, 58, 92, 20, '#ffd54f', 6) + C(78, 68, 4, '#e53935') + C(100, 68, 4, '#42a5f5') + C(122, 68, 4, '#e53935'), { at: 1, desc: 'Eine Krone aus echten Butterkipferln!' });
item('hut', 'krampus', 'Krampus-Hörner', 35, P('M68 62 Q42 52 44 24 Q50 6 64 12 Q54 24 60 36 Q68 46 82 52Z', '#5d4037') + P('M132 62 Q158 52 156 24 Q150 6 136 12 Q146 24 140 36 Q132 46 118 52Z', '#5d4037') + L('M52 32 l8 2 M56 44 l8 -2 M148 32 l-8 2 M144 44 l-8 -2', '#3e2723', 2), { at: 1 });
item('hut', 'foerster', 'Försterhut', 35, P('M128 62 Q150 22 178 10 Q162 38 134 64Z', '#eceff1') + L('M131 62 Q152 32 175 13', '#9fa8da', 2) + E(100, 74, 72, 13, '#556b2f') + P('M62 74 Q66 32 100 32 Q134 32 138 74Z', '#6b8e23') + R(62, 60, 76, 10, '#3e2723', 0), { at: 1 });
item('hut', 'storch', 'Storchennest', 30, E(100, 52, 44, 12, '#6d4c41') + E(86, 44, 8, 10, '#fff') + E(102, 40, 8, 10, '#e3f2fd') + E(117, 45, 7, 9, '#fff') + P('M54 50 Q100 78 146 50 Q150 66 100 74 Q50 66 54 50Z', '#8d6e63') + L('M64 60 L80 66 M92 70 L110 66 M122 66 L138 58', '#5d4037', 2), { at: 1, reise: 0, desc: 'Im Burgenland brüten die Störche auf den Dächern.' });
item('hut', 'kuerbis', 'Kürbis-Hut', 35, R(96, 18, 8, 16, '#6d4c41', 2) + P('M104 26 Q122 12 132 24 Q118 32 104 30Z', '#66bb6a') + E(100, 58, 48, 28, '#fb8c00') + L('M82 34 Q74 58 84 84 M118 34 Q126 58 116 84 M100 30 V86', '#e65100', 2.5), { at: 1, reise: 1, desc: 'Aus der Steiermark, dem Land der Kürbisse.' });
item('hut', 'tiroler', 'Tiroler Hut', 45, E(100, 72, 70, 12, '#4e7d3a') + P('M64 72 Q62 34 100 26 Q138 34 136 72Z', '#5f9446') + R(64, 58, 72, 9, '#c62828', 0) + P('M128 60 Q120 32 130 12 Q134 32 138 16 Q144 34 144 14 Q156 36 146 60Z', '#4a3a2e') + C(136, 62, 5, '#ffd54f') + edelweiss(80, 50, 1.2), { at: 1, reise: 3, desc: 'Mit echtem Gamsbart, wie in Tirol.' });
item('hut', 'kaese', 'Käse-Hut', 45, P('M52 76 L148 76 L148 38Z', '#ffd54f') + P('M148 38 L148 76 L156 70 L156 34Z', '#f9c02e') + C(118, 64, 6, '#f2a900', NS) + C(136, 52, 4, '#f2a900', NS) + C(96, 70, 4, '#f2a900', NS) + C(140, 68, 3, '#f2a900', NS), { at: 1, reise: 4, desc: 'Vorarlberger Bergkäse zum Aufsetzen.' });
item('hut', 'mozart', 'Mozart-Perücke', 60, P('M42 108 Q38 40 100 38 Q162 40 158 108 L146 108 Q140 68 100 66 Q60 68 54 108Z', '#f5f5f5') + E(100, 46, 34, 11, '#fafafa') + C(44, 92, 10, '#fafafa') + C(44, 112, 10, '#fafafa') + C(156, 92, 10, '#fafafa') + C(156, 112, 10, '#fafafa') + L('M76 46 Q100 40 124 46', '#ddd', 2), { at: 1, reise: 5, desc: 'In Salzburg wurde Mozart geboren.' });
item('hut', 'kapitaen', 'Kapitänsmütze', 40, E(100, 54, 54, 18, '#fff') + R(56, 56, 88, 18, '#1a237e', 4) + P('M62 74 Q100 90 138 74 L138 80 Q100 98 62 80Z', '#212121') + L('M100 58 v12 M94 66 q6 6 12 0 M96 60 h8', '#ffd54f', 2.5), { at: 1, reise: 6, desc: 'Für eine Schifffahrt auf der Donau.' });
item('hut', 'ritterhelm', 'Ritterhelm', 55, P('M100 36 Q96 8 122 -2 Q112 14 120 22 Q104 18 106 36Z', '#e53935') + P('M44 106 Q44 34 100 34 Q156 34 156 106 L140 106 L140 82 L60 82 L60 106Z', '#b0bec5') + L('M100 36 V82', '#78909c', 4) + C(52, 96, 2.5, OL, NS) + C(148, 96, 2.5, OL, NS), { at: 1, reise: 7, desc: 'Niederösterreich hat viele Burgen.' });
item('hut', 'sacher', 'Sachertorten-Hut', 80, R(58, 36, 84, 40, '#5d3a22', 6) + E(100, 37, 42, 10, '#4a2c18') + P('M66 42 Q70 56 74 42 M90 44 Q94 60 98 44 M118 44 Q122 54 126 42', '#4a2c18', NS) + C(100, 58, 9, '#3e2414') + C(100, 58, 6, 'none', 'stroke="#ffd54f" stroke-width="1.5"') + C(124, 24, 10, '#fff') + C(118, 30, 8, '#fff') + C(130, 30, 7, '#fff'), { at: 1, reise: 8, desc: 'Mit Schlagobers! Die Sachertorte kommt aus Wien.' });
item('hut', 'raumhelm', 'Raumhelm', 70, C(100, 100, 68, 'rgba(179,229,252,.35)', 'stroke="#90a4ae" stroke-width="5"') + L('M58 70 Q72 46 98 40', '#fff', 6) + L('M100 32 V14', '#90a4ae', 3) + C(100, 12, 5, '#e53935'), { badge: 'all4' });

/* ---------- Gesicht ---------- */
const glasses = (l, r, col = OL) => l + r + L('M96 100 Q100 95 104 100', col, 4) + L('M64 98 L48 92 M136 98 L152 92', col, 3);
item('gesicht', 'lesebrille', 'Lesebrille', 12, glasses(C(80, 100, 16, 'rgba(255,255,255,.25)', 'stroke="#8d5524" stroke-width="4"'), C(120, 100, 16, 'rgba(255,255,255,.25)', 'stroke="#8d5524" stroke-width="4"'), '#8d5524'));
item('gesicht', 'sonnenbrille', 'Sonnenbrille', 15, glasses(R(62, 89, 34, 22, '#263238', 9), R(104, 89, 34, 22, '#263238', 9)) + L('M68 95 l8 -2 M110 95 l8 -2', '#90a4ae', 2.5));
item('gesicht', 'herzbrille', 'Herzbrille', 22, glasses(heart(80, 102, 17, '#ff4f81'), heart(120, 102, 17, '#ff4f81')));
item('gesicht', 'sternbrille', 'Sternbrille', 25, glasses(star(80, 100, 20, '#ffd54f'), star(120, 100, 20, '#ffd54f')));
item('gesicht', 'clownnase', 'Clownnase', 10, C(100, 117, 10, '#f44336') + C(97, 113, 3, '#fff', NS));
item('gesicht', 'schnurrbart', 'Schnurrbart', 18, P('M100 122 Q88 112 76 118 Q70 126 58 120 Q64 134 82 130 Q94 128 100 124 Q106 128 118 130 Q136 134 142 120 Q130 126 124 118 Q112 112 100 122Z', '#4e342e'));
item('gesicht', 'monokel', 'Monokel', 22, C(120, 100, 16, 'rgba(255,255,255,.2)', 'stroke="#ffb300" stroke-width="4"') + L('M134 108 Q142 140 128 162', '#ffb300', 2));
item('gesicht', 'augenklappe', 'Augenklappe', 15, L('M64 90 L46 76 M94 92 L152 74', OL, 3) + E(80, 100, 15, 13, OL));
item('gesicht', 'maske', 'Faschingsmaske', 30, ctx => P('M54 98 Q58 80 80 84 Q100 90 120 84 Q142 80 146 98 Q146 118 124 116 Q110 114 100 106 Q90 114 76 116 Q54 118 54 98Z', '#8e24aa') + ctx.eyes +
  P('M140 86 Q150 56 170 50 Q158 70 146 90Z', '#ff4081') + P('M144 88 Q164 68 182 70 Q166 82 148 94Z', '#ffd54f') + C(100, 92, 3, '#ffd54f', NS) + C(64, 100, 2.5, '#ffd54f', NS) + C(136, 100, 2.5, '#ffd54f', NS), { at: 1, desc: 'Für den Fasching.' });
item('gesicht', 'taucher', 'Taucherbrille', 30, L('M60 100 L44 98 M140 100 L156 98', '#0277bd', 6) + R(60, 86, 80, 30, 'rgba(128,222,234,.55)', 14, 'stroke="#0277bd" stroke-width="5"') + L('M154 104 V64 Q154 52 166 52', '#ff7043', 7), { at: 1, reise: 2, desc: 'Zum Tauchen im Wörthersee in Kärnten.' });
item('gesicht', 'skibrille', 'Skibrille', 30, R(42, 92, 116, 10, '#7e57c2', 5) + R(62, 85, 76, 30, '#ffb300', 14) + L('M70 93 l14 -4 M74 101 l10 -3', '#fff', 3), { at: 1, reise: 3 });

/* ---------- Hals ---------- */
const scarf = (a, b, end = true) => P('M54 146 Q100 170 146 146 L148 160 Q100 184 52 160Z', a) + P('M54 151 Q100 174 146 151 L147 156 Q100 179 53 156Z', b, NS) +
  (end ? R(112, 162, 20, 40, a, 3) + R(112, 176, 20, 8, b, 0, NS) + L('M114 202 v6 M120 202 v6 M126 202 v6 M131 202 v6', a, 3) : '');
item('hals', 'mascherl', 'Mascherl', 10, P('M100 156 L80 144 L80 168Z', '#e53935') + P('M100 156 L120 144 L120 168Z', '#e53935') + C(100, 156, 6, '#c62828'), { desc: 'In Österreich sagt man Mascherl zur Fliege.' });
item('hals', 'krawatte', 'Krawatte', 12, P('M93 152 L107 152 L111 164 L105 198 L100 204 L95 198 L89 164Z', '#1e88e5') + L('M92 172 l14 -6 M93 186 l12 -6', '#90caf9', 3));
item('hals', 'schneeschal', 'Schneemann-Schal', 20, scarf('#26a69a', '#ffeb3b'));
item('hals', 'perlen', 'Perlenkette', 25, arcPoints(100, 122, 44, 40, 140, 11).map(([x, y]) => C(x, y, 5, '#fff', 'stroke="#b0a0c0" stroke-width="1.5"')).join(''));
item('hals', 'blumenkette', 'Blumenkette', 25, arcPoints(100, 122, 44, 35, 145, 7).map(([x, y], i) => flower(x, y, 9, ['#ff80ab', '#ffd180', '#b388ff'][i % 3])).join(''));
item('hals', 'rwr', 'Rot-Weiß-Rot-Schal', 25, scarf('#e53935', '#fff'), { at: 1 });
item('hals', 'halstuch', 'Trachten-Halstuch', 20, P('M58 148 Q100 166 142 148 L100 192Z', '#d32f2f') + C(88, 162, 2.5, '#fff', NS) + C(100, 172, 2.5, '#fff', NS) + C(112, 162, 2.5, '#fff', NS) + C(100, 158, 2.5, '#fff', NS), { at: 1 });
item('hals', 'lebkuchen', 'Lebkuchenherz', 40, L('M70 150 Q100 172 130 150', '#e53935', 3) + heart(100, 186, 26, '#a0522d') + heart(100, 186, 21, 'none', 'stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3"') +
  T(100, 182, 9, '#fff', 'LESE') + T(100, 193, 9, '#fff', 'STAR') + flower(84, 168, 5, '#ff80ab') + flower(116, 168, 5, '#80d8ff'), { at: 1, desc: 'Wie vom Kirtag!' });
item('hals', 'kuhglocke', 'Kuhglocke', 35, P('M56 146 Q100 168 144 146 L144 155 Q100 177 56 155Z', '#e53935') + edelweiss(76, 156, 0.8) + edelweiss(124, 156, 0.8) + P('M88 166 L112 166 L118 196 L82 196Z', '#ffc107') + C(100, 198, 4, '#8d6e63'), { at: 1, reise: 4, desc: 'Wie bei den Kühen auf der Alm in Vorarlberg.' });
item('hals', 'medaille', 'Goldmedaille', 30, L('M80 148 L100 184 L120 148', '#1e88e5', 6) + C(100, 190, 13, '#ffd54f') + star(100, 190, 7, '#ffb300', NS), { badge: 'perfect' });

/* ---------- Gewand (clip = wird an den Körper angepasst) ---------- */
const full = col => R(30, 136, 140, 100, col, 0, NS);
item('gewand', 'tshirt', 'Gelbes T-Shirt', 10, '', { clip: full('#ffd54f') + L('M84 146 Q100 158 116 146', '#f9a825', 3), arme: '#ffd54f' });
item('gewand', 'streifen', 'Ringelshirt', 15, '', { clip: full('#fff') + [150, 166, 182, 198, 214].map(y => R(30, y, 140, 7, '#1e88e5', 0, NS)).join(''), arme: '#1e88e5' });
item('gewand', 'pyjama', 'Pyjama', 18, '', { clip: full('#90caf9') + star(78, 170, 6, '#fff59d', NS) + star(118, 196, 6, '#fff59d', NS) + P('M110 158 a8 8 0 1 0 8 12 a6 6 0 1 1 -8 -12Z', '#fff59d', NS) + P('M76 200 a8 8 0 1 0 8 12 a6 6 0 1 1 -8 -12Z', '#fff59d', NS), arme: '#90caf9' });
item('gewand', 'regenmantel', 'Regenmantel', 22, '', { clip: full('#fdd835') + L('M100 146 V226', '#f9a825', 3) + C(92, 172, 3.5, OL, NS) + C(92, 196, 3.5, OL, NS) + P('M70 144 L100 160 L130 144 L130 150 L100 168 L70 150Z', '#f9a825', NS), arme: '#fdd835' });
item('gewand', 'kochjacke', 'Kochjacke', 22, '', { clip: full('#fff') + [168, 186, 204].map(y => C(88, y, 3.5, '#9e9e9e', NS) + C(112, y, 3.5, '#9e9e9e', NS)).join(''), arme: '#fff' });
item('gewand', 'weihnachtspulli', 'Weihnachtspulli', 28, '', { clip: full('#2e7d32') + P('M100 156 L116 184 L84 184Z', '#a5d6a7', NS) + P('M100 170 L120 202 L80 202Z', '#a5d6a7', NS) + R(96, 202, 8, 8, '#8d6e63', 0, NS) + star(100, 156, 5, '#ffd54f', NS) + R(30, 214, 140, 12, '#e53935', 0, NS) + C(72, 170, 2.5, '#fff', NS) + C(130, 180, 2.5, '#fff', NS) + C(124, 160, 2.5, '#fff', NS), arme: '#2e7d32' });
item('gewand', 'fussball', 'Fußballdress', 30, '', { clip: full('#e53935') + R(30, 178, 140, 14, '#fff', 0, NS) + T(100, 216, 20, '#fff', '10'), arme: '#e53935' });
item('gewand', 'feuerwehrjacke', 'Feuerwehrjacke', 35, '', { clip: full('#283593') + R(30, 190, 140, 8, '#ffeb3b', 0, NS) + R(30, 204, 140, 6, '#cfd8dc', 0, NS) + L('M100 146 V226', '#1a237e', 3), arme: '#283593' });
item('gewand', 'marienkaefer', 'Marienkäfer-Kostüm', 35, '', { clip: full('#e53935') + L('M100 146 V226', OL, 3) + C(80, 168, 7, OL, NS) + C(122, 172, 7, OL, NS) + C(76, 202, 6, OL, NS) + C(124, 206, 7, OL, NS), arme: OL });
item('gewand', 'clown', 'Clown-Kostüm', 35, arcPoints(100, 120, 40, 40, 140, 7).map(([x, y], i) => C(x, y, 9, ['#ff7043', '#ffd54f', '#4fc3f7'][i % 3])).join(''),
  { clip: full('#fff') + C(80, 174, 6, '#e53935', NS) + C(118, 186, 6, '#1e88e5', NS) + C(90, 206, 6, '#43a047', NS) + C(124, 212, 6, '#ffb300', NS) + C(70, 196, 5, '#8e24aa', NS), arme: '#ff7043', desc: 'Für den Fasching.' });
item('gewand', 'skianzug', 'Skianzug', 40, '', { clip: full('#29b6f6') + L('M30 206 L170 164', '#fff', 9) + L('M30 222 L170 180', '#ff7043', 9) + L('M100 146 V226', '#0277bd', 3), arme: '#29b6f6', reise: 3 });
item('gewand', 'superheld', 'Lese-Held-Anzug', 45, '', { clip: full('#1e88e5') + R(30, 198, 140, 9, '#ffd54f', 0, NS) + P('M100 158 L120 174 L100 192 L80 174Z', '#ffd54f') + T(100, 182, 17, '#e53935', 'L'), arme: '#1e88e5' });
item('gewand', 'schwimmreifen', 'Schwimmreifen', 30, E(100, 206, 56, 15, '#ff7043') + E(100, 206, 56, 15, 'none', 'stroke="#fff" stroke-width="8" stroke-dasharray="16 16"') + E(100, 206, 56, 15, 'none'), { at: 1, reise: 2, desc: 'Für den Badesee in Kärnten.' });
item('gewand', 'lederhose', 'Lederhose', 55, '', {
  clip: full('#fff') + L('M30 150 h140 M30 162 h140 M30 174 h140 M30 186 h140 M64 136 v60 M76 136 v60 M124 136 v60 M136 136 v60', '#ef9a9a', 3) +
    R(30, 190, 140, 46, '#8d6e63', 0, NS) + L('M100 196 v30 M40 196 h120', '#6d4c41', 2) + R(78, 136, 9, 58, '#6d4c41', 0, NS) + R(113, 136, 9, 58, '#6d4c41', 0, NS) + R(78, 166, 44, 12, '#6d4c41', 0, NS) + edelweiss(100, 172, 0.7) +
    C(82, 194, 2.5, '#d7ccc8', NS) + C(118, 194, 2.5, '#d7ccc8', NS),
  arme: '#fff', at: 1, desc: 'Mit Hosenträgern und Edelweiß.'
});
item('gewand', 'dirndl', 'Dirndl', 55, P('M58 194 Q40 226 46 230 L154 230 Q160 226 142 194Z', '#c62828') + C(66, 216, 2.5, '#fff', NS) + C(140, 214, 2.5, '#fff', NS) + C(58, 226, 2.5, '#fff', NS) + C(146, 226, 2.5, '#fff', NS) +
  P('M80 194 L74 228 L126 228 L120 194Z', '#90caf9') + P('M120 196 L132 188 L134 202Z', '#90caf9') + P('M120 196 L132 206 L126 214Z', '#90caf9'), {
  clip: full('#fff') + P('M30 164 L170 164 L170 236 L30 236Z', '#2e7d32', NS) + L('M92 168 L108 176 L92 184 L108 192', '#ffd54f', 2.5) + L('M70 164 Q100 176 130 164', '#ffd54f', 3),
  arme: '#fff', at: 1, desc: 'Mit Schürze. Die Masche ist rechts gebunden.'
});
item('gewand', 'frack', 'Frack für den Opernball', 55, '', {
  b: P('M72 200 L64 244 L92 228Z', '#263238') + P('M128 200 L136 244 L108 228Z', '#263238'),
  clip: full('#263238') + P('M86 140 L114 140 L108 236 L92 236Z', '#fff', NS) + P('M86 146 L100 180 L78 196Z', '#37474f', NS) + P('M114 146 L100 180 L122 196Z', '#37474f', NS) + C(100, 194, 2.5, OL, NS) + C(100, 208, 2.5, OL, NS),
  arme: '#263238', at: 1, reise: 8, desc: 'Für den Wiener Opernball.'
});
item('gewand', 'ballkleid', 'Ballkleid', 55, P('M60 192 Q28 232 38 236 L162 236 Q172 232 140 192Z', '#f48fb1') + L('M50 216 Q100 226 150 216 M44 230 Q100 240 156 230', '#f06292', 2.5) + star(64, 224, 4, '#fff', NS) + star(132, 212, 4, '#fff', NS) + star(98, 230, 4, '#fff', NS), {
  clip: full('#f48fb1') + L('M30 192 h140', '#f06292', 6) + flower(124, 192, 7, '#fff'), at: 1, reise: 8, desc: 'Für den Wiener Opernball.'
});
item('gewand', 'ruestung', 'Ritterrüstung', 60, '', { clip: full('#b0bec5') + L('M30 172 Q100 186 170 172 M30 196 Q100 210 170 196', '#78909c', 3) + P('M100 150 L114 160 L114 180 L100 190 L86 180 L86 160Z', '#e53935') + L('M100 156 V184 M90 168 H110', '#ffd54f', 3), arme: '#90a4ae', at: 1, reise: 7, desc: 'Für die Burgen in Niederösterreich.' });
item('gewand', 'astronaut', 'Raumanzug', 60, '', { clip: full('#f5f5f5') + R(84, 166, 32, 22, '#90a4ae', 4) + C(92, 177, 3, '#e53935', NS) + C(100, 177, 3, '#ffeb3b', NS) + C(108, 177, 3, '#43a047', NS) + R(30, 200, 140, 7, '#90a4ae', 0, NS), arme: '#eeeeee', badge: 'all4' });

/* ---------- Rücken ---------- */
const cape = (col, extra = '') => P('M66 150 Q40 200 28 240 L172 240 Q160 200 134 150Z', col) + extra;
const clasp = col => C(72, 152, 5, col) + C(128, 152, 5, col);
item('ruecken', 'schultasche', 'Schulrucksack', 15, L('M74 150 Q68 180 72 202 M126 150 Q132 180 128 202', '#bf360c', 6), { b: R(46, 146, 108, 74, '#ff7043', 18) + R(46, 170, 108, 10, '#ffab91', 0) });
item('ruecken', 'umhang', 'Superhelden-Umhang', 25, clasp('#ffd54f'), { b: cape('#e53935') });
item('ruecken', 'sternumhang', 'Sternen-Umhang', 40, clasp('#ffd54f'), { b: cape('#283593', star(46, 220, 7, '#ffd54f', NS) + star(154, 214, 6, '#ffd54f', NS) + star(40, 196, 4, '#fff59d', NS) + star(162, 230, 4, '#fff59d', NS)) });
item('ruecken', 'feen', 'Feenflügel', 40, '', { b: G('rotate(-30 52 150)', E(52, 150, 22, 40, 'rgba(178,235,242,.8)')) + G('rotate(30 148 150)', E(148, 150, 22, 40, 'rgba(178,235,242,.8)')) + G('rotate(30 56 196)', E(56, 196, 14, 24, 'rgba(225,190,231,.9)')) + G('rotate(-30 144 196)', E(144, 196, 14, 24, 'rgba(225,190,231,.9)')) });
const wing = 'M66 170 Q20 150 10 110 Q28 118 32 112 Q30 134 48 134 Q40 150 66 156Z';
item('ruecken', 'engel', 'Engelsflügel', 45, '', { b: P(wing, '#fff') + mirror(P(wing, '#fff')) });
item('ruecken', 'schmetterling', 'Schmetterlingsflügel', 45, '', { b: E(40, 150, 30, 26, '#ff9800') + E(160, 150, 30, 26, '#ff9800') + E(46, 196, 20, 18, '#9c27b0') + E(154, 196, 20, 18, '#9c27b0') + C(34, 146, 8, '#fff59d', NS) + C(166, 146, 8, '#fff59d', NS) });
item('ruecken', 'drachenfluegel', 'Drachenflügel', 45, '', { b: P('M62 170 L10 122 L20 148 L2 158 L26 170 L14 192 L60 188Z', '#8e24aa') + mirror(P('M62 170 L10 122 L20 148 L2 158 L26 170 L14 192 L60 188Z', '#8e24aa')) });
const rocket = x => R(x, 148, 22, 52, '#b0bec5', 9) + P('M' + x + ' 158 L' + (x + 11) + ' 132 L' + (x + 22) + ' 158Z', '#e53935') + P('M' + (x + 3) + ' 200 L' + (x + 11) + ' 230 L' + (x + 19) + ' 200Z', '#ff9800') + P('M' + (x + 7) + ' 200 L' + (x + 11) + ' 216 L' + (x + 15) + ' 200Z', '#ffeb3b', NS);
item('ruecken', 'jetpack', 'Raketen-Rucksack', 65, '', { b: rocket(32) + rocket(146) });
item('ruecken', 'goldumhang', 'Goldener Lese-Umhang', 50, clasp('#fff'), { b: cape('#ffc107', star(44, 214, 7, '#fff', NS) + star(156, 220, 6, '#fff', NS) + star(52, 186, 4, '#fff', NS)), badge: 'perfect5', desc: 'Nur für echte Superleser!' });

/* ---------- Schuhe ---------- */
const both = fn => fn(80) + fn(120);
item('schuhe', 'turnschuhe', 'Turnschuhe', 10, both(x => E(x, 229, 18, 10, '#fff') + L('M' + (x - 16) + ' 233 h32', '#e53935', 3) + L('M' + (x - 6) + ' 222 l8 7', '#1e88e5', 3)));
item('schuhe', 'gummistiefel', 'Gummistiefel', 18, both(x => R(x - 14, 206, 28, 26, '#fdd835', 6) + E(x, 232, 18, 7, '#fdd835')));
item('schuhe', 'patschen', 'Hasen-Patschen', 20, both(x => E(x - 5, 216, 4, 10, '#f8bbd0') + E(x + 5, 216, 4, 10, '#f8bbd0') + E(x, 229, 19, 10, '#f8bbd0') + C(x - 5, 227, 1.8, OL, NS) + C(x + 5, 227, 1.8, OL, NS) + C(x, 231, 2, '#ff4081', NS)), { at: 1, desc: 'In Österreich sagt man Patschen zu Hausschuhen.' });
item('schuhe', 'ballett', 'Ballettschuhe', 20, both(x => L('M' + (x - 8) + ' 228 L' + (x + 6) + ' 206 M' + (x + 8) + ' 228 L' + (x - 6) + ' 206', '#f48fb1', 2.5) + E(x, 230, 15, 9, '#f8bbd0')));
item('schuhe', 'rollschuhe', 'Rollschuhe', 28, both(x => E(x, 224, 17, 11, '#ec407a') + L('M' + (x - 6) + ' 218 h12', '#fff', 2) + C(x - 9, 237, 4.5, '#ffd54f') + C(x + 9, 237, 4.5, '#ffd54f')));
item('schuhe', 'clownschuhe', 'Clownschuhe', 22, E(72, 230, 26, 11, '#e53935') + C(64, 224, 4, '#ffd54f') + E(128, 230, 26, 11, '#e53935') + C(136, 224, 4, '#ffd54f'));
item('schuhe', 'flossen', 'Schwimmflossen', 22, both(x => P('M' + (x - 12) + ' 224 L' + (x - 22) + ' 244 L' + (x + 22) + ' 244 L' + (x + 12) + ' 224Z', '#26a69a')));
item('schuhe', 'haferl', 'Haferlschuhe', 30, both(x => R(x - 12, 206, 24, 18, '#fafafa', 4) + L('M' + (x - 6) + ' 208 v14 M' + x + ' 208 v14 M' + (x + 6) + ' 208 v14', '#ddd', 2) + E(x, 229, 18, 10, '#6d4c41') + L('M' + (x - 10) + ' 223 l14 4 M' + (x - 10) + ' 227 l14 4', '#d7ccc8', 2)), { at: 1, desc: 'Echte Trachtenschuhe mit Wollstutzen.' });
item('schuhe', 'ski', 'Ski', 40, R(30, 232, 84, 7, '#e53935', 3) + R(86, 236, 84, 7, '#1e88e5', 3) + E(78, 226, 16, 10, '#ff7043') + E(122, 230, 16, 10, '#ff7043'), { at: 1, reise: 3, desc: 'Für die Berge in Tirol.' });
item('schuhe', 'goldschuhe', 'Goldschuhe', 40, both(x => E(x, 229, 18, 10, '#ffd54f') + star(x + 4, 225, 3.5, '#fff', NS)), { badge: 'streak8' });

/* ---------- In der Hand ---------- */
item('hand', 'buch', 'Lesebuch', 8, P('M126 190 L150 198 L174 190 L174 216 L150 224 L126 216Z', '#fff') + L('M150 198 V224') + L('M132 198 l12 4 M132 205 l12 4 M156 202 l12 -4 M156 209 l12 -4', '#9e9e9e', 2) + L('M126 216 L150 224 L174 216', '#1e88e5', 4));
item('hand', 'schneeball', 'Schneeball', 8, C(160, 196, 13, '#fff') + C(156, 192, 3, '#e3f2fd', NS) + C(164, 200, 2, '#e3f2fd', NS));
item('hand', 'lupe', 'Lupe', 12, L('M150 206 L164 186', '#5d4037', 7) + C(172, 172, 15, 'rgba(179,229,252,.5)', 'stroke="#455a64" stroke-width="4"') + L('M164 166 Q168 160 176 160', '#fff', 3));
item('hand', 'ballon', 'Luftballon', 12, L('M150 202 Q162 160 172 134', OL, 1.5) + E(174, 110, 19, 23, '#ef5350') + P('M170 132 L178 132 L174 138Z', '#ef5350') + L('M164 100 Q166 92 172 90', '#fff', 3));
item('hand', 'blume', 'Sonnenblume', 12, L('M150 210 V146', '#43a047', 4) + P('M150 180 Q164 170 170 178 Q160 186 150 184Z', '#66bb6a') + arcPoints(150, 134, 13, 0, 330, 12).map(([x, y]) => C(x, y, 6, '#ffd54f', 'stroke="' + OL + '" stroke-width="1.5"')).join('') + C(150, 134, 9, '#6d4c41'));
item('hand', 'stanitzel', 'Eis-Stanitzel', 18, C(143, 178, 10, '#f8bbd0') + C(157, 178, 10, '#a1887f') + C(150, 166, 10, '#fff59d') + P('M138 184 L162 184 L150 222Z', '#e0a96d') + L('M144 192 L156 200 M156 190 L146 206', '#b07a45', 2), { at: 1, desc: 'In Österreich heißt die Eistüte Stanitzel.' });
item('hand', 'zauberstab', 'Zauberstab', 22, L('M146 206 L174 152', '#5d4037', 5) + star(176, 146, 12, '#ffd54f') + C(160, 136, 2.5, '#ffd54f', NS) + C(190, 160, 2, '#ffd54f', NS) + C(186, 130, 2, '#fff59d', NS));
item('hand', 'schirm', 'Regenschirm', 22, L('M150 214 V138', '#5d4037', 3) + L('M150 214 q0 8 -8 6', '#5d4037', 3) + P('M108 140 Q150 92 192 140 Q182 132 171 140 Q160 132 150 140 Q140 132 129 140 Q118 132 108 140Z', '#7e57c2'));
item('hand', 'zuckerwatte', 'Zuckerwatte', 22, L('M150 212 V170', '#fff', 5) + C(146, 156, 13, '#f8bbd0') + C(160, 150, 12, '#f8bbd0') + C(152, 140, 12, '#f8bbd0') + C(141, 146, 9, '#f8bbd0'), { desc: 'Wie im Wiener Prater.' });
item('hand', 'laterne', 'Laterne', 22, L('M148 208 L170 146', '#5d4037', 3) + L('M170 146 V158', OL, 2) + C(170, 178, 24, 'rgba(255,235,59,.35)', NS) + R(160, 158, 20, 6, '#5d4037', 2) + E(170, 178, 15, 17, '#ffb74d') + R(160, 192, 20, 6, '#5d4037', 2) + C(170, 178, 5, '#fff59d', NS), { desc: 'Für das Martinsfest.' });
item('hand', 'schwert', 'Holzschwert', 22, G('rotate(30 152 200)', R(147, 136, 10, 58, '#d7a15c', 3) + R(138, 190, 28, 7, '#8d6e63', 3) + R(149, 197, 6, 16, '#6d4c41', 2)));
item('hand', 'fahne', 'Österreich-Fahne', 20, L('M150 216 V122', '#8d6e63', 4) + R(152, 124, 42, 11, '#e53935', 0) + R(152, 135, 42, 11, '#fff', 0) + R(152, 146, 42, 11, '#e53935', 0), { at: 1 });
item('hand', 'leberkas', 'Leberkässemmel', 28, E(158, 202, 24, 9, '#d7a15c') + P('M134 198 Q158 208 182 198 L182 203 Q158 212 134 203Z', '#f48fb1') + P('M134 197 Q158 170 182 197Z', '#e0a96d') + L('M150 182 l4 4 M162 180 l4 4', '#a87436', 2), { at: 1, desc: 'Die beliebteste Jause!' });
item('hand', 'gitarre', 'Gitarre', 35, G('rotate(24 160 190)', R(156, 128, 8, 44, '#5d4037', 2) + R(154, 120, 12, 12, '#3e2723', 3) + E(160, 186, 12, 13, '#ff8f00') + E(160, 206, 16, 16, '#ff8f00') + C(160, 194, 5, '#5d4037', NS)));
item('hand', 'mozartkugel', 'Mozartkugel', 30, P('M140 190 L130 182 L132 198Z', '#c0c0c0') + P('M180 190 L190 182 L188 198Z', '#c0c0c0') + C(160, 190, 18, '#c0c0c0') + C(160, 190, 11, '#e53935', NS) + C(160, 188, 6, '#ffd54f', NS), { at: 1, reise: 5, desc: 'Eine süße Kugel aus Salzburg.' });
item('hand', 'geige', 'Geige', 40, G('rotate(28 160 186)', R(157, 130, 6, 36, '#3e2723', 2) + P('M160 160 Q172 160 172 172 Q166 178 172 186 Q174 202 160 202 Q146 202 148 186 Q154 178 148 172 Q148 160 160 160Z', '#b9652a') + L('M155 174 q2 4 0 8 M165 174 q-2 4 0 8', OL, 1.5)) + L('M184 140 L136 214', '#8d6e63', 2.5), { at: 1, reise: 5, desc: 'Mozart spielte schon als Kind Geige.' });

/* ---------- Freunde ---------- */
item('freund', 'kaeferl', 'Marienkäfer', 12, C(16, 232, 7, OL) + E(32, 234, 15, 11, '#e53935') + L('M32 223 V245', OL, 2) + C(26, 230, 2.5, OL, NS) + C(38, 238, 2.5, OL, NS) + C(37, 229, 2, OL, NS));
item('freund', 'schnecke', 'Schnecke', 12, P('M8 242 Q30 244 52 240 Q48 232 40 234 L16 234 Q10 226 8 234Z', '#c5e1a5') + L('M12 230 l-3 -10 M16 230 l2 -10', OL, 2) + C(32, 224, 14, '#ffb74d') + L('M32 224 m-6 0 a6 6 0 1 1 6 6 a10 10 0 0 1 -10 -10', '#e65100', 2));
item('freund', 'kueken', 'Küken', 18, C(30, 228, 15, '#ffee58') + P('M14 228 L6 231 L14 234Z', '#ffa726') + C(23, 223, 2.5, OL, NS) + P('M32 228 Q42 226 40 236Z', '#fdd835') + L('M26 243 v4 M34 243 v4', '#ffa726', 2));
item('freund', 'schmetterlingf', 'Schmetterling', 18, E(18, 148, 10, 13, '#ba68c8') + E(38, 148, 10, 13, '#ba68c8') + E(20, 166, 7, 8, '#4fc3f7') + E(36, 166, 7, 8, '#4fc3f7') + E(28, 157, 3, 14, OL) + L('M27 143 l-5 -8 M29 143 l5 -8', OL, 1.5));
item('freund', 'maus', 'Lesemaus', 22, C(20, 214, 9, '#bdbdbd') + C(40, 214, 9, '#bdbdbd') + C(20, 214, 4, '#ffc6d6', NS) + C(40, 214, 4, '#ffc6d6', NS) + E(30, 230, 15, 14, '#bdbdbd') + C(25, 226, 2.2, OL, NS) + C(35, 226, 2.2, OL, NS) + C(30, 232, 2.5, '#ff8fab', NS) + L('M44 238 Q56 240 54 228', '#bdbdbd', 2.5));
item('freund', 'igelchen', 'Igelkind', 22, P('M10 240 L8 224 L16 228 L18 214 L26 222 L32 210 L36 222 L44 214 L44 228 L52 226 L50 240Z', '#7b5a44') + E(20, 234, 12, 9, '#f0cfa8') + C(10, 233, 3, OL, NS) + C(18, 230, 2, OL, NS));
item('freund', 'fisch', 'Goldfisch im Glas', 28, C(30, 220, 21, 'rgba(179,229,252,.6)', 'stroke="#64b5f6" stroke-width="3"') + L('M12 212 h36', '#64b5f6', 2) + E(30, 226, 9, 6, '#ff9800') + P('M38 226 L46 220 L46 232Z', '#ff9800') + C(26, 225, 1.5, OL, NS) + C(22, 208, 2, '#fff', NS));
item('freund', 'katzerl', 'Katzerl', 35, P('M14 220 L16 206 L24 214Z', '#ffb74d') + P('M40 220 L38 206 L30 214Z', '#ffb74d') + C(27, 222, 13, '#ffb74d') + E(28, 240, 15, 8, '#ffb74d') + C(22, 220, 2, OL, NS) + C(32, 220, 2, OL, NS) + P('M25 225 L29 225 L27 227Z', '#ff8fab', NS) + L('M42 240 Q52 236 50 226', '#ffb74d', 4), { at: 1, desc: 'In Österreich sagt man Katzerl.' });
item('freund', 'dackel', 'Dackel', 40, E(32, 230, 22, 10, '#8d4a2b') + L('M54 226 l6 -6', '#8d4a2b', 4) + R(16, 236, 6, 9, '#8d4a2b', 2) + R(42, 236, 6, 9, '#8d4a2b', 2) + C(12, 218, 10, '#8d4a2b') + E(4, 222, 6, 4, '#8d4a2b') + C(0, 221, 2.5, OL, NS) + E(16, 222, 4, 8, '#6d3a20') + C(10, 215, 2, OL, NS));
item('freund', 'lilli', 'Lilli die Leseeule', 30, P('M16 208 L14 196 L24 204Z', '#a57c5b') + P('M44 208 L46 196 L36 204Z', '#a57c5b') + E(30, 222, 18, 21, '#a57c5b') + C(23, 214, 7.5, '#f3e2c7') + C(37, 214, 7.5, '#f3e2c7') + C(23, 214, 3.5, OL, NS) + C(37, 214, 3.5, OL, NS) + P('M27 220 L33 220 L30 226Z', '#ffa726') + R(18, 230, 24, 12, '#1e88e5', 2) + L('M30 230 V242', '#fff', 1.5), { badge: 'r10', desc: 'Lilli kommt mit, wenn du 10 Runden gelesen hast.' });

/* ---------- Hintergrund ---------- */
const sky = col => R(0, 0, 200, 250, col, 0, NS);
item('bild', 'wiese', 'Blumenwiese', 10, sky('#bde9ff') + C(166, 38, 18, '#ffe082', NS) + P('M0 190 Q60 160 120 182 Q170 170 200 178 L200 250 L0 250Z', '#9ccc65', NS) + flower(30, 210, 5, '#fff') + flower(176, 206, 5, '#ff80ab') + flower(160, 236, 5, '#fff59d'));
item('bild', 'regenbogenbild', 'Regenbogen', 25, sky('#e1f5fe') + ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#7e57c2'].map((c, i) => '<path d="M-10 200 A110 110 0 0 1 210 200" fill="none" stroke="' + c + '" stroke-width="10" transform="translate(0 ' + (i * 10) + ')"/>').join('') + E(20, 200, 26, 14, '#fff', NS) + E(180, 200, 26, 14, '#fff', NS));
item('bild', 'wald', 'Wald', 20, sky('#dcedc8') + [[20, '#2e7d32'], [60, '#388e3c'], [150, '#2e7d32'], [186, '#43a047']].map(([x, c]) => R(x - 4, 150, 8, 40, '#6d4c41', 0, NS) + P('M' + (x - 26) + ' 160 L' + x + ' 40 L' + (x + 26) + ' 160Z', c, NS)).join('') + R(0, 190, 200, 60, '#8bc34a', 0, NS) + C(40, 214, 5, '#e53935', NS));
item('bild', 'klasse', 'Klassenzimmer', 20, sky('#fff3e0') + R(20, 18, 160, 82, '#2e7d32', 6, 'stroke="#8d6e63" stroke-width="5"') + T(100, 62, 26, '#fff', 'ABC') + L('M40 80 h50', '#fff', 2) + R(0, 206, 200, 44, '#bcaaa4', 0, NS));
item('bild', 'meer', 'Unterwasser', 30, sky('#4fc3f7') + R(0, 220, 200, 30, '#ffe082', 0, NS) + L('M20 250 Q10 220 20 200 Q30 180 20 160 M180 250 Q190 220 178 196', '#43a047', 6) + C(40, 60, 6, 'none', 'stroke="#fff" stroke-width="2"') + C(48, 40, 4, 'none', 'stroke="#fff" stroke-width="2"') + E(160, 60, 12, 7, '#ffb300', NS) + P('M170 60 L180 52 L180 68Z', '#ffb300', NS));
item('bild', 'weltall', 'Weltall', 35, sky('#1a1446') + [[20, 30], [60, 70], [170, 120], [30, 150], [180, 200], [120, 20], [10, 220]].map(([x, y]) => star(x, y, 4, '#fff59d', NS)).join('') + C(164, 48, 20, '#ff8a65', NS) + E(164, 48, 32, 7, 'none', 'stroke="#ffcc80" stroke-width="3"') + C(30, 96, 10, '#e0e0e0', NS));
item('bild', 'stephansdom', 'Stephansdom', 40, sky('#e3f2fd') + P('M20 250 L20 120 L34 40 L48 120 L48 250Z', '#a1887f', NS) + P('M48 250 L48 150 L200 150 L200 250Z', '#bcaaa4', NS) + P('M48 150 L124 90 L200 150Z', '#ffb300', NS) + L('M70 140 l12 -8 l12 8 M100 140 l12 -8 l12 8 M130 140 l12 -8 l12 8 M88 124 l12 -8 l12 8 M118 124 l12 -8 l12 8', '#2e7d32', 4), { at: 1 });
item('bild', 'neusiedlersee', 'Neusiedler See', 30, sky('#ffecb3') + C(150, 70, 22, '#ffb74d', NS) + R(0, 160, 200, 90, '#4fc3f7', 0, NS) + L('M10 250 V180 M18 250 V170 M26 250 V186 M176 250 V176 M186 250 V168 M194 250 V184', '#8d6e63', 3) + E(18, 176, 3, 8, '#6d4c41', NS) + E(186, 168, 3, 8, '#6d4c41', NS), { at: 1, reise: 0 });
item('bild', 'woerthersee', 'Wörthersee', 35, sky('#b3e5fc') + P('M0 150 Q50 100 100 140 Q150 100 200 140 L200 170 L0 170Z', '#81c784', NS) + R(0, 160, 200, 90, '#29b6f6', 0, NS) + P('M150 186 L176 186 L170 196 L156 196Z', '#fff', NS) + P('M163 184 L163 158 L176 184Z', '#ffeb3b', NS) + L('M20 200 q10 -6 20 0 M150 220 q10 -6 20 0', '#fff', 2), { at: 1, reise: 2 });
item('bild', 'alpen', 'Alpen', 30, sky('#b3e5fc') + P('M-10 200 L50 80 L100 170 L144 56 L210 200Z', '#90a4ae', NS) + P('M38 104 L50 80 L62 104 L56 100 L50 108 L44 100Z', '#fff', NS) + P('M130 86 L144 56 L158 86 L150 82 L144 92 L138 82Z', '#fff', NS) + R(0, 190, 200, 60, '#9ccc65', 0, NS), { at: 1, reise: 3 });
item('bild', 'piste', 'Skipiste', 30, sky('#e1f5fe') + P('M0 120 L200 200 L200 250 L0 250Z', '#fff', NS) + P('M-10 130 L30 40 L70 140Z', '#b0bec5', NS) + P('M170 190 L180 160 L190 190Z', '#2e7d32', NS) + P('M150 180 L160 150 L170 180Z', '#388e3c', NS) + L('M0 60 L200 20', '#5d4037', 2) + R(70, 44, 10, 14, '#e53935', 2, NS), { at: 1, reise: 3 });
item('bild', 'donau', 'Donauschiff', 35, sky('#e1f5fe') + P('M0 120 Q60 90 120 120 Q160 100 200 116 L200 160 L0 160Z', '#81c784', NS) + R(0, 150, 200, 100, '#4fc3f7', 0, NS) + R(130, 160, 60, 14, '#fff', 3, NS) + R(146, 150, 30, 10, '#e53935', 0, NS) + L('M10 200 q10 -6 20 0 M60 230 q10 -6 20 0', '#fff', 2), { at: 1, reise: 6 });
item('bild', 'burg', 'Burg', 40, sky('#e8eaf6') + R(10, 90, 50, 160, '#bcaaa4', 0, NS) + R(140, 70, 50, 180, '#bcaaa4', 0, NS) + R(10, 80, 12, 12, '#bcaaa4', 0, NS) + R(29, 80, 12, 12, '#bcaaa4', 0, NS) + R(48, 80, 12, 12, '#bcaaa4', 0, NS) + R(140, 60, 12, 12, '#bcaaa4', 0, NS) + R(159, 60, 12, 12, '#bcaaa4', 0, NS) + R(178, 60, 12, 12, '#bcaaa4', 0, NS) + L('M165 60 V30', '#5d4037', 2) + P('M165 30 L184 36 L165 42Z', '#e53935', NS) + R(0, 210, 200, 40, '#9ccc65', 0, NS), { at: 1, reise: 7 });
item('bild', 'advent', 'Christkindlmarkt', 45, sky('#283593') + R(0, 200, 200, 50, '#fff', 0, NS) + R(0, 160, 44, 44, '#8d6e63', 0, NS) + P('M-4 162 L22 140 L48 162Z', '#e53935', NS) + R(156, 160, 44, 44, '#8d6e63', 0, NS) + P('M152 162 L178 140 L204 162Z', '#e53935', NS) +
  L('M0 40 Q50 64 100 40 Q150 64 200 40', '#fff59d', 1.5) + [[20, 48, '#ff5252'], [50, 56, '#ffeb3b'], [80, 50, '#69f0ae'], [120, 50, '#ff5252'], [150, 56, '#ffeb3b'], [180, 48, '#69f0ae']].map(([x, y, c]) => C(x, y, 4, c, NS)).join('') +
  [[30, 100], [170, 90], [60, 130], [140, 120], [100, 20]].map(([x, y]) => C(x, y, 2.5, '#fff', NS)).join(''), { at: 1 });
item('bild', 'prater', 'Prater-Riesenrad', 50, sky('#ffe0b2') + L('M40 250 L100 100 L160 250', '#5d4037', 5) + C(100, 100, 76, 'none', 'stroke="#5d4037" stroke-width="4"') +
  arcPoints(100, 100, 76, 0, 330, 12).map(([x, y]) => L('M100 100 L' + x + ' ' + y, '#8d6e63', 1.5) + R(x - 7, y - 4, 14, 12, '#e53935', 3, 'stroke="' + OL + '" stroke-width="1.5"')).join(''), { at: 1, reise: 8, desc: 'Das Riesenrad steht im Wiener Prater.' });

/* ---------- Fellfarbe ---------- */
item('farbe', 'rosa', 'Rosa', 25, '', { col: '#f8a5c2' });
item('farbe', 'mint', 'Mintgrün', 25, '', { col: '#8ee5c3' });
item('farbe', 'himmel', 'Himmelblau', 25, '', { col: '#81d4fa' });
item('farbe', 'lila', 'Lila', 25, '', { col: '#b39ddb' });
item('farbe', 'schoko', 'Schoko', 25, '', { col: '#8d6e63' });
item('farbe', 'sternenstaub', 'Sternenstaub', 50, '', { grad: ['#5c6bc0', '#ab47bc', '#ec407a'] });
item('farbe', 'gold', 'Gold', 60, '', { grad: ['#fff176', '#ffca28', '#ffa000'], badge: 'r25', desc: 'Für echte Bücherwürmer.' });
item('farbe', 'regenbogen', 'Regenbogen', 80, '', { grad: ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'], badge: 'welten', desc: 'Wer in allen 6 Welten gelesen hat.' });

const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));

/* =========================================================
   Zeichnen
   ========================================================= */
let figurUid = 0;

/* fig = { art, an: { slot: itemId } }
   opts: vb (Ausschnitt), happy (lachen), probe ({slot: itemId} zum Anprobieren), only (nur diese Teile, für Vorschaubilder) */
function figurSVG(fig, opts = {}) {
  const A = ARTEN[fig && fig.art] || ARTEN.eule;
  const an = Object.assign({}, opts.only || (fig && fig.an) || {}, opts.probe || {});
  const it = slot => ITEM[an[slot]] && ITEM[an[slot]].slot === slot ? ITEM[an[slot]] : null;
  const uid = 'f' + (++figurUid);
  let defs = '<clipPath id="' + uid + 'b"><ellipse cx="100" cy="186" rx="44" ry="40"/></clipPath><clipPath id="' + uid + 'h"><circle cx="100" cy="100" r="54"/></clipPath>';

  let c = A.c;
  const farbe = it('farbe');
  if (farbe && farbe.col) c = farbe.col;
  if (farbe && farbe.grad) {
    defs += '<linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' + farbe.grad.map((col, i) => '<stop offset="' + (i / (farbe.grad.length - 1)) + '" stop-color="' + col + '"/>').join('') + '</linearGradient>';
    c = 'url(#' + uid + 'g)';
  }
  const c2 = A.c2;
  const eyes = opts.happy
    ? L('M70 104 Q80 90 90 104', OL, 4) + L('M110 104 Q120 90 130 104', OL, 4)
    : [80, 120].map(x => C(x, 100, 12, '#fff') + C(x + 1, 102, 7, OL, NS) + C(x + 3.5, 98, 2.6, '#fff', NS)).join('');
  const ctx = { eyes, c, c2 };
  const draw = (i, part = 's') => !i ? '' : typeof i[part] === 'function' ? i[part](ctx) : (i[part] || '');

  const gew = it('gewand');
  let o = '';
  o += draw(it('bild'));
  if (!opts.noShadow) o += E(100, 238, 54, 7, 'rgba(58,42,77,.18)', NS);
  SLOT_IDS.forEach(s => { o += draw(it(s), 'b'); });
  if (A.back) o += A.back(c, c2);
  o += E(80, 228, 15, 8, A.feet) + E(120, 228, 15, 8, A.feet);
  o += E(100, 186, 44, 40, c);
  const br = A.bellyR || [27, 28];
  o += E(100, 192, br[0], br[1], A.bauch || c2, NS);
  if (A.belly) o += '<g clip-path="url(#' + uid + 'b)">' + A.belly(c, c2) + '</g>';
  if (gew && gew.clip) o += '<g clip-path="url(#' + uid + 'b)">' + gew.clip + '</g>' + E(100, 186, 44, 40, 'none');
  o += draw(gew);
  o += draw(it('schuhe'));
  const arm = gew && gew.arme ? gew.arme : c;
  o += G('rotate(20 56 184)', E(56, 184, 10, 19, arm)) + G('rotate(-20 144 184)', E(144, 184, 10, 19, arm));
  if (gew && gew.arme) o += C(50, 199, 7, c) + C(150, 199, 7, c);
  if (A.ears) o += A.ears(c, c2);
  o += C(100, 100, 54, c);
  if (A.head) o += '<g clip-path="url(#' + uid + 'h)">' + A.head(c, c2) + '</g>' + C(100, 100, 54, 'none');
  if (A.top) o += A.top(c, c2);
  o += E(66, 118, 8, 5, 'rgba(255,120,140,.45)', NS) + E(134, 118, 8, 5, 'rgba(255,120,140,.45)', NS);
  if (A.face) o += A.face(c, c2);
  o += eyes;
  if (!A.mouth) o += opts.happy ? P('M90 124 Q100 140 110 124Z', '#e2566e') : L('M92 126 Q100 133 108 126');
  else if (opts.happy) o += P('M93 132 Q100 141 107 132Z', '#e2566e', 'stroke="' + OL + '" stroke-width="2"');
  o += draw(it('hals'));
  o += draw(it('gesicht'));
  o += draw(it('ruecken'));
  o += draw(it('hut'));
  o += draw(it('hand'));
  const fr = draw(it('freund'));
  if (fr) o += G('translate(22 246) scale(1.4) translate(-22 -246)', fr);

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (opts.vb || '0 0 200 250') + '" class="figur-svg' + (opts.cls ? ' ' + opts.cls : '') + '" aria-hidden="true"><defs>' + defs + '</defs>' + o + '</svg>';
}

/* Spielfigur oder (bei alten Profilen ohne Figur) das Emoji in ein Element setzen */
function setAvatar(elm, p, mode) {
  if (!elm) return;
  elm.classList.toggle('has-figur', !!(p && p.figur));
  if (p && p.figur) {
    elm.innerHTML = figurSVG(p.figur, { vb: mode === 'kopf' ? '8 -4 184 184' : '-14 -8 228 262', noShadow: mode === 'kopf' });
  } else {
    elm.textContent = p ? p.avatar : '';
  }
}

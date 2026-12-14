/* =========================================================
   Lesetrainer – Spiellogik
   Alle Daten bleiben im localStorage dieses Geräts.
   ========================================================= */
'use strict';

const STORE_KEY = 'lesetrainer.v1';
const ROUND_LEN = 8;

const TOPICS = {
  silben: {
    name: 'Silbenlesen', icon: '🟦🟥', sub: 'Wörter in Silben lesen',
    desc: 'Lies das Wort Silbe für Silbe. Blau und Rot zeigen dir die Silben.',
    levels: {
      1: ['Kurze Wörter', '1–2 Silben, mit Farben'],
      2: ['Längere Wörter', '2–3 Silben, mit Farben'],
      3: ['Lange Wörter', 'Farben nur mit der Silbenhilfe']
    }
  },
  blitz: {
    name: 'Blitzlesen', icon: '⚡', sub: 'Schnell schauen, gut merken',
    desc: 'Ein Wort blitzt ganz kurz auf. Welches Wort war es?',
    levels: {
      1: ['Langsamer Blitz', 'Kurze Wörter, gut zu sehen'],
      2: ['Schneller Blitz', 'Längere Wörter, kürzer zu sehen'],
      3: ['Superblitz', 'Lange Wörter, ganz kurz']
    }
  },
  bild: {
    name: 'Wort & Bild', icon: '🖼️', sub: 'Was passt zum Bild?',
    desc: 'Schau genau: Welches Wort passt zum Bild? Auf Stern 3 liest du einen ganzen Satz.',
    levels: {
      1: ['Kurze Wörter', 'Bild ansehen, Wort finden'],
      2: ['Ähnliche Wörter', 'Genau lesen, Wörter sind ähnlich'],
      3: ['Ganze Sätze', 'Satz lesen, Bild finden']
    }
  },
  stolper: {
    name: 'Stolperwörter', icon: '🪨', sub: 'Welches Wort passt nicht?',
    desc: 'In jedem Satz versteckt sich ein Wort, das nicht hineinpasst. Tippe es an!',
    levels: {
      1: ['Kurze Sätze', 'Das Stolperwort fällt auf'],
      2: ['Längere Sätze', 'Genau lesen'],
      3: ['Knifflige Sätze', 'Das Wort klingt richtig, passt aber nicht']
    }
  },
  texte: {
    name: 'Lesetexte', icon: '📖', sub: 'Lesen und Fragen beantworten',
    desc: 'Lies einen Sachtext Abschnitt für Abschnitt. Danach beantwortest du Fragen dazu.',
    levels: {
      1: ['Kurze Texte', 'ca. 65 Wörter, 3 Fragen'],
      2: ['Mittlere Texte', 'ca. 130 Wörter, 4 Fragen'],
      3: ['Lange Texte', 'ca. 200 Wörter, 5 Fragen']
    }
  },
  laut: {
    name: 'Lautlesen', icon: '🎤', sub: 'Laut lesen mit Stoppuhr',
    desc: 'Lies einen Text laut vor. Die Stoppuhr misst, wie schnell du liest. Versuch, beim nächsten Mal noch flüssiger zu lesen!',
    levels: {
      1: ['Kurze Texte', 'ca. 65 Wörter'],
      2: ['Mittlere Texte', 'ca. 130 Wörter'],
      3: ['Lange Texte', 'ca. 200 Wörter']
    }
  },
  pfad: {
    name: 'Lesepfad', icon: '🧩', sub: 'Geschichten ordnen',
    desc: 'Die Sätze einer Geschichte sind durcheinander. Tippe sie in der richtigen Reihenfolge an.',
    levels: {
      1: ['Kurze Geschichten', '3 Sätze'],
      2: ['Längere Geschichten', '4 Sätze'],
      3: ['Lange Geschichten', '5 Sätze']
    }
  }
};
const TOPIC_IDS = Object.keys(TOPICS);
const FLASH_MS = { 1: 1600, 2: 1100, 3: 700 };
const PFAD_LEN = 4;

const BADGES = [
  { id: 'first', icon: '🎉', name: "Los geht's", desc: 'Erste Runde geschafft', test: p => p.rounds >= 1 },
  { id: 'r10', icon: '📚', name: 'Leseratte', desc: '10 Runden gelesen', test: p => p.rounds >= 10 },
  { id: 'r25', icon: '🐛', name: 'Bücherwurm', desc: '25 Runden gelesen', test: p => p.rounds >= 25 },
  { id: 'r50', icon: '🦸', name: 'Leseheld', desc: '50 Runden gelesen', test: p => p.rounds >= 50 },
  { id: 'perfect', icon: '💯', name: 'Ohne Fehler', desc: 'Eine Runde ganz ohne Fehler', test: p => p.perfect >= 1 },
  { id: 'perfect5', icon: '🌟', name: 'Superleser', desc: '5 Runden ohne Fehler', test: p => p.perfect >= 5 },
  { id: 'silben', icon: '🟦', name: 'Silbenprofi', desc: '3 Sterne beim Silbenlesen auf Stern 2 oder 3', test: p => topStars(p, 'silben') },
  { id: 'blitz', icon: '⚡', name: 'Blitzleser', desc: '3 Sterne beim Blitzlesen auf Stern 2 oder 3', test: p => topStars(p, 'blitz') },
  { id: 'bild', icon: '🔍', name: 'Bilderdetektiv', desc: '3 Sterne bei Wort & Bild auf Stern 2 oder 3', test: p => topStars(p, 'bild') },
  { id: 'stolper', icon: '🦊', name: 'Stolperfuchs', desc: '3 Sterne bei Stolperwörtern auf Stern 2 oder 3', test: p => topStars(p, 'stolper') },
  { id: 'text1', icon: '📖', name: 'Textleser', desc: 'Den ersten Lesetext geschafft', test: p => Object.keys(p.texte).length >= 1 },
  { id: 'text6', icon: '🧠', name: 'Textprofi', desc: '6 verschiedene Lesetexte geschafft', test: p => Object.keys(p.texte).length >= 6 },
  { id: 'pfad', icon: '🧩', name: 'Geschichtenerzähler', desc: '3 Sterne beim Lesepfad auf Stern 2 oder 3', test: p => topStars(p, 'pfad') },
  { id: 'laut1', icon: '🎤', name: 'Vorleser', desc: 'Zum ersten Mal laut mit Stoppuhr gelesen', test: p => p.laut.length >= 1 },
  { id: 'laut10', icon: '🎙️', name: 'Lesestar', desc: '10-mal laut mit Stoppuhr gelesen', test: p => p.laut.length >= 10 },
  { id: 'welten', icon: '🌍', name: 'Weltenbummler', desc: 'In allen 6 Welten gelesen', test: p => WELT_IDS.every(w => p.welten.includes(w)) },
  { id: 'all4', icon: '🧭', name: 'Entdecker', desc: 'Alle Übungen ausprobiert', test: p => TOPIC_IDS.every(t => [1, 2, 3].some(l => p.best[t + '-' + l])) },
  { id: 'lvl3', icon: '⭐', name: 'Mutig', desc: 'Eine Runde auf Stern 3 geschafft', test: p => TOPIC_IDS.some(t => p.best[t + '-3']) },
  { id: 'streak8', icon: '🔥', name: 'Lesefeuer', desc: '8 richtig hintereinander', test: p => p.maxStreak >= 8 },
  { id: 'days3', icon: '📅', name: 'Dranbleiber', desc: 'An 3 Tagen gelesen', test: p => p.days >= 3 },
  { id: 'days10', icon: '🗓️', name: 'Lesefan', desc: 'An 10 Tagen gelesen', test: p => p.days >= 10 },
  { id: 'tirol', icon: '🏔️', name: 'Bergsteiger', desc: 'Auf der Lesereise Tirol erreicht', test: p => p.stars >= REISE[3].need },
  { id: 'wien', icon: '🎡', name: 'Ziel Wien', desc: 'Die ganze Lesereise geschafft', test: p => p.stars >= REISE[REISE.length - 1].need },
  { id: 'shop1', icon: '🛍️', name: 'Erster Einkauf', desc: 'Das erste Teil im Shop gekauft', test: p => p.schrank.length >= 1 },
  { id: 'shop10', icon: '👗', name: 'Modeprofi', desc: '10 Teile im Kleiderschrank', test: p => p.schrank.length >= 10 },
  { id: 'shop30', icon: '👑', name: 'Sammelkönig', desc: '30 Teile im Kleiderschrank', test: p => p.schrank.length >= 30 }
];

const OWL_TIPS = [
  'Lies jedes Wort Silbe für Silbe. Das hilft!',
  'Jeden Tag ein bisschen lesen macht dich zum Leseprofi.',
  'Mit jedem Stern kommst du auf deiner Lesereise weiter.',
  'Fehler sind nicht schlimm. Du bekommst immer einen zweiten Versuch.',
  'Tippe auf deine Figur oben, dann siehst du die Lesereise.',
  'Die erste Runde am Tag bringt einen Extrastern!',
  'Lies leise mit den Lippen mit, das macht es leichter.',
  'Für jede richtige Antwort gibt es eine Lesemünze. Schau doch einmal im Shop vorbei!',
  'Auf der Lesereise schaltest du besondere Sachen für den Kleiderschrank frei.'
];
const PRAISE = ['Super!', 'Toll gelesen!', 'Richtig!', 'Bravo!', 'Klasse!', 'Genau!', 'Spitze!'];

/* =========================================================
   Speicher
   ========================================================= */
function newProfile(name, avatar) {
  return {
    id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name, avatar,
    stars: 0, points: 0, rounds: 0, perfect: 0, maxStreak: 0,
    days: 0, lastDay: '',
    best: {},       // 'silben-1': { stars, points }
    lastLevel: {},  // zuletzt gewählte Stufe je Übung
    rec: {},        // empfohlene Stufe je Übung
    weak: {},       // schwierige Wörter: key -> noch nötige richtige Antworten
    badges: [],
    welt: 'alle',   // gewählte Sachunterricht-Welt
    welten: [],     // Welten, in denen schon gelesen wurde
    texte: {},      // Lesetexte: id -> { stars, wpm, sec, day }
    hist: {},       // letzte Runden je Übung für die automatische Anpassung
    log: [],        // letzte Runden (für die Lehrkraft)
    fixLevel: 0,    // 0 = automatisch, 1–3 = von der Lehrkraft festgelegt
    laut: [],       // Lautlesen: { d, t, id, sec, wpm, err, wcpm }
    figur: figurFromEmoji(avatar), // Spielfigur: { art, an: { bereich: teil } }
    coins: 20,      // Lesemünzen für den Shop (20 zum Start)
    schrank: []     // gekaufte Teile
  };
}

/* Ältere Profile ergänzen. Wer schon gelesen hat, bekommt beim ersten Laden
   ein Willkommensgeschenk: 20 Münzen plus 2 je gesammeltem Stern. */
function migrateProfile(raw) {
  const p = Object.assign(newProfile(raw.name, raw.avatar), raw);
  if (!('coins' in raw)) p.coins = 20 + 2 * (raw.stars || 0);
  if (!p.figur || !ARTEN[p.figur.art]) p.figur = figurFromEmoji(p.avatar);
  if (p.figur) p.figur.an = Object.assign({}, p.figur.an);
  if (!Array.isArray(p.schrank)) p.schrank = [];
  return p;
}

function emptyCustom() {
  return { silben: [], stolper: [], texte: [], pfad: [] };
}

function defaultState() {
  return { v: 1, sound: true, tts: true, current: null, pin: '', custom: emptyCustom(), profiles: [] };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = Object.assign(defaultState(), JSON.parse(raw));
    s.profiles = (s.profiles || []).map(migrateProfile);
    s.custom = Object.assign(emptyCustom(), s.custom);
    return s;
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* Speicher voll oder gesperrt */ }
}

let state = loadState();
const profile = () => state.profiles.find(p => p.id === state.current) || null;

/* =========================================================
   Hilfen
   ========================================================= */
const $ = id => document.getElementById(id);
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
const rand = n => Math.floor(Math.random() * n);
const pick = arr => arr[rand(arr.length)];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function today() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function topStars(p, t) {
  return [2, 3].some(l => (p.best[t + '-' + l] || {}).stars >= 3);
}
function starsText(n, max = 3) {
  return '★'.repeat(n) + '☆'.repeat(max - n);
}
function travelIndex(stars) {
  let i = 0;
  REISE.forEach((r, k) => { if (stars >= r.need) i = k; });
  return i;
}

function showScreen(name) {
  if (typeof stopSpeak === 'function') stopSpeak();
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
  window.scrollTo(0, 0);
}

let toastQueue = [];
let toastBusy = false;
function toast(msg) {
  toastQueue.push(msg);
  if (!toastBusy) nextToast();
}
function nextToast() {
  const t = $('toast');
  if (!toastQueue.length) { toastBusy = false; t.hidden = true; return; }
  toastBusy = true;
  t.textContent = toastQueue.shift();
  t.hidden = false;
  setTimeout(nextToast, 2200);
}

/* =========================================================
   Töne (WebAudio, keine Dateien)
   ========================================================= */
let audioCtx = null;
function tone(freq, dur = 0.15, type = 'sine', delay = 0, vol = 0.18) {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime + delay;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  } catch (e) { /* kein Ton möglich */ }
}
const sfx = {
  good() { tone(660, .12, 'triangle'); tone(880, .18, 'triangle', .1); },
  try() { tone(300, .2, 'sine', 0, .12); },
  tap() { tone(520, .06, 'triangle', 0, .1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .2, 'triangle', i * .12)); },
  flash() { tone(1200, .05, 'square', 0, .05); }
};

/* =========================================================
   Konfetti
   ========================================================= */
function confetti(amount = 90) {
  const c = $('confetti');
  const ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = ['#ff7a3d', '#ffc93c', '#2ec27e', '#1f6fe0', '#e0322f', '#c56cf0'];
  const parts = Array.from({ length: amount }, () => ({
    x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4,
    vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3,
    r: 4 + Math.random() * 5, a: Math.random() * 6, color: pick(colors)
  }));
  let frames = 0;
  (function step() {
    ctx.clearRect(0, 0, c.width, c.height);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.a += .1;
      ctx.fillStyle = p.color;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
    });
    if (++frames < 160) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

/* =========================================================
   Profile
   ========================================================= */
let pickedArt = ART_IDS[0];

function renderProfiles() {
  const list = $('profileList');
  list.innerHTML = '';
  state.profiles.forEach(p => {
    const card = el('div', 'profile');
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    const av = el('div', 'avatar mid');
    setAvatar(av, p, 'kopf');
    card.append(av, el('div', 'p-name', p.name), el('div', 'p-stars', p.stars + ' ⭐'));
    const del = el('button', 'p-del', '🗑️');
    del.type = 'button';
    del.setAttribute('aria-label', p.name + ' löschen');
    del.addEventListener('click', ev => { ev.stopPropagation(); askDelete(card, p); });
    card.append(del);
    const open = () => { state.current = p.id; saveState(); goHome(); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', ev => { if (ev.key === 'Enter') open(); });
    list.append(card);
  });
  const none = state.profiles.length === 0;
  $('newProfileCard').hidden = !none;
  $('newProfileBtn').hidden = none;
  if (none) renderAvatarPick();
}

function askDelete(card, p) {
  card.classList.add('confirm');
  card.innerHTML = '';
  const box = el('div', 'confirm-box');
  box.append(el('span', '', p.name + ' wirklich löschen?'));
  const row = el('div');
  const yes = el('button', 'yes', 'Ja');
  const no = el('button', '', 'Nein');
  yes.type = no.type = 'button';
  yes.addEventListener('click', ev => {
    ev.stopPropagation();
    state.profiles = state.profiles.filter(x => x.id !== p.id);
    if (state.current === p.id) state.current = null;
    saveState();
    renderProfiles();
  });
  no.addEventListener('click', ev => { ev.stopPropagation(); renderProfiles(); });
  row.append(yes, no);
  box.append(row);
  card.append(box);
}

function renderAvatarPick() {
  const box = $('avatarPick');
  box.innerHTML = '';
  ART_IDS.forEach(a => {
    const b = el('button', 'art-btn');
    b.type = 'button';
    b.innerHTML = figurSVG({ art: a, an: {} }, { vb: '8 -4 184 184', noShadow: true });
    b.setAttribute('aria-label', ARTEN[a].name);
    b.title = ARTEN[a].name;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', a === pickedArt);
    b.addEventListener('click', () => { pickedArt = a; sfx.tap(); renderAvatarPick(); });
    box.append(b);
  });
}

function openNewProfile() {
  pickedArt = ART_IDS[state.profiles.length % ART_IDS.length];
  $('nameInput').value = '';
  $('newProfileCard').hidden = false;
  $('newProfileBtn').hidden = true;
  renderAvatarPick();
  $('nameInput').focus();
}

function saveNewProfile() {
  const input = $('nameInput');
  const name = input.value.trim();
  if (!name) {
    input.classList.remove('shake');
    void input.offsetWidth;
    input.classList.add('shake');
    input.focus();
    return;
  }
  const p = newProfile(name, ARTEN[pickedArt].emoji);
  state.profiles.push(p);
  sfx.good();
  if (addFromTeacher) {
    addFromTeacher = false;
    teacherKid = p.id;
    saveState();
    showTeacherBody();
    showScreen('teacher');
    return;
  }
  state.current = p.id;
  saveState();
  goHome();
}

/* =========================================================
   Übersicht
   ========================================================= */
function goHome() {
  if (!profile()) { delete document.documentElement.dataset.welt; renderProfiles(); showScreen('profiles'); return; }
  renderHome();
  showScreen('home');
}

function renderHome() {
  const p = profile();
  setAvatar($('homeAvatar'), p);
  $('homeCoins').textContent = p.coins;
  $('shopCoinsHome').textContent = p.coins;
  $('shopBtn').classList.toggle('pulse', !p.figur);
  $('homeName').textContent = p.name;
  $('homeStars').textContent = p.stars;

  const idx = travelIndex(p.stars);
  const cur = REISE[idx];
  const next = REISE[idx + 1];
  if (next) {
    const pct = (p.stars - cur.need) / (next.need - cur.need) * 100;
    $('travelBar').style.width = Math.max(4, pct) + '%';
    const left = next.need - p.stars;
    $('travelNext').textContent = 'Du bist in ' + cur.name + '. Noch ' + left + (left === 1 ? ' Stern' : ' Sterne') + ' bis ' + next.name + '!';
  } else {
    $('travelBar').style.width = '100%';
    $('travelNext').textContent = 'Du hast ganz Österreich bereist! 🎉';
  }

  const map = $('map');
  map.innerHTML = '';
  REISE.forEach((r, k) => {
    const s = el('span', 'stop' + (k < idx ? ' done' : '') + (k === idx ? ' here' : ''), r.e);
    s.title = r.name;
    map.append(s);
  });

  let msg;
  if (!p.figur) msg = 'Neu, ' + p.name + ': Im Kleiderschrank suchst du dir eine Spielfigur aus und ziehst sie an!';
  else if (p.rounds === 0) msg = 'Hallo ' + p.name + '! Ich bin Lilli, die Leseeule. Für jede Runde bekommst du Lesemünzen. Damit kaufst du lustige Sachen für deine Figur!';
  else if (p.lastDay !== today()) msg = 'Schön, dass du da bist, ' + p.name + '! Die erste Runde heute bringt einen Extrastern.';
  else msg = pick(OWL_TIPS);
  $('owlBubble').textContent = msg;

  document.documentElement.dataset.welt = p.welt;
  const wbox = $('weltPick');
  wbox.innerHTML = '';
  Object.entries(WELTEN).forEach(([id, W]) => {
    const b = el('button', 'welt-chip');
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', p.welt === id);
    b.append(el('span', 'w-icon', W.icon), el('span', 'w-name', W.name));
    b.addEventListener('click', () => { p.welt = id; saveState(); sfx.tap(); renderHome(); });
    wbox.append(b);
  });

  const topics = $('topicPick');
  topics.innerHTML = '';
  TOPIC_IDS.forEach(t => {
    const T = TOPICS[t];
    const b = el('button', 'topic');
    b.type = 'button';
    b.append(el('div', 't-icon', T.icon), el('div', 't-name', T.name), el('div', 't-sub', T.sub));
    const lv = el('div', 't-levels');
    [1, 2, 3].forEach(l => {
      const best = (p.best[t + '-' + l] || {}).stars || 0;
      const s = el('span', best ? 'got' : '', '★' + l + (best ? ' ' + starsText(best) : ''));
      s.title = 'Stern ' + l;
      lv.append(s);
    });
    b.append(lv);
    b.addEventListener('click', () => openSetup(t));
    topics.append(b);
  });

  $('badgesMenu').textContent = p.badges.length;
}

/* =========================================================
   Stufe wählen
   ========================================================= */
let setupTopic = 'silben';
let setupLevel = 1;

let setupText = null;

function openSetup(topic) {
  const p = profile();
  setupTopic = topic;
  setupLevel = p.fixLevel || p.lastLevel[topic] || p.rec[topic] || 1;
  setupText = null;
  renderSetup();
  showScreen('setup');
}

function renderSetup() {
  const p = profile();
  const T = TOPICS[setupTopic];
  $('setupTitle').textContent = T.icon + ' ' + T.name;
  $('setupDesc').textContent = T.desc;
  const box = $('levelPick');
  box.innerHTML = '';
  [1, 2, 3].forEach(l => {
    const b = el('button', 'level');
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', l === setupLevel);
    const best = p.best[setupTopic + '-' + l];
    const mid = el('div');
    mid.append(el('div', 'l-name', 'Stern ' + l + ': ' + T.levels[l][0]), el('div', 'l-desc', T.levels[l][1]));
    b.append(el('div', 'l-stars', '⭐'.repeat(l)), mid, el('div', 'l-best', best ? 'Bestes:\n' + starsText(best.stars) : ''));
    if (p.fixLevel && p.fixLevel !== l) b.disabled = true;
    else if (p.rec[setupTopic] === l) b.append(el('span', 'l-tip', 'Tipp von Lilli'));
    b.addEventListener('click', () => { setupLevel = l; setupText = null; sfx.tap(); renderSetup(); });
    box.append(b);
  });
  $('lockHint').hidden = !p.fixLevel;
  $('lockHint').textContent = '🔒 Deine Lehrerin oder dein Lehrer hat Stern ' + p.fixLevel + ' für dich ausgewählt.';

  // Lesetexte: Text auswählen
  const withText = setupTopic === 'texte' || setupTopic === 'laut';
  $('textPickCard').hidden = !withText;
  if (withText) renderTextPick();

  const pool = buildPool(setupTopic, setupLevel);
  const inW = p.welt === 'alle' || withText ? 0 : pool.filter(it => inWelt(it, p.welt)).length;
  $('weltHint').hidden = !inW;
  $('weltHint').textContent = WELTEN[p.welt].icon + ' ' + inW + (setupTopic === 'pfad' ? ' Geschichten' : setupTopic === 'stolper' || (setupTopic === 'bild' && setupLevel === 3) ? ' Sätze' : ' Wörter') + ' aus der Welt ' + WELTEN[p.welt].name + ' kommen bevorzugt dran.';

  const weakCount = withText ? 0 : pool.filter(it => p.weak[it.key]).length;
  $('weakHint').hidden = !weakCount;
  $('weakHint').textContent = '🔁 ' + weakCount + (weakCount === 1 ? ' schwieriges Wort kommt' : ' schwierige Wörter kommen') + ' wieder dran.';
}

function textsFor(level) {
  const p = profile();
  const all = TEXTE.filter(t => t.stufe === level);
  if (p.welt === 'alle') return all;
  const own = all.filter(t => t.welt === p.welt);
  return own.concat(all.filter(t => t.welt !== p.welt));
}

function renderTextPick() {
  const p = profile();
  const list = textsFor(setupLevel);
  const isDone = t => setupTopic === 'laut' ? p.laut.some(x => x.id === t.id) : p.texte[t.id];
  if (!setupText || !list.some(t => t.id === setupText)) {
    setupText = (list.find(t => !isDone(t)) || list[0]).id;
  }
  const box = $('textPick');
  box.innerHTML = '';
  list.forEach(t => {
    const done = setupTopic === 'laut' ? bestAloud(p, t.id) : p.texte[t.id];
    const b = el('button', 'text-item');
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', t.id === setupText);
    const mid = el('div');
    mid.append(el('div', 'ti-name', t.titel), el('div', 'ti-sub', WELTEN[t.welt].icon + ' ' + WELTEN[t.welt].name));
    const doneText = !done ? '' : setupTopic === 'laut' ? '🎤 ' + done.wcpm + ' W/Min.' : starsText(done.stars);
    b.append(el('div', 'ti-emoji', t.e), mid, el('div', 'ti-done', doneText));
    b.addEventListener('click', () => { setupText = t.id; sfx.tap(); renderTextPick(); });
    box.append(b);
  });
}

/* =========================================================
   Welten
   ========================================================= */
function itemText(it) {
  return it.word || it.s || (it.story ? it.story.join(' ') : '');
}
function inWelt(it, welt) {
  if (!welt || welt === 'alle') return false;
  const kws = WELTEN[welt].woerter;
  const tokens = itemText(it).replace(/[#.,!?„“":]/g, ' ').split(/\s+/).filter(Boolean);
  return tokens.some(t => kws.some(k => t === k || (k.length >= 5 && t.includes(k))));
}

/* =========================================================
   Aufgaben bauen
   ========================================================= */
function parseSilbe(s) {
  const [w, e] = s.split('|');
  const syl = w.split('-');
  return { syl, word: syl.join(''), e };
}
const ALL_PICS = [...new Set(Object.values(SILBEN_WOERTER).flat().map(s => s.split('|')[1]))];

function buildPool(topic, level) {
  if (topic === 'silben') {
    return SILBEN_WOERTER[level].map(s => {
      const w = parseSilbe(s);
      return { key: w.word, ...w };
    });
  }
  if (topic === 'blitz') {
    return AEHNLICHE_WOERTER[level].map(([w, e, d]) => ({ key: w, word: w, e, d }));
  }
  if (topic === 'bild') {
    if (level === 3) return BILD_SAETZE.map(x => ({ key: x.s, ...x }));
    return AEHNLICHE_WOERTER[level].filter(x => x[1]).map(([w, e, d]) => ({ key: w, word: w, e, d }));
  }
  if (topic === 'stolper') {
    return STOLPER_SAETZE[level].map(s => ({ key: s, s }));
  }
  if (topic === 'pfad') {
    return GESCHICHTEN[level].map(story => ({ key: story[0], story }));
  }
  return [];
}

function pickItems(topic, level) {
  const p = profile();
  const n = topic === 'pfad' ? PFAD_LEN : ROUND_LEN;
  const pool = buildPool(topic, level);
  const weak = shuffle(pool.filter(it => p.weak[it.key])).slice(0, Math.min(3, n - 1));
  const rest = pool.filter(it => !weak.includes(it));
  // Wörter aus der gewählten Welt zuerst, dann die übrigen
  const own = shuffle(rest.filter(it => inWelt(it, p.welt)));
  const other = shuffle(rest.filter(it => !inWelt(it, p.welt)));
  return shuffle(weak.concat(own, other).slice(0, n));
}

/* =========================================================
   Spiel
   ========================================================= */
let game = null;
let timers = [];
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function startGame(topic = setupTopic, level = setupLevel) {
  const p = profile();
  p.lastLevel[topic] = level;
  saveState();
  if (topic === 'texte' || topic === 'laut') {
    const t = TEXTE.find(x => x.id === setupText) || textsFor(level)[0];
    if (topic === 'laut') openAloud(t); else openReading(t);
    return;
  }
  game = {
    topic, level,
    items: pickItems(topic, level),
    i: 0, points: 0, streak: 0, maxStreak: 0,
    results: [], attempts: 0, done: false
  };
  beginRound();
}

function beginRound() {
  const p = profile();
  const { topic, level } = game;
  setAvatar($('gameAvatar'), p, 'kopf');
  $('gameTopic').textContent = TOPICS[topic].name + ' ';
  $('gameTopic').append(el('small', '', '★' + level));
  $('points').textContent = '0';
  $('streak').textContent = '';
  showScreen('game');
  showTask();
}

function renderProgress() {
  const box = $('progress');
  box.innerHTML = '';
  game.items.forEach((_, k) => {
    const r = game.results[k];
    box.append(el('i', r === true ? 'ok' : r === false ? 'bad' : k === game.i ? 'now' : ''));
  });
}

function resetTask() {
  clearTimers();
  game.attempts = 0;
  game.done = false;
  $('taskQ').textContent = '';
  $('taskShow').innerHTML = '';
  $('taskTools').innerHTML = '';
  $('answers').innerHTML = '';
  $('answers').className = 'answers';
  $('answers').style.visibility = '';
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('nextBtn').hidden = true;
}

function showTask() {
  resetTask();
  renderProgress();
  const item = game.items[game.i];
  const fn = { silben: taskSilben, blitz: taskBlitz, bild: taskBild, stolper: taskStolper, texte: taskFrage, pfad: taskPfad }[game.topic];
  fn(item);
}

function sylWord(syl, plain) {
  const w = el('div', 'read-word' + (plain ? ' plain' : ''));
  syl.forEach(s => w.append(el('span', 'syl', s)));
  return w;
}

function toolBtn(text, onClick) {
  const b = el('button', 'tool-btn', text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  $('taskTools').append(b);
  return b;
}

function choiceButtons(options, correct, isPic, onReveal) {
  const box = $('answers');
  box.classList.toggle('pics', !!isPic);
  options.forEach(o => {
    const b = el('button', 'ans', o);
    b.type = 'button';
    b.addEventListener('click', () => {
      if (game.done || b.disabled) return;
      if (o === correct) {
        b.classList.add('right');
        lockAnswers();
        answer(true);
      } else {
        b.classList.add('wrong');
        b.disabled = true;
        if (answer(false)) {
          box.querySelectorAll('.ans').forEach(x => { if (x.textContent === correct) x.classList.add('right'); });
          lockAnswers();
          if (onReveal) onReveal();
        }
      }
    });
    box.append(b);
  });
}
function lockAnswers() {
  $('answers').querySelectorAll('.ans').forEach(b => { b.disabled = true; });
}

/* ---------- Silbenlesen ---------- */
function taskSilben(item) {
  const variantB = item.syl.length >= 2 && Math.random() < 0.45;
  if (!variantB) {
    const plain = game.level === 3;
    $('taskQ').textContent = 'Lies das Wort. Welches Bild passt?';
    const word = sylWord(item.syl, plain);
    $('taskShow').append(word);
    if (plain && item.syl.length > 1) {
      const help = toolBtn('🟦🟥 Silbenhilfe', () => { word.classList.remove('plain'); help.disabled = true; sfx.tap(); });
    }
    const others = shuffle(ALL_PICS.filter(e => e !== item.e)).slice(0, 3);
    choiceButtons(shuffle([item.e, ...others]), item.e, true, () => word.classList.remove('plain'));
    return;
  }
  $('taskQ').textContent = 'Was ist das? Tippe die Silben in der richtigen Reihenfolge.';
  $('taskShow').append(el('div', 'pic pop', item.e));
  const slots = el('div', 'slots');
  const slotEls = item.syl.map(() => slots.appendChild(el('span', 'slot', ' ')));
  const tiles = el('div', 'tiles');
  let order = shuffle(item.syl.map((s, k) => k));
  if (order.every((v, k) => v === k)) order = order.slice().reverse();
  let pos = 0;
  const tileEls = order.map(k => {
    const t = el('button', 'tile', item.syl[k]);
    t.type = 'button';
    t.addEventListener('click', () => {
      if (game.done || t.classList.contains('used')) return;
      if (t.textContent === item.syl[pos]) {
        sfx.tap();
        t.classList.add('used');
        slotEls[pos].textContent = item.syl[pos];
        slotEls[pos].classList.add('filled');
        pos++;
        if (pos === item.syl.length) answer(true);
      } else {
        t.classList.remove('wrong');
        void t.offsetWidth;
        t.classList.add('wrong');
        if (answer(false)) {
          item.syl.forEach((s, k) => { slotEls[k].textContent = s; slotEls[k].classList.add('filled'); });
          tileEls.forEach(x => x.classList.add('used'));
        }
      }
    });
    tiles.append(t);
    return t;
  });
  $('answers').className = '';
  $('answers').append(slots, tiles);
}

/* ---------- Blitzlesen ---------- */
function taskBlitz(item) {
  $('taskQ').textContent = 'Schau genau! Das Wort blitzt gleich auf.';
  const box = el('div', 'flash-box');
  $('taskShow').append(box);
  let replayed = false;
  const again = toolBtn('👀 Nochmal zeigen', () => {
    if (replayed) return;
    replayed = true;
    again.disabled = true;
    flash();
  });
  again.disabled = true;

  function flash() {
    $('answers').style.visibility = 'hidden';
    box.innerHTML = '';
    box.append(el('div', 'flash-dot'));
    later(() => {
      box.innerHTML = '';
      box.append(el('div', 'read-word', item.word));
      sfx.flash();
      later(() => {
        box.innerHTML = '';
        box.append(el('div', 'flash-hidden', '❓'));
        $('taskQ').textContent = 'Welches Wort hast du gesehen?';
        $('answers').style.visibility = '';
        again.disabled = replayed || game.done;
      }, FLASH_MS[game.level]);
    }, 900);
  }

  choiceButtons(shuffle([item.word, ...item.d]), item.word, false, () => {
    box.innerHTML = '';
    box.append(el('div', 'read-word', item.word));
    again.disabled = true;
  });
  flash();
}

/* ---------- Wort & Bild ---------- */
function taskBild(item) {
  if (game.level === 3) {
    $('taskQ').textContent = 'Lies den Satz. Welches Bild passt?';
    $('taskShow').append(el('div', 'read-sentence', item.s));
    choiceButtons(shuffle([item.a, ...item.d]), item.a, true);
    return;
  }
  $('taskQ').textContent = 'Welches Wort passt zum Bild?';
  $('taskShow').append(el('div', 'pic pop', item.e));
  choiceButtons(shuffle([item.word, ...item.d]), item.word, false);
}

/* ---------- Stolperwörter ---------- */
function taskStolper(item) {
  $('taskQ').textContent = 'Welches Wort passt nicht in den Satz? Tippe es an.';
  const box = el('div', 'stolper');
  const tokens = item.s.split(' ');
  let intruder = null;
  tokens.forEach(tok => {
    const isX = tok.startsWith('#');
    const b = el('button', 'sw', isX ? tok.slice(1) : tok);
    b.type = 'button';
    if (isX) intruder = b;
    b.addEventListener('click', () => {
      if (game.done) return;
      if (isX) {
        b.classList.add('right');
        answer(true);
      } else {
        b.classList.remove('wrong');
        void b.offsetWidth;
        b.classList.add('wrong');
        if (answer(false)) intruder.classList.add('right');
      }
    });
    box.append(b);
  });
  // Satzzeichen am Stolperwort wandern ans vorige Wort
  const fixed = tokens.filter(t => !t.startsWith('#')).join(' ');
  const xTok = tokens.find(t => t.startsWith('#'));
  const punct = (xTok.match(/[.,!?]+$/) || [''])[0];
  const fixedSentence = punct && !/[.,!?]$/.test(fixed) ? fixed + punct : fixed;
  item.fixed = fixedSentence;
  $('taskShow').append(box);
}

/* ---------- Lesetexte: Fragen ---------- */
function taskFrage(item) {
  $('taskQ').textContent = 'Frage ' + (game.i + 1) + ' zum Text „' + game.text.titel + '“';
  $('taskShow').append(el('div', 'read-sentence question', item.jn != null ? 'Stimmt das? ' + item.q : item.q));
  toolBtn('📖 Im Text nachschauen', () => openPanel('text'));
  if (item.jn != null) {
    const yes = 'Stimmt ✔';
    const no = 'Stimmt nicht ✘';
    choiceButtons([yes, no], item.jn ? yes : no, false);
  } else {
    choiceButtons(shuffle([item.a, ...item.d]), item.a, false);
    $('answers').classList.add('long');
  }
}

/* ---------- Lesepfad: Geschichte ordnen ---------- */
function taskPfad(item) {
  $('taskQ').textContent = 'Was passiert zuerst? Tippe die Sätze der Reihe nach an.';
  const done = el('ol', 'story-done');
  const tiles = el('div', 'story-tiles');
  let order = shuffle(item.story.map((_, k) => k));
  if (order.every((v, k) => v === k)) order = order.slice().reverse();
  let pos = 0;
  const tileEls = order.map(k => {
    const t = el('button', 'story-tile', item.story[k]);
    t.type = 'button';
    t.addEventListener('click', () => {
      if (game.done || t.classList.contains('used')) return;
      if (k === pos) {
        sfx.tap();
        t.classList.add('used');
        done.append(el('li', '', item.story[k]));
        pos++;
        if (pos === item.story.length) answer(true);
      } else {
        t.classList.remove('wrong');
        void t.offsetWidth;
        t.classList.add('wrong');
        if (answer(false)) {
          done.innerHTML = '';
          item.story.forEach(x => done.append(el('li', '', x)));
          tileEls.forEach(x => x.classList.add('used'));
        }
      }
    });
    tiles.append(t);
    return t;
  });
  $('taskShow').append(done);
  $('answers').className = '';
  $('answers').append(tiles);
}

/* =========================================================
   Lesetexte: Lesen
   ========================================================= */
let reading = null;

function splitSentences(text) {
  return text.match(/[^.!?]+[.!?]+[“"]?(\s+|$)/g) || [text];
}
function wordCount(t) {
  return t.teile.join(' ').split(/\s+/).filter(Boolean).length;
}
function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return m + ':' + String(s).padStart(2, '0');
}

function openReading(t) {
  const p = profile();
  reading = { text: t, part: 0, focus: 0, focusOn: !!reading?.focusOn, big: !!reading?.big, start: 0, sec: 0, helped: false };
  setAvatar($('readAvatar'), p, 'kopf');
  $('readTitle').textContent = t.titel;
  $('introEmoji').textContent = t.e;
  $('introTitle').textContent = t.titel;
  $('introInfo').textContent = WELTEN[t.welt].icon + ' ' + WELTEN[t.welt].name + ' · ' + '⭐'.repeat(t.stufe) + ' · ' + t.teile.length + ' Abschnitte · ' + t.fragen.length + ' Fragen';
  $('readIntro').hidden = false;
  $('readBody').hidden = true;
  $('readDone').hidden = true;
  renderReadProgress();
  showScreen('read');
}

function renderReadProgress() {
  const box = $('readProgress');
  box.innerHTML = '';
  reading.text.teile.forEach((_, k) => {
    box.append(el('i', !reading.start ? '' : k < reading.part || $('readBody').hidden ? 'ok' : k === reading.part ? 'now' : ''));
  });
}

function startReading() {
  reading.start = Date.now();
  $('readIntro').hidden = true;
  $('readBody').hidden = false;
  renderPart();
}

function renderPart() {
  const r = reading;
  const box = $('readText');
  box.innerHTML = '';
  box.classList.toggle('big', r.big);
  box.classList.toggle('focus', r.focusOn);
  const sents = splitSentences(r.text.teile[r.part]);
  sents.forEach((sn, k) => box.append(el('span', 'sent' + (r.focusOn && k === r.focus ? ' on' : ''), sn)));
  $('focusBtn').setAttribute('aria-pressed', r.focusOn);
  $('bigBtn').setAttribute('aria-pressed', r.big);
  $('focusHint').hidden = !r.focusOn;
  $('readBackBtn').disabled = r.part === 0;
  $('readBackBtn').style.visibility = r.part === 0 ? 'hidden' : '';
  $('readNextBtn').textContent = r.part === r.text.teile.length - 1 ? 'Fertig ✔' : 'Weiter ➜';
  renderReadProgress();
}

function focusNext() {
  if (!reading.focusOn) return;
  const n = $('readText').children.length;
  if (reading.focus < n - 1) {
    reading.focus++;
    [...$('readText').children].forEach((c, k) => c.classList.toggle('on', k === reading.focus));
  }
}

function readNext() {
  const r = reading;
  if (r.part < r.text.teile.length - 1) {
    r.part++;
    r.focus = 0;
    renderPart();
    window.scrollTo(0, 0);
    sfx.tap();
    return;
  }
  r.sec = (Date.now() - r.start) / 1000;
  const wpm = Math.round(wordCount(r.text) / (r.sec / 60));
  r.wpm = wpm;
  $('readBody').hidden = true;
  $('readDone').hidden = false;
  $('readTime').textContent = r.helped ? 'Mit Vorlesehilfe gelesen 🔊' : 'Lesezeit: ' + fmtTime(r.sec) + ' Minuten · ' + wpm + ' Wörter pro Minute';
  if (wpm > 220 && !r.helped) $('readTime').textContent += ' – ganz schön schnell! Hast du alles genau gelesen? 😉';
  renderReadProgress();
  sfx.good();
}

function readBack() {
  if (reading.part > 0) { reading.part--; reading.focus = 0; renderPart(); }
}

function startQuestions() {
  const t = reading.text;
  game = {
    topic: 'texte', level: t.stufe, text: t, read: { sec: reading.sec, wpm: reading.wpm, helped: reading.helped },
    items: t.fragen.map(f => Object.assign({ key: null }, f)),
    i: 0, points: 0, streak: 0, maxStreak: 0,
    results: [], attempts: 0, done: false
  };
  beginRound();
}

/* ---------- Antwort auswerten ----------
   Gibt true zurück, wenn die Lösung jetzt gezeigt wird (zweiter Fehler). */
function answer(correct) {
  const p = profile();
  const item = game.items[game.i];
  const fb = $('feedback');
  if (correct) {
    game.done = true;
    const first = game.attempts === 0;
    game.results[game.i] = first;
    if (first) {
      game.streak++;
      game.maxStreak = Math.max(game.maxStreak, game.streak);
      const mult = game.streak >= 6 ? 3 : game.streak >= 3 ? 2 : 1;
      game.points += 10 * mult;
      if (item.key && p.weak[item.key]) {
        p.weak[item.key]--;
        if (p.weak[item.key] <= 0) delete p.weak[item.key];
      }
    } else {
      game.points += 5;
      if (item.key) p.weak[item.key] = 2;
    }
    $('points').textContent = game.points;
    $('points').classList.remove('bump');
    void $('points').offsetWidth;
    $('points').classList.add('bump');
    $('streak').textContent = game.streak >= 3 ? '🔥 ' + game.streak + ' in Folge' : '';
    fb.className = 'feedback good';
    fb.textContent = pick(PRAISE) + (first && game.streak >= 3 ? ' 🔥' : '');
    if (game.topic === 'stolper') addFix(fb, item.fixed);
    sfx.good();
    renderProgress();
    later(advance, game.topic === 'stolper' || game.topic === 'pfad' ? 2000 : 1200);
    return false;
  }
  game.attempts++;
  game.streak = 0;
  $('streak').textContent = '';
  if (game.attempts < 2) {
    fb.className = 'feedback try';
    fb.textContent = 'Fast! Lies noch einmal genau. 🦉';
    sfx.try();
    return false;
  }
  game.done = true;
  game.results[game.i] = false;
  if (item.key) p.weak[item.key] = 2;
  fb.className = 'feedback try';
  fb.textContent = game.topic === 'texte' ? 'So ist es richtig. Schau im Text nach!'
    : game.topic === 'pfad' ? 'So ist die richtige Reihenfolge.'
    : 'So ist es richtig. Das kommt bald wieder dran!';
  if (game.topic === 'stolper') addFix(fb, item.fixed);
  sfx.try();
  renderProgress();
  $('nextBtn').hidden = false;
  return true;
}

function addFix(fb, text) {
  fb.append(el('span', 'fix', text));
}

function advance() {
  clearTimers();
  game.i++;
  if (game.i >= game.items.length) endGame();
  else showTask();
}

function quitGame() {
  clearTimers();
  game = null;
  goHome();
}

/* =========================================================
   Rundenende
   ========================================================= */
let lastRound = null;

function endGame() {
  const p = profile();
  const mistakes = game.results.filter(r => r === false).length;
  const n = game.items.length;
  let stars = mistakes === 0 ? 3 : mistakes <= (n >= 8 ? 2 : 1) ? 2 : 1;
  const rewards = [];
  const welt = game.text ? game.text.welt : p.welt;
  if (game.topic === 'laut') {
    const a = game.aloud;
    const prev = bestAloud(p, game.text.id);
    stars = !prev || a.wcpm > prev.wcpm ? 3 : 2;
    rewards.push(['time', '🎤 ' + fmtTime(a.sec) + ' Minuten · ' + a.wpm + ' Wörter pro Minute' + (a.err ? ' · ' + a.err + '× verlesen' : '')]);
    if (prev && a.wcpm > prev.wcpm) rewards.push(['time', '🚀 Neuer Rekord bei diesem Text! Vorher: ' + prev.wcpm + ' Wörter pro Minute']);
    p.laut.push({ d: today(), t: Date.now(), id: game.text.id, sec: Math.round(a.sec), wpm: a.wpm, err: a.err, wcpm: a.wcpm });
    p.laut = p.laut.slice(-100);
  }

  let bonus = 0;
  if (p.lastDay !== today()) {
    bonus = 1;
    p.days++;
    p.lastDay = today();
    rewards.push(['', '☀️ Tagesbonus: +1 Extrastern']);
  }

  // Lesemünzen: 1 je gleich richtiger Antwort, 2 je Stern, 5 Tagesbonus, Lautlesen 6 dazu
  const firstRight = game.results.filter(r => r === true).length;
  const coins = firstRight + 2 * stars + 5 * bonus + (game.topic === 'laut' ? 6 : 0);
  p.coins = (p.coins || 0) + coins;
  rewards.unshift(['coin', '🪙 +' + coins + ' Lesemünzen · Du hast jetzt ' + p.coins + ' 🪙']);

  const before = travelIndex(p.stars);
  p.stars += stars + bonus;
  p.points += game.points;
  p.rounds++;
  if (mistakes === 0) p.perfect++;
  p.maxStreak = Math.max(p.maxStreak, game.maxStreak);

  const key = game.topic + '-' + game.level;
  const best = p.best[key] || { stars: 0, points: 0 };
  if (stars > best.stars || game.points > best.points) {
    if (best.points && game.points > best.points && game.topic !== 'laut') rewards.push(['', '🏆 Neuer Rekord: ' + game.points + ' Punkte']);
    p.best[key] = { stars: Math.max(stars, best.stars), points: Math.max(game.points, best.points) };
  }

  if (game.topic === 'texte') {
    const t = game.text;
    const old = p.texte[t.id];
    const r = game.read;
    if (r.helped) rewards.push(['time', '🔊 Mit Vorlesehilfe gelesen']);
    else {
      rewards.push(['time', '⏱️ Lesezeit ' + fmtTime(r.sec) + ' · ' + r.wpm + ' Wörter pro Minute']);
      if (old && old.wpm && r.wpm > old.wpm && r.wpm <= 220) rewards.push(['time', '🚀 Schneller als beim letzten Mal (' + old.wpm + ' Wörter pro Minute)!']);
    }
    p.texte[t.id] = { stars: Math.max(stars, old ? old.stars : 0), wpm: r.helped ? (old ? old.wpm : null) : r.wpm, sec: Math.round(r.sec), day: today(), times: (old ? old.times : 0) + 1 };
  }
  if (welt !== 'alle' && !p.welten.includes(welt)) p.welten.push(welt);
  const right = game.results.filter(Boolean).length;
  const wpmLog = game.read && !game.read.helped ? game.read.wpm : game.aloud ? game.aloud.wcpm : undefined;
  p.log.unshift({ d: today(), ts: Date.now(), t: game.topic, l: game.level, s: stars, r: right, n, w: welt, x: game.text ? game.text.id : undefined, wpm: wpmLog });
  p.log = p.log.slice(0, 40);

  const after = travelIndex(p.stars);
  for (let k = before + 1; k <= after; k++) {
    rewards.push(['travel', REISE[k].e + ' Du bist jetzt in ' + REISE[k].name + '! ' + REISE[k].text]);
  }

  BADGES.forEach(b => {
    if (!p.badges.includes(b.id) && b.test(p)) {
      p.badges.push(b.id);
      rewards.push(['', b.icon + ' Neues Abzeichen: ' + b.name]);
    }
  });

  // Stufenempfehlung und automatische Anpassung
  let adv = null;
  let auto = false;
  if (!p.fixLevel && game.topic !== 'laut') {
    if (stars === 3 && game.level < 3) adv = game.level + 1;
    if (stars === 1 && game.level > 1) adv = game.level - 1;
    if (adv) p.rec[game.topic] = adv;
    else if (stars >= 2) p.rec[game.topic] = game.level;
    const hist = (p.hist[game.topic] || []).concat({ l: game.level, s: stars }).slice(-2);
    p.hist[game.topic] = hist;
    if (adv && hist.length === 2 && hist.every(h => h.l === game.level && h.s === stars)) {
      auto = true;
      p.lastLevel[game.topic] = adv;
      p.hist[game.topic] = [];
    }
  }

  saveState();
  lastRound = { topic: game.topic, level: game.level };

  const rf = $('resultFigur');
  rf.hidden = !p.figur;
  if (p.figur) rf.innerHTML = figurSVG(p.figur, { happy: true, vb: '-10 -10 220 262' });
  $('resultTitle').textContent = stars === 3 ? 'Fantastisch, ' + p.name + '!' : stars === 2 ? 'Gut gemacht, ' + p.name + '!' : 'Geschafft, ' + p.name + '!';
  const st = $('resultStars');
  st.innerHTML = '';
  for (let k = 1; k <= 3; k++) st.append(el('span', k <= stars ? '' : 'off', '⭐'));
  $('resultLine').textContent = game.topic === 'laut'
    ? '„' + game.text.titel + '“ laut gelesen'
    : right + ' von ' + game.items.length + ' gleich richtig · ' + game.points + ' Punkte';
  const rw = $('rewards');
  rw.innerHTML = '';
  rewards.forEach(([cls, text]) => rw.append(el('div', 'reward ' + cls, text)));

  const advice = $('advice');
  const advBtn = $('advBtn');
  advice.hidden = advBtn.hidden = !adv;
  if (adv) {
    if (auto) {
      advice.textContent = adv > game.level
        ? '⬆️ Zweimal 3 Sterne! Lilli stuft dich hinauf: Ab jetzt übst du hier auf Stern ' + adv + '.'
        : '⬇️ Lilli stellt dich auf Stern ' + adv + ' zurück. Dort übst du noch ein bisschen, dann geht es wieder hinauf.';
    } else {
      advice.textContent = adv > game.level
        ? '🦉 Lilli meint: Das war super! Probier doch einmal Stern ' + adv + '.'
        : '🦉 Lilli meint: Übe noch ein bisschen auf Stern ' + adv + ', dann geht es leichter.';
    }
    advBtn.textContent = 'Stern ' + adv + ' ' + (game.topic === 'texte' ? 'lesen ' : 'spielen ') + '⭐'.repeat(adv);
    advBtn.onclick = () => {
      if (lastRound.topic === 'texte' || lastRound.topic === 'laut') { profile().lastLevel[lastRound.topic] = adv; openSetup(lastRound.topic); }
      else startGame(lastRound.topic, adv);
    };
  }
  $('againBtn').textContent = game.topic === 'texte' ? 'Nächster Text 📖' : game.topic === 'laut' ? 'Noch ein Text 🎤' : 'Nochmal 🔁';

  showScreen('result');
  if (stars === 3 || after > before) { sfx.win(); confetti(); }
  else sfx.good();
}

/* =========================================================
   Panels
   ========================================================= */
function openPanel(kind) {
  const p = profile();
  const body = $('panelBody');
  body.innerHTML = '';
  if (kind === 'badges') {
    $('panelTitle').textContent = '🏅 Abzeichen (' + p.badges.length + ' von ' + BADGES.length + ')';
    const grid = el('div', 'badges');
    BADGES.forEach(b => {
      const has = p.badges.includes(b.id);
      const d = el('div', 'badge' + (has ? '' : ' locked'));
      d.append(el('div', 'b-icon', b.icon), el('div', 'b-name', b.name), el('div', 'b-desc', b.desc));
      grid.append(d);
    });
    body.append(grid);
  } else if (kind === 'progress') {
    $('panelTitle').textContent = '📈 Mein Fortschritt';
    renderProgressInto(body, p);
  } else if (kind === 'text') {
    const t = game.text;
    $('panelTitle').textContent = t.e + ' ' + t.titel;
    const box = el('div', 'panel-text');
    t.teile.forEach(x => box.append(el('p', '', x)));
    body.append(box);
  } else {
    $('panelTitle').textContent = '🗺️ Lesereise durch Österreich';
    const idx = travelIndex(p.stars);
    const list = el('div', 'trip');
    REISE.forEach((r, k) => {
      const open = p.stars >= r.need;
      const d = el('div', 'trip-stop' + (open ? '' : ' locked') + (k === idx ? ' here' : ''));
      const txt = el('div');
      txt.append(el('div', 's-name', r.name + (k === idx ? ' 📍' : '')),
        el('div', 's-text', open ? r.text : 'Ab ' + r.need + ' Sternen'));
      d.append(el('div', 's-icon', r.e), txt);
      list.append(d);
    });
    body.append(list);
  }
  $('overlay').hidden = false;
  const here = body.querySelector('.here');
  if (here) here.scrollIntoView({ block: 'center' });
}
function closePanel() { $('overlay').hidden = true; }

/* =========================================================
   Lehrkraft-Ansicht (PIN, nur lokal)
   ========================================================= */
let pinBuf = '';
let pinMode = 'enter';
let pinFirst = '';
let teacherOpen = false;
let teacherKid = null;
let addFromTeacher = false;

function pinHash(pin) {
  let h = 5381;
  for (const c of 'lesetrainer:' + pin) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return h.toString(36);
}
function fmtDay(d) {
  if (!d) return '–';
  const [y, m, dd] = d.split('-');
  return dd + '.' + m + '.' + (y !== String(new Date().getFullYear()) ? y : '');
}

function openTeacher() {
  delete document.documentElement.dataset.welt;
  if (teacherOpen) { showTeacherBody(); showScreen('teacher'); return; }
  pinBuf = '';
  pinMode = state.pin ? 'enter' : 'new';
  $('pinCard').hidden = false;
  $('teacherBody').hidden = true;
  renderPin();
  showScreen('teacher');
}

function renderPin(msg) {
  $('pinTitle').textContent = pinMode === 'enter' ? 'PIN eingeben' : pinMode === 'new' ? 'Neuen PIN festlegen' : 'PIN wiederholen';
  $('pinInfo').textContent = msg || (pinMode === 'enter'
    ? 'Die Lehrkraft-Ansicht ist mit einem PIN geschützt.'
    : pinMode === 'new' ? 'Wähle 4 Ziffern. Damit öffnest du später die Lehrkraft-Ansicht.' : 'Bitte gib den PIN noch einmal ein.');
  const dots = $('pinDots');
  dots.innerHTML = '';
  for (let k = 0; k < 4; k++) dots.append(el('i', k < pinBuf.length ? 'on' : ''));
  const pad = $('pinPad');
  if (!pad.children.length) {
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach(k => {
      const b = el('button', 'pin-key', k);
      b.type = 'button';
      if (!k) b.style.visibility = 'hidden';
      b.addEventListener('click', () => pinKey(k));
      pad.append(b);
    });
  }
}

function pinKey(k) {
  if (k === '⌫') { pinBuf = pinBuf.slice(0, -1); renderPin(); return; }
  if (pinBuf.length >= 4) return;
  pinBuf += k;
  sfx.tap();
  renderPin();
  if (pinBuf.length < 4) return;
  const buf = pinBuf;
  pinBuf = '';
  setTimeout(() => {
    if (pinMode === 'enter') {
      if (pinHash(buf) === state.pin) unlockTeacher();
      else { sfx.try(); renderPin('Falscher PIN. Bitte noch einmal.'); }
    } else if (pinMode === 'new') {
      pinFirst = buf;
      pinMode = 'confirm';
      renderPin();
    } else {
      if (buf === pinFirst) {
        state.pin = pinHash(buf);
        saveState();
        toast('🔑 PIN gespeichert');
        unlockTeacher();
      } else {
        pinMode = 'new';
        sfx.try();
        renderPin('Die beiden PINs waren verschieden. Bitte neu festlegen.');
      }
    }
  }, 150);
}

function unlockTeacher() {
  teacherOpen = true;
  showTeacherBody();
}

function showTeacherBody() {
  $('pinCard').hidden = true;
  $('teacherBody').hidden = false;
  renderTeacher();
}

function renderTeacher() {
  const tbl = $('classTable');
  tbl.innerHTML = '';
  const head = el('tr');
  ['Kind', '⭐', 'Runden', 'Texte', 'Zuletzt', 'Stufe'].forEach(h => head.append(el('th', '', h)));
  tbl.append(head);
  if (!state.profiles.length) {
    const tr = el('tr');
    const td = el('td', '', 'Noch keine Kinder angelegt.');
    td.colSpan = 6;
    tr.append(td);
    tbl.append(tr);
  }
  state.profiles.forEach(p => {
    const tr = el('tr', p.id === teacherKid ? 'sel' : '');
    tr.append(el('td', 'kid', p.avatar + ' ' + p.name), el('td', '', p.stars), el('td', '', p.rounds),
      el('td', '', Object.keys(p.texte).length), el('td', '', fmtDay(p.lastDay)),
      el('td', '', p.fixLevel ? '🔒 ★' + p.fixLevel : 'auto'));
    tr.addEventListener('click', () => { teacherKid = teacherKid === p.id ? null : p.id; renderTeacher(); });
    tbl.append(tr);
  });
  renderKidDetail();
}

function renderKidDetail() {
  const box = $('kidDetail');
  box.innerHTML = '';
  const p = state.profiles.find(x => x.id === teacherKid);
  if (!p) return;
  const card = el('section', 'card kid-card');
  const head = el('div', 'kid-head');
  const kav = el('div', 'avatar mid');
  setAvatar(kav, p);
  head.append(kav);
  const hn = el('div');
  hn.append(el('h2', '', p.name), el('div', 'hint', p.stars + ' Sterne · ' + p.rounds + ' Runden · an ' + p.days + (p.days === 1 ? ' Tag' : ' Tagen') + ' gelesen · ' + p.badges.length + ' Abzeichen · ' + p.coins + ' 🪙 · ' + p.schrank.length + ' Teile im Kleiderschrank'));
  const gift = el('button', 'btn btn-soft gift-btn', '🎁 10 Münzen schenken');
  gift.type = 'button';
  gift.addEventListener('click', () => { p.coins += 10; saveState(); toast('🎁 ' + p.name + ' hat jetzt ' + p.coins + ' 🪙'); renderKidDetail(); });
  hn.append(gift);
  head.append(hn);
  card.append(head);

  // Stufe
  card.append(el('h3', '', 'Schwierigkeit'));
  const seg = el('div', 'segmented four');
  [[0, 'Automatisch'], [1, '★1 fest'], [2, '★2 fest'], [3, '★3 fest']].forEach(([v, label]) => {
    const b = el('button', '', label);
    b.type = 'button';
    b.setAttribute('aria-checked', p.fixLevel === v);
    b.addEventListener('click', () => { p.fixLevel = v; saveState(); renderTeacher(); });
    seg.append(b);
  });
  card.append(seg);
  card.append(el('p', 'hint', p.fixLevel ? 'Das Kind kann nur Stern ' + p.fixLevel + ' wählen.' : 'Lilli stuft nach zwei Runden mit 3 Sternen hinauf und nach zwei Runden mit 1 Stern hinunter.'));

  // Übungen
  card.append(el('h3', '', 'Beste Sterne je Übung'));
  const t = el('table', 'mini-table');
  const hr = el('tr');
  ['Übung', 'Stern 1', 'Stern 2', 'Stern 3'].forEach(h => hr.append(el('th', '', h)));
  t.append(hr);
  TOPIC_IDS.forEach(id => {
    const tr = el('tr');
    tr.append(el('td', '', TOPICS[id].icon + ' ' + TOPICS[id].name));
    [1, 2, 3].forEach(l => {
      const b = p.best[id + '-' + l];
      tr.append(el('td', b ? 'stars' : 'muted', b ? starsText(b.stars) : '–'));
    });
    t.append(tr);
  });
  card.append(t);

  // Lesetexte
  const read = Object.entries(p.texte);
  card.append(el('h3', '', 'Lesetexte (' + read.length + ' von ' + TEXTE.length + ')'));
  if (read.length) {
    const tt = el('table', 'mini-table');
    const h2 = el('tr');
    ['Text', 'Sterne', 'Wörter/Min.', 'Mal', 'Zuletzt'].forEach(h => h2.append(el('th', '', h)));
    tt.append(h2);
    read.forEach(([id, r]) => {
      const tx = TEXTE.find(x => x.id === id);
      if (!tx) return;
      const tr = el('tr');
      tr.append(el('td', '', tx.e + ' ' + tx.titel + ' ★' + tx.stufe), el('td', 'stars', starsText(r.stars)),
        el('td', '', r.wpm == null ? '🔊' : r.wpm > 220 ? r.wpm + ' ⚡' : r.wpm), el('td', '', r.times || 1), el('td', '', fmtDay(r.day)));
      tt.append(tr);
    });
    card.append(tt);
    if (read.some(([, r]) => r.wpm > 220)) card.append(el('p', 'hint', '⚡ Über 220 Wörter pro Minute: Der Text wurde vermutlich nur überflogen.'));
  } else card.append(el('p', 'hint', 'Noch kein Lesetext gelesen.'));

  // Lesetempo
  card.append(el('h3', '', 'Lesetempo'));
  renderProgressInto(card, p, true);

  // Schwierige Wörter
  const weak = Object.keys(p.weak);
  card.append(el('h3', '', 'Übt noch (' + weak.length + ')'));
  if (weak.length) {
    const chips = el('div', 'weak-chips');
    weak.forEach(w => {
      const story = Object.values(GESCHICHTEN).flat().find(g => g[0] === w);
      let txt = w.replace('#', '');
      if (story) txt = '🧩 ' + txt;
      if (txt.length > 48) txt = txt.slice(0, 46) + '…';
      chips.append(el('span', 'chip', txt));
    });
    card.append(chips);
  } else card.append(el('p', 'hint', 'Keine offenen Wörter.'));

  // Letzte Runden
  card.append(el('h3', '', 'Letzte Runden'));
  if (p.log.length) {
    const ul = el('ul', 'log');
    p.log.slice(0, 10).forEach(e => {
      const T = TOPICS[e.t];
      let line = fmtDay(e.d) + ' · ' + (T ? T.name : e.t) + ' ★' + e.l + ' · ' + e.r + '/' + e.n + ' richtig · ' + starsText(e.s);
      if (e.x) { const tx = TEXTE.find(x => x.id === e.x); if (tx) line += ' · ' + tx.titel + ' (' + e.wpm + ' W/Min.)'; }
      ul.append(el('li', '', line));
    });
    card.append(ul);
  } else card.append(el('p', 'hint', 'Noch keine Runde gespielt.'));

  // Löschen
  const del = el('button', 'btn btn-soft danger', '🗑️ Profil von ' + p.name + ' löschen');
  del.type = 'button';
  del.addEventListener('click', () => {
    if (del.dataset.sure) {
      state.profiles = state.profiles.filter(x => x.id !== p.id);
      if (state.current === p.id) state.current = null;
      teacherKid = null;
      saveState();
      renderTeacher();
    } else {
      del.dataset.sure = '1';
      del.textContent = 'Wirklich löschen? Nochmal tippen.';
    }
  });
  card.append(del);
  box.append(card);
}

function initTeacher() {
  $('teacherBtn').addEventListener('click', openTeacher);
  $('teacherBackBtn').addEventListener('click', () => { teacherOpen = false; state.current = null; saveState(); goHome(); });
  $('changePinBtn').addEventListener('click', () => {
    pinMode = 'new';
    pinBuf = '';
    $('pinCard').hidden = false;
    $('teacherBody').hidden = true;
    renderPin();
  });
  $('addKidBtn').addEventListener('click', () => {
    addFromTeacher = true;
    renderProfiles();
    showScreen('profiles');
    openNewProfile();
  });
}

/* =========================================================
   Start
   ========================================================= */
function renderSoundBtn() {
  $('soundBtn').textContent = state.sound ? '🔊' : '🔇';
}

function init() {
  renderSoundBtn();
  $('soundBtn').addEventListener('click', () => { state.sound = !state.sound; saveState(); renderSoundBtn(); });

  $('newProfileBtn').addEventListener('click', openNewProfile);
  $('cancelProfileBtn').addEventListener('click', () => {
    if (addFromTeacher) { addFromTeacher = false; showTeacherBody(); showScreen('teacher'); return; }
    if (state.profiles.length) { $('newProfileCard').hidden = true; $('newProfileBtn').hidden = false; }
  });
  $('saveProfileBtn').addEventListener('click', saveNewProfile);
  $('nameInput').addEventListener('keydown', ev => { if (ev.key === 'Enter') saveNewProfile(); });

  $('switchProfileBtn').addEventListener('click', () => { state.current = null; saveState(); renderProfiles(); showScreen('profiles'); });
  $('heroCard').addEventListener('click', () => openPanel('reise'));
  $('heroCard').addEventListener('keydown', ev => { if (ev.key === 'Enter') openPanel('reise'); });
  document.querySelectorAll('.menu-btn[data-panel]').forEach(b => b.addEventListener('click', () => openPanel(b.dataset.panel)));
  $('panelClose').addEventListener('click', closePanel);
  $('overlay').addEventListener('click', ev => { if (ev.target === $('overlay')) closePanel(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closePanel(); });

  $('backBtn').addEventListener('click', goHome);
  $('startBtn').addEventListener('click', () => startGame());
  $('quitBtn').addEventListener('click', quitGame);
  $('nextBtn').addEventListener('click', advance);
  $('againBtn').addEventListener('click', () => {
    if (lastRound.topic === 'texte' || lastRound.topic === 'laut') openSetup(lastRound.topic);
    else startGame(lastRound.topic, lastRound.level);
  });
  $('readQuitBtn').addEventListener('click', goHome);
  $('readStartBtn').addEventListener('click', startReading);
  $('readNextBtn').addEventListener('click', readNext);
  $('readBackBtn').addEventListener('click', readBack);
  $('readText').addEventListener('click', focusNext);
  $('focusBtn').addEventListener('click', () => { reading.focusOn = !reading.focusOn; reading.focus = 0; renderPart(); });
  $('bigBtn').addEventListener('click', () => { reading.big = !reading.big; renderPart(); });
  $('toQuestionsBtn').addEventListener('click', startQuestions);
  initTeacher();
  $('homeBtn').addEventListener('click', goHome);

  goHome();
}

// init() wird am Ende von js/extras.js aufgerufen.

/* =========================================================
   Lesetrainer – Spiellogik
   Alle Daten bleiben im localStorage dieses Geräts.
   ========================================================= */
'use strict';

const STORE_KEY = 'lesetrainer.v1';
const ROUND_LEN = 8;
const AVATARS = ['🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐰', '🐻', '🐱', '🐶', '🦄', '🐲'];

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
  }
};
const TOPIC_IDS = Object.keys(TOPICS);
const FLASH_MS = { 1: 1600, 2: 1100, 3: 700 };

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
  { id: 'all4', icon: '🧭', name: 'Entdecker', desc: 'Alle vier Übungen ausprobiert', test: p => TOPIC_IDS.every(t => [1, 2, 3].some(l => p.best[t + '-' + l])) },
  { id: 'lvl3', icon: '⭐', name: 'Mutig', desc: 'Eine Runde auf Stern 3 geschafft', test: p => TOPIC_IDS.some(t => p.best[t + '-3']) },
  { id: 'streak8', icon: '🔥', name: 'Lesefeuer', desc: '8 richtig hintereinander', test: p => p.maxStreak >= 8 },
  { id: 'days3', icon: '📅', name: 'Dranbleiber', desc: 'An 3 Tagen gelesen', test: p => p.days >= 3 },
  { id: 'days10', icon: '🗓️', name: 'Lesefan', desc: 'An 10 Tagen gelesen', test: p => p.days >= 10 },
  { id: 'tirol', icon: '🏔️', name: 'Bergsteiger', desc: 'Auf der Lesereise Tirol erreicht', test: p => p.stars >= REISE[3].need },
  { id: 'wien', icon: '🎡', name: 'Ziel Wien', desc: 'Die ganze Lesereise geschafft', test: p => p.stars >= REISE[REISE.length - 1].need }
];

const OWL_TIPS = [
  'Lies jedes Wort Silbe für Silbe. Das hilft!',
  'Jeden Tag ein bisschen lesen macht dich zum Leseprofi.',
  'Mit jedem Stern kommst du auf deiner Lesereise weiter.',
  'Fehler sind nicht schlimm. Du bekommst immer einen zweiten Versuch.',
  'Tippe auf deine Figur oben, dann siehst du die Lesereise.',
  'Die erste Runde am Tag bringt einen Extrastern!',
  'Lies leise mit den Lippen mit, das macht es leichter.'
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
    badges: []
  };
}

function defaultState() {
  return { v: 1, sound: true, current: null, profiles: [] };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = Object.assign(defaultState(), JSON.parse(raw));
    s.profiles = (s.profiles || []).map(p => Object.assign(newProfile(p.name, p.avatar), p));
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
let pickedAvatar = AVATARS[0];

function renderProfiles() {
  const list = $('profileList');
  list.innerHTML = '';
  state.profiles.forEach(p => {
    const card = el('div', 'profile');
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    const av = el('div', 'avatar mid', p.avatar);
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
  AVATARS.forEach(a => {
    const b = el('button', '', a);
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', a === pickedAvatar);
    b.addEventListener('click', () => { pickedAvatar = a; sfx.tap(); renderAvatarPick(); });
    box.append(b);
  });
}

function openNewProfile() {
  pickedAvatar = AVATARS[state.profiles.length % AVATARS.length];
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
  const p = newProfile(name, pickedAvatar);
  state.profiles.push(p);
  state.current = p.id;
  saveState();
  sfx.good();
  goHome();
}

/* =========================================================
   Übersicht
   ========================================================= */
function goHome() {
  if (!profile()) { renderProfiles(); showScreen('profiles'); return; }
  renderHome();
  showScreen('home');
}

function renderHome() {
  const p = profile();
  $('homeAvatar').textContent = p.avatar;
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
  if (p.rounds === 0) msg = 'Hallo ' + p.name + '! Ich bin Lilli, die Leseeule. Such dir eine Übung aus!';
  else if (p.lastDay !== today()) msg = 'Schön, dass du da bist, ' + p.name + '! Die erste Runde heute bringt einen Extrastern.';
  else msg = pick(OWL_TIPS);
  $('owlBubble').textContent = msg;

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

function openSetup(topic) {
  const p = profile();
  setupTopic = topic;
  setupLevel = p.lastLevel[topic] || p.rec[topic] || 1;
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
    if (p.rec[setupTopic] === l) b.append(el('span', 'l-tip', 'Tipp von Lilli'));
    b.addEventListener('click', () => { setupLevel = l; sfx.tap(); renderSetup(); });
    box.append(b);
  });
  const weakCount = buildPool(setupTopic, setupLevel).filter(it => p.weak[it.key]).length;
  $('weakHint').hidden = !weakCount;
  $('weakHint').textContent = '🔁 ' + weakCount + (weakCount === 1 ? ' schwieriges Wort kommt' : ' schwierige Wörter kommen') + ' wieder dran.';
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
  return [];
}

function pickItems(topic, level) {
  const p = profile();
  const pool = buildPool(topic, level);
  const weak = shuffle(pool.filter(it => p.weak[it.key])).slice(0, 3);
  const rest = shuffle(pool.filter(it => !weak.includes(it)));
  return shuffle(weak.concat(rest.slice(0, ROUND_LEN - weak.length)));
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
  game = {
    topic, level,
    items: pickItems(topic, level),
    i: 0, points: 0, streak: 0, maxStreak: 0,
    results: [], attempts: 0, done: false
  };
  $('gameAvatar').textContent = p.avatar;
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
  const fn = { silben: taskSilben, blitz: taskBlitz, bild: taskBild, stolper: taskStolper }[game.topic];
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
      if (p.weak[item.key]) {
        p.weak[item.key]--;
        if (p.weak[item.key] <= 0) delete p.weak[item.key];
      }
    } else {
      game.points += 5;
      p.weak[item.key] = 2;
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
    later(advance, game.topic === 'stolper' ? 2000 : 1200);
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
  p.weak[item.key] = 2;
  fb.className = 'feedback try';
  fb.textContent = 'So ist es richtig. Das Wort kommt bald wieder!';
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
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const rewards = [];

  let bonus = 0;
  if (p.lastDay !== today()) {
    bonus = 1;
    p.days++;
    p.lastDay = today();
    rewards.push(['', '☀️ Tagesbonus: +1 Extrastern']);
  }

  const before = travelIndex(p.stars);
  p.stars += stars + bonus;
  p.points += game.points;
  p.rounds++;
  if (mistakes === 0) p.perfect++;
  p.maxStreak = Math.max(p.maxStreak, game.maxStreak);

  const key = game.topic + '-' + game.level;
  const best = p.best[key] || { stars: 0, points: 0 };
  if (stars > best.stars || game.points > best.points) {
    if (best.points && game.points > best.points) rewards.push(['', '🏆 Neuer Rekord: ' + game.points + ' Punkte']);
    p.best[key] = { stars: Math.max(stars, best.stars), points: Math.max(game.points, best.points) };
  }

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

  // Stufenempfehlung
  let adv = null;
  if (stars === 3 && game.level < 3) adv = game.level + 1;
  if (stars === 1 && game.level > 1) adv = game.level - 1;
  if (adv) p.rec[game.topic] = adv;
  else if (stars >= 2) p.rec[game.topic] = game.level;

  saveState();
  lastRound = { topic: game.topic, level: game.level };

  $('resultTitle').textContent = stars === 3 ? 'Fantastisch, ' + p.name + '!' : stars === 2 ? 'Gut gemacht, ' + p.name + '!' : 'Geschafft, ' + p.name + '!';
  const st = $('resultStars');
  st.innerHTML = '';
  for (let k = 1; k <= 3; k++) st.append(el('span', k <= stars ? '' : 'off', '⭐'));
  const right = game.results.filter(Boolean).length;
  $('resultLine').textContent = right + ' von ' + game.items.length + ' gleich richtig · ' + game.points + ' Punkte';
  const rw = $('rewards');
  rw.innerHTML = '';
  rewards.forEach(([cls, text]) => rw.append(el('div', 'reward ' + cls, text)));

  const advice = $('advice');
  const advBtn = $('advBtn');
  advice.hidden = advBtn.hidden = !adv;
  if (adv) {
    advice.textContent = adv > game.level
      ? '🦉 Lilli meint: Das war super! Probier doch einmal Stern ' + adv + '.'
      : '🦉 Lilli meint: Übe noch ein bisschen auf Stern ' + adv + ', dann geht es leichter.';
    advBtn.textContent = 'Stern ' + adv + ' spielen ' + '⭐'.repeat(adv);
    advBtn.onclick = () => startGame(lastRound.topic, adv);
  }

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
  $('againBtn').addEventListener('click', () => startGame(lastRound.topic, lastRound.level));
  $('homeBtn').addEventListener('click', goHome);

  goHome();
}

init();

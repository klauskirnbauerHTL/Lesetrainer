/* =========================================================
   Lesetrainer – Ausbaustufe 3
   Vorlesen, Lautlesen, Fortschrittskurven, Editor,
   Sicherung (Export/Import), Offline-App.
   Alles bleibt auf diesem Gerät.
   ========================================================= */
'use strict';

/* =========================================================
   Vorlesen (nur Stimmen, die auf dem Gerät laufen)
   ========================================================= */
const TTS = { voice: null };

function ttsInit() {
  if (!('speechSynthesis' in window)) return;
  const pickVoice = () => {
    // Nur lokale Stimmen: Online-Stimmen würden den Text an einen Server schicken.
    const local = speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang) && v.localService);
    TTS.voice = local.find(v => /AT/i.test(v.lang)) || local.find(v => /DE/i.test(v.lang)) || local[0] || null;
    applyTtsClass();
  };
  pickVoice();
  speechSynthesis.addEventListener('voiceschanged', pickVoice);
}
function ttsOn() { return !!TTS.voice && state.tts !== false; }
function applyTtsClass() { document.documentElement.classList.toggle('tts', ttsOn()); }

function speak(text, onend) {
  if (!ttsOn()) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  try { u.voice = TTS.voice; } catch (e) { /* Stimme nicht verfügbar */ }
  u.lang = TTS.voice.lang;
  u.rate = 0.85;
  if (onend) u.onend = onend;
  speechSynthesis.speak(u);
}
let speakRun = 0;
function stopSpeak() {
  speakRun++;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  document.querySelectorAll('.sent.speaking').forEach(x => x.classList.remove('speaking'));
  const b = document.getElementById('readSpeakBtn');
  if (b) b.textContent = '🔊 Vorlesen';
}

function speakTask() {
  const q = document.querySelector('#taskShow .question');
  speak(q ? q.textContent : $('taskQ').textContent);
}

function speakSection() {
  const btn = $('readSpeakBtn');
  if (btn.textContent.startsWith('⏹')) { stopSpeak(); return; }
  const run = ++speakRun;
  const sents = [...$('readText').children];
  reading.helped = true;
  btn.textContent = '⏹ Stopp';
  let k = 0;
  const next = () => {
    if (run !== speakRun) return;
    sents.forEach((x, j) => x.classList.toggle('speaking', j === k));
    if (k >= sents.length) { btn.textContent = '🔊 Vorlesen'; return; }
    speak(sents[k].textContent, () => { k++; next(); });
  };
  next();
}

/* =========================================================
   Lautlesen mit Stoppuhr
   ========================================================= */
let aloud = null;

function bestAloud(p, id) {
  return p.laut.filter(x => x.id === id).reduce((b, x) => (!b || x.wcpm > b.wcpm ? x : b), null);
}

function openAloud(t) {
  const p = profile();
  aloud = { text: t, start: 0, sec: 0, err: 0, timer: null, big: !!(aloud && aloud.big) };
  $('aloudAvatar').textContent = p.avatar;
  $('aloudTitle').textContent = t.titel;
  const box = $('aloudText');
  box.innerHTML = '';
  box.append(el('p', 'aloud-title', t.e + ' ' + t.titel));
  t.teile.forEach(x => box.append(el('p', '', x)));
  resetAloud();
  showScreen('aloud');
}

function resetAloud() {
  clearInterval(aloud.timer);
  aloud.start = 0;
  aloud.err = 0;
  $('stopwatch').textContent = '0:00';
  $('stopwatch').classList.remove('running');
  $('aloudInfo').hidden = false;
  $('aloudStartBtn').hidden = false;
  $('aloudStopBtn').hidden = true;
  $('aloudDone').hidden = true;
  $('aloudText').classList.toggle('big', aloud.big);
  $('aloudBigBtn').setAttribute('aria-pressed', aloud.big);
}

function startAloud() {
  aloud.start = Date.now();
  $('aloudStartBtn').hidden = true;
  $('aloudStopBtn').hidden = false;
  $('aloudInfo').hidden = true;
  $('stopwatch').classList.add('running');
  aloud.timer = setInterval(() => {
    $('stopwatch').textContent = fmtTime((Date.now() - aloud.start) / 1000);
  }, 250);
  sfx.tap();
}

function stopAloud() {
  clearInterval(aloud.timer);
  aloud.sec = Math.max(1, (Date.now() - aloud.start) / 1000);
  $('stopwatch').textContent = fmtTime(aloud.sec);
  $('stopwatch').classList.remove('running');
  $('aloudStopBtn').hidden = true;
  $('aloudDone').hidden = false;
  const words = wordCount(aloud.text);
  aloud.wpm = Math.round(words / (aloud.sec / 60));
  $('aloudTime').textContent = words + ' Wörter in ' + fmtTime(aloud.sec) + ' Minuten · ' + aloud.wpm + ' Wörter pro Minute';
  updateWcpm();
  sfx.good();
}

function updateWcpm() {
  const words = wordCount(aloud.text);
  aloud.wcpm = Math.max(0, Math.round((words - aloud.err) / (aloud.sec / 60)));
  $('errCount').textContent = aloud.err;
  $('aloudWcpm').textContent = aloud.err
    ? 'Ohne Verleser: ' + aloud.wcpm + ' richtige Wörter pro Minute'
    : aloud.wpm > 250 ? 'Ganz schön schnell! Hast du wirklich alles laut gelesen? 😉' : '';
}

function saveAloud() {
  game = {
    topic: 'laut', level: aloud.text.stufe, text: aloud.text,
    aloud: { sec: aloud.sec, wpm: aloud.wpm, err: aloud.err, wcpm: aloud.wcpm },
    items: [{ key: null }], results: [true], i: 0, points: aloud.wcpm, streak: 0, maxStreak: 0, attempts: 0, done: true
  };
  endGame();
}

/* =========================================================
   Fortschrittskurve (Wörter pro Minute)
   ========================================================= */
const SERIES = [
  { id: 'laut', name: 'Lautlesen', color: '#1f6fe0' },
  { id: 'leise', name: 'Lesetexte', color: '#e8590c' }
];

function progressData(p) {
  const title = id => (TEXTE.find(t => t.id === id) || { titel: 'Text' }).titel;
  const laut = p.laut.map(x => ({ s: 'laut', ts: x.t, d: x.d, v: x.wcpm, label: title(x.id) + (x.err ? ' (' + x.err + '× verlesen)' : '') }));
  const leise = p.log.filter(e => e.t === 'texte' && e.wpm && e.wpm <= 220)
    .map((e, k) => ({ s: 'leise', ts: e.ts || Date.parse(e.d) - k, d: e.d, v: e.wpm, label: title(e.x) }));
  const all = laut.concat(leise).sort((a, b) => a.ts - b.ts).slice(-30);
  all.forEach((pt, k) => { pt.x = k; });
  return all;
}

function renderProgressInto(container, p, forTeacher) {
  const pts = progressData(p);
  const wrap = el('div', 'chart-wrap');
  container.append(wrap);
  if (pts.length < 2) {
    wrap.append(el('p', 'hint', forTeacher
      ? 'Noch zu wenig Daten für eine Kurve. Sie entsteht aus Lautlesen und Lesetexten.'
      : 'Lies ein paar Texte (📖 Lesetexte oder 🎤 Lautlesen), dann siehst du hier, wie du immer flüssiger liest.'));
  } else {
    wrap.append(buildChart(pts));
  }

  const laut = p.laut.slice(-8).reverse();
  if (laut.length) {
    container.append(el('h3', '', '🎤 Lautlesen'));
    const tt = el('table', 'mini-table');
    const hr = el('tr');
    ['Tag', 'Text', 'Zeit', 'W/Min.', 'Verlesen'].forEach(h => hr.append(el('th', '', h)));
    tt.append(hr);
    laut.forEach(x => {
      const tx = TEXTE.find(t => t.id === x.id);
      const tr = el('tr');
      tr.append(el('td', '', fmtDay(x.d)), el('td', '', tx ? tx.e + ' ' + tx.titel : x.id), el('td', '', fmtTime(x.sec)),
        el('td', '', x.wcpm), el('td', '', x.err));
      tt.append(tr);
    });
    container.append(tt);
  }
}

function buildChart(pts) {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 520, H = 230, L = 40, R = 92, T = 16, B = 28;
  const mk = (tag, attrs, text) => {
    const n = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (text != null) n.textContent = text;
    return n;
  };
  const maxV = Math.max(...pts.map(p => p.v));
  const yMax = Math.max(40, Math.ceil(maxV * 1.15 / 20) * 20);
  const n = pts.length;
  const x = i => L + (n === 1 ? (W - L - R) / 2 : i * (W - L - R) / (n - 1));
  const y = v => T + (H - T - B) * (1 - v / yMax);

  const box = el('div', 'chart');
  const legend = el('div', 'chart-legend');
  const used = SERIES.filter(s => pts.some(p => p.s === s.id));
  used.forEach(s => {
    const it = el('span', 'lg-item');
    const sw = el('i');
    sw.style.background = s.color;
    it.append(sw, document.createTextNode(s.name));
    legend.append(it);
  });
  if (used.length > 1) box.append(legend);

  const svg = mk('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Wörter pro Minute im Verlauf' });
  // Raster und Achse
  [0, 0.5, 1].forEach(f => {
    const v = Math.round(yMax * f);
    svg.append(mk('line', { x1: L, x2: W - R + 8, y1: y(v), y2: y(v), class: 'grid' }));
    svg.append(mk('text', { x: L - 6, y: y(v) + 4, class: 'axis', 'text-anchor': 'end' }, v));
  });
  svg.append(mk('text', { x: L, y: H - 6, class: 'axis' }, fmtDay(pts[0].d)));
  svg.append(mk('text', { x: W - R, y: H - 6, class: 'axis', 'text-anchor': 'end' }, fmtDay(pts[n - 1].d)));

  const tip = el('p', 'chart-tip', 'Tippe auf einen Punkt für Details.');
  const ends = [];
  used.forEach(s => {
    const sp = pts.filter(p => p.s === s.id);
    if (sp.length > 1) {
      svg.append(mk('polyline', { points: sp.map(p => x(p.x) + ',' + y(p.v)).join(' '), fill: 'none', stroke: s.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    }
    sp.forEach(p => {
      svg.append(mk('circle', { cx: x(p.x), cy: y(p.v), r: 4.5, fill: s.color, stroke: '#fff', 'stroke-width': 2 }));
      const hit = mk('circle', { cx: x(p.x), cy: y(p.v), r: 13, fill: 'transparent', class: 'hit', tabindex: 0 });
      const txt = fmtDay(p.d) + ' · ' + s.name + ' · ' + p.label + ': ' + p.v + ' Wörter pro Minute';
      hit.append(mk('title', {}, txt));
      const show = () => { tip.textContent = txt; };
      hit.addEventListener('mouseenter', show);
      hit.addEventListener('focus', show);
      hit.addEventListener('click', show);
      svg.append(hit);
    });
    const last = sp[sp.length - 1];
    ends.push({ s, y: y(last.v), x: x(last.x) });
  });
  // Direkte Beschriftung am Linienende (Abstand halten)
  ends.sort((a, b) => a.y - b.y);
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 16) ends[k].y = ends[k - 1].y + 16;
  ends.forEach(e => svg.append(mk('text', { x: W - R + 14, y: e.y + 4, class: 'end-label' }, e.s.name)));

  box.append(svg, tip);
  box.append(el('p', 'chart-note', 'Wörter pro Minute. Beim Lautlesen zählen nur richtig gelesene Wörter.'));
  return box;
}

/* =========================================================
   Eigene Inhalte (Editor)
   ========================================================= */
const BASE = {
  silben: JSON.parse(JSON.stringify(SILBEN_WOERTER)),
  stolper: JSON.parse(JSON.stringify(STOLPER_SAETZE)),
  pfad: JSON.parse(JSON.stringify(GESCHICHTEN)),
  texte: TEXTE.slice()
};

function applyCustom() {
  const c = state.custom;
  [1, 2, 3].forEach(l => {
    SILBEN_WOERTER[l].splice(0, Infinity, ...BASE.silben[l]);
    STOLPER_SAETZE[l].splice(0, Infinity, ...BASE.stolper[l]);
    GESCHICHTEN[l].splice(0, Infinity, ...BASE.pfad[l]);
  });
  TEXTE.splice(0, Infinity, ...BASE.texte);
  c.silben.forEach(x => SILBEN_WOERTER[x.l].push(x.w + '|' + x.e));
  c.stolper.forEach(x => STOLPER_SAETZE[x.l].push(x.s));
  c.pfad.forEach(x => GESCHICHTEN[x.l].push(x.story));
  c.texte.forEach(x => TEXTE.push(x));
}

const EDIT_TABS = [
  ['silben', 'Wörter'], ['stolper', 'Stolpersätze'], ['texte', 'Texte'], ['pfad', 'Geschichten']
];
let editTab = 'silben';

function field(label, input) {
  const l = el('label', 'field');
  l.append(el('span', '', label), input);
  return l;
}
function input(attrs) {
  const i = el(attrs.tag || 'input', 'ed-input');
  Object.entries(attrs).forEach(([k, v]) => { if (k !== 'tag') i.setAttribute(k, v); });
  return i;
}
function levelSelect(withAuto) {
  const s = el('select', 'ed-input');
  [1, 2, 3].forEach(l => { const o = el('option', '', 'Stern ' + l); o.value = l; s.append(o); });
  return s;
}

function renderEditor() {
  const tabs = $('editorTabs');
  tabs.innerHTML = '';
  EDIT_TABS.forEach(([id, label]) => {
    const n = state.custom[id].length;
    const b = el('button', '', label + (n ? ' (' + n + ')' : ''));
    b.type = 'button';
    b.setAttribute('aria-checked', id === editTab);
    b.addEventListener('click', () => { editTab = id; renderEditor(); });
    tabs.append(b);
  });
  const body = $('editorBody');
  body.innerHTML = '';
  const form = el('div', 'ed-form');
  const msg = el('p', 'ed-msg');
  const addBtn = el('button', 'btn btn-go ed-add', '➕ Hinzufügen');
  addBtn.type = 'button';
  let collect;

  if (editTab === 'silben') {
    const w = input({ placeholder: 'z. B. Pa-ra-dei-ser', autocomplete: 'off' });
    const e = input({ placeholder: 'z. B. 🍅', maxlength: 8, autocomplete: 'off' });
    const l = levelSelect();
    form.append(el('p', 'hint', 'Für Silbenlesen: das Wort mit Bindestrichen zwischen den Silben und ein Emoji als Bild.'),
      field('Wort in Silben', w), field('Bild (Emoji)', e), field('Stufe', l));
    collect = () => {
      const word = w.value.trim();
      if (!/^[A-Za-zÄÖÜäöüß]+(-[A-Za-zÄÖÜäöüß]+)*$/.test(word)) throw 'Bitte nur Buchstaben und Bindestriche zwischen den Silben verwenden.';
      if (!e.value.trim()) throw 'Bitte ein Emoji als Bild eingeben.';
      return { w: word, e: e.value.trim(), l: +l.value };
    };
  } else if (editTab === 'stolper') {
    const s = input({ tag: 'textarea', rows: 2, placeholder: 'z. B. Zur Jause esse ich eine #Wolke Semmel.' });
    const l = levelSelect();
    form.append(el('p', 'hint', 'Schreib den Satz und setze ein # direkt vor das Stolperwort.'), field('Satz', s), field('Stufe', l));
    collect = () => {
      const t = s.value.trim().replace(/\s+/g, ' ');
      if ((t.match(/#/g) || []).length !== 1 || !/(^|\s)#[A-Za-zÄÖÜäöüß]/.test(t)) throw 'Bitte genau ein # direkt vor das Stolperwort setzen.';
      if (t.split(' ').length < 4) throw 'Der Satz ist zu kurz.';
      return { s: t, l: +l.value };
    };
  } else if (editTab === 'pfad') {
    const s = input({ tag: 'textarea', rows: 5, placeholder: 'Ein Satz pro Zeile, in der richtigen Reihenfolge' });
    const l = levelSelect();
    form.append(el('p', 'hint', 'Für den Lesepfad: 3 bis 6 Sätze, jeder in einer eigenen Zeile, in der richtigen Reihenfolge.'), field('Geschichte', s), field('Stufe', l));
    collect = () => {
      const lines = s.value.split('\n').map(x => x.trim()).filter(Boolean);
      if (lines.length < 3 || lines.length > 6) throw 'Bitte 3 bis 6 Sätze eingeben.';
      if (new Set(lines).size !== lines.length) throw 'Zwei Sätze sind gleich. Bitte unterschiedliche Sätze verwenden.';
      return { story: lines, l: +l.value };
    };
  } else {
    const ti = input({ placeholder: 'Titel', autocomplete: 'off' });
    const e = input({ placeholder: '📄', maxlength: 8, autocomplete: 'off' });
    const l = levelSelect();
    const w = el('select', 'ed-input');
    Object.entries(WELTEN).forEach(([id, W]) => { const o = el('option', '', W.icon + ' ' + W.name); o.value = id; w.append(o); });
    const tx = input({ tag: 'textarea', rows: 7, placeholder: 'Der Text. Eine leere Zeile beginnt einen neuen Abschnitt.' });
    const qs = input({ tag: 'textarea', rows: 4, placeholder: 'Wie heißt der Hund? | Bello | Rex | Struppi\nDer Hund ist braun. | stimmt' });
    form.append(field('Titel', ti), field('Bild (Emoji)', e), field('Stufe', l), field('Welt', w), field('Text', tx),
      el('p', 'hint', 'Fragen: eine pro Zeile. Auswahlfrage: Frage | richtige Antwort | falsche Antwort | falsche Antwort. Aussage: Aussage | stimmt (oder: stimmt nicht).'),
      field('Fragen', qs));
    collect = () => {
      if (!ti.value.trim()) throw 'Bitte einen Titel eingeben.';
      const teile = tx.value.split(/\n\s*\n/).map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean);
      if (!teile.length) throw 'Bitte einen Text eingeben.';
      const fragen = qs.value.split('\n').map(x => x.trim()).filter(Boolean).map((line, k) => {
        const parts = line.split('|').map(x => x.trim()).filter(Boolean);
        if (parts.length === 2 && /^stimmt( nicht)?$/i.test(parts[1])) return { q: parts[0], jn: !/nicht/i.test(parts[1]) };
        if (parts.length >= 3) return { q: parts[0], a: parts[1], d: parts.slice(2, 5) };
        throw 'Fragen, Zeile ' + (k + 1) + ': Bitte „Frage | richtig | falsch | falsch“ oder „Aussage | stimmt“ schreiben.';
      });
      if (!fragen.length) throw 'Bitte mindestens eine Frage eingeben.';
      return { id: 'eigen-' + Date.now().toString(36), eigen: true, welt: w.value, stufe: +l.value, titel: ti.value.trim(), e: e.value.trim() || '📄', teile, fragen };
    };
  }

  addBtn.addEventListener('click', () => {
    try {
      const item = collect();
      state.custom[editTab].push(item);
      saveState();
      applyCustom();
      sfx.good();
      renderEditor();
      toast('✔ Gespeichert');
    } catch (err) {
      msg.textContent = typeof err === 'string' ? err : 'Das hat nicht geklappt.';
      sfx.try();
    }
  });
  form.append(msg, addBtn);
  body.append(form);

  // Liste der eigenen Inhalte
  const items = state.custom[editTab];
  if (items.length) {
    body.append(el('h3', '', 'Bereits angelegt'));
    const ul = el('ul', 'ed-list');
    items.forEach((it, k) => {
      const li = el('li');
      const label = editTab === 'silben' ? it.e + ' ' + it.w
        : editTab === 'stolper' ? it.s
        : editTab === 'pfad' ? it.story.join(' ')
        : it.e + ' ' + it.titel + ' (' + it.fragen.length + ' Fragen)';
      li.append(el('span', 'ed-l', '★' + (it.l || it.stufe)), el('span', 'ed-t', label));
      const del = el('button', 'ed-del', '🗑️');
      del.type = 'button';
      del.setAttribute('aria-label', 'Löschen');
      del.addEventListener('click', () => {
        if (!del.dataset.sure) { del.dataset.sure = '1'; del.textContent = 'Löschen?'; return; }
        state.custom[editTab].splice(k, 1);
        saveState();
        applyCustom();
        renderEditor();
      });
      li.append(del);
      ul.append(li);
    });
    body.append(ul);
  }
}

/* =========================================================
   Sicherung: Export und Import als Datei
   ========================================================= */
function exportBackup() {
  const data = { app: 'lesetrainer', version: 1, exported: new Date().toISOString(), state };
  const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  const d = new Date();
  a.href = URL.createObjectURL(blob);
  a.download = 'lesetrainer-sicherung-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('💾 Sicherung gespeichert');
}

function readBackup(file) {
  const box = $('importBox');
  box.innerHTML = '';
  const r = new FileReader();
  r.onload = () => {
    let data;
    try {
      data = JSON.parse(r.result);
      if (data.app !== 'lesetrainer' || !data.state || !Array.isArray(data.state.profiles)) throw 0;
    } catch (e) {
      box.append(el('p', 'ed-msg', 'Diese Datei ist keine Sicherung vom Lesetrainer.'));
      return;
    }
    const s = data.state;
    const nCustom = Object.values(Object.assign(emptyCustom(), s.custom)).reduce((a, x) => a + x.length, 0);
    const when = data.exported ? new Date(data.exported).toLocaleDateString('de-AT') : '?';
    const card = el('div', 'import-card');
    card.append(el('p', '', 'Sicherung vom ' + when + ': ' + s.profiles.length + (s.profiles.length === 1 ? ' Kind' : ' Kinder') + ', ' + nCustom + ' eigene Inhalte.'));
    const add = el('button', 'btn btn-go', 'Dazuladen');
    const repl = el('button', 'btn btn-soft danger', 'Alles ersetzen');
    const cancel = el('button', 'btn btn-soft', 'Abbrechen');
    [add, repl, cancel].forEach(b => { b.type = 'button'; });
    card.append(el('p', 'hint', '„Dazuladen“ ergänzt Kinder, die es hier noch nicht gibt, und eigene Inhalte. „Alles ersetzen“ überschreibt alles auf diesem Gerät, auch den PIN.'));
    add.addEventListener('click', () => { mergeBackup(s); box.innerHTML = ''; });
    repl.addEventListener('click', () => {
      if (!repl.dataset.sure) { repl.dataset.sure = '1'; repl.textContent = 'Wirklich alles ersetzen?'; return; }
      localStorage.setItem(STORE_KEY, JSON.stringify(s));
      state = loadState();
      state.current = null;
      saveState();
      applyCustom();
      applyTtsClass();
      box.innerHTML = '';
      toast('📂 Sicherung geladen');
      renderTeacher();
      renderEditor();
      renderTtsSetting();
    });
    cancel.addEventListener('click', () => { box.innerHTML = ''; });
    card.append(add, repl, cancel);
    box.append(card);
  };
  r.readAsText(file);
}

function mergeBackup(s) {
  const have = new Set(state.profiles.map(p => p.id));
  let added = 0;
  s.profiles.forEach(p => {
    if (have.has(p.id)) return;
    state.profiles.push(Object.assign(newProfile(p.name, p.avatar), p));
    added++;
  });
  const c = Object.assign(emptyCustom(), s.custom);
  let addedC = 0;
  Object.keys(state.custom).forEach(k => {
    const seen = new Set(state.custom[k].map(x => JSON.stringify(x)));
    c[k].forEach(x => { if (!seen.has(JSON.stringify(x))) { state.custom[k].push(x); addedC++; } });
  });
  saveState();
  applyCustom();
  toast('📂 ' + added + (added === 1 ? ' Kind' : ' Kinder') + ' und ' + addedC + ' Inhalte dazugeladen');
  renderTeacher();
  renderEditor();
}

/* =========================================================
   Einstellungen der Lehrkraft
   ========================================================= */
function renderTtsSetting() {
  const t = $('ttsToggle');
  t.checked = state.tts !== false;
  t.disabled = !TTS.voice;
  $('ttsInfo').textContent = TTS.voice
    ? 'Stimme „' + TTS.voice.name + '“ läuft direkt auf diesem Gerät, ohne Internet.'
    : 'Auf diesem Gerät gibt es keine deutsche Stimme, die ohne Internet funktioniert. Daher ist das Vorlesen aus.';
}

/* =========================================================
   Start
   ========================================================= */
function initExtras() {
  applyCustom();
  ttsInit();

  $('taskSpeak').addEventListener('click', speakTask);
  $('readSpeakBtn').addEventListener('click', speakSection);

  $('aloudQuitBtn').addEventListener('click', () => { clearInterval(aloud.timer); goHome(); });
  $('aloudStartBtn').addEventListener('click', startAloud);
  $('aloudStopBtn').addEventListener('click', stopAloud);
  $('aloudRetryBtn').addEventListener('click', resetAloud);
  $('aloudSaveBtn').addEventListener('click', saveAloud);
  $('errPlus').addEventListener('click', () => { aloud.err = Math.min(aloud.err + 1, wordCount(aloud.text)); updateWcpm(); });
  $('errMinus').addEventListener('click', () => { aloud.err = Math.max(0, aloud.err - 1); updateWcpm(); });
  $('aloudBigBtn').addEventListener('click', () => {
    aloud.big = !aloud.big;
    $('aloudText').classList.toggle('big', aloud.big);
    $('aloudBigBtn').setAttribute('aria-pressed', aloud.big);
  });

  $('exportBtn').addEventListener('click', exportBackup);
  $('importBtn').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', ev => {
    const f = ev.target.files[0];
    if (f) readBackup(f);
    ev.target.value = '';
  });
  $('ttsToggle').addEventListener('change', ev => { state.tts = ev.target.checked; saveState(); applyTtsClass(); });

  // Lehrkraft-Ansicht: Editor und Einstellungen mitzeichnen
  const origShow = showTeacherBody;
  showTeacherBody = function () {
    origShow();
    renderEditor();
    renderTtsSetting();
  };

  // Offline-App (nur über http/https, nicht bei file://)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

initExtras();
init();

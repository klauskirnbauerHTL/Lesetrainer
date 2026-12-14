/* Lesetrainer – Kleiderschrank und Shop.
   Lesemünzen, Teile und die angezogene Figur werden nur im localStorage gespeichert. */

let shopTab = 'figur';
let shopSel = null;      // gewähltes Teil (zum Anprobieren)
let shopOnlyMine = false;

function itemLock(p, it) {
  if (it.reise !== undefined && p.stars < REISE[it.reise].need) return '🔒 Ab ' + REISE[it.reise].name + ' auf der Lesereise';
  if (it.badge && !p.badges.includes(it.badge)) {
    const b = BADGES.find(x => x.id === it.badge);
    return '🔒 Mit dem Abzeichen „' + (b ? b.name : it.badge) + '“' + (b ? ' (' + b.desc + ')' : '');
  }
  return '';
}

function openShop() {
  const p = profile();
  shopTab = p.figur ? 'hut' : 'figur';
  shopSel = null;
  renderShop();
  showScreen('shop');
}

function renderShop() {
  const p = profile();
  $('shopCoins').textContent = p.coins + ' 🪙';
  renderStage();
  renderShopTabs();
  renderShopGrid();
}

function renderStage() {
  const p = profile();
  const stage = $('shopStage');
  const action = $('shopAction');
  const name = $('shopName');
  const desc = $('shopDesc');
  action.hidden = true;
  action.disabled = false;
  action.className = 'btn btn-go';
  $('shopUndress').hidden = $('shopPhoto').hidden = !p.figur;

  if (!p.figur) {
    stage.innerHTML = '<div class="stage-empty">' + p.avatar + '</div>';
    name.textContent = 'Such dir eine Figur aus!';
    desc.textContent = 'Tippe unten auf ein Tier. Danach kannst du es anziehen.';
    return;
  }
  const it = shopSel ? ITEM[shopSel] : null;
  const probe = it ? { [it.slot]: it.id } : null;
  stage.innerHTML = figurSVG(p.figur, { probe, vb: '-6 -8 212 262' });

  if (!it) {
    name.textContent = p.name + ' als ' + ARTEN[p.figur.art].name;
    const n = Object.keys(p.figur.an).length;
    desc.textContent = n ? 'Tippe auf ein Teil, um es anzuprobieren.' : 'Tippe auf ein Teil, um es anzuprobieren. Mit Lesemünzen kannst du es kaufen.';
    return;
  }
  name.textContent = it.name;
  const own = p.schrank.includes(it.id);
  const worn = p.figur.an[it.slot] === it.id;
  const lock = own ? '' : itemLock(p, it);
  desc.textContent = it.desc || '';
  if (it.at) desc.prepend(el('span', 'at-flag', ''), ' ');
  action.hidden = false;
  if (own) {
    action.textContent = worn ? 'Ausziehen' : 'Anziehen ✔';
    if (worn) action.className = 'btn btn-soft';
    action.onclick = () => {
      if (worn) delete p.figur.an[it.slot];
      else p.figur.an[it.slot] = it.id;
      if (worn) shopSel = null;
      sfx.tap();
      saveState();
      renderShop();
    };
  } else if (lock) {
    action.textContent = lock;
    action.disabled = true;
    action.className = 'btn btn-soft locked';
  } else if (p.coins >= it.price) {
    action.textContent = 'Kaufen für ' + it.price + ' 🪙';
    action.onclick = () => buyItem(it);
  } else {
    const miss = it.price - p.coins;
    action.textContent = 'Noch ' + miss + ' 🪙 sammeln';
    action.disabled = true;
    action.className = 'btn btn-soft locked';
    desc.textContent += ' Lies weiter, dann hast du bald genug Münzen!';
  }
}

function buyItem(it) {
  const p = profile();
  if (p.schrank.includes(it.id) || p.coins < it.price || itemLock(p, it)) return;
  p.coins -= it.price;
  p.schrank.push(it.id);
  p.figur.an[it.slot] = it.id;
  const news = [];
  BADGES.forEach(b => {
    if (!p.badges.includes(b.id) && b.test(p)) { p.badges.push(b.id); news.push(b); }
  });
  saveState();
  sfx.win();
  confetti(70);
  toast('🎉 Neu im Kleiderschrank: ' + it.name);
  news.forEach(b => toast(b.icon + ' Neues Abzeichen: ' + b.name));
  const st = $('shopStage');
  renderShop();
  st.classList.remove('jump');
  void st.offsetWidth;
  st.classList.add('jump');
}

function renderShopTabs() {
  const p = profile();
  const box = $('shopTabs');
  box.innerHTML = '';
  const tabs = [['figur', '🧸', 'Figur']].concat(SLOT_IDS.map(s => [s, SLOTS[s].icon, SLOTS[s].name]));
  tabs.forEach(([id, icon, label]) => {
    const b = el('button', 'shop-tab');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', id === shopTab);
    b.disabled = !p.figur && id !== 'figur';
    b.append(el('span', 't-ic', icon), el('span', 't-lb', label));
    if (id !== 'figur') {
      const all = ITEMS.filter(i => i.slot === id);
      const mine = all.filter(i => p.schrank.includes(i.id)).length;
      b.append(el('small', '', mine + '/' + all.length));
    }
    b.addEventListener('click', () => { shopTab = id; shopSel = null; sfx.tap(); renderShop(); b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    box.append(b);
  });
}

function renderShopGrid() {
  const p = profile();
  const grid = $('shopGrid');
  const filter = $('shopFilter');
  grid.innerHTML = '';
  filter.innerHTML = '';

  if (shopTab === 'figur') {
    ART_IDS.forEach(a => {
      const t = el('button', 'shop-item' + (p.figur && p.figur.art === a ? ' worn' : ''));
      t.type = 'button';
      t.innerHTML = figurSVG({ art: a, an: {} }, { vb: '8 -4 184 184', noShadow: true });
      t.append(el('span', 'i-name', ARTEN[a].name), el('span', 'i-tag free', p.figur && p.figur.art === a ? '✔ Das bist du' : 'gratis'));
      t.addEventListener('click', () => {
        if (!p.figur) p.figur = { art: a, an: {} };
        else p.figur.art = a;
        p.avatar = ARTEN[a].emoji;
        saveState();
        sfx.good();
        toast(ARTEN[a].emoji + ' Du bist jetzt ' + (a === 'kuh' || a === 'eule' || a === 'katze' ? 'eine ' : 'ein ') + ARTEN[a].name + '!');
        renderShop();
      });
      grid.append(t);
    });
    filter.append(el('p', 'hint', 'Du kannst dein Tier jederzeit wechseln. Deine Sachen bleiben im Kleiderschrank.'));
    return;
  }

  const seg = el('div', 'segmented');
  [[false, '🛍️ Alle Teile'], [true, '🧺 Meine Teile']].forEach(([v, label]) => {
    const b = el('button', '', label);
    b.type = 'button';
    b.setAttribute('aria-checked', shopOnlyMine === v);
    b.addEventListener('click', () => { shopOnlyMine = v; sfx.tap(); renderShopGrid(); });
    seg.append(b);
  });
  filter.append(seg);

  let list = ITEMS.filter(i => i.slot === shopTab);
  if (shopOnlyMine) list = list.filter(i => p.schrank.includes(i.id));
  // Gekauftes zuerst, dann freie Teile nach Preis, gesperrte am Ende
  const rank = i => p.schrank.includes(i.id) ? 0 : itemLock(p, i) ? 2 : 1;
  list.sort((a, b) => rank(a) - rank(b) || a.price - b.price);
  if (!list.length) grid.append(el('p', 'hint', 'Hier ist noch nichts. Schau bei „Alle Teile“, was es zu kaufen gibt!'));

  list.forEach(it => {
    const own = p.schrank.includes(it.id);
    const worn = p.figur.an[it.slot] === it.id;
    const lock = own ? '' : itemLock(p, it);
    const t = el('button', 'shop-item' + (worn ? ' worn' : '') + (shopSel === it.id ? ' sel' : '') + (lock ? ' locked' : ''));
    t.type = 'button';
    t.innerHTML = figurSVG(p.figur, { only: { [it.slot]: it.id }, vb: SLOTS[it.slot].vb, noShadow: true });
    let tag;
    if (worn) tag = el('span', 'i-tag on', '✔ an');
    else if (own) tag = el('span', 'i-tag own', 'deins');
    else if (lock) tag = el('span', 'i-tag lock', '🔒');
    else tag = el('span', 'i-tag' + (p.coins >= it.price ? '' : ' poor'), it.price + ' 🪙');
    const nm = el('span', 'i-name', it.name);
    if (it.at) nm.prepend(el('span', 'at-flag', ''), ' ');
    t.append(nm, tag);
    t.addEventListener('click', () => {
      shopSel = shopSel === it.id ? null : it.id;
      sfx.tap();
      renderStage();
      grid.querySelectorAll('.shop-item').forEach(x => x.classList.remove('sel'));
      if (shopSel) t.classList.add('sel');
    });
    grid.append(t);
  });
}

/* Foto der Figur als PNG-Datei speichern (wird nur auf dem Gerät erzeugt) */
function shopPhoto() {
  const p = profile();
  if (!p.figur) return;
  const svg = figurSVG(p.figur, { happy: true, vb: '-20 -10 240 270' });
  const img = new Image();
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  img.onload = () => {
    const cv = document.createElement('canvas');
    cv.width = 720; cv.height = 900;
    const g = cv.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 720, 900);
    grd.addColorStop(0, '#ffd36e'); grd.addColorStop(1, '#ff9a8b');
    g.fillStyle = grd;
    g.fillRect(0, 0, 720, 900);
    g.drawImage(img, 0, 0, 720, 810);
    g.fillStyle = '#3a2a4d';
    g.font = '800 54px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.fillText(p.name, 360, 872);
    URL.revokeObjectURL(url);
    cv.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'lesetrainer-figur-' + p.name.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-') + '.png';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('📸 Foto gespeichert');
    });
  };
  img.src = url;
}

function initShop() {
  $('shopBtn').addEventListener('click', openShop);
  $('shopBackBtn').addEventListener('click', goHome);
  $('shopUndress').addEventListener('click', () => {
    const p = profile();
    p.figur.an = {};
    shopSel = null;
    saveState();
    sfx.tap();
    renderShop();
  });
  $('shopPhoto').addEventListener('click', shopPhoto);
}

initShop();

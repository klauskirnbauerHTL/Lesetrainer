/* Lesetrainer – Offline-Speicher.
   Lädt alle Dateien einmal und liefert sie danach auch ohne Internet aus.
   Bei bestehender Verbindung wird im Hintergrund die neueste Version geholt. */
const CACHE = 'lesetrainer-v4';
const FILES = [
  './', 'index.html', 'css/style.css',
  'js/data.js', 'js/welten.js', 'js/figuren.js', 'js/app.js', 'js/shop.js', 'js/extras.js',
  'fonts/baloo2.woff2', 'fonts/andika-400.woff2', 'fonts/andika-700.woff2',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  ev.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || fresh;
  }));
});

const CACHE_NAME = 'math-5a-xishi-v27';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/decimal.js',
  './js/helpers.js',
  './js/svg.js',
  './js/units/u1_dec_props.js',
  './js/units/u2_motion.js',
  './js/units/u3_dec_addsub.js',
  './js/units/u4_triangle.js',
  './js/units/u5_dec_mul.js',
  './js/units/u6_area.js',
  './js/units/u7_letters_sports.js',
  './js/sprint.js',
  './js/app.js'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

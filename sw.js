/* Dispatch service worker: app files network-first and revalidated (so updates arrive), fonts and Wikipedia images cache-first. */
const SHELL = 'dispatch-shell-v3';
const RUNTIME = 'dispatch-runtime-v1';
const FILES = [
  './', 'index.html', 'css/styles.css',
  'js/store.js', 'js/narration.js', 'js/audio.js', 'js/wiki.js', 'js/personalise.js', 'js/quiz.js', 'js/app.js',
  'data/history.js', 'data/geography.js', 'data/science.js', 'data/discover.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Narration audio goes straight to the network: media needs real range requests (Safari),
  // and two hours of audio shouldn't fill the offline cache.
  if (url.origin === self.location.origin && /\/audio\//.test(url.pathname)) return;

  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('index.html')))
    );
    return;
  }

  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'upload.wikimedia.org') {
    e.respondWith(caches.open(RUNTIME).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); trim(c, 400); }
      return res;
    }));
  }
});

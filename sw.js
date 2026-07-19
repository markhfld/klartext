// Offline is not a nice-to-have here: the app has no backend and must work on a
// train with no signal. Everything is same-origin static, so the strategy is
// simply cache-first with a background refresh.
//
// Bump CACHE whenever shell files change, or clients keep the old copy forever.

const CACHE = 'klartext-v1';

const SHELL = [
  '.',
  'index.html',
  'css/styles.css',
  'manifest.webmanifest',
  'icons/icon.svg',
  'js/app.js',
  'js/store.js',
  'js/level.js',
  'js/grammar.js',
  'js/reading.js',
  'js/vocab.js',
  'js/content.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // Individual addAll failures would abort the whole install, and content
      // files come and go — tolerate misses.
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => hit); // offline: fall back to whatever we have

      // Serve cache immediately when we have it; refresh in the background.
      return hit || network;
    })
  );
});

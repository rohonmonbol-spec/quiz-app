const VERSION = '1.0.4'; // Increment version for service worker update
const CACHE_NAME = `gk-sprint-v${VERSION}`;
const CORE_ASSETS = [
  './',
  `./index.html?v=${VERSION}`,
  `./login.html?v=${VERSION}`,
  `./signup.html?v=${VERSION}`,
  `./styles.css?v=${VERSION}`,
  `./app.js?v=${VERSION}`,
  `./auth.js?v=${VERSION}`,
  `./theme.js?v=${VERSION}`,
  `./login.js?v=${VERSION}`,
  `./signup.js?v=${VERSION}`,
  `./manifest.json?v=${VERSION}`,
  `./offline.html?v=${VERSION}`,
  `./icons/logo.svg?v=${VERSION}`
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match('./offline.html'))
    );
    return;
  }

  if (request.destination === 'image' || request.url.includes('logo.svg')) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
        return cachedResponse || fetch(request).then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(request, { ignoreSearch: true });
      const networkPromise = fetch(request).then((response) => {
        if (response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      }).catch((err) => {
        if (!cachedResponse) throw err;
      });

      return cachedResponse || networkPromise;
    })
  );
});

const CACHE_NAME = 'contact-card-cache-v5';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.v2.css',
  '/js/script.v2.js',
  '/profile.jpg',
  '/resume.pdf',
  '/manifest.json',
  '/images/placeholder.svg',
  'https://cdn.jsdelivr.net/npm/qrcodejs/qrcode.min.js'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // Force activation
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim()) // Take control of all clients
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true })
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).catch(() => {
          if (event.request.destination === 'image') {
            return caches.match('/images/placeholder.svg');
          }
        });
      })
  );
});

const CACHE_NAME = 'glass-meeting-notes-v4-' + self.registration.scope;
const ASSETS = [
  './',
  './index.html',
  './demo.html',
  './meeting-utils.js',
  './icon-192.png',
  './icon-512.png',
  './manifest.json',
  './locales/en.json',
  './locales/es.json',
  './locales/fr.json',
  './locales/de.json',
  './locales/ja.json',
  './locales/ko.json',
  './locales/zh.json',
  './locales/pt.json',
  './locales/it.json',
  './locales/ar.json',
  './privacy-policy.html',
  './terms.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('glass-meeting-notes-v4-' + self.registration.scope) && k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetched = fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});

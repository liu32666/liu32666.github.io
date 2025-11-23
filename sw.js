const CACHE_NAME = 'thai-trip-v5'; // <-- 將版本號從 v3 改為 v4
const urlsToCache = [
  '/', 
  '/index.html',
  '/manifest.json',
  '/sw.js',
  '/icon-192.png', 
  '/icon-512.png'  
];

// 安裝 Service Worker 並快取資源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache (v3)');
        return cache.addAll(urlsToCache);
      })
  );
});

// 啟用 Service Worker，清除舊快取 (非常重要！)
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            // 刪除所有舊版本快取
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});


// 攔截網路請求，若有快取則優先回傳快取
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
/* الأكثر سحبا - فرع الفيوم wrapper service worker.
   © 2026 Egyptian Drug Authority | Fayoum Branch — Mostafa S. Abd El-Maksoud — All rights reserved.
   Caches only this wrapper shell (HTML/manifest/icons). The Apps Script
   application itself is always fetched live from Google (cross-origin
   requests are passed through untouched).
   Guarded so the file is harmless if ever loaded outside a browser
   service-worker context. */
if (typeof self !== 'undefined' && typeof self.addEventListener === 'function') {
  var CACHE = 'akthar-sahba-fayoum-shell-v1';
  var ASSETS = ['./', './index.html', './manifest.webmanifest', './eda-emblem.png', './icon-192.png', './icon-512.png'];

  self.addEventListener('install', function (e) {
    e.waitUntil(
      caches.open(CACHE)
        .then(function (c) { return c.addAll(ASSETS); })
        .then(function () { return self.skipWaiting(); })
    );
  });

  self.addEventListener('activate', function (e) {
    e.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
      }).then(function () { return self.clients.claim(); })
    );
  });

  self.addEventListener('fetch', function (e) {
    if (e.request.method !== 'GET') return;
    var url = new URL(e.request.url);
    if (url.origin !== self.location.origin) return; // Apps Script iframe: pass through

    if (e.request.mode === 'navigate') {
      e.respondWith(
        fetch(e.request, { cache: 'no-cache' }).catch(function () { return caches.match('./index.html'); })
      );
      return;
    }
    e.respondWith(
      caches.match(e.request).then(function (hit) { return hit || fetch(e.request); })
    );
  });
}

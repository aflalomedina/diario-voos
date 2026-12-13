/* Offline copy of the app. The page itself is always fetched fresh when online, so updates show up on their own. */
var CACHE = 'voos-v1';
var CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function remember(req, res) {
  if (res && (res.ok || res.type === 'opaque')) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(req).then(function (res) { return remember(req, res); }).catch(function () {
      return caches.match(req).then(function (m) { return m || caches.match('index.html'); });
    }));
  } else if (/(googleapis|gstatic|cloudflare)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(function (m) { return m || fetch(req).then(function (res) { return remember(req, res); }); }));
  }
});

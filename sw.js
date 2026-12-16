/* Yu行测刷题工具 · Service Worker
   单文件应用，只需缓存几个静态文件；断网也能正常刷题。 */
var CACHE = 'yu-xingce-v2';
var ASSETS = ['./index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASSETS.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;      /* 接口与 CDN 不拦 */
  if (req.mode === 'navigate') {
    /* 页面走网络优先：有网就取新版并更新缓存，断网才回退缓存 */
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.status === 200) caches.open(CACHE).then(function (c) { c.put('./index.html', res.clone()); });
      return res;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.status === 200) caches.open(CACHE).then(function (c) { c.put(req, res.clone()); });
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});

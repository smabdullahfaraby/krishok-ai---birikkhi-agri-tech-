/* Krishok AI app: keeps the app and the lot records working on weak internet.
   It handles only the app, the lot page, their fonts and logos, and the two lot record CSVs.
   Every other page of the website goes to the network as normal. */
var CACHE = 'krishok-app-v1';
var PRECACHE = [
  '/app/', '/app/app.js', '/app/scan.js', '/app/jsqr.min.js', '/app/manifest.webmanifest',
  '/app/icon-192.png', '/app/icon-512.png', '/app/icon-maskable-512.png', '/app/apple-touch-icon.png',
  '/lot/', '/lot/config.js',
  '/assets/fonts/barlow-latin-400-normal.woff2', '/assets/fonts/barlow-latin-600-normal.woff2',
  '/assets/fonts/montserrat-latin-800-normal.woff2', '/assets/fonts/noto-sans-bengali-bengali-400-normal.woff2',
  '/assets/img/krishok_ai_logo.png', '/assets/img/krishok_ai_logo_dark.png', '/assets/img/krishok_ai_mark.png'
];
var CSV = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/e\/[^/]+\/pub\?/;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('krishok-app-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function ours(url) {
  if (url.origin === self.location.origin) {
    var p = url.pathname;
    return p.indexOf('/app/') === 0 || p === '/app' || p.indexOf('/lot/') === 0 || p === '/lot' ||
      p.indexOf('/assets/fonts/') === 0 || p.indexOf('/assets/img/krishok_ai_') === 0;
  }
  return CSV.test(url.href);
}

// Pages, scripts and CSVs: network first, so an update shows at once; the saved copy when offline.
function networkFirst(req, key) {
  return fetch(req).then(function (res) {
    if (res && (res.ok || res.type === 'opaque')) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(key, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(key, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
  });
}

// Fonts, icons and logos: saved copy first.
function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (!ours(url)) return;
  if (CSV.test(url.href)) { e.respondWith(networkFirst(req, url.href)); return; }
  var stat = /\.(woff2|png)$/.test(url.pathname) && url.pathname.indexOf('/app/manifest') !== 0;
  if (stat) { e.respondWith(cacheFirst(req)); return; }
  // HTML and scripts: the key drops the query, so /lot/?v=... and /lot/?id=... share one saved page.
  e.respondWith(networkFirst(req, url.origin + url.pathname));
});

/* Krishok AI app: keeps the app and the lot records working on weak internet.
   It handles only the app, the lot page, their fonts and logos, and the two lot record CSVs.
   Every other page of the website goes to the network as normal. */
var CACHE = 'krishok-app-v2'; // bump when any file below changes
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

var SLOW_MS = 3500;

function save(key, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(key, copy); });
  }
  return res;
}

// Pages, scripts and CSVs: network first, so an update shows at once.
// Offline, or when the wifi is too slow (over SLOW_MS), the saved copy is used
// and the network answer still updates the cache in the background.
// Keys are exact: the two CSV links differ only in their query (gid=0, gid=1).
function networkFirst(req, key) {
  var net = fetch(req).then(function (res) { return save(key, res); });
  return new Promise(function (resolve) {
    var done = false;
    function useCache(orNet) {
      caches.match(key).then(function (hit) {
        if (done) return;
        if (hit) { done = true; resolve(hit); }
        else if (orNet) { done = true; resolve(Response.error()); }
      });
    }
    var timer = setTimeout(function () { useCache(false); }, SLOW_MS);
    net.then(function (res) { if (!done) { done = true; clearTimeout(timer); resolve(res); } },
             function () { clearTimeout(timer); useCache(true); });
  });
}

// Fonts, icons and logos: the saved copy at once, refreshed from the network for next time.
function staleWhileRevalidate(req) {
  var net = fetch(req).then(function (res) { return res && res.ok ? save(req, res) : res; });
  return caches.match(req).then(function (hit) {
    if (hit) { net.catch(function () {}); return hit; }
    return net;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (!ours(url)) return;
  if (CSV.test(url.href)) { e.respondWith(networkFirst(req, url.href)); return; }
  var stat = /\.(woff2|png)$/.test(url.pathname) && url.pathname.indexOf('/app/manifest') !== 0;
  if (stat) { e.respondWith(staleWhileRevalidate(req)); return; }
  // HTML and scripts: the key drops the query, so /lot/?v=... and /lot/?id=... share one saved page.
  e.respondWith(networkFirst(req, url.origin + url.pathname));
});

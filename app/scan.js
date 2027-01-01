/* Krishok AI app: turn the text of a scanned QR code into a lot record link.
   Accepts only Krishok AI lot links (www.birikkhiagri.tech/lot/...) and bare lot codes (KAI-...). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.KrishokScan = api;
})(this, function () {
  var HOSTS = { 'birikkhiagri.tech': 1, 'www.birikkhiagri.tech': 1 };
  var CODE = /^KAI-[A-Z0-9-]{3,40}$/;

  function withApp(query) {
    var p = new URLSearchParams(query);
    p.delete('from');
    p.append('from', 'app');
    return '/lot/?' + p.toString();
  }

  function parse(text) {
    var t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, reason: 'empty' };
    var code = t.toUpperCase();
    if (CODE.test(code)) return { ok: true, url: withApp('id=' + code) };
    var u;
    try { u = new URL(t); } catch (e) { return { ok: false, reason: 'not-krishok' }; }
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || !HOSTS[u.hostname]) return { ok: false, reason: 'not-krishok' };
    if (u.pathname !== '/lot' && u.pathname !== '/lot/') return { ok: false, reason: 'not-krishok' };
    return { ok: true, url: withApp(u.search) };
  }

  return { parse: parse };
});

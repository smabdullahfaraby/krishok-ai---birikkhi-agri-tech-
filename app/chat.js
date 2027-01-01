/* Krishok AI app: "Ask Krishok AI", a vegetable helper chat. Answers come from the Worker in
   window.KRISHOK_AI.url. Nothing is saved: the conversation lives only while the page is open. */
(function () {
  var cfg = window.KRISHOK_AI || {};
  if (!cfg.url) return;
  var $ = function (id) { return document.getElementById(id); };
  var card = $('aicard'), chat = $('chat'), log = $('log'), form = $('aiform'), input = $('aiq'), typing = $('typing'), chips = $('chips');
  var NOTE_EN = 'This is an AI suggestion. Talk with your nutritionist for real advice.';
  var NOTE_BN = 'এটি AI-এর পরামর্শ। সঠিক পরামর্শের জন্য আপনার পুষ্টিবিদের সঙ্গে কথা বলুন।';
  var history = [], busy = false;
  card.hidden = false;

  function count(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: location.pathname, event: true });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function avatar() {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'av'); s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#v-helper'); s.appendChild(u); return s;
  }
  function scroll() { log.scrollTop = log.scrollHeight; }

  // The reply is shown as text only (never as HTML). Lines starting with "-", "*", "•" or "1." become a list.
  function render(text) {
    var box = el('div', 'txt'), list = null;
    text.replace(/\r/g, '').split('\n').forEach(function (line) {
      var t = line.replace(/\*\*/g, '').replace(/^#+\s*/, '').trim();
      if (!t) { list = null; return; }
      var m = /^(?:[-*•]|\d+[.)])\s+(.*)$/.exec(t);
      if (m) { if (!list) { list = el('ul'); box.appendChild(list); } list.appendChild(el('li', null, m[1])); }
      else { list = null; box.appendChild(el('p', null, t)); }
    });
    return box;
  }
  function addUser(text) { var m = el('div', 'msg me'); m.appendChild(el('div', 'bub', text)); log.appendChild(m); scroll(); return m; }
  function addAi(text) {
    var m = el('div', 'msg ai'), b = el('div', 'bub');
    b.appendChild(render(text));
    var n = el('p', 'note', NOTE_EN); var bn = el('span', null, NOTE_BN); bn.lang = 'bn'; n.appendChild(bn); b.appendChild(n);
    m.appendChild(avatar()); m.appendChild(b); log.appendChild(m); scroll();
  }
  function addErr(text) { var m = el('div', 'msg err'); m.appendChild(el('div', 'bub', text)); log.appendChild(m); scroll(); }

  function send(text) {
    text = (text || '').trim().slice(0, 800);
    if (!text || busy) return;
    if (navigator.onLine === false) { input.value = text; addErr('The AI helper needs internet. Try again when you are online.'); return; }
    busy = true; chips.hidden = true;
    var bubble = addUser(text);
    history.push({ role: 'user', content: text });
    input.value = ''; typing.hidden = false; scroll();
    var ctl = window.AbortController ? new AbortController() : null;
    var stop = setTimeout(function () { if (ctl) ctl.abort(); }, 35000);
    count('app-ai-ask');
    fetch(cfg.url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-11) }), signal: ctl ? ctl.signal : undefined,
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { status: res.status, ok: res.ok, data: data }; });
    }).then(function (r) {
      if (r.ok && r.data && typeof r.data.reply === 'string' && r.data.reply.trim()) {
        history.push({ role: 'assistant', content: r.data.reply });
        addAi(r.data.reply);
      } else fail(r.status === 429 ? 'Many people are asking right now. Try again in a minute.' : 'The AI helper could not answer. Try again.');
    }, function () {
      fail(navigator.onLine === false ? 'The AI helper needs internet. Try again when you are online.' : 'The AI helper could not answer. Try again.');
    }).then(function () { clearTimeout(stop); busy = false; typing.hidden = true; });

    function fail(msg) {
      history.pop(); bubble.remove(); input.value = text; addErr(msg);
      if (!history.length) chips.hidden = false;
    }
  }

  function open() {
    if (!chat.hidden) return;
    chat.hidden = false; document.body.classList.add('chatting');
    try { history.length === 0 && window.history.pushState({ chat: 1 }, ''); } catch (e) {}
    count('app-ai-open');
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { chat.hidden = true; document.body.classList.remove('chatting'); }

  $('aiopen').addEventListener('click', open);
  $('aiclose').addEventListener('click', function () { close(); });
  window.addEventListener('popstate', function () { if (!chat.hidden) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !chat.hidden) close(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
  chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send(b.textContent); });
  window.krishokAsk = send;
})();

/* Krishok AI app: home screen and QR scanner. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var msg = $('msg'), scanner = $('scanner'), video = $('video');
  var stream = null, timer = null, detector = null, canvas = null, busy = false;
  var starting = false, run = 0, misses = 0, since = 0;

  function count(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: location.pathname, event: true });
  }
  function say(text, bad) { msg.textContent = text; msg.className = bad ? 'bad' : ''; }

  function openScan(text) {
    var r = window.KrishokScan.parse(text);
    if (r.ok) { count('app-scan'); stopCamera(); location.assign(r.url); return; }
    if (r.reason === 'not-krishok') say('This QR is not a Krishok AI pack. Try the QR code on the pack label.', true);
    else say('Type the lot code printed under the QR code.', true);
  }
  window.openScan = openScan;

  function loadJsQR() {
    if (window.jsQR) return Promise.resolve();
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = '/app/jsqr.min.js'; s.onload = ok; s.onerror = no;
      document.head.appendChild(s);
    });
  }

  function readFrame() {
    if (!stream || busy || video.readyState < 2) return;
    if (detector) {
      busy = true;
      detector.detect(video).then(function (codes) {
        busy = false;
        if (codes && codes.length) { found(codes[0].rawValue); return; }
        if (Date.now() - since > 4000) useJsQR();
      }, function () { busy = false; if (++misses >= 3) useJsQR(); });
      return;
    }
    var w = video.videoWidth, h = video.videoHeight;
    if (!w || !h || !window.jsQR) return;
    var scale = Math.min(1, 640 / Math.max(w, h));
    canvas = canvas || document.createElement('canvas');
    canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    var code = window.jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
    if (code && code.data) found(code.data);
  }

  // The phone's own reader failed or found nothing for 4 s: switch to jsQR.
  function useJsQR() {
    if (!detector) return;
    detector = null;
    loadJsQR().catch(function () { say('The scanner could not start. Try a sample pack or type the lot code below.', true); stopCamera(); });
  }

  // A pack code: show the green tick for a moment, then open the record.
  function found(text) {
    var r = window.KrishokScan.parse(text);
    if (r.ok) {
      if (timer) { clearInterval(timer); timer = null; }
      scanner.classList.add('ok');
      scanner.querySelector('.bar p').textContent = 'Found it. Opening the record…';
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(function () { openScan(text); }, calm ? 150 : 550);
      return;
    }
    stopCamera();
    openScan(text);
  }

  function startCamera() {
    if (starting || stream) return Promise.resolve();
    starting = true; var mine = ++run; misses = 0;
    say('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      starting = false;
      say('This phone cannot open the camera here. Try a sample pack or type the lot code below.', true);
      return Promise.resolve();
    }
    var ready = ('BarcodeDetector' in window)
      ? Promise.resolve(window.BarcodeDetector.getSupportedFormats ? window.BarcodeDetector.getSupportedFormats() : ['qr_code'])
          .then(function (f) { if (f.indexOf('qr_code') > -1) detector = new window.BarcodeDetector({ formats: ['qr_code'] }); else return loadJsQR(); })
          .catch(loadJsQR)
      : loadJsQR();
    return ready.then(function () {
      return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    }).then(function (s) {
      if (mine !== run) { s.getTracks().forEach(function (t) { t.stop(); }); return; } // cancelled meanwhile
      stream = s; scanner.hidden = false;
      video.srcObject = s;
      return video.play();
    }).then(function () {
      starting = false;
      if (mine !== run || !stream) return;
      since = Date.now();
      timer = setInterval(readFrame, 125);
    }).catch(function (e) {
      starting = false;
      stopCamera();
      var name = e && e.name;
      if (name === 'NotAllowedError' || name === 'SecurityError') say('The camera is off for this app. Allow the camera in your browser settings, or try a sample pack or type the lot code below.', true);
      else say('No camera was found. Try a sample pack or type the lot code below.', true);
    });
  }

  function stopCamera() {
    run++; starting = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    video.srcObject = null; scanner.hidden = true; busy = false;
    scanner.classList.remove('ok'); scanner.querySelector('.bar p').textContent = 'Point the camera at the QR code on the pack';
  }
  window.startCamera = startCamera; window.stopCamera = stopCamera;

  $('scan').addEventListener('click', startCamera);
  $('cancel').addEventListener('click', stopCamera);
  window.addEventListener('pagehide', stopCamera);
  $('code').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = this.elements.code.value;
    if (!v.trim()) { say('Type the lot code printed under the QR code.', true); return; }
    if (!window.KrishokScan.parse(v).ok) { say('That is not a Krishok AI lot code. Lot codes start with KAI-.', true); return; }
    openScan(v);
  });

  if (new URLSearchParams(location.search).get('scan') === '1') startCamera();

  // ---------- Install and offline ----------
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
  var card = $('installcard'), btn = $('install'), ios = $('ios'), prompt = null;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  card.hidden = true;
  if (!standalone && apple) { ios.hidden = false; card.hidden = false; }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); prompt = e;
    if (!standalone) { btn.hidden = false; card.hidden = false; }
  });
  btn.addEventListener('click', function () {
    if (!prompt) return;
    prompt.prompt();
    prompt.userChoice.then(function () { prompt = null; btn.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { count('app-install'); card.hidden = true; });
  window.addEventListener('load', function () { setTimeout(function () { count('app-open'); }, 1500); });
})();

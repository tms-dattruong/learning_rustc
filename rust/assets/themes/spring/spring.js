/* Chủ đề Mùa xuân: pháo hoa (chế độ tối) + âm thanh. Bật khi <html> có class rb-season-spring. */
(function fireworks() {
  var main = document.querySelector('main');
  if (!main || !document.getElementById('rb-progress')) return;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = el('canvas'); cv.id = 'rb-fw'; document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), parts = [], running = false, dpr = 1;
  function size() {
    dpr = window.devicePixelRatio || 1;
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // Free space beside the text column; a side too narrow for a burst is skipped.
  function gutters() {
    var r = main.getBoundingClientRect(), g = [];
    if (r.left > 110) g.push([10, r.left - 20]);
    if (innerWidth - r.right > 110) g.push([r.right + 20, innerWidth - 10]);
    return g;
  }
  // Physics in px and seconds, so speed doesn't depend on frame rate.
  var G = 90, DRAG = 1.6, G_SHELL = 260;
  var shells = [], last = 0;
  /* Sound: synthesized with Web Audio, panned to the shell's side. Browsers only allow
     audio after a click/key press, so it starts with the first interaction. */
  var AC = null, master = null, noiseBuf = null, muted = localStorage.getItem('rb-fw-mute') === '1';
  function audioInit() {
    if (muted) return;
    if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    AC = new C(); master = AC.createGain(); master.gain.value = 0.35; master.connect(AC.destination);
    noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ['pointerdown', 'keydown'].forEach(function (e) { document.addEventListener(e, audioInit, { passive: true }); });
  function ac() { return !muted && AC && AC.state === 'running' ? AC : null; }
  function out(x) {  // gain -> stereo pan by screen position -> master
    var g = AC.createGain();
    if (AC.createStereoPanner) { var p = AC.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, x / innerWidth * 2 - 1)) * 0.8; g.connect(p); p.connect(master); }
    else g.connect(master);
    return g;
  }
  function noise(at, dur, filterType, f0, f1, vol, x) {
    var src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = out(x);
    src.buffer = noiseBuf; src.loop = true;
    f.type = filterType; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + Math.min(0.03, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(f); f.connect(g); src.start(at); src.stop(at + dur + 0.05);
  }
  function sndLaunch(x, T) {
    var a = ac(); if (!a) return;
    noise(a.currentTime, T, 'bandpass', 500, 2400, 0.05, x);  // rising whoosh
  }
  function sndBurst(x, willow) {
    var a = ac(); if (!a) return;
    var t = a.currentTime;
    noise(t, 1.4, 'lowpass', 1400, 120, 0.9, x);  // boom
    var o = a.createOscillator(), g = out(x);  // body thump
    o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.4);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g); o.start(t); o.stop(t + 0.55);
    for (var i = 0, n = willow ? 26 : 14; i < n; i++)  // crackle while embers twinkle
      noise(t + (willow ? 1.2 : 0.9) + Math.random() * (willow ? 2 : 1), 0.025, 'highpass', 2500, 4000, 0.08 + Math.random() * 0.08, x);
  }
  var btn = el('button', null, muted ? '🔇' : '🔊'); btn.id = 'rb-fw-snd';
  btn.title = 'Bật/tắt âm thanh pháo hoa'; btn.setAttribute('aria-label', btn.title);
  btn.onclick = function () {
    muted = !muted; localStorage.setItem('rb-fw-mute', muted ? '1' : '0');
    btn.textContent = muted ? '🔇' : '🔊';
    if (muted && AC) AC.suspend(); else audioInit();
  };
  document.body.appendChild(btn);

  // One shell: starts somewhere along the gutter floor and flies at an angle so it
  // reaches its burst point exactly at the apex (both ends stay inside the gutter).
  function fire() {
    var g = gutters();
    var de = document.documentElement;
    if (!g.length || document.hidden || !de.classList.contains('rb-season-spring') || de.getAttribute('data-theme') === 'light') return;  // dark mode only
    var side = g[Math.floor(Math.random() * g.length)], w = side[1] - side[0];
    var R = Math.min(240, w / 2 - 6) * (0.85 + Math.random() * 0.15);  // fill the gutter
    var x = side[0] + R + Math.random() * Math.max(0, w - 2 * R);
    var apex = Math.max(R + 70, innerHeight * (0.18 + Math.random() * 0.35));
    var vy = -Math.sqrt(2 * G_SHELL * (innerHeight - apex)), T = -vy / G_SHELL;  // v = sqrt(2 g h)
    var x0 = side[0] + Math.random() * w;
    shells.push({ x: x0, y: innerHeight, vx: (x - x0) / T, vy: vy, R: R, hue: 45 + Math.floor(Math.random() * 10) });  // bright yellow-white only
    sndLaunch(x0, Math.min(T, 2.5));
    start();
  }
  // Volleys: a long pause, then 1-3 big shells.
  function volley() {
    for (var i = 0, n = 1 + Math.floor(Math.random() * 3), at = 0; i < n; i++, at += 500 + Math.random() * 900) setTimeout(fire, at);
    setTimeout(volley, 12000 + Math.random() * 8000);
  }
  function start() { if (!running) { running = true; last = 0; requestAnimationFrame(tick); } }
  // 'willow': slower, long-lived gold sparks that droop; otherwise a peony in the shell's color.
  function burst(sh) {
    var willow = Math.random() < 0.3, n = 300 + Math.floor(Math.random() * 80);
    sndBurst(sh.x, willow);
    var v0 = sh.R * DRAG * (willow ? 0.75 : 1);  // drag-limited reach ~ v0 / DRAG = R
    for (var i = 0; i < n; i++) {
      // Uniform direction on a sphere, projected to the screen: denser rim like a real shell.
      var z = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - z * z);
      var v = v0 * (0.95 + Math.random() * 0.1);
      parts.push({ x: sh.x, y: sh.y, vx: Math.cos(a) * r * v, vy: Math.sin(a) * r * v, age: 0, hue: willow ? 48 : sh.hue,
        ttl: willow ? 2.8 + Math.random() * 0.8 : 1.6 + Math.random() * 0.5, gk: willow ? 1.6 : 1 });
    }
  }
  function tick(t) {
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    shells = shells.filter(function (sh) {
      var px = sh.x, py = sh.y;
      sh.vy += G_SHELL * dt; sh.x += sh.vx * dt; sh.y += sh.vy * dt;
      // rising shell: warm spark trail falling off behind it
      parts.push({ x: sh.x + (Math.random() - 0.5) * 2, y: sh.y, vx: (Math.random() - 0.5) * 12, vy: 20, age: 0, ttl: 0.5 + Math.random() * 0.3, hue: 40, ember: true });
      ctx.globalAlpha = 1; ctx.strokeStyle = 'hsl(45,100%,85%)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px - (sh.x - px) * 2, py - (sh.y - py) * 2); ctx.lineTo(sh.x, sh.y); ctx.stroke();
      if (sh.vy >= -15) { burst(sh); return false; }
      return true;
    });
    parts = parts.filter(function (p) { return p.age < p.ttl; });
    parts.forEach(function (p) {
      var px = p.x, py = p.y, k = Math.exp(-DRAG * dt);
      p.vx *= k; p.vy = p.vy * k + G * (p.gk || 1) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.age += dt;
      var f = p.age / p.ttl;
      if (p.ember) {
        ctx.globalAlpha = (1 - f) * 0.7; ctx.fillStyle = 'hsl(40,100%,' + (70 - f * 30) + '%)';
        ctx.fillRect(p.x - 0.8, p.y - 0.8, 1.6, 1.6);
        return;
      }
      // white-hot at the burst, settles into the shell's color, then dims
      var light = f < 0.12 ? 97 - f / 0.12 * 17 : 80 - Math.max(0, f - 0.5) * 20;
      var alpha = f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3;
      if (f > 0.7 && Math.random() < 0.4) return;  // embers twinkle before going out
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = 'hsl(' + p.hue + ',100%,' + light + '%)';
      ctx.lineWidth = f < 0.7 ? 2 : 1.6;
      ctx.beginPath(); ctx.moveTo(px - p.vx * 0.03, py - p.vy * 0.03); ctx.lineTo(p.x, p.y); ctx.stroke();
    });
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (parts.length || shells.length) requestAnimationFrame(tick); else running = false;
  }

  size(); window.addEventListener('resize', size);
  setTimeout(volley, 600);
})();

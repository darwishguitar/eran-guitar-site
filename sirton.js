// סרטון הדגמה לכל אקורד: גיטרה חשמלית מצוירת + אצבעות שנכנסות למקום + צליל. הכול מצויר בקוד, בלי קבצים.
(function (root) {
  var W = 540, H = 760, S = 1000, SP = 24, COL = ['', '#1f6fd6', '#188a4b', '#c2570c', '#8e3fb0'];
  var SN = ['מי העבה', 'לה', 'רה', 'סול', 'סי', 'מי הדק'], FR = ['', 'ראשון', 'שני', 'שלישי', 'רביעי'], FN = ['', 'אצבע מורה', 'אמה', 'קמיצה', 'זרת'];
  var fy = function (n) { return S * (1 - Math.pow(2, -n / 12)); }, SX = function (i) { return (i - 2.5) * SP; };
  var ease = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; };
  function path(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.bezierCurveTo.apply(c, pts[i]); c.closePath(); }
  var BODY = [[-70, 640], [-100, 640, -128, 600, -150, 528], [-196, 560, -206, 680, -168, 770], [-150, 812, -178, 850, -214, 910], [-268, 1010, -200, 1150, -40, 1140], [90, 1172, 236, 1120, 232, 990], [228, 900, 150, 860, 156, 800], [164, 720, 190, 670, 150, 590], [128, 640, 100, 668, 70, 668]];
  var HEAD = [[-64, 2], [-70, -30, -92, -50, -88, -84], [-86, -130, -74, -170, -58, -214], [-34, -196, -18, -172, 4, -168], [30, -176, 52, -200, 84, -232], [92, -170, 94, -120, 88, -80], [86, -46, 70, -30, 64, 2]];

  function guitar(c, t, amp) {
    var g, i, j;
    c.save(); c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 40; c.shadowOffsetY = 14; path(c, BODY);
    g = c.createRadialGradient(0, 880, 30, 0, 890, 330); g.addColorStop(0, '#ffb62e'); g.addColorStop(.42, '#e8481c'); g.addColorStop(.78, '#7a0f1c'); g.addColorStop(1, '#1b0509'); c.fillStyle = g; c.fill(); c.restore();
    c.save(); path(c, BODY); c.clip(); c.globalAlpha = .5; g = c.createLinearGradient(-230, 600, 150, 1100); g.addColorStop(.3, 'rgba(255,255,255,0)'); g.addColorStop(.42, 'rgba(255,255,255,.5)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-300, 500, 600, 700);
    c.globalAlpha = .9; c.strokeStyle = '#ffd45e'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); [[118, 700], [172, 780], [122, 800], [186, 930], [128, 930], [200, 1090]].forEach(function (p, k) { k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke(); c.restore();
    path(c, BODY); c.strokeStyle = '#f7e3b0'; c.lineWidth = 5; c.stroke();
    // head + neck
    path(c, HEAD); g = c.createLinearGradient(-80, -220, 80, 0); g.addColorStop(0, '#e8481c'); g.addColorStop(1, '#4a0a13'); c.fillStyle = g; c.fill(); c.strokeStyle = '#f7e3b0'; c.lineWidth = 3.5; c.stroke();
    for (i = 0; i < 6; i++) { var hx = i < 3 ? -58 - i * 3 : 73 - i * 3, side = i < 3 ? -1 : 1, hy = i < 3 ? -50 - i * 42 : -50 - (5 - i) * 42; c.fillStyle = '#d9d9de'; c.beginPath(); c.roundRect(hx + side * 22 - 13, hy - 9, 26, 18, 7); c.fill(); }
    c.fillStyle = '#c99a5b'; c.fillRect(-78, 0, 156, 700); g = c.createLinearGradient(-72, 0, 72, 0); g.addColorStop(0, '#24130c'); g.addColorStop(.5, '#4a2c1b'); g.addColorStop(1, '#24130c'); c.fillStyle = g; c.fillRect(-73, 0, 146, 704);
    [3, 5, 7, 9, 12, 15, 17].forEach(function (n) { var y = (fy(n) + fy(n - 1)) / 2; c.fillStyle = '#ffd45e'; c.globalAlpha = .85; (n === 12 ? [-36, 36] : [0]).forEach(function (x) { c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 9, y); c.lineTo(x, y + 9); c.lineTo(x - 9, y); c.fill(); }); c.globalAlpha = 1; });
    for (j = 1; j <= 20; j++) { var y = fy(j); if (y > 700) break; c.fillStyle = '#8f8f96'; c.fillRect(-73, y - 2.2, 146, 4.4); c.fillStyle = '#f4f4f6'; c.fillRect(-73, y - 1.4, 146, 1.8); }
    c.fillStyle = '#f4efe0'; c.fillRect(-74, -8, 148, 9);
    // hardware
    [752, 880].forEach(function (y) { c.fillStyle = '#0c0c0e'; c.beginPath(); c.roundRect(-84, y - 24, 168, 48, 9); c.fill(); c.strokeStyle = '#d9b24c'; c.lineWidth = 3; c.stroke(); for (i = 0; i < 6; i++) { c.fillStyle = '#e7e7ea'; c.beginPath(); c.arc(SX(i), y, 5, 0, 7); c.fill(); } });
    c.fillStyle = '#cfcfd6'; c.beginPath(); c.roundRect(-86, 984, 172, 30, 8); c.fill(); c.fillStyle = '#6d6d75'; for (i = 0; i < 6; i++) c.fillRect(SX(i) - 7, 988, 14, 22);
    [[128, 1010], [150, 1062], [96, 1080]].forEach(function (p) { c.fillStyle = '#111'; c.beginPath(); c.arc(p[0], p[1], 18, 0, 7); c.fill(); c.strokeStyle = '#ffd45e'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.fillRect(p[0] - 1.5, p[1] - 16, 3, 10); });
    // strings
    for (i = 0; i < 6; i++) {
      var a = amp ? amp[i] : 0, x = SX(i), hx2 = i < 3 ? -46 : 52, hy2 = i < 3 ? -50 - i * 42 : -50 - (5 - i) * 42;
      c.strokeStyle = i < 3 ? '#d8c08a' : '#eceff4'; c.lineWidth = 4 - i * .5; if (a > .05) { c.shadowColor = '#ffe28a'; c.shadowBlur = 22 * a; c.strokeStyle = '#fff3c4'; }
      c.beginPath(); c.moveTo(hx2, hy2); c.lineTo(x, -4); for (y = 0; y <= 1000; y += 20) c.lineTo(x + (a ? a * 6 * Math.sin(Math.PI * y / 1000) * Math.sin(t * 70 + i) + a * 2 * Math.sin(Math.PI * y / 250) * Math.sin(t * 93) : 0), y); c.stroke(); c.shadowBlur = 0;
    }
  }
  function stage(c, t, flash) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#140a24'); g.addColorStop(.6, '#1c0d17'); g.addColorStop(1, '#070608'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    [[0, 0], [1, 0]].forEach(function (q, k) { for (var r = 0; r < 2; r++) { var x = k ? W - 150 : -20, y = 330 + r * 210; c.fillStyle = '#131216'; c.fillRect(x, y, 170, 200); c.strokeStyle = '#34313a'; c.lineWidth = 3; c.strokeRect(x, y, 170, 200); for (var m = 0; m < 4; m++) { var cx = x + 45 + (m % 2) * 80, cy = y + 55 + (m >> 1) * 88, rr = 33 + flash * 3; c.fillStyle = '#1e1c22'; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2b2830'; c.beginPath(); c.arc(cx, cy, 11, 0, 7); c.fill(); } } });
    c.globalCompositeOperation = 'lighter';
    [['#ff6a1f', 60, .35], ['#8a4bff', 480, -.35], ['#ffc23a', 270, 0]].forEach(function (b, k) { var a = b[2] + Math.sin(t * .7 + k * 2) * .18, x2 = b[1] + Math.sin(a) * 900, y2 = 900, gg = c.createLinearGradient(b[1], -20, x2, y2); gg.addColorStop(0, b[0]); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = .2 + flash * .25; c.fillStyle = gg; c.beginPath(); c.moveTo(b[1] - 8, -20); c.lineTo(b[1] + 8, -20); c.lineTo(x2 + 150, y2); c.lineTo(x2 - 150, y2); c.fill(); });
    for (var i = 0; i < 34; i++) { var px = (i * 97 + t * (6 + i % 5) * 3) % W, py = H - ((i * 61 + t * (10 + i % 7) * 4) % H); c.globalAlpha = .12 + .2 * Math.abs(Math.sin(t + i)); c.fillStyle = '#ffd88a'; c.beginPath(); c.arc(px, py, 1 + i % 3, 0, 7); c.fill(); }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  }
  // אצבעות האקורד: [אצבע, מיתרים, סריג]
  function fingers(ch) { var o = []; [1, 2, 3, 4].forEach(function (n) { var s = []; ch.g.forEach(function (g, i) { if (g === n) s.push(i); }); if (s.length) o.push({ n: n, s: s, f: ch.f[s[0]] }); });
    o.forEach(function (F) { var m = o.filter(function (q) { return q.f === F.f; }); F.dy = F.s.length > 1 ? -6 : m.length < 2 ? 0 : (m.indexOf(F) - (m.length - 1) / 2) * (m.length > 2 ? 13 : 21); }); return o; }
  function tip(F) { return [SX(F.s[0]), fy(F.f) - (fy(F.f) - fy(F.f - 1)) * .42 + F.dy]; }
  function skin(c, pts, w) {
    var d = function (col, ww) { c.strokeStyle = col; c.lineWidth = ww; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); c.stroke(); };
    c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12; c.shadowOffsetY = 5; d('#6b3f25', w + 4); c.restore(); d('#d99a6c', w); c.save(); c.translate(0, -w * .14); d('#f2c39a', w * .55); c.restore();
  }
  function palm(c, hy, k) {
    c.save(); c.globalAlpha = k; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 18; c.fillStyle = '#d99a6c'; c.strokeStyle = '#6b3f25'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, hy - 6); c.bezierCurveTo(90, hy - 46, 150, hy - 40, 176, hy + 10); c.bezierCurveTo(200, hy + 80, 230, hy + 190, 330, hy + 330); c.lineTo(190, hy + 400); c.bezierCurveTo(130, hy + 260, 90, hy + 170, 40, hy + 130); c.closePath(); c.fill(); c.stroke();
    c.shadowBlur = 0; c.fillStyle = '#17151c'; c.strokeStyle = '#ffd45e'; c.beginPath(); c.moveTo(212, hy + 158); c.lineTo(330, hy + 310); c.lineTo(190, hy + 400); c.lineTo(118, hy + 226); c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  function hands(c, ch, prog, t, lefty, k) {
    var fs = fingers(ch), lo = Math.min.apply(0, fs.map(function (f) { return f.f; })), base = fy(lo) - 48, by = {}, top = []; fs.forEach(function (f) { by[f.n] = f; });
    [4, 3, 2, 1].forEach(function (n) {
      var kn = [132 + (n === 4 ? 4 : 0), base + (n - 1) * 33], F = by[n], p = F ? ease(prog[n] || 0) : 0, hov = [84, base + (n - 1) * 33 + 4 + Math.sin(t * 2 + n) * 2], T = F ? tip(F) : hov, x = mix(hov[0], T[0], p), y = mix(hov[1], T[1], p), lift = Math.sin(p * Math.PI) * 16, w = n === 4 ? 19 : 23;
      c.globalAlpha = k; y -= lift; var bar = F && F.s.length > 1; if (bar) kn[1] = mix(kn[1], T[1], p); skin(c, [kn, [(kn[0] + x) / 2 + (bar ? 0 : 8), (kn[1] + y) / 2 - (bar ? 2 * p : 15)], [x, y]], w);
      if (!bar || p < .5) { c.fillStyle = '#fbe3d2'; c.strokeStyle = '#b9794f'; c.lineWidth = 1; c.beginPath(); c.ellipse(x + 5, y - 1, 6.5, 5, -.3, 0, 7); c.fill(); c.stroke(); }
      if (F) top.push(function () { c.globalAlpha = k * Math.max(.35, p); c.fillStyle = COL[n]; c.strokeStyle = '#fff'; c.lineWidth = 2.4; var bx = bar ? mix(x, 0, p) : x - 1; c.beginPath(); c.arc(bx, y, 12.5, 0, 7); c.fill(); c.stroke(); txt(c, n, bx, y + 5.6, 16, '#fff', lefty); });
      c.globalAlpha = 1;
    });
    top.forEach(function (f) { f(); }); c.globalAlpha = 1;
  }
  function txt(c, s, x, y, size, col, flip) { c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); c.font = '800 ' + size + 'px Heebo,Arial'; c.textAlign = 'center'; c.fillStyle = col; c.fillText(s, 0, 0); c.restore(); }

  function plan(name, ch) {
    var fs = fingers(ch), t = 1.9, ev = [], cap = [[0, '\u200e' + name + '\u200e – ' + ch.he]];
    fs.forEach(function (F) { F.t = t; cap.push([t - .15, F.s.length > 1 ? 'אצבע 1 שוכבת על מיתרים ' + (6 - F.s[0]) + '–1, סריג ' + FR[F.f] : 'אצבע ' + F.n + ' (' + FN[F.n] + ') ← מיתר ' + (6 - F.s[0]) + ' ' + SN[F.s[0]] + ', סריג ' + FR[F.f]]); ev.push({ t: t + .75, s: F.s.length > 1 ? null : F.s[0], g: .3, F: F }); t += 1.9; });
    cap.push([t, 'בודקים: מיתר אחרי מיתר']); t += .4; ch.f.forEach(function (f, i) { if (f !== null) { ev.push({ t: t, s: i, g: .42 }); t += .42; } });
    t += .5; var z = t; cap.push([t, 'ועכשיו – כולם ביחד!']); [t + 1, t + 2.3].forEach(function (q) { var k = 0; ch.f.forEach(function (f, i) { if (f !== null) ev.push({ t: q + .035 * k++, s: i, g: .4, big: 1 }); }); ev.push({ t: q, pick: 1 }); });
    cap.push([t + 3.6, 'עכשיו תורך 🤘']); return { fs: fs, ev: ev, cap: cap, z: z, end: t + 4.6 };
  }
  function frame(c, name, ch, P, t, amp, flash, lefty, picks) {
    stage(c, t, flash); var a = ease((t - .5) / 1.2), b = ease((t - P.z) / .8), z = a * (1 - b), full = .55 + .012 * Math.sin(t), sc = mix(mix(full, .66, b), 2.02, z), cx = mix(0, 30, z), cy = mix(mix(460, 520, b), 118, z);
    c.save(); c.translate(W / 2, H / 2 - 20); c.rotate(mix(mix(-.1, .06, b), 0, z)); if (lefty) c.scale(-1, 1); c.scale(sc, sc); c.translate(-cx, -cy); if (flash > .3) c.translate(Math.sin(t * 90) * flash * 2, 0);
    var k = ease((t - 1) / .7), lo = Math.min.apply(0, P.fs.map(function (f) { return f.f; })), pr = {}; P.fs.forEach(function (F) { pr[F.n] = (t - F.t) / .7; });
    if (k) palm(c, fy(lo) - 48, k); guitar(c, t, amp);
    if (z > .5) for (var i = 0; i < 6; i++) { if (ch.f[i] === null) txt(c, '✕', SX(i), -16, 19, '#ff7a6e', lefty); else if (!ch.f[i]) { c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.arc(SX(i), -22, 6, 0, 7); c.stroke(); } }
    if (z > .5) for (i = 1; i < 5; i++) txt(c, i, -92, (fy(i) + fy(i - 1)) / 2 + 6, 17, '#cfc7b6', lefty);
    if (k) hands(c, ch, pr, t, lefty, k);
    P.fs.forEach(function (F) { var u = (t - F.t - .7) / .6; if (u > 0 && u < 1) F.s.forEach(function (s) { var T = tip(F); c.strokeStyle = COL[F.n]; c.globalAlpha = 1 - u; c.lineWidth = 4; c.beginPath(); c.arc(SX(s), T[1], 14 + u * 26, 0, 7); c.stroke(); c.globalAlpha = 1; }); });
    if (b > .2) { var q = picks.map(function (p) { return (t - p) / .3; }).filter(function (u) { return u > -1.5 && u < 2; })[0], u = q === undefined ? 0 : Math.max(0, Math.min(1, q)), px = mix(-96, 96, u), py = 815 + Math.sin(u * Math.PI) * 10; c.save(); c.translate(px, py); c.rotate(mix(-.5, .4, u)); c.shadowColor = '#ffd45e'; c.shadowBlur = 26; c.fillStyle = '#ffd45e'; c.beginPath(); c.moveTo(-26, -30); c.quadraticCurveTo(0, -44, 26, -30); c.quadraticCurveTo(24, 4, 0, 24); c.quadraticCurveTo(-24, 4, -26, -30); c.fill(); c.restore(); }
    c.restore();
    if (flash > .02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = flash * .22; c.fillStyle = '#ffb347'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    var g = c.createLinearGradient(0, H - 150, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.75)'); c.fillStyle = g; c.fillRect(0, H - 150, W, 150);
    if (t < 1.5) { c.globalAlpha = 1 - ease((t - 1) / .5); txt(c, '‎' + name, W / 2, 130, 96, '#ffd45e'); c.globalAlpha = 1; }
  }
  var raf, cv, cx, cur;
  function setup() { cv = document.getElementById('vcan'); var r = Math.min(2, root.devicePixelRatio || 1); cv.width = W * r; cv.height = H * r; cx = cv.getContext('2d'); cx.scale(r, r); }
  // o: {name, ch, lefty, pluck(midi, gain, big), auto, onclose}
  function open(o) {
    stop(); cur = o; if (!cv) setup(); var P = plan(o.name, o.ch), amp = [0, 0, 0, 0, 0, 0], t0 = null, last = 0, flash = 0, done = [], picks = P.ev.filter(function (e) { return e.pick; }).map(function (e) { return e.t; }), box = document.getElementById('vid'), $ = function (i) { return document.getElementById(i); };
    box.hidden = false; document.documentElement.style.overflow = 'hidden'; $('vttl').textContent = 'איך מנגנים ' + o.ch.he; $('vend').hidden = true; $('vbig').hidden = !!o.auto; $('vcap').textContent = o.auto ? '' : 'סרטון קצר – ' + Math.round(P.end) + ' שניות';
    frame(cx, o.name, o.ch, P, 0, amp, 0, o.lefty, picks); $('vbar').style.width = 0;
    function step(now) {
      if (t0 === null) { t0 = now; last = now; } var t = (now - t0) / 1000, dt = Math.min(.1, (now - last) / 1000); last = now; flash *= Math.exp(-dt * 3.2);
      for (var i = 0; i < 6; i++) amp[i] *= Math.exp(-dt * 1.9);
      P.ev.forEach(function (e, j) { if (done[j] || t < e.t) return; done[j] = 1; if (e.pick) { flash = 1; return; } if (e.s === null) return; amp[e.s] = e.big ? 1 : .8; if (t - e.t < .4) o.pluck(root.GuitarMic.OPEN[e.s] + o.ch.f[e.s], e.g, e.big); });
      frame(cx, o.name, o.ch, P, t, amp, flash, o.lefty, picks); var q = P.cap.filter(function (k) { return t >= k[0]; }).pop()[1]; if ($('vcap').textContent !== q) $('vcap').textContent = q; $('vbar').style.width = Math.min(100, t / P.end * 100) + '%'; o.busy && o.busy();
      if (t < P.end) raf = requestAnimationFrame(step); else { raf = null; $('vend').hidden = false; $('vgo').focus(); }
    }
    function play() { $('vbig').hidden = true; $('vend').hidden = true; raf = requestAnimationFrame(step); }
    $('vbig').onclick = function () { o.unlock && o.unlock(); play(); }; $('vagain').onclick = function () { open(Object.assign({}, o, { auto: true })); }; $('vgo').onclick = function () { close(true); }; $('vx').onclick = function () { close(); };
    if (o.auto) play(); ($('vbig').hidden ? $('vx') : $('vbig')).focus();
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
  function close(go) { stop(); document.getElementById('vid').hidden = true; document.documentElement.style.overflow = ''; cur && cur.onclose && cur.onclose(go); }
  document.addEventListener('keydown', function (e) { var b = document.getElementById('vid'); if (!b || b.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'Tab') { var f = [].filter.call(b.querySelectorAll('button'), function (x) { return x.offsetParent; }), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } });
  function deco(el) { var r = Math.min(2, root.devicePixelRatio || 1), w = 620, h = 250; el.width = w * r; el.height = h * r; var c = el.getContext('2d'); c.scale(r, r); c.translate(w - 108, h / 2); c.rotate(Math.PI / 2 + .07); c.scale(.4, .4); c.translate(0, 0); guitar(c, 0, null); }
  root.Sirton = { open: open, close: close, frame: frame, plan: plan, deco: deco, W: W, H: H };
})(window);

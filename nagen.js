// גיטרה וירטואלית – ערן לוי · מנגנים ולומדים אקורדים בדפדפן (Karplus-Strong, בלי קבצים)
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, x = null;
  // ---------- אקורדים: f = סריג לכל מיתר (מי עבה → מי דק), g = אצבע, b = בארה ----------
  var CH = {
    C: { f: [x, 3, 2, 0, 1, 0], g: [0, 3, 2, 0, 1, 0] }, Cm: { b: 3, f: [x, 3, 5, 5, 4, 3], g: [0, 1, 3, 4, 2, 1] }, C7: { f: [x, 3, 2, 3, 1, 0], g: [0, 3, 2, 4, 1, 0] },
    D: { f: [x, x, 0, 2, 3, 2], g: [0, 0, 0, 1, 3, 2] }, Dm: { f: [x, x, 0, 2, 3, 1], g: [0, 0, 0, 2, 3, 1] }, D7: { f: [x, x, 0, 2, 1, 2], g: [0, 0, 0, 2, 1, 3] },
    E: { f: [0, 2, 2, 1, 0, 0], g: [0, 2, 3, 1, 0, 0] }, Em: { f: [0, 2, 2, 0, 0, 0], g: [0, 2, 3, 0, 0, 0] }, E7: { f: [0, 2, 0, 1, 0, 0], g: [0, 2, 0, 1, 0, 0] },
    F: { b: 1, f: [1, 3, 3, 2, 1, 1], g: [1, 3, 4, 2, 1, 1] }, Fm: { b: 1, f: [1, 3, 3, 1, 1, 1], g: [1, 3, 4, 1, 1, 1] }, F7: { b: 1, f: [1, 3, 1, 2, 1, 1], g: [1, 3, 1, 2, 1, 1] },
    G: { f: [3, 2, 0, 0, 0, 3], g: [2, 1, 0, 0, 0, 3] }, Gm: { b: 3, f: [3, 5, 5, 3, 3, 3], g: [1, 3, 4, 1, 1, 1] }, G7: { f: [3, 2, 0, 0, 0, 1], g: [3, 2, 0, 0, 0, 1] },
    A: { f: [x, 0, 2, 2, 2, 0], g: [0, 0, 1, 2, 3, 0] }, Am: { f: [x, 0, 2, 2, 1, 0], g: [0, 0, 2, 3, 1, 0] }, A7: { f: [x, 0, 2, 0, 2, 0], g: [0, 0, 2, 0, 3, 0] },
    'F#': { b: 2, f: [2, 4, 4, 3, 2, 2], g: [1, 3, 4, 2, 1, 1] }, 'F#m': { b: 2, f: [2, 4, 4, 2, 2, 2], g: [1, 3, 4, 1, 1, 1] },
    B: { b: 2, f: [x, 2, 4, 4, 4, 2], g: [0, 1, 2, 3, 4, 1] }, Bm: { b: 2, f: [x, 2, 4, 4, 3, 2], g: [0, 1, 3, 4, 2, 1] }, B7: { f: [x, 2, 1, 2, 0, 2], g: [0, 2, 1, 3, 0, 4] }
  };
  var ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], HE = { C: 'דו', D: 'רה', E: 'מי', F: 'פה', 'F#': 'פה דיאז', G: 'סול', A: 'לה', B: 'סי' };
  var TYPES = [['', 'מז׳ור'], ['m', 'מינור'], ['7', 'ספטים']];
  var OPEN = [40, 45, 50, 55, 59, 64]; // MIDI: E2 A2 D3 G3 B3 E4
  var SNAME = ['מי', 'לה', 'רה', 'סול', 'סי', 'מי'];
  var PAT = {
    off: { he: 'ידני', s: [] },
    down: { he: 'למטה ×4', s: ['D', 0, 'D', 0, 'D', 0, 'D', 0] },
    pop: { he: 'פופ  D DU UDU', s: ['D', 0, 'D', 'U', 0, 'U', 'D', 'U'] },
    folk: { he: 'מדורה  D DU DU', s: ['D', 0, 'D', 'U', 'D', 0, 'D', 'U'] },
    waltz: { he: 'ואלס 3/4', s: ['D', 0, 'D', 0, 'D', 0], n: 6 },
    arp: { he: 'ארפג׳ו (פריטה)', s: ['p0', 'p2', 'p3', 'p4', 'p5', 'p4', 'p3', 'p2'] }
  };
  // ---------- שירים מקוריים בלבד ----------
  var SONGS = [
    { id: 'sinant', name: 'סיננת אותי', lvl: 'Em Am D G', L: [['איך אותי עזבת', 'Em'], ['יותר לא התקשרת', 'Am'], ['השארת אותי לבד', 'D'], ['אני בוכה בצד', 'G'], 0, ['אלייך התקשרתי', 'Em'], ['ואותי סיננת', 'Am'], ['כל הלילה חיכיתי', 'D'], ['ואת כבר נרדמת', 'G'], 0, ['אז תלכי, תלכי לך', 'Em'], ['הלב שלי כבר לא שלך', 'Am'], ['יש לי גיטרה ושיר', 'D'], ['ואני אותך משאיר', 'G']] },
    { id: 'boker', name: 'בוקר של שמש', lvl: 'G C D', L: [['קם בבוקר, פותח חלון', 'G'], ['השמש אומרת שלום', 'C'], ['קפה חם ביד', 'G'], ['ושיר קטן מתחיל לנגן', 'D'], 0, ['יום חדש, דף לבן', 'G'], ['הכל עוד אפשרי כאן', 'C'], ['רק אני והגיטרה', 'G'], ['והלב שר בלי סיבה', 'D'], ['בוקר של שמש', 'G']] },
    { id: 'yam', name: 'הים שלי', lvl: 'Am F C G', L: [['יושב על החול', 'Am'], ['הגלים באים והולכים', 'F'], ['כל מה שהיה אתמול', 'C'], ['נשטף עם המים', 'G'], 0, ['הים שלי שקט', 'Am'], ['מחבק אותי בערב', 'F'], ['שמש נעלמת באדום', 'C'], ['ואני נשאר לחלום', 'G'], ['הים שלי', 'Am']] }
  ];
  var st = { cur: 'Em', type: '', inst: 'ac', vol: .8, bpm: 84, pat: 'off', lefty: false, met: false, song: null, done: {} };
  try { var sv = JSON.parse(localStorage.getItem('nagen') || '{}'); ['inst', 'vol', 'bpm', 'lefty', 'done', 'course'].forEach(function (k) { if (k in sv) st[k] = sv[k]; }); } catch (e) {}
  function save() { try { localStorage.setItem('nagen', JSON.stringify({ inst: st.inst, vol: st.vol, bpm: st.bpm, lefty: st.lefty, done: st.done, course: st.course })); } catch (e) {} }

  // ---------- סאונד ----------
  var AC = null, bus, drive, cab, verb, verbG, cache = {};
  var INST = {
    ac: { he: 'אקוסטית (פלדה)', d: .9965, br: .72, body: 3 },
    ny: { he: 'קלאסית (ניילון)', d: .9952, br: .42, body: 5 },
    el: { he: 'חשמלית', d: .9982, br: .85, body: 0, drive: 1 }
  };
  function ctx() {
    if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
    AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    bus = AC.createGain(); drive = AC.createWaveShaper(); cab = AC.createBiquadFilter(); cab.type = 'lowpass';
    var comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3;
    verb = AC.createConvolver(); verbG = AC.createGain(); verbG.gain.value = .18;
    var l = AC.sampleRate * 1.8 | 0, b = AC.createBuffer(2, l, AC.sampleRate);
    for (var c = 0; c < 2; c++) { var d = b.getChannelData(c); for (var i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / l, 3.2); }
    verb.buffer = b; bus.connect(drive).connect(cab).connect(comp); comp.connect(AC.destination); comp.connect(verb).connect(verbG).connect(AC.destination);
    setInst();
  }
  function setInst() {
    if (!AC) return; var I = INST[st.inst]; cache = {};
    var n = 1024, cv = new Float32Array(n), k = I.drive ? 6 : 0;
    for (var i = 0; i < n; i++) { var v = i * 2 / n - 1; cv[i] = k ? Math.tanh(k * v) / Math.tanh(k) : v; }
    drive.curve = cv; cab.frequency.value = I.drive ? 4200 : 12000; bus.gain.value = st.vol * (I.drive ? .5 : .9);
  }
  function tone(midi) {
    var key = st.inst + midi; if (cache[key]) return cache[key];
    var I = INST[st.inst], sr = AC.sampleRate, f = 440 * Math.pow(2, (midi - 69) / 12), len = sr * (I.drive ? 3.2 : 2.6) | 0;
    var buf = AC.createBuffer(1, len, sr), y = buf.getChannelData(0), D = sr / f - .5, N = Math.ceil(D) + 2, lp = 0;
    var dec = Math.pow(I.d, 220 / f * .55 + .45);
    for (var i = 0; i < len; i++) {
      if (i < N) { var r = Math.random() * 2 - 1; lp = lp + I.br * (r - lp); y[i] = lp * .9; continue; }
      var p = i - D, a = Math.floor(p), fr = p - a, s1 = y[a] + (y[a + 1 < i ? a + 1 : a] - y[a]) * fr, s0 = y[a - 1] + (y[a] - y[a - 1]) * fr;
      y[i] = dec * .5 * (s1 + s0);
    }
    if (I.body) { var z = 0; for (i = 0; i < len; i++) { z = z * .985 + y[i] * .015; y[i] += z * I.body; } }
    var mx = 0; for (i = 0; i < len; i++) mx = Math.max(mx, Math.abs(y[i])); for (i = 0; i < len; i++) y[i] /= mx || 1;
    for (i = 0; i < 64; i++) y[i] *= i / 64;
    return (cache[key] = buf);
  }
  var voices = [null, null, null, null, null, null];
  function pluck(s, when, vel) {
    ctx(); var c = CH[st.cur], fr = c.f[s]; if (fr === null) return;
    var t = when || AC.currentTime, src = AC.createBufferSource(), g = AC.createGain();
    src.buffer = tone(OPEN[s] + fr); g.gain.value = (vel || 1) * (.55 + s * .03);
    var pan = AC.createStereoPanner ? AC.createStereoPanner() : null;
    if (pan) { pan.pan.value = (s - 2.5) * .08; src.connect(g).connect(pan).connect(bus); } else src.connect(g).connect(bus);
    var o = voices[s]; if (o) { try { o.g.gain.setTargetAtTime(0, t, .015); o.src.stop(t + .1); } catch (e) {} }
    voices[s] = { src: src, g: g }; src.start(t);
    var ms = Math.max(0, (t - AC.currentTime) * 1000); setTimeout(function () { glow(s); }, ms);
  }
  function strum(dir, when, soft) {
    ctx(); var t = when || AC.currentTime, order = dir === 'U' ? [5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5], k = 0;
    order.forEach(function (s) { if (CH[st.cur].f[s] === null) return; pluck(s, t + k * (dir === 'U' ? .011 : .014), (soft ? .7 : 1) * (dir === 'U' ? .8 : 1)); k++; });
    pick(dir); hit();
  }

  // ---------- ציור הצוואר ----------
  var marks = {};
  var W = 1000, H = 330, NUT = 70, FW = 150, TOP = 52, GAP = 45;
  function sy(s) { return TOP + (5 - s) * GAP; } // מיתר 6 (מי עבה) למטה
  function fx(fr) { return NUT + (fr - .5) * FW; }
  function neck() {
    var c = CH[st.cur], o = [];
    o.push('<svg viewBox="0 0 ' + W + ' ' + H + '" id="nsvg" role="img" aria-label="' + st.cur + ': ' + steps(true) + '"' + (st.lefty ? ' class="lefty"' : '') + '>');
    o.push('<defs>' +
      '<linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0f08"/><stop offset=".08" stop-color="#3b2214"/><stop offset=".5" stop-color="#4a2a18"/><stop offset=".92" stop-color="#341d11"/><stop offset="1" stop-color="#160b05"/></linearGradient>' +
      '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.55" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 0.55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '<linearGradient id="fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f6c66"/><stop offset=".35" stop-color="#e9e7e1"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#77746e"/></linearGradient>' +
      '<linearGradient id="nut" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc3a3"/><stop offset=".5" stop-color="#fbf5e4"/><stop offset="1" stop-color="#b9ad8d"/></linearGradient>' +
      '<radialGradient id="pearl" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e6e2ef"/><stop offset=".75" stop-color="#cfe6e4"/><stop offset="1" stop-color="#a9a3b8"/></radialGradient>' +
      '<linearGradient id="bronze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dca0"/><stop offset=".5" stop-color="#b8904c"/><stop offset="1" stop-color="#6e5225"/></linearGradient>' +
      '<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfd2d6"/><stop offset="1" stop-color="#7c8086"/></linearGradient>' +
      '<radialGradient id="hole" cx=".5" cy=".5" r=".5"><stop offset=".70" stop-color="#030303"/><stop offset=".73" stop-color="#3b2a14"/><stop offset=".76" stop-color="#e2c27a"/><stop offset=".78" stop-color="#2a1a10"/><stop offset=".81" stop-color="#d4af37"/><stop offset=".84" stop-color="#1b120a"/><stop offset=".87" stop-color="#c49a4a"/><stop offset=".9" stop-color="#2a1a10"/><stop offset="1" stop-color="#2a1a10"/></radialGradient>' +
      '<filter id="sh" x="-5%" y="-50%" width="110%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#000" flood-opacity=".6"/></filter>' +
      '<filter id="gl" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="4"/></filter>' +
      '<style>.fing circle{filter:drop-shadow(0 3px 4px rgba(0,0,0,.55))}.fing .ring{fill:none;stroke:#f1d47a;stroke-width:3;opacity:.0;animation:ringp 1.8s ease-out infinite}@keyframes ringp{0%{r:19px;opacity:.85}100%{r:34px;opacity:0}}@media (prefers-reduced-motion:reduce){.fing .ring{animation:none}}</style></defs>');
    var nw = NUT + FW * 5 + 10;
    var bh = GAP * 5 + 52, by = TOP - 26;
    o.push('<rect x="' + NUT + '" y="' + (by + 6) + '" width="' + (nw - NUT) + '" height="' + bh + '" rx="6" fill="#000" opacity=".45" filter="url(#gl)"/>');
    o.push('<rect x="' + NUT + '" y="' + by + '" width="' + (nw - NUT) + '" height="' + bh + '" rx="6" fill="url(#wd)"/>');
    o.push('<rect x="' + NUT + '" y="' + by + '" width="' + (nw - NUT) + '" height="' + bh + '" rx="6" fill="#5a341d" filter="url(#grain)" opacity=".9"/>');
    o.push('<rect x="' + NUT + '" y="' + by + '" width="' + (nw - NUT) + '" height="3" fill="#e8d8b0" opacity=".35"/><rect x="' + NUT + '" y="' + (by + bh - 3) + '" width="' + (nw - NUT) + '" height="3" fill="#e8d8b0" opacity=".25"/>');
    [3, 5].forEach(function (f) { o.push('<circle cx="' + fx(f) + '" cy="' + (TOP + GAP * 2.5) + '" r="11" fill="url(#pearl)" opacity=".92"/>'); });
    for (var j = 1; j <= 5; j++) o.push('<rect x="' + (NUT + j * FW - 1) + '" y="' + by + '" width="6" height="' + bh + '" fill="#000" opacity=".35"/><rect x="' + (NUT + j * FW - 3) + '" y="' + by + '" width="6" height="' + bh + '" rx="2" fill="url(#fr)"/><text x="' + fx(j) + '" y="' + (H - 6) + '" class="fn" text-anchor="middle">' + j + '</text>');
    o.push('<rect x="' + (NUT - 13) + '" y="' + (TOP - 28) + '" width="15" height="' + (GAP * 5 + 56) + '" rx="3" fill="url(#nut)" filter="url(#sh)"/>');
    o.push('<circle cx="' + (nw + 110) + '" cy="' + (TOP + GAP * 2.5) + '" r="128" fill="url(#hole)"/>');
    for (var s = 0; s < 6; s++) {
      var y = sy(s), th = 1.4 + (5 - s) * .55 * -1 + 4.2;
      o.push('<line x1="' + (NUT - 6) + '" y1="' + (y + 3) + '" x2="' + W + '" y2="' + (y + 3) + '" stroke="#000" stroke-opacity=".45" stroke-width="' + (6.2 - s * .8) + '"/>');
      o.push('<g class="str" data-s="' + s + '"><line class="glow" id="gw' + s + '" x1="' + (NUT - 6) + '" y1="' + y + '" x2="' + W + '" y2="' + y + '" stroke="#f1d47a" stroke-width="' + (th + 8) + '" filter="url(#gl)" opacity="0"/>' +
        '<path d="M' + (NUT - 6) + ' ' + y + ' L' + W + ' ' + y + '" fill="none" stroke="' + (s < 3 ? '#c9a15a' : '#e3e6ea') + '" stroke-width="' + (6.2 - s * .8) + '" class="sl" id="sl' + s + '"/>' +
        '<text x="' + (NUT - 34) + '" y="' + (y + 6) + '" class="sn" text-anchor="middle">' + (c.f[s] === null ? '✕' : c.f[s] === 0 ? '○' : SNAME[s]) + '</text></g>');
    }
    if (c.b) { var bs = []; c.g.forEach(function (g, i) { if (g === 1 && c.f[i] === c.b) bs.push(i); }); if (bs.length > 1) o.push('<rect x="' + (fx(c.b) - 15) + '" y="' + (sy(bs[bs.length - 1]) - 18) + '" width="30" height="' + (sy(bs[0]) - sy(bs[bs.length - 1]) + 36) + '" rx="15" class="f1" stroke="#fff" stroke-width="3"/><text x="' + fx(c.b) + '" y="' + (sy(bs[0]) + 46) + '" class="num sm" text-anchor="middle">בארה</text>'); }
    for (s = 0; s < 6; s++) { var f = c.f[s]; if (!f) continue; if (c.b && c.g[s] === 1 && f === c.b) continue; o.push('<g class="fing"><circle class="ring" cx="' + fx(f) + '" cy="' + sy(s) + '" r="19"/><circle cx="' + fx(f) + '" cy="' + sy(s) + '" r="19" class="f' + c.g[s] + '" stroke="#fff" stroke-width="3"/><text x="' + fx(f) + '" y="' + (sy(s) + 8) + '" class="num" text-anchor="middle">' + c.g[s] + '</text></g>'); }
    Object.keys(marks).forEach(function (k) { var y2 = sy(+k), col = marks[k] === 'ok' ? '#37d67a' : '#ff5a4d'; o.push('<line x1="' + (NUT - 6) + '" y1="' + y2 + '" x2="' + W + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="9" opacity=".75" class="hd"/>'); if (marks[k] === 'bad') { var ff = c.f[+k]; o.push('<circle cx="' + (ff ? fx(ff) : NUT - 34) + '" cy="' + y2 + '" r="27" fill="none" stroke="#ff5a4d" stroke-width="5" class="hd pulse2"/>'); } });
    if (heard && heard.note) { var hn = heard.note, hx = hn.f ? fx(hn.f) : NUT - 34; o.push('<circle cx="' + hx + '" cy="' + sy(hn.s) + '" r="22" fill="#37d67a" stroke="#fff" stroke-width="3" class="hd"/><text x="' + hx + '" y="' + (sy(hn.s) + 7) + '" class="num" text-anchor="middle">♪</text>'); }
    if (heard && heard.chord === st.cur) o.push('<rect x="' + NUT + '" y="' + (TOP - 26) + '" width="' + (FW * 5 + 10) + '" height="' + (GAP * 5 + 52) + '" rx="6" fill="none" stroke="#37d67a" stroke-width="5" class="hd"/>');
    o.push('<g id="pk" opacity="0"><path d="M0-22 C16-22 22-8 0 26 C-22-8-16-22 0-22Z" fill="#d4af37" stroke="#fff" stroke-width="2"/></g>');
    o.push('<rect id="zone" x="0" y="' + (TOP - 26) + '" width="' + W + '" height="' + (GAP * 5 + 52) + '" fill="transparent"/></svg>');
    $('neck').innerHTML = o.join(''); bindNeck();
  }
  var AMP = [0, 0, 0, 0, 0, 0], PH = [0, 0, 0, 0, 0, 0];
  function wave() {
    var t = performance.now() / 1000;
    for (var s = 0; s < 6; s++) {
      var el = document.getElementById('sl' + s); if (!el) continue; var a = AMP[s];
      if (a < .02) { if (el._flat !== 1) { el.setAttribute('d', 'M' + (NUT - 6) + ' ' + sy(s) + ' L' + W + ' ' + sy(s)); el._flat = 1; } continue; }
      el._flat = 0; var x0 = NUT - 6, x1 = W, y = sy(s), n = 40, d = 'M' + x0 + ' ' + y, A = a * (16 - s * 1.4), fr = 30 + (5 - s) * 7 - s * 2;
      for (var k = 1; k <= n; k++) { var u = k / n, x = x0 + (x1 - x0) * u; d += ' L' + x.toFixed(1) + ' ' + (y + A * Math.sin(Math.PI * u) * Math.sin(t * fr + PH[s]) + A * .35 * Math.sin(2 * Math.PI * u) * Math.sin(t * fr * 2.01)).toFixed(1); }
      el.setAttribute('d', d); AMP[s] *= .93;
    }
    requestAnimationFrame(wave);
  }
  requestAnimationFrame(wave);
  function kick(s, a) { AMP[s] = Math.max(AMP[s], a); PH[s] = Math.random() * 6; }
  function glow(s) { kick(s, 1); var g = $('gw' + s), l = $('sl' + s); if (!g) return; g.style.transition = 'none'; g.style.opacity = 1; l.classList.add('vib'); void g.getBBox; requestAnimationFrame(function () { g.style.transition = 'opacity .9s ease-out'; g.style.opacity = 0; }); clearTimeout(l._t); l._t = setTimeout(function () { l.classList.remove('vib'); }, 1100); }
  function pick(dir) { var p = $('pk'); if (!p) return; var x0 = NUT + FW * 5 + 110; p.style.transition = 'none'; p.setAttribute('transform', 'translate(' + x0 + ',' + (dir === 'U' ? sy(0) + 20 : sy(5) - 30) + ')'); p.style.opacity = 1; requestAnimationFrame(function () { p.style.transition = 'transform .14s ease-out, opacity .5s .2s'; p.setAttribute('transform', 'translate(' + x0 + ',' + (dir === 'U' ? sy(5) - 30 : sy(0) + 20) + ')'); p.style.opacity = 0; }); }
  function bindNeck() {
    var svg = $('nsvg'), last = null, down = false;
    function sAt(ev) { var r = svg.getBoundingClientRect(), y = (ev.clientY - r.top) / r.height * H; for (var s = 0; s < 6; s++) if (Math.abs(y - sy(s)) < GAP / 2) return s; return -1; }
    svg.addEventListener('pointerdown', function (e) { down = true; svg.setPointerCapture(e.pointerId); last = sAt(e); if (last >= 0) { pluck(last); hit(); } e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (!down) return; var s = sAt(e); if (s >= 0 && s !== last) { if (last >= 0) { var st2 = s > last ? 1 : -1; for (var k = last + st2; k !== s; k += st2) pluck(k, 0, .85); } pluck(s, 0, .9); last = s; hit(); } });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { down = false; last = null; }); });
  }

  // ---------- טקסט: איפה שמים ----------
  var FNAME = ['', 'מורה', 'אמה', 'קמיצה', 'זרת'];
  function steps(plain) {
    var c = CH[st.cur], out = [], seen = {};
    if (c.b) out.push(plain ? 'אצבע 1 שוכבת על כל המיתרים בסריג ' + c.b : '<li><b class="b1">1</b><span>בארה: האצבע ה<em>מורה</em> שוכבת על המיתרים בסריג ' + c.b + '</span></li>');
    for (var s = 0; s < 6; s++) { var f = c.f[s], g = c.g[s]; if (!f || (c.b && g === 1 && f === c.b) || seen[g + '_' + s]) continue; seen[g + '_' + s] = 1;
      out.push(plain ? 'אצבע ' + g + ' סריג ' + f + ' מיתר ' + (6 - s) : '<li><b class="b' + g + '">' + g + '</b><span>אצבע <em>' + FNAME[g] + '</em> · סריג ' + f + ' · מיתר ' + (6 - s) + ' (' + SNAME[s] + ')</span></li>'); }
    var mute = c.f.map(function (v, i) { return v === null ? 6 - i : 0; }).filter(Boolean);
    if (mute.length) out.push(plain ? 'לא מנגנים מיתר ' + mute.join(',') : '<li class="mt"><b>✕</b><span>לא לפרוט מיתר ' + mute.join(' ו-') + '</span></li>');
    return plain ? out.join('. ') : out.join('');
  }
  function chordName(k) { var r = k.replace(/m$|7$/g, ''), t = k.slice(r.length); return HE[r] + ' ' + (t === 'm' ? 'מינור' : t === '7' ? 'ספטים' : 'מז׳ור'); }

  // ---------- ממשק ----------
  function grid() {
    var o = '<div class="roots3" role="group" aria-label="בחירת אקורד">';
    TYPES.forEach(function (t, ti) { o += '<div class="rrow"><span class="rlab">' + t[1] + ' <kbd>' + (ti + 1) + '</kbd></span>' + ROOTS.map(function (r) { var k = r + t[0]; return '<button type="button" data-c="' + k + '" aria-pressed="' + (k === st.cur) + '" class="' + (want() === k ? 'want' : '') + '"><bdi>' + k + '</bdi><small>' + HE[r] + '</small>' + (ti === 0 ? '<kbd>' + r + '</kbd>' : '') + '</button>'; }).join('') + '</div>'; });
    o += '<div class="rrow"><span class="rlab">בארה</span>' + ['F#', 'F#m', 'Bm', 'B', 'F', 'Fm', 'Gm'].map(function (k) { var r = k.replace(/m|7/g, ''); return '<button type="button" data-c="' + k + '" aria-pressed="' + (k === st.cur) + '" class="' + (want() === k ? 'want' : '') + '"><bdi>' + k + '</bdi><small>' + HE[r] + '</small></button>'; }).join('') + '</div>';
    $('grid').innerHTML = o + '</div>';
  }
  function draw() { grid(); neck(); if (typeof courseDraw === 'function') courseDraw(); var nx = typeof COURSE !== 'undefined' ? COURSE.filter(function (k) { return (st.course[k] || 0) < NEED && k !== st.cur; })[0] : null; $('cname').innerHTML = '<bdi>' + st.cur + '</bdi> <span>' + chordName(st.cur) + '</span>' + (nx ? '<span class="nextc">הבא: <bdi>' + nx + '</bdi></span>' : ''); $('steps').innerHTML = steps(); songDraw(); }
  function choose(k) { if (!CH[k]) return; st.cur = k; marks = {}; heard = null; streak = 0; var t = k.length > 1 ? k.slice(1) : ''; if (t === 'm' || t === '7' || t === '') st.type = t; draw(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { choose(b.dataset.c); if (!MIC) strum('D'); }
    else if (b.dataset.t !== undefined && b.closest('.typ')) { st.type = b.dataset.t; choose(st.cur.replace(/m|7/g, '') + st.type); }
    else if (b.dataset.dir) strum(b.dataset.dir);
    else if (b.dataset.song) songStart(b.dataset.song);
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    var c = e.code;
    if (c === 'Space' || c === 'KeyJ') { e.preventDefault(); if (!e.repeat) strum('D'); return; }
    if (c === 'KeyH') { if (!e.repeat) strum('U'); return; }
    if (c === 'Digit1' || c === 'Digit2' || c === 'Digit3') { st.type = TYPES[+c.slice(-1) - 1][0]; choose(st.cur.replace(/m|7/g, '') + st.type); return; }
    var m = /^Key([A-G])$/.exec(c); if (m) { e.preventDefault(); if (e.repeat) return; choose(m[1] + (e.shiftKey ? 'm' : st.type)); if (!MIC) strum('D'); }
  });

  // ---------- מקצב + מטרונום ----------
  var timer = null, step = 0, nextT = 0;
  function tick() {
    if (!AC) return; var p = PAT[st.pat], n = p.n || 8, dt = 60 / st.bpm / 2;
    while (nextT < AC.currentTime + .12) {
      var a = p.s[step % n];
      if (st.met && step % 2 === 0) click(nextT, step % n === 0);
      if (a === 'D' || a === 'U') strum(a, nextT, a === 'U');
      else if (a && a[0] === 'p') { var str = +a[1], c = CH[st.cur]; if (str === 0) { str = c.f[0] !== null ? 0 : c.f[1] !== null ? 1 : 2; } pluck(str, nextT, .9); }
      nextT += dt; step++;
    }
  }
  function click(t, acc) { var o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = acc ? 1500 : 1000; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .05); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .06); }
  function runLoop() { clearInterval(timer); if (st.pat === 'off' && !st.met) { timer = null; return; } ctx(); step = 0; nextT = AC.currentTime + .08; timer = setInterval(tick, 25); }

  // ---------- שירים שמחכים לאקורד ----------
  var sg = null;
  function want() { if (!sg) return ''; var l = sg.L[sg.i]; return l ? l[1] : ''; }
  function hit() { if (!sg) return; var w = want(); if (st.cur !== w) { $('sgmsg').textContent = 'עכשיו צריך ' + w + ' – לחץ ' + w.replace(/m|7/, '') + (w.indexOf('m') > 0 ? ' עם Shift' : ''); return; } sg.h++; if (sg.h >= 2) { sg.h = 0; sg.i++; if (sg.i >= sg.L.length) { st.done[sg.id] = 1; save(); $('sgmsg').textContent = '🎉 ניגנת את כל השיר!'; sg.i = sg.L.length - 1; sg.fin = 1; } } songDraw(); grid(); }
  function songStart(id) { var s = SONGS.filter(function (q) { return q.id === id; })[0]; sg = { id: id, L: s.L.filter(Boolean), i: 0, h: 0, raw: s.L, name: s.name }; $('sgmsg').textContent = 'פורטים כל אקורד פעמיים – השיר מחכה לך.'; songDraw(); grid(); }
  function songDraw() {
    $('songs').innerHTML = SONGS.map(function (s) { return '<button type="button" data-song="' + s.id + '" aria-pressed="' + (sg && sg.id === s.id) + '">' + (st.done[s.id] ? '⭐ ' : '') + s.name + '<small>' + s.lvl + '</small></button>'; }).join('');
    if (!sg) { $('lyr').innerHTML = '<p class="hint">בחרו שיר מקורי – האקורד הבא יידלק בירוק, והשיר מחכה עד שתפרטו אותו. בלי לחץ של זמן.</p>'; return; }
    var k = 0; $('lyr').innerHTML = sg.raw.map(function (l) { if (!l) return '<hr>'; var i = k++; return '<p class="' + (i === sg.i && !sg.fin ? 'now' : i < sg.i || sg.fin ? 'old' : '') + '"><bdi>' + l[1] + '</bdi><span>' + l[0] + '</span>' + (i === sg.i && !sg.fin ? '<i>' + '●'.repeat(sg.h) + '○'.repeat(2 - sg.h) + '</i>' : '') + '</p>'; }).join('');
    var n = $('lyr').querySelector('.now'); if (n) { var b = $('lyr'); b.scrollTop = n.offsetTop - b.clientHeight / 2; }
  }


  // ---------- 🎤 האתר מקשיב לגיטרה האמיתית ומראה מה ניגנת ----------
  var MIC = null, heard = null;
  function sens() { var e = document.getElementById('sens'); return e ? +e.value : 6; }
  function micStart() {
    var G = window.GuitarMic; if (!G) return;
    if (MIC) { micStop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { micSay('bad', 'הדפדפן לא תומך במיקרופון – לפתוח ב-Chrome'); return; }
    ctx(); $('mic').disabled = true;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (s) {
      var src = AC.createMediaStreamSource(s), an = AC.createAnalyser(); an.fftSize = 16384; src.connect(an);
      MIC = { s: s, an: an, big: new Float32Array(16384), floor: .002, onset: 0, wait: false, t: 0 };
      MIC.t = setInterval(micTick, 40); $('mic').disabled = false; $('mic').classList.add('on'); $('mic').parentNode.classList.add('lis'); $('mic').textContent = '⏹ הפסק להקשיב';
      micSay('mid', 'מקשיב… בחר אקורד למעלה ונגן אותו על הגיטרה – אגיד לך מה לתקן');
    }).catch(function () { $('mic').disabled = false; micSay('bad', 'אין גישה למיקרופון – לאשר בסמל המנעול ליד הכתובת'); });
  }
  function micStop() { if (!MIC) return; if (TUN) { TUN = false; $('tun').setAttribute('aria-pressed', false); $('tunbox').hidden = true; } clearInterval(MIC.t); MIC.s.getTracks().forEach(function (t) { t.stop(); }); MIC = null; $('mic').classList.remove('on'); $('mic').parentNode.classList.remove('lis'); $('mic').textContent = '🎤 נגן על הגיטרה שלך – האתר מקשיב'; micSay('', ''); heard = null; neck(); }
  function micSay(cls, t) { var b = $('heard'); b.className = 'heard ' + cls; b.textContent = t; }
  function micTick() {
    var G = window.GuitarMic, m = MIC; if (!m) return; m.an.getFloatTimeDomainData(m.big);
    var now = performance.now(), r = G.rms(m.big, m.big.length - 2048);
    if (!m.wait) m.floor = m.floor * .97 + Math.min(r, .05) * .03;
    $('mlv').style.width = Math.min(100, r * 900) + '%';
    if (r > Math.max(.012 - sens() * .001, m.floor * (2.8 - sens() * .12)) && now - m.onset > 420) { m.onset = now; m.wait = true; }
    if (m.wait && now - m.onset > 130 + 16384 / AC.sampleRate * 1000) { m.wait = false; if (r > .0025 && !TUN) analyse(); }
  }
  var FR2 = ['', 'הראשון', 'השני', 'השלישי', 'הרביעי', 'החמישי'];
  function strName(i) { return 'מיתר ' + (6 - i) + ' (' + SNAME[i] + ')'; }
  function fix(v) {
    var c = CH[st.cur], i = v.s, n = c.g[i], f = c.f[i];
    if (v.res === 'other') return 'זה נשמע כמו ' + v.n + ', לא ' + st.cur + ' – תסתכל על האצבעות בציור';
    if (v.res === 'miss') return strName(i) + ' לא נשמע – ' + (n ? 'אצבע ' + n + ' צריכה ללחוץ חזק יותר, קרוב לפס של הסריג ' + FR2[f] : 'אצבע אחרת נוגעת בו – להרים אותה קצת, לנגן על קצה האצבע');
    if (v.k === 'shift') return 'כל היד סריג אחד ' + (v.d > 0 ? 'גבוה מדי' : 'נמוך מדי') + ' – אצבע 1 צריכה לשכב בסריג ' + FR2[c.b];
    if (v.k === 'lift') return 'אצבע ' + n + ' לא לוחצת – ללחוץ חזק על ' + strName(i) + ', בסריג ' + FR2[f];
    return 'אצבע ' + n + ' בסריג הלא נכון – להזיז אותה סריג אחד ' + (v.k === 'up' ? 'אחורה' : 'קדימה') + ': ' + strName(i) + ', סריג ' + FR2[f];
  }
  var streak = 0;
  // מיתר חנוק: הצליל שלו כמעט לא קיים בספקטרום (רק למיתרים שהצליל שלהם לא מוכפל במיתר אחר)
  function choked(V) {
    if (!V) return []; var c = CH[st.cur], mx = 0, i, out = [], notes = [];
    for (i = 0; i < V.length; i++) mx = Math.max(mx, V[i]); if (!mx) return [];
    c.f.forEach(function (f, s) { notes[s] = f === null ? null : OPEN[s] + f; });
    notes.forEach(function (n, s) {
      if (n === null) return;
      var dup = notes.some(function (m, k) { return k !== s && m !== null && (m - n) % 12 === 0; }); if (dup) return;
      var b = n - 38; if (b < 0 || b >= V.length) return;
      if (V[b] < mx * .05) out.push(s);
    });
    return out;
  }
  function chokeTip(s) { var c = CH[st.cur], g = c.g[s], f = c.f[s]; return f ? 'אצבע ' + g + ' צריכה ללחוץ על קצה האצבע, קרוב לפס הסריג' : 'אצבע שכנה נוגעת בו – לקשת את האצבעות'; }
  function celebrate(n) {
    var box = $('neck'), d = document.createElement('div'); d.className = 'yay';
    d.innerHTML = '<b>' + '👏 כל הכבוד!' + '</b><span>' + st.cur + ' נקי' + (n > 1 ? ' · ' + n + ' ברצף' : '') + '</span>';
    for (var i = 0; i < 18; i++) { var p = document.createElement('i'); p.style.setProperty('--x', (Math.random() * 2 - 1) * 260 + 'px'); p.style.setProperty('--y', (-Math.random() * 180 - 40) + 'px'); p.style.background = ['#37d67a', '#f1d47a', '#fff', '#d4af37'][i % 4]; p.style.animationDelay = Math.random() * .15 + 's'; d.appendChild(p); }
    box.appendChild(d); setTimeout(function () { d.remove(); }, 1600);
  }
  function analyse() {
    var G = window.GuitarMic, buf = MIC.big, sr = AC.sampleRate, v = G.judge(buf, sr, st.cur, CH);
    var okLim = .08 + sens() * .02; if (v.res !== 'ok' && v.res !== 'none' && v.r < okLim && (!v.alt || v.r <= v.alt.r * (1.15 + sens() * .04))) v.res = 'ok';
    marks = {}; heard = null;
    if (v.res !== 'none' && Math.abs(v.cents || 0) > 22) { micSay('mid', '🎚 הגיטרה לא מכוונת (' + (v.cents > 0 ? 'גבוה' : 'נמוך') + ' ב-' + Math.abs(v.cents) + ' סנט) – פתח את הטיונר וכוון כל מיתר'); }
    var dead = choked(v.v);
    if (v.res === 'ok' && dead.length) { v.res = 'miss'; v.s = dead[0]; }
    if (dead.length && v.res !== 'other') { dead.forEach(function (i) { marks[i] = 'bad'; }); neck(); micSay('mid', '🔇 ' + dead.map(function (i) { return strName(i); }).join(' ו') + (dead.length > 1 ? ' חנוקים' : ' חנוק') + ' – ' + chokeTip(dead[0])); streak = 0; return; }
    if (v.res === 'ok') {
      streak++; CH[st.cur].f.forEach(function (x, i) { if (x !== null) { marks[i] = 'ok'; setTimeout(function () { glow(i); }, i * 25); } });
      neck(); celebrate(streak); courseHit(); micSay('ok', '👏 כל הכבוד! ' + st.cur + ' נקי' + (streak > 1 ? ' · ×' + streak : '') + (streak >= 3 ? ' – אפשר לעבור לאקורד הבא' : ''));
      if (sg) hit(); return;
    }
    streak = 0;
    if (v.res !== 'none') {
      if (v.s !== undefined && v.s !== null) marks[v.s] = 'bad';
      neck(); micSay(v.res === 'other' ? 'bad' : 'mid', fix(v)); return;
    }
    var small = buf.subarray(buf.length - 4096), p = G.pitch(small, sr);
    if (p && p.clarity > .8) {
      var midi = Math.round(p.midi), pos = null;
      for (var s2 = 5; s2 >= 0; s2--) { var f = midi - OPEN[s2]; if (f >= 0 && f <= 5) { pos = { s: s2, f: f }; break; } }
      var NN = ['דו', 'דו#', 'רה', 'רה#', 'מי', 'פה', 'פה#', 'סול', 'סול#', 'לה', 'לה#', 'סי'];
      heard = pos ? { note: pos } : null; neck(); if (pos) glow(pos.s);
      var cts = Math.round((p.midi - midi) * 100);
      if (pos && Math.abs(cts) > 12) { micSay('mid', '🎚 ' + strName(pos.s) + ' לא מכוון – ' + (cts > 0 ? 'גבוה מדי, לשחרר מעט' : 'נמוך מדי, להדק מעט') + ' (' + (cts > 0 ? '+' : '') + cts + ')'); return; }
      micSay('mid', 'שמעתי צליל בודד: ' + NN[midi % 12] + (pos ? ' · ' + strName(pos.s) + (pos.f ? ' סריג ' + pos.f : ' פתוח') : '') + ' – לפרוט את כל ה-' + st.cur);
      return;
    }
    micSay('mid', 'לא שמעתי ברור – לפרוט פעם אחת חזק, קרוב למיקרופון');
  }

  // ---------- LIVE: אילו מיתרים מצלצלים עכשיו ----------
  var liveBuf = null;
  function liveTick() {
    if (!MIC || TUN) return; var G = window.GuitarMic, n = 8192;
    if (!liveBuf) liveBuf = new Float32Array(n); liveBuf.set(MIC.big.subarray(MIC.big.length - n));
    var r = G.rms(liveBuf); if (r < Math.max(.004, MIC.floor * 1.8)) return;
    var S = G.semis(liveBuf, AC.sampleRate), v = S.v, mx = 0, i; for (i = 0; i < v.length; i++) mx = Math.max(mx, v[i]); if (!mx) return;
    var c = CH[st.cur];
    for (var s2 = 0; s2 < 6; s2++) { if (c.f[s2] === null) continue; var b = OPEN[s2] + c.f[s2] - 38; if (b >= 0 && b < v.length && v[b] > mx * .1) liveGlow(s2, Math.min(1, v[b] / mx + .5)); }
  }
  function liveGlow(s, a) { kick(s, a); var g = $('gw' + s), l = $('sl' + s); if (!g) return; g.style.transition = 'none'; g.style.opacity = a; l.classList.add('vib'); clearTimeout(g._t); g._t = setTimeout(function () { g.style.transition = 'opacity .35s'; g.style.opacity = 0; l.classList.remove('vib'); }, 260); }
  setInterval(liveTick, 45);

  // ---------- זיהוי רציף: מה אני שומע עכשיו ----------
  var liveBig = null, lastLive = 0;
  function liveChord() {
    if (!MIC || TUN) return; var now = performance.now(); if (now - lastLive < 160) return; lastLive = now;
    var G = window.GuitarMic, r = G.rms(MIC.big, MIC.big.length - 4096); var el = $('live');
    if (r < Math.max(.005, MIC.floor * 2)) { el.classList.remove('on'); return; }
    var S = G.semis(MIC.big, AC.sampleRate), best = null, br = 9;
    for (var k in CH) { var n = G.notesOf(CH[k].f).filter(function (v) { return v !== null; }), q = G.fit(S.v, n).r; if (q < br) { br = q; best = k; } }
    if (!best || br > G.LIM.none) { el.classList.remove('on'); return; }
    var conf = Math.max(0, Math.min(100, Math.round((1 - br / G.LIM.none) * 100)));
    el.innerHTML = '<small>אני שומע</small><bdi>' + best + '</bdi><i style="width:' + conf + '%"></i>'; el.classList.add('on'); el.classList.toggle('match', best === st.cur);
    if (best === st.cur && conf >= 70 - sens() * 5 && now - (liveChord.yay || 0) > 3500) { liveChord.yay = now; streak++; celebrate(streak); courseHit(); micSay('ok', '👏 כל הכבוד! ' + st.cur + ' נקי'); CH[st.cur].f.forEach(function (x, i) { if (x !== null) kick(i, 1); }); }
  }
  setInterval(liveChord, 80);

  // ---------- מסלול לימוד: אקורד אחרי אקורד ----------
  var COURSE = ['Em', 'Am', 'E', 'A', 'D', 'G', 'C', 'Dm', 'E7', 'A7', 'D7', 'G7', 'C7', 'B7', 'F', 'Bm', 'F#'], NEED = 3;
  st.course = st.course || {};
  function courseDraw() {
    var box = $('course'); if (!box) return; var nxt = COURSE.filter(function (k) { return (st.course[k] || 0) < NEED; })[0];
    box.innerHTML = COURSE.map(function (k, i) { var n = Math.min(NEED, st.course[k] || 0), done = n >= NEED; return '<button type="button" data-c="' + k + '" class="cs' + (done ? ' done' : '') + (k === nxt ? ' next' : '') + (k === st.cur ? ' cur' : '') + '"><b>' + (done ? '⭐' : i + 1) + '</b><bdi>' + k + '</bdi><span>' + '●'.repeat(n) + '○'.repeat(NEED - n) + '</span></button>'; }).join('');
    var d = COURSE.filter(function (k) { return (st.course[k] || 0) >= NEED; }).length; $('cprog').style.width = (d / COURSE.length * 100) + '%'; $('ctxt').textContent = d + ' מתוך ' + COURSE.length + ' אקורדים' + (nxt ? ' · הבא: ' + nxt : ' · סיימת את כל המסלול! 🏆');
  }
  function courseHit() {
    var k = st.cur; if (COURSE.indexOf(k) < 0) return; st.course[k] = (st.course[k] || 0) + 1; save(); courseDraw();
    if (st.course[k] === NEED) { var nxt = COURSE.filter(function (q) { return (st.course[q] || 0) < NEED; })[0]; if (nxt) setTimeout(function () { choose(nxt); micSay('ok', '🏅 סיימת את ' + k + '! עכשיו: ' + nxt + ' – ' + chordName(nxt)); }, 1700); }
  }
  // צליל "דינג" כשמיתר מתכוון
  var dingAt = {};
  function ding(key) {
    var now = performance.now(); if (dingAt[key] && now - dingAt[key] < 2500) return; dingAt[key] = now; ctx();
    var t = AC.currentTime;[[659.3, .07, 0], [987.8, .045, .12]].forEach(function (q) { var o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; o.type = 'sine'; o.frequency.value = q[0]; g.gain.setValueAtTime(0, t + q[2]); g.gain.linearRampToValueAtTime(q[1], t + q[2] + .04); g.gain.exponentialRampToValueAtTime(.0005, t + q[2] + 1.1); o.connect(f).connect(g).connect(AC.destination); o.start(t + q[2]); o.stop(t + q[2] + 1.2); });
  }
  // ---------- 🎚 טיונר ----------
  var TUN = false, TS = [['מי', 'E', 40], ['לה', 'A', 45], ['רה', 'D', 50], ['סול', 'G', 55], ['סי', 'B', 59], ['מי', 'E', 64]];
  function tunerToggle() {
    TUN = !TUN; $('tun').setAttribute('aria-pressed', TUN); $('tunbox').hidden = !TUN;
    if (TUN && !MIC) micStart();
  }
  function tunerTick() {
    if (!TUN || !MIC) return; var G = window.GuitarMic, sm = MIC.big.subarray(MIC.big.length - 4096);
    if (G.rms(sm) < .004) return; var p = G.pitch(sm, AC.sampleRate); if (!p || p.clarity < .85) return;
    var bi = 0, bd = 99; TS.forEach(function (q, i) { var d = Math.abs(p.midi - q[2]); if (d < bd) { bd = d; bi = i; } });
    var c = Math.round((p.midi - TS[bi][2]) * 100), cl = Math.max(-50, Math.min(50, c));
    $('tneedle').style.left = (50 + cl) + '%'; $('tnote').textContent = 'מיתר ' + (6 - bi) + ' – ' + TS[bi][0] + ' (' + TS[bi][1] + ')';
    var ok = Math.abs(c) <= 5; $('tunbox').className = 'tunbox' + (ok ? ' ok' : ''); if (ok) ding('t' + bi);
    $('tmsg').textContent = ok ? '✓ מכוון!' : c > 0 ? 'גבוה מדי – לשחרר מעט את המיתר (' + c + ')' : 'נמוך מדי – להדק מעט את המיתר (' + c + ')';
    glow(bi);
  }
  setInterval(tunerTick, 120);

  // ---------- טיונר קטן צף – תמיד פועל כשהמיקרופון מקשיב ----------
  function miniTick() {
    var el = $('mini'); if (!MIC) { el.hidden = true; return; } el.hidden = false;
    var G = window.GuitarMic, sm = MIC.big.subarray(MIC.big.length - 4096); if (G.rms(sm) < .004) return;
    var p = G.pitch(sm, AC.sampleRate); if (!p || p.clarity < .88) return;
    var bi = 0, bd = 99; TS.forEach(function (q, i) { var d = Math.abs(p.midi - q[2]); if (d < bd) { bd = d; bi = i; } });
    if (bd > 1.5) return; var c = Math.round((p.midi - TS[bi][2]) * 100), cl = Math.max(-50, Math.min(50, c)), ok = Math.abs(c) <= 6;
    el.className = 'mini' + (ok ? ' ok' : '') + (Math.abs(c) > 15 ? ' bad' : ''); if (ok) ding('m' + bi); $('mn').textContent = (6 - bi) + ' · ' + TS[bi][1]; $('mneedle').style.left = (50 + cl) + '%'; $('mc').textContent = ok ? '✓' : (c > 0 ? '+' : '') + c;
  }
  setInterval(miniTick, 150);

  // ---------- 🎼 טאבים שעוקבים אחרי הנגינה (מנגינה צליל-צליל) ----------
  var POS = { 52: [3, 2], 57: [2, 2], 59: [1, 0], 60: [1, 1], 62: [1, 3], 64: [0, 0], 65: [0, 1], 69: [0, 5] }; // midi → [מיתר מלמעלה 0=מי דק, סריג]
  var A1 = [52, 57, 59, 60, 62, 64, 64], A2 = [65, 64, 65, 69, 64], B1 = [62, 62, 62, 60, 60], B2 = [59, 57, 59, 60, 57];
  var MEL = { name: 'התקווה – בית ראשון', L: [['כָּל עוֹד בַּלֵּבָב פְּנִימָה', A1.concat(A2)], ['נֶפֶשׁ יְהוּדִי הוֹמִיָּה', B1.concat(B2)], ['וּלְפַאֲתֵי מִזְרָח קָדִימָה', A1.concat(A2)], ['עַיִן לְצִיּוֹן צוֹפִיָּה', B1.concat(B2)]] };
  var TB = null, NN2 = ['דו', 'דו#', 'רה', 'רה#', 'מי', 'פה', 'פה#', 'סול', 'סול#', 'לה', 'לה#', 'סי'];
  function tabNotes() { var o = []; MEL.L.forEach(function (l, li) { l[1].forEach(function (m) { o.push({ m: m, li: li }); }); }); return o; }
  function tabStart() { TB = { n: tabNotes(), i: 0, miss: 0, last: 0 }; if (!MIC) micStart(); tabDraw(); $('tabmsg').textContent = 'נגן את הצליל המסומן – הטאב מחכה לך'; }
  function tabDraw() {
    var box = $('tab'); if (!box) return; if (!TB) { box.innerHTML = ''; return; }
    var w = 46, nn = TB.n, from = Math.max(0, TB.i - 4), to = Math.min(nn.length, from + 18), o = ['<svg viewBox="0 0 ' + (60 + (to - from) * w) + ' 150" class="tabsvg">'];
    for (var s2 = 0; s2 < 6; s2++) o.push('<line x1="30" y1="' + (18 + s2 * 22) + '" x2="' + (60 + (to - from) * w) + '" y2="' + (18 + s2 * 22) + '" stroke="#6b6557" stroke-width="1.5"/><text x="10" y="' + (23 + s2 * 22) + '" class="tl">' + ['e', 'B', 'G', 'D', 'A', 'E'][s2] + '</text>');
    for (var k = from; k < to; k++) { var p = POS[nn[k].m], x = 50 + (k - from) * w + w / 2, y = 18 + p[0] * 22, cl = k < TB.i ? 'tdone' : k === TB.i ? 'tnow' : 'tnext';
      o.push('<g class="' + cl + '"><rect x="' + (x - 13) + '" y="' + (y - 11) + '" width="26" height="22" rx="6"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle">' + p[1] + '</text></g>'); }
    o.push('</svg>'); box.innerHTML = o.join('');
    var cur = nn[TB.i]; $('tablyr').textContent = cur ? MEL.L[cur.li][0] : '';
    if (cur) { var p2 = POS[cur.m]; heard = { note: { s: 5 - p2[0], f: p2[1] } }; neck(); }
    $('tabbar').style.width = (TB.i / nn.length * 100) + '%';
  }
  function tabTick() {
    if (!TB || !MIC) return; var cur = TB.n[TB.i]; if (!cur) return;
    var G = window.GuitarMic, sm = MIC.big.subarray(MIC.big.length - 4096); if (G.rms(sm) < .006) return;
    var p = G.pitch(sm, AC.sampleRate); if (!p || p.clarity < .85) return; var m = Math.round(p.midi), now = performance.now();
    if (m === cur.m || m === cur.m + 12 || m === cur.m - 12) {
      if (now - TB.last < 180) return; TB.last = now; TB.i++; TB.miss = 0; glow(5 - POS[cur.m][0]);
      if (TB.i >= TB.n.length) { celebrate(3); $('tabmsg').textContent = '🎉 כל הכבוד! ניגנת את כל הבית'; TB = null; heard = null; neck(); $('tab').innerHTML = ''; return; }
      $('tabmsg').textContent = '✓ נכון! הבא: ' + NN2[TB.n[TB.i].m % 12]; tabDraw();
    } else if (now - TB.last > 350) {
      TB.miss++; TB.last = now; var want = POS[cur.m];
      $('tabmsg').textContent = '✋ עצרתי – ניגנת ' + NN2[m % 12] + ', צריך ' + NN2[cur.m % 12] + ': מיתר ' + (want[0] + 1) + ', ' + (want[1] ? 'סריג ' + want[1] : 'פתוח');
    }
  }
  setInterval(tabTick, 60);
  function tabHear() { ctx(); var nn = tabNotes(), t = AC.currentTime + .1; nn.forEach(function (q, i) { var p = POS[q.m]; var src = AC.createBufferSource(), g = AC.createGain(); src.buffer = tone(q.m); g.gain.value = .6; src.connect(g).connect(bus); src.start(t + i * .42); }); }
  // ---------- הגדרות ----------
  function ui() {
    $('inst').innerHTML = Object.keys(INST).map(function (k) { return '<option value="' + k + '"' + (k === st.inst ? ' selected' : '') + '>' + INST[k].he + '</option>'; }).join('');
    $('pat').innerHTML = Object.keys(PAT).map(function (k) { return '<option value="' + k + '"' + (k === st.pat ? ' selected' : '') + '>' + PAT[k].he + '</option>'; }).join('');
    $('bpm').value = st.bpm; $('bpmv').textContent = st.bpm; $('vol').value = st.vol * 100; $('left').checked = st.lefty;
    $('inst').onchange = function () { st.inst = this.value; save(); setInst(); strum('D'); };
    $('pat').onchange = function () { st.pat = this.value; runLoop(); };
    $('bpm').oninput = function () { st.bpm = +this.value; $('bpmv').textContent = st.bpm; save(); };
    $('vol').oninput = function () { st.vol = this.value / 100; save(); setInst(); };
    $('met').onclick = function () { st.met = !st.met; this.setAttribute('aria-pressed', st.met); runLoop(); };
    $('left').onchange = function () { st.lefty = this.checked; save(); neck(); };
    $('tabgo').onclick = tabStart; $('tabhear').onclick = tabHear;
    $('mic').onclick = micStart; $('tun').onclick = tunerToggle;
    $('stop').onclick = function () { st.pat = 'off'; st.met = false; $('pat').value = 'off'; $('met').setAttribute('aria-pressed', 'false'); runLoop(); voices.forEach(function (v) { if (v) try { v.g.gain.setTargetAtTime(0, AC.currentTime, .03); } catch (e) {} }); };
  }
  ui(); draw();
  try { navigator.permissions.query({ name: 'microphone' }).then(function (p) { if (p.state === 'granted') micStart(); }); } catch (e) {}
  window.__nagen = { strum: strum, choose: choose, songStart: songStart, ctx: function () { ctx(); return AC; } };
})();

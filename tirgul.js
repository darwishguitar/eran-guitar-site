// תרגול אקורדים עם מיקרופון – ערן לוי
(function () {
  var G = window.GuitarMic, x = null, $ = function (i) { return document.getElementById(i); };
  var CH = {
    Em: { he: 'מי מינור', f: [0, 2, 2, 0, 0, 0], g: [0, 2, 3, 0, 0, 0] },
    Am: { he: 'לה מינור', f: [x, 0, 2, 2, 1, 0], g: [0, 0, 2, 3, 1, 0] },
    E: { he: 'מי מז׳ור', f: [0, 2, 2, 1, 0, 0], g: [0, 2, 3, 1, 0, 0] },
    A: { he: 'לה מז׳ור', f: [x, 0, 2, 2, 2, 0], g: [0, 0, 1, 2, 3, 0] },
    D: { he: 'רה מז׳ור', f: [x, x, 0, 2, 3, 2], g: [0, 0, 0, 1, 3, 2] },
    G: { he: 'סול מז׳ור', f: [3, 2, 0, 0, 0, 3], g: [2, 1, 0, 0, 0, 3] },
    Bm: { he: 'סי מינור', b: 2, f: [x, 2, 4, 4, 3, 2], g: [0, 1, 3, 4, 2, 1] },
    'F#': { he: 'פה דיאז מז׳ור', b: 2, f: [2, 4, 4, 3, 2, 2], g: [1, 3, 4, 2, 1, 1] }
  };
  var ORDER = ['Em', 'Am', 'E', 'A', 'D', 'G', 'Bm', 'F#'], NEED = 3;
  var SN = ['מי (העבה)', 'לה', 'רה', 'סול', 'סי', 'מי (הדק)'], FN = ['', 'האצבע המורה', 'האמה', 'הקמיצה', 'הזרת'], FR = ['', 'ראשון', 'שני', 'שלישי', 'רביעי'];
  var NOTE = ['דו', 'דו#', 'רה', 'רה#', 'מי', 'פה', 'פה#', 'סול', 'סול#', 'לה', 'לה#', 'סי'];
  var st = { done: {}, seen: {}, lefty: false, best: 0, lvl: 1 }, cur = 'Em', mode = 'strum', marks = {}, streak = 0, pos = 0;
  try { var sv = JSON.parse(localStorage.getItem('tirgul') || '{}'); for (var kk in sv) st[kk] = sv[kk]; } catch (e) {}
  if (window.__st) { for (kk in window.__st) st[kk] = window.__st[kk]; if (CH[st.cur]) cur = st.cur; delete st.cur; }
  function save() { try { localStorage.setItem('tirgul', JSON.stringify(st)); } catch (e) {} }
  function str(i) { return 'מיתר ' + (6 - i) + ' – ' + SN[i]; }

  // ---------- ציורים ----------
  function board() {
    var c = CH[cur], W = 340, H = 400, L = 45, T = 66, sx = 50, sy = 70, X = function (i) { var v = L + i * sx; return st.lefty ? W - v : v; }, s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + cur + ': ' + stepsText().join('. ') + '">');
    s.push('<rect x="' + (L - 14) + '" y="' + T + '" width="' + (sx * 5 + 28) + '" height="' + sy * 4 + '" rx="5" fill="#3b2416"/><rect x="' + (L - 14) + '" y="' + (T - 9) + '" width="' + (sx * 5 + 28) + '" height="10" rx="3" fill="#efe6d0"/>');
    s.push('<circle cx="' + W / 2 + '" cy="' + (T + sy * 2.5) + '" r="8" fill="#8d7a5c" opacity=".55"/>');
    for (var j = 1; j <= 4; j++) { s.push('<rect x="' + (L - 14) + '" y="' + (T + j * sy - 2) + '" width="' + (sx * 5 + 28) + '" height="4" fill="#b9b4a8"/>'); s.push('<text x="' + (st.lefty ? W - 14 : 14) + '" y="' + (T + (j - .5) * sy + 6) + '" text-anchor="middle" class="fn">' + j + '</text>'); }
    for (var i = 0; i < 6; i++) {
      var m = marks[i], col = m === 'ok' ? '#37d67a' : m === 'bad' ? '#ff5a4d' : (c.f[i] === null ? '#77706a' : '#e2d6b8');
      if (mode === 'single' && mic && seq()[pos] === i && !m) s.push('<rect class="pulse" x="' + (X(i) - 16) + '" y="' + T + '" width="32" height="' + sy * 4 + '" rx="10" fill="#f1d47a" opacity=".28"/>');
      s.push('<line x1="' + X(i) + '" y1="' + (T - 8) + '" x2="' + X(i) + '" y2="' + (T + sy * 4) + '" stroke="' + col + '" stroke-width="' + (m ? 5.5 : 5 - i * .65) + '"/>');
      s.push('<text x="' + X(i) + '" y="' + (T + sy * 4 + 24) + '" text-anchor="middle" class="sn">' + ['מי', 'לה', 'רה', 'סול', 'סי', 'מי'][i] + '</text>');
    }
    if (c.b) { var bs = c.g.map(function (g, i) { return g === 1 ? i : -1; }).filter(function (i) { return i >= 0; }), xa = X(bs[0]), xb = X(bs[bs.length - 1]), by = T + (c.b - .42) * sy; s.push('<line x1="' + xa + '" y1="' + by + '" x2="' + xb + '" y2="' + by + '" stroke="#1f6fd6" stroke-width="30" stroke-linecap="round" opacity=".75"/>'); }
    for (i = 0; i < 6; i++) {
      if (c.f[i] === null) s.push('<text x="' + X(i) + '" y="' + (T - 20) + '" text-anchor="middle" class="xx">✕</text>');
      else if (!c.f[i]) s.push('<circle cx="' + X(i) + '" cy="' + (T - 26) + '" r="8" fill="none" stroke="#f4f1ea" stroke-width="2.5"/>');
      else { var y = T + (c.f[i] - .42) * sy; s.push('<circle cx="' + X(i) + '" cy="' + y + '" r="22" class="f' + c.g[i] + '" stroke="' + (marks[i] === 'bad' ? '#ff5a4d' : '#fff') + '" stroke-width="' + (marks[i] === 'bad' ? 6 : 3) + '"/><text x="' + X(i) + '" y="' + (y + 9) + '" text-anchor="middle" class="num">' + c.g[i] + '</text>'); }
    }
    s.push('</svg>'); $('board').innerHTML = s.join('');
  }
  function hand() {
    var used = {}, W = 300; CH[cur].g.forEach(function (n) { if (n) used[n] = 1; });
    var P = [[[98, 262], [34, 196], 42], [[92, 200], [70, 78], 37], [[130, 190], [125, 46], 38], [[168, 194], [181, 64], 36], [[202, 212], [232, 118], 31]];
    var M = function (v) { return st.lefty ? W - v : v; };
    var ln = function (p, c, e) { return '<line x1="' + M(p[0][0]) + '" y1="' + p[0][1] + '" x2="' + M(p[1][0]) + '" y2="' + p[1][1] + '" stroke="' + c + '" stroke-width="' + (p[2] + e) + '" stroke-linecap="round"/>'; };
    var palm = 'M74 196 Q144 168 216 206 Q232 262 206 306 L200 372 L104 372 L100 318 Q66 286 74 196Z';
    var tr = st.lefty ? ' transform="translate(300 0) scale(-1 1)"' : '', s = '<svg viewBox="0 0 300 372" role="img" aria-label="' + (st.lefty ? 'יד ימין' : 'יד שמאל') + ' עם אצבעות ממוספרות: 1 מורה, 2 אמה, 3 קמיצה, 4 זרת">';
    s += '<defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6cfa9"/><stop offset="1" stop-color="#dfa577"/></linearGradient></defs>';
    s += P.map(function (p) { return ln(p, '#7d4f31', 6); }).join('') + '<path d="' + palm + '"' + tr + ' fill="#7d4f31" stroke="#7d4f31" stroke-width="6" stroke-linejoin="round"/>';
    s += P.map(function (p) { return ln(p, '#efbf95', 0); }).join('') + '<path d="' + palm + '"' + tr + ' fill="url(#sk)"/>';
    s += P.map(function (p) { return ln([p[0], [(p[0][0] * 2 + p[1][0]) / 3, (p[0][1] * 2 + p[1][1]) / 3], p[2]], '#ebb88c', -2); }).join('');
    s += '<g' + tr + ' fill="none" stroke="#b9794f" stroke-width="2.4" stroke-linecap="round"><path d="M86 236Q140 214 196 232M92 262Q140 246 188 268M112 206Q98 262 124 312"/>';
    P.slice(1).forEach(function (p) { [.36, .68].forEach(function (t) { var cx = p[0][0] + (p[1][0] - p[0][0]) * t, cy = p[0][1] + (p[1][1] - p[0][1]) * t, w = p[2] * .32; s += '<path d="M' + (cx - w) + ' ' + cy + 'q' + w + ' 5 ' + 2 * w + ' 0"/>'; }); });
    s += '</g>';
    P.forEach(function (p, i) { if (!i) return; var on = used[i]; s += '<g opacity="' + (on ? 1 : .38) + '"><circle cx="' + M(p[1][0]) + '" cy="' + (p[1][1] + 2) + '" r="' + (on ? 23 : 17) + '" class="f' + i + '" stroke="#fff" stroke-width="3"/><text x="' + M(p[1][0]) + '" y="' + (p[1][1] + (on ? 11 : 9)) + '" text-anchor="middle" class="num">' + i + '</text></g>'; });
    $('hand').innerHTML = s + '</svg>';
  }
  function place(n) { var c = CH[cur], s = []; c.g.forEach(function (g, i) { if (g === n) s.push(i); }); return !s.length ? null : { t: s.length > 1 ? 'שוכבת על מיתרים ' + (6 - s[0]) + '–1' : str(s[0]), f: c.f[s[0]] }; }
  function stepsText() { var c = CH[cur], o = []; [1, 2, 3, 4].forEach(function (n) { var p = place(n); if (p) o.push('אצבע ' + n + ': ' + p.t + ', סריג ' + FR[p.f]); }); return o; }
  function draw() {
    var c = CH[cur]; $('cname').innerHTML = '<bdi>' + cur + '</bdi> <small>' + c.he + '</small>'; board(); hand();
    var li = []; [1, 2, 3, 4].forEach(function (n) { var p = place(n); if (p) li.push('<li><b class="b' + n + '">' + n + '</b><span>' + p.t + '<br><small>סריג ' + FR[p.f] + '</small></span></li>'); });
    $('steps').innerHTML = li.join('');
    var mu = c.f.map(function (v, i) { return v === null ? 'מיתר ' + (6 - i) : 0; }).filter(Boolean); $('nop').textContent = mu.length ? '✕ לא פורטים על ' + mu.join(' ו') : 'פורטים על כל ששת המיתרים';
    $('pick').innerHTML = ORDER.map(function (n, i) { return '<button type="button" data-c="' + n + '" aria-pressed="' + (n === cur) + '"><i>' + (i + 1) + '</i><bdi>' + n + '</bdi><em>' + (st.done[n] ? '⭐' : st.seen[n] ? '' : '🎬') + '</em></button>'; }).join('');
    $('dots').innerHTML = mode === 'strum' ? '<span aria-label="' + streak + ' מתוך ' + NEED + '">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < streak ? 'on' : '') + '"></i>'; }).join('') + '</span>' : '';
  }
  function say(cls, big, small) { var f = $('fb'); var fx = function (q) { return (q || '').replace(/F#/g, '\u200eF#\u200e'); }; f.className = 'fb2 ' + cls; $('fbt').textContent = fx(big); $('fbs').textContent = fx(small); }
  function idle() {
    if (mode === 'tune') return say('', mic ? 'מנגנים מיתר אחד' : 'כיוון הגיטרה', mic ? 'מתחילים מהמיתר העבה' : 'לוחצים על הכפתור הצהוב ומנגנים מיתר אחד');
    if (mode === 'song') { songDraw(); return sg ? songSay() : say('', '🎵 ' + SONG.name, 'בוחרים רמה, שומעים, ואז מנגנים'); }
    if (mode === 'swap') return say('', mic ? 'מוכנים? לוחצים "התחל דקה"' : 'מעבר בין שני אקורדים', mic ? 'פורטים אקורד אחד, עוברים לשני – וחוזר חלילה' : 'קודם מפעילים את המיקרופון');
    if (!mic) return say('', 'שמים אצבעות לפי המספרים', 'ואז לוחצים על הכפתור הצהוב – והאתר מקשיב ומתקן');
    if (mode === 'single') return say('', 'לנגן רק את ' + str(seq()[pos]), 'מיתר אחד לבד, בלי האחרים');
    say('', 'לפרוט פעם אחת – ולתת לצלצל', 'כל המיתרים ביחד, לאט');
  }

  // ---------- צליל לדוגמה ----------
  var AC, mic, an, quiet = 0;
  function ctx() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
  function pluck(m, at, g, out) {
    var sr = AC.sampleRate, f = 440 * Math.pow(2, (m - 69) / 12), n = Math.floor(sr * 2.6), b = AC.createBuffer(1, n, sr), d = b.getChannelData(0), N = sr / f - .5, I = Math.floor(N), fr = N - I, i, p = 0;
    for (i = 0; i <= I; i++) { p = .55 * p + .45 * (Math.random() * 2 - 1); d[i] = p; }
    for (i = I + 2; i < n; i++) { var a = d[i - I] * (1 - fr) + d[i - I - 1] * fr, c = d[i - I - 1] * (1 - fr) + (d[i - I - 2] || 0) * fr; d[i] = .9975 * .5 * (a + c); }
    var s = AC.createBufferSource(), q = AC.createGain(); s.buffer = b; q.gain.value = g; s.connect(q).connect(out || AC.destination); s.start(at);
  }
  function hum(m, g, big) { if (!AC) return; if (!hum.s) { hum.s = AC.createWaveShaper(); var k = new Float32Array(1024); for (var i = 0; i < 1024; i++) k[i] = Math.tanh((i / 512 - 1) * 2.6) * .55; hum.s.curve = k; var lp = AC.createBiquadFilter(); lp.frequency.value = 3600; hum.s.connect(lp).connect(AC.destination); } pluck(m, AC.currentTime + .01, g * (big ? .8 : 1), hum.s); }
  function video(auto) { var n = cur; if (!window.Sirton) return; if (auto) ctx(); quiet = performance.now() + 900; Sirton.open({ name: n, ch: CH[n], lefty: st.lefty, auto: auto, pluck: hum, unlock: ctx, busy: function () { quiet = performance.now() + 900; }, onclose: function (go) { st.seen[n] = 1; save(); quiet = performance.now() + 900; idle(); $('film').focus({ preventScroll: true }); if (go && !mic && mode !== 'swap') start(); } }); }
  function demo() { ctx(); var t = AC.currentTime + .08, k = 0; G.notesOf(CH[cur].f).forEach(function (m) { if (m !== null) pluck(m, t + (k++) * .38, .5); }); t += k * .38 + .3; k = 0; G.notesOf(CH[cur].f).forEach(function (m) { if (m !== null) pluck(m, t + (k++) * .03, .35); }); quiet = performance.now() + (t - AC.currentTime + 2.4) * 1000; say('', 'מקשיבים… 👂', 'קודם כל מיתר לבד, ואז הכול ביחד'); setTimeout(idle, (t - AC.currentTime + 2.4) * 1000); }

  // ---------- מיקרופון ----------
  var timer, big, small, floor = .002, onset = 0, waiting = false, last = null, lastOk = null, spoke = false, swap = null;
  function start() {
    if (mic) return stop();
    if (window.__full) { say('', 'נפתח חלון חדש עם מיקרופון', 'שם לוחצים שוב על הכפתור הצהוב, ואז "אישור"'); var h = window.__full.replace('<head>', '<head><script>window.__st=' + JSON.stringify({ cur: cur, seen: st.seen, done: st.done, lefty: st.lefty, best: st.best, lvl: st.lvl, song: st.song, mode: mode }) + '<\/script>'), w = window.open(URL.createObjectURL(new Blob([h], { type: 'text/html;charset=utf-8' })), '_blank'); if (!w) say('bad', 'הטלפון חסם את החלון', 'מאפשרים חלונות קופצים ומנסים שוב'); return; }   // בתוך Apps Script המיקרופון חסום – פותחים חלון מלא
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return say('bad', 'הדפדפן לא תומך במיקרופון', 'לפתוח ב-Chrome או ב-Safari מעודכן');
    ctx(); say('', 'מחכה לאישור המיקרופון…', 'ללחוץ "אישור" בחלון שנפתח');
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (s) {
      mic = s; an = AC.createAnalyser(); an.fftSize = 16384; an.smoothingTimeConstant = 0; AC.createMediaStreamSource(s).connect(an);
      big = new Float32Array(16384); small = new Float32Array(4096); floor = .002; timer = setInterval(tick, 40);
      s.getAudioTracks()[0].onended = stop; ui(); draw(); idle(); if (innerWidth < 860) $('fb').scrollIntoView({ block: 'start' });
    }, function (e) { say('bad', e && e.name === 'NotFoundError' ? 'לא נמצא מיקרופון' : 'אין הרשאה למיקרופון', 'מאפשרים מיקרופון בהגדרות האתר בדפדפן (ליד הכתובת) ומנסים שוב'); });
  }
  function stop() { clearInterval(timer); if (mic) mic.getTracks().forEach(function (t) { t.stop(); }); mic = null; swap = null; sg = null; $('lvl').style.width = 0; ui(); draw(); idle(); }
  function ui() { $('mic').textContent = mic ? '⏹ עצירה' : '🎤 להתחיל – האתר מקשיב'; $('mic').classList.toggle('on', !!mic); $('go').hidden = mode !== 'swap' || !mic; }
  function tick() {
    an.getFloatTimeDomainData(big); var now = performance.now(), r = G.rms(big, big.length - 2048);
    $('lvl').style.width = Math.min(100, Math.max(0, (20 * Math.log10(r + 1e-6) + 62) * 2)) + '%';
    if (now < quiet) { floor = Math.max(floor, r); return; }
    var hit = r > Math.max(.006, floor * 2.2) && now - onset > 420;
    floor = r > floor ? floor * .8 + r * .2 : floor * .93 + r * .07;
    if (hit) { onset = now; waiting = true; spoke = false; }
    if (mode === 'tune') return tune();
    if (mode === 'single') return single(now, hit);
    if (waiting && now - onset > 130 + 16384 / AC.sampleRate * 1000) { waiting = false; if (r > .0025) strum(); }
    if (swap) { var left = Math.ceil((swap.end - now) / 1000); $('clock').textContent = left > 0 ? left + ' שנ׳ · ' + swap.n + ' מעברים' : ''; if (left <= 0) { var n = swap.n; swap = null; var rec = n > st.best; if (rec) st.best = n; save(); ui(); say('ok', n + ' מעברים בדקה' + (rec && n ? ' – שיא חדש! 🏆' : ''), 'השיא שלך: ' + st.best); } }
  }
  function tuneHint(c) { return Math.abs(c) > 24 ? ' · 🎚️ הגיטרה ' + (c > 0 ? 'גבוהה' : 'נמוכה') + ' מהכיוון – כדאי לעבור ל"כיוון גיטרה"' : ''; }
  function fix(v) {
    var c = CH[cur], i = v.s, n = c.g[i], f = c.f[i];
    if (v.res === 'other') return ['זה נשמע כמו ' + v.n + ', לא ' + cur, 'מסתכלים שוב על המספרים בציור'];
    if (v.res === 'miss') return [(6 - i) + ' – המיתר הזה לא נשמע', n ? 'אצבע ' + n + ': ללחוץ חזק יותר וקרוב לפס של סריג ' + FR[f] : 'אצבע אחרת נוגעת בו – להרים אותה קצת, על קצה האצבע'];
    if (v.k === 'shift') return ['כל היד סריג אחד ' + (v.d > 0 ? 'גבוה מדי' : 'נמוך מדי'), 'אצבע 1 צריכה לשכב בסריג ' + FR[c.b]];
    if (v.k === 'lift') return ['אצבע ' + n + ' לא לוחצת', 'ללחוץ חזק על ' + str(i) + ', סריג ' + FR[f]];
    return ['אצבע ' + n + ' בסריג הלא נכון', 'להזיז אותה ' + (v.k === 'up' ? 'סריג אחד אחורה' : 'סריג אחד קדימה') + ' – ' + str(i) + ', סריג ' + FR[f]];
  }
  function strum() {
    if (mode === 'song') return songHit();
    if (mode === 'swap' && !swap) return;
    var v = G.judge(big, AC.sampleRate, cur, CH), ok = v.res === 'ok'; marks = {};
    if (v.res === 'none') { if (!swap) say('', 'לא שמעתי אקורד ברור', 'מתקרבים למיקרופון ופורטים פעם אחת, לאט'); return; }
    if (swap) { if (ok) { if (swap.first) swap.n++; swap.first = true; cur = swap.p[cur === swap.p[0] ? 1 : 0]; draw(); say('ok', 'עכשיו ' + cur, ''); } else { var q = fix(v); if (v.res !== 'other' || v.n !== swap.p[cur === swap.p[0] ? 1 : 0]) say('mid', q[0], q[1]); } return; }
    if (ok) {
      CH[cur].f.forEach(function (f, i) { if (f !== null) marks[i] = 'ok'; }); streak++;
      if (streak >= NEED) { var firstT = !st.done[cur]; st.done[cur] = 1; save(); streak = NEED; draw(); var nx = ORDER[ORDER.indexOf(cur) + 1]; var all = ORDER.every(function (n) { return st.done[n]; }); say('ok', '⭐ ' + cur + ' אצלך ביד!', (all ? 'כל האקורדים! עוברים ל"מעבר בין אקורדים"' : nx ? 'לאקורד הבא: ' + nx : 'מנסים אקורד אחר') + tuneHint(v.cents)); if (firstT) streak = 0; return; }
      draw(); say('ok', '✅ נכון!', 'עוד ' + (NEED - streak) + ' פעמים ברצף' + tuneHint(v.cents));
    } else { streak = 0; if (v.s !== undefined && v.s !== null) marks[v.s] = 'bad'; draw(); var m = fix(v); say(v.res === 'other' ? 'bad' : 'mid', (v.res === 'other' ? '' : 'כמעט! ') + m[0], m[1] + tuneHint(v.cents)); }
  }
  function seq() { return [0, 1, 2, 3, 4, 5].filter(function (i) { return CH[cur].f[i] !== null; }); }
  function single(now, hit) {
    if (pos < 0) return;
    if (hit) last = null;
    an.getFloatTimeDomainData(big); small.set(big.subarray(big.length - 4096)); if (G.rms(small) < .004) return;
    var p = G.pitch(small, AC.sampleRate), i = seq()[pos], want = G.OPEN[i] + CH[cur].f[i];
    if (!p) { if (!spoke && onset && now - onset > 1300 && now - onset < 1400) { spoke = true; say('mid', 'לא שמעתי ברור', 'לעצור את שאר המיתרים ולנגן רק את ' + str(i)); } return; }
    var stable = last !== null && Math.abs(p.midi - last) < .25; last = p.midi; if (!stable) return;
    var d = p.midi - want, oct = Math.abs(Math.abs(d) - 12) < .5, ring = lastOk !== null && (Math.abs(p.midi - lastOk) < .5) ;
    if (Math.abs(d) < .5 || oct) { marks[i] = 'ok'; lastOk = want; pos++; waiting = false; spoke = true; onset = now;
      if (pos >= seq().length) { pos = -1; st.done[cur] = st.done[cur] || 0; draw(); say('ok', '✅ כל המיתרים נקיים!', 'עכשיו פורטים את כולם ביחד'); setTimeout(function () { if (mode === 'single') { pos = 0; marks = {}; lastOk = null; setMode('strum'); } }, 2600); return; }
      draw(); say('ok', '✅ יפה! עכשיו ' + str(seq()[pos]), 'מיתר אחד לבד'); return; }
    if (spoke || !waiting || now - onset < 170 || (ring && now - onset < 700)) return;
    spoke = true; waiting = false; marks[i] = 'bad'; draw(); marks[i] = undefined;
    var r = Math.round(d), n = CH[cur].g[i], f = CH[cur].f[i], oth = seq().concat([0, 1, 2, 3, 4, 5]).filter(function (j) { return j !== i && (Math.abs(p.midi - G.OPEN[j] - (CH[cur].f[j] || 0)) < .5); })[0];
    if (n && (r === -f || (CH[cur].b && f > CH[cur].b && r === CH[cur].b - f))) say('mid', 'אצבע ' + n + ' לא לוחצת', 'ללחוץ חזק יותר בסריג ' + FR[f]);
    else if (oth !== undefined) say('mid', 'זה נשמע כמו ' + str(oth), 'צריך עכשיו את ' + str(i));
    else if (Math.abs(r) === 1 && n) say('mid', 'אצבע ' + n + ': סריג אחד ' + (r > 0 ? 'אחורה' : 'קדימה'), 'צריך סריג ' + FR[f] + ' ב' + str(i));
    else if (!n && r > 0) say('mid', 'המיתר הזה צריך להיות פתוח', 'לא לגעת בו באף אצבע');
    else say('mid', 'עוד לא – שמעתי ' + NOTE[((Math.round(p.midi) % 12) + 12) % 12], 'צריך ' + NOTE[want % 12] + ' ב' + str(i) + (n ? ', סריג ' + FR[f] : ', פתוח'));
  }
  var tl = null;
  function tune() {
    small.set(big.subarray(big.length - 4096)); if (G.rms(small) < .003) return; var p = G.pitch(small, AC.sampleRate); if (!p) return;
    var b = 0; G.OPEN.forEach(function (o, i) { if (Math.abs(p.midi - o) < Math.abs(p.midi - G.OPEN[b])) b = i; });
    var c = (p.midi - G.OPEN[b]) * 100; if (Math.abs(c) > 260) return; tl = tl && tl.b === b ? { b: b, n: tl.n + 1, c: tl.c * .7 + c * .3 } : { b: b, n: 0, c: c }; if (tl.n < 4) return; c = Math.round(tl.c);
    $('needle').style.left = Math.max(2, Math.min(98, 50 + c)) + '%'; $('needle').className = Math.abs(c) <= 6 ? 'ok' : '';
    if (Math.abs(c) <= 6) say('ok', '✅ ' + str(b) + ' – מכוון!', 'עוברים למיתר הבא'); else say('mid', str(b), c < 0 ? 'נמוך מדי – למתוח את המיתר ⬆' : 'גבוה מדי – לשחרר את המיתר ⬇');
  }

  // ---------- שירים מקוריים שלנו בלבד (לעולם לא שירים מוכרים) ----------
  var SONG = { name: 'סיננת אותי', L: [
    ['איך אותי עזבת', 'Em', [64, 64, 67, 66, 64, 59]], ['יותר לא התקשרת', 'Am', [60, 64, 64, 62, 60, 57]], ['השארת אותי לבד', 'D', [62, 62, 66, 66, 69, 66, 62]], ['אני בוכה בצד', 'G', [67, 66, 64, 62, 59, 62]], 0,
    ['אלייך התקשרתי', 'Em', [64, 64, 64, 67, 66, 64, 59]], ['ואותי סיננת', 'Am', [57, 60, 64, 64, 62, 60]], ['כל הלילה חיכיתי', 'D', [62, 66, 66, 69, 69, 66, 62]], ['ואת כבר נרדמת', 'G', [59, 62, 67, 67, 66, 62]], 0,
    ['אז תלכי, תלכי לך', 'Em', [71, 71, 67, 71, 67, 64]], ['הלב שלי כבר לא שלך', 'Am', [72, 71, 69, 69, 67, 69, 64, 60]], ['יש לי גיטרה ושיר', 'D', [69, 69, 71, 69, 66, 64, 62]], ['ואני אותך משאיר', 'G', [62, 64, 66, 67, 66, 64, 67]]] };
  var LV = { 1: ['Em'], 2: ['Em', 'Am'], 3: ['Em', 'Am', 'D'], 4: ['Em', 'Am', 'D', 'G'] }, MAPL = { 1: {}, 2: { D: 'Em', G: 'Am' }, 3: { G: 'Em' }, 4: {} };
  var sg = null, play = null;
  function lines() { return SONG.L.filter(Boolean).map(function (l) { return { t: l[0], c: st.lvl === 1 ? 'Em' : MAPL[st.lvl][l[1]] || l[1], m: l[2] }; }); }
  function songDraw() {
    var ls = lines(), k = 0, at = play ? play.i : sg ? sg.i : -1, half = sg && !play ? sg.h : 0;
    $('lv').innerHTML = [1, 2, 3, 4].map(function (n) { return '<button type="button" data-l="' + n + '" aria-pressed="' + (n === st.lvl) + '">' + ((st.song || {})[n] ? '⭐ ' : '') + (n === 1 ? 'אקורד אחד' : n + ' אקורדים') + '</button>'; }).join('');
    $('lyr').innerHTML = SONG.L.map(function (l) { if (!l) return '<hr>'; var i = k++, q = ls[i]; return '<p class="' + (i === at ? 'now' : i < at ? 'old' : '') + '"><bdi>' + q.c + '</bdi><span>' + q.t + '</span>' + (i === at && !play ? '<em>' + (half ? '●○' : '○○') + '</em>' : '') + '</p>'; }).join('');
    $('sgo').textContent = sg ? '↻ מהתחלה' : '🎸 לנגן את השיר'; $('shear').textContent = play ? '⏹ עצירה' : '🔊 לשמוע את השיר';
    var n = $('lyr').querySelector('.now'); if (n && (sg || play)) { var b = $('lyr'); b.scrollTop = n.offsetTop - b.clientHeight / 2 + 24; }
  }
  function songSay() { var q = lines()[sg.i]; cur = q.c; draw(); songDraw(); say('', 'לפרוט ' + q.c + (sg.h ? ' – עוד פעם' : ''), '♪ ' + q.t); }
  function songStart() { hearStop(); sg = { i: 0, h: 0, miss: 0 }; if (!mic) { start(); if (!mic) songDraw(); return; } songSay(); }
  function songHit() {
    if (!sg) return; var v = G.judge(big, AC.sampleRate, cur, CH); if (v.res === 'none') return;
    if (v.res !== 'ok') { sg.miss++; marks = {}; if (v.s !== undefined && v.s !== null) marks[v.s] = 'bad'; draw(); var m = fix(v); say('mid', m[0], m[1]); return; }
    marks = {}; sg.h++; if (sg.h > 1) { sg.h = 0; sg.i++; }
    if (sg.i >= lines().length) { st.song = st.song || {}; st.song[st.lvl] = 1; save(); sg = null; songDraw(); say('ok', '🎉 ניגנת שיר שלם!', st.lvl < 4 ? 'עולים רמה: ' + (st.lvl + 1) + ' אקורדים' : 'כל 4 הרמות – אלוף!'); return; }
    songSay(); $('fb').classList.add('ok');
  }
  function hearStop() { if (play) { clearInterval(play.t); play = null; songDraw(); } }
  function hear() {
    if (play) { hearStop(); return idle(); } ctx(); sg = null; var ls = lines(), beat = .62; play = { i: -1 };
    function line() {
      var i = ++play.i; if (i >= ls.length) { hearStop(); return idle(); } var q = ls[i], t = AC.currentTime + .05; quiet = performance.now() + beat * 4000 + 900; cur = q.c; draw(); songDraw(); say('', '♪ ' + q.t, q.c);
      [0, 2].forEach(function (b) { var k = 0; G.notesOf(CH[q.c].f).forEach(function (m) { if (m !== null) pluck(m, t + b * beat + k++ * .025, .2); }); });
      var d = 4 * beat / (q.m.length + 1); q.m.forEach(function (m, j) { var o = AC.createOscillator(), g = AC.createGain(), w = t + j * d, e = d * (j === q.m.length - 1 ? 1.8 : .95); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(.17, w + .04); g.gain.setTargetAtTime(0, w + e * .7, .08); o.connect(g).connect(AC.destination); o.start(w); o.stop(w + e + .5); });
    }
    line(); play.t = setInterval(line, beat * 4000);
  }

  // ---------- כפתורים ----------
  function setMode(m) { mode = m; marks = {}; streak = 0; pos = 0; lastOk = null; swap = null; sg = null; hearStop(); $('song').hidden = m !== 'song'; if (m === 'song') cur = 'Em'; $('clock').textContent = ''; document.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); }); $('tuner').hidden = m !== 'tune'; $('pairs').hidden = m !== 'swap'; $('trainer').classList.toggle('tun', m === 'tune'); $('trainer').classList.toggle('sng', m === 'song'); ui(); draw(); idle(); }
  function setChord(n) { cur = n; marks = {}; streak = 0; pos = 0; lastOk = null; swap = null; ui(); draw(); idle(); }
  $('pick').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { setChord(b.dataset.c); if (!st.seen[cur] && mode !== 'tune') return video(!matchMedia('(prefers-reduced-motion: reduce)').matches); var q = $('pick').querySelector('[data-c="' + cur + '"]'); if (q) q.focus(); } });
  document.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { setMode(b.dataset.m); }; });
  $('lv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (!b) return; st.lvl = +b.dataset.l; save(); sg = null; hearStop(); cur = 'Em'; draw(); idle(); };
  $('sgo').onclick = songStart; $('shear').onclick = hear;
  $('mic').onclick = start; $('demo').onclick = demo; $('film').onclick = function () { video(true); };
  $('go').onclick = function () { var p = $('pair').value.split('-'); cur = p[0]; marks = {}; swap = { p: p, n: 0, end: performance.now() + 60000 }; draw(); say('', 'מתחילים עם ' + cur + '!', 'פורטים, עוברים, פורטים'); };
  $('pair').onchange = function () { setChord($('pair').value.split('-')[0]); };
  $('left').checked = st.lefty; $('left').onchange = function () { st.lefty = this.checked; save(); draw(); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && mic) stop(); });
  setMode(st.mode || 'strum'); delete st.mode; if (window.Sirton) { Sirton.deco($('deco')); if (!st.seen[cur] && mode === 'strum') video(false); }
})();

// מנוע זיהוי גיטרה – רץ רק בדפדפן, שום צליל לא נשמר ולא נשלח
(function (root) {
  var OPEN = [40, 45, 50, 55, 59, 64]; // E A D G B E
  var LO = 38, HI = 90, NB = HI - LO + 1, HARM = 7;
  function fft(re, im) {
    var n = re.length, i, j, k, len;
    for (i = 1, j = 0; i < n; i++) { var b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; } }
    for (len = 2; len <= n; len <<= 1) {
      var a = -2 * Math.PI / len, h = len >> 1, c = new Float64Array(h), s = new Float64Array(h);
      for (k = 0; k < h; k++) { c[k] = Math.cos(a * k); s[k] = Math.sin(a * k); }
      for (i = 0; i < n; i += len) for (k = 0; k < h; k++) {
        var p = i + k, q = p + h, xr = re[q] * c[k] - im[q] * s[k], xi = re[q] * s[k] + im[q] * c[k];
        re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi;
      }
    }
  }
  function rms(b, from) { var s = 0, i = from || 0, n = b.length - i; for (; i < b.length; i++) s += b[i] * b[i]; return Math.sqrt(s / n); }
  // ספקטרום לפי חצאי טונים + סטיית כיוון כללית (בסנטים)
  function semis(buf, sr) {
    var n = buf.length, re = new Float64Array(n), im = new Float64Array(n), i, m;
    for (i = 0; i < n; i++) re[i] = buf[i] * (.5 - .5 * Math.cos(2 * Math.PI * i / n));
    fft(re, im);
    var top = Math.min(n >> 1, Math.ceil(1600 * n / sr)), mag = new Float64Array(top + 2), mx = 0;
    for (i = 1; i < top + 2; i++) { mag[i] = Math.hypot(re[i], im[i]); if (mag[i] > mx) mx = mag[i]; }
    var pk = [], cx = 0, cy = 0;
    for (i = 2; i <= top; i++) if (mag[i] > mag[i - 1] && mag[i] >= mag[i + 1] && mag[i] > mx * .02) {
      var l = Math.log(mag[i - 1] + 1e-12), c0 = Math.log(mag[i]), r = Math.log(mag[i + 1] + 1e-12), d = .5 * (l - r) / (l - 2 * c0 + r);
      var f = (i + d) * sr / n, md = 69 + 12 * Math.log2(f / 440); if (md < LO - .5 || md > HI + .5) continue;
      pk.push([md, mag[i]]);
      if (md < 76) { var a = 2 * Math.PI * md; cx += mag[i] * Math.cos(a); cy += mag[i] * Math.sin(a); }
    }
    var off = Math.atan2(cy, cx) / (2 * Math.PI), v = new Float64Array(NB);
    pk.forEach(function (p) { m = Math.round(p[0] - off) - LO; if (m >= 0 && m < NB && Math.abs(p[0] - off - LO - m) < .42) v[m] = Math.max(v[m], Math.sqrt(p[1] / mx)); });
    return { v: v, cents: Math.round(off * 100), peaks: pk.length };
  }
  var T = {};
  function tpl(m) {
    if (T[m]) return T[m]; var v = new Float64Array(NB);
    for (var h = 1; h <= HARM; h++) { var b = Math.round(m + 12 * Math.log2(h)) - LO; if (b >= 0 && b < NB) v[b] += Math.pow(h, -.45); }
    return T[m] = v;
  }
  // התאמה לא-שלילית של צלילי האקורד לספקטרום; מחזיר שארית יחסית + עוצמות
  function fit(v, notes) {
    var k = notes.length, G = [], c = [], a = new Float64Array(k), i, j, b, it, E = 0;
    for (b = 0; b < NB; b++) E += v[b] * v[b];
    for (i = 0; i < k; i++) { var ti = tpl(notes[i]); G[i] = []; c[i] = 0; for (b = 0; b < NB; b++) c[i] += ti[b] * v[b];
      for (j = 0; j < k; j++) { var tj = tpl(notes[j]), s = 0; for (b = 0; b < NB; b++) s += ti[b] * tj[b]; G[i][j] = s; } }
    for (it = 0; it < 60; it++) for (i = 0; i < k; i++) { var g = c[i]; for (j = 0; j < k; j++) if (j !== i) g -= G[i][j] * a[j]; a[i] = Math.max(0, g / (G[i][i] + .05)); }
    var R = 0; for (b = 0; b < NB; b++) { var x = v[b]; for (i = 0; i < k; i++) x -= a[i] * tpl(notes[i])[b]; R += x * x; }
    return { r: R / (E || 1), a: a };
  }
  function notesOf(f) { return f.map(function (x, i) { return x === null ? null : OPEN[i] + x; }); }
  function clean(a) { return a.filter(function (x) { return x !== null; }); }
  // chords: {name:{f:[...]}} → פסק דין על פריטה
  function judge(buf, sr, name, chords) {
    var S = semis(buf, sr), ch = chords[name], want = notesOf(ch.f), base = fit(S.v, clean(want)), out = { cents: S.cents, r: base.r };
    var alts = [];
    ch.f.forEach(function (x, i) {
      if (!x) return;
      var w = want.slice(); w[i] = OPEN[i] + (ch.b && x > ch.b ? ch.b : 0); alts.push({ k: 'lift', s: i, r: fit(S.v, clean(w)).r });
      [-1, 1].forEach(function (d) { if (x + d < 1 || (ch.b && x + d <= ch.b)|| x === ch.b) return; var q = want.slice(); q[i] += d; alts.push({ k: d > 0 ? 'up' : 'down', s: i, r: fit(S.v, clean(q)).r }); });
    });
    if (ch.b) [-1, 1].forEach(function (d) { alts.push({ k: 'shift', d: d, r: fit(S.v, clean(want).map(function (m) { return m + d; })).r }); });
    Object.keys(chords).forEach(function (n) { if (n !== name) alts.push({ k: 'other', n: n, r: fit(S.v, clean(notesOf(chords[n].f))).r }); });
    alts.sort(function (a, b) { return a.r - b.r; });
    out.alt = alts[0]; out.alts = alts; out.v = S.v;
    var best = Math.min(base.r, alts[0].r);
    if (best > LIM.none) { out.res = 'none'; return out; }
    // צליל שחסר לגמרי (מיתר עמום): רק כשהצליל לא מוכפל ולא מוסבר ע"י אחר
    var miss = null, mean = base.a.reduce(function (p, c) { return p + c; }, 0) / base.a.length, k = 0;
    ch.f.forEach(function (x, i) { if (x === null) return; var t = (MUTE[name] || {})[i]; if (t && miss === null && base.a[k] < t * mean) miss = i; k++; });
    if (base.r <= alts[0].r * LIM.ok) { out.res = miss === null ? 'ok' : 'miss'; out.s = miss; return out; }
    if (alts[0].k === 'other') { out.res = 'other'; out.n = alts[0].n; return out; }
    out.res = 'near'; out.s = alts[0].s; out.k = alts[0].k; return out;
  }
  var LIM = { none: .36, ok: 1.13 };
  // סף 'מיתר לא נשמע' – רק למיתרים שאפשר להפריד בביטחון (נמדד על דגימות גיטרה אמיתיות); כל השאר נבדקים במיתר-מיתר
  var MUTE = { Em: { 1: .6, 3: .5 }, Am: { 2: .6, 4: .6 }, E: { 1: .75 }, A: { 2: .5, 4: .82 }, D: { 2: .62, 3: .6, 5: .35 }, G: { 0: .64, 1: .55 }, Bm: { 1: .6, 2: .5, 4: .6 }, 'F#': { 0: .72, 1: .7, 3: .65 } };
  // גובה צליל בודד (McLeod)
  function pitch(buf, sr) {
    var n = buf.length, W = n >> 1, maxL = Math.min(W, Math.floor(sr / 70)), minL = Math.floor(sr / 420), d = new Float64Array(maxL + 2), t, i;
    if (rms(buf) < .002) return null;
    for (t = 0; t <= maxL + 1; t++) { var ac = 0, m = 0; for (i = 0; i < W; i++) { var x = buf[i], y = buf[i + t]; ac += x * y; m += x * x + y * y; } d[t] = m ? 2 * ac / m : 0; }
    var mx = 0; t = 1; while (t < maxL && d[t] > 0) t++;
    var ks = []; for (; t <= maxL; t++) if (t >= minL && d[t] > d[t - 1] && d[t] >= d[t + 1] && d[t] > 0) { ks.push(t); if (d[t] > mx) mx = d[t]; }
    if (mx < .8) return null;
    for (i = 0; i < ks.length; i++) if (d[ks[i]] >= mx * .93) { t = ks[i]; break; }
    var a = d[t - 1], b = d[t], c = d[t + 1], s = (a - c) / (2 * (a - 2 * b + c)) || 0, f = sr / (t + s);
    return { f: f, midi: 69 + 12 * Math.log2(f / 440), clarity: b };
  }
  root.GuitarMic = { OPEN: OPEN, semis: semis, judge: judge, pitch: pitch, rms: rms, notesOf: notesOf, fit: fit, LIM: LIM };
})(typeof window !== 'undefined' ? window : globalThis);

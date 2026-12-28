// ערן לוי – וואטסאפ, טופס, תפריט נגישות, Google Analytics (רק אם GA_ID מוגדר)
(function () {
  var S = window.SITE || {}, PH = S.PHONE || '';
  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
  var wa = 'https://wa.me/' + PH + '?text=' + encodeURIComponent('היי ערן, הגעתי מהאתר – אשמח לפרטים על שיעורי גיטרה 🎸');
  document.querySelectorAll('#wa').forEach(function (a) { a.href = wa; });
  var f = document.getElementById('lead');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault(); var m = document.getElementById('fmsg');
    if (!f.n.value.trim() || !f.p.value.trim()) { m.textContent = 'נא למלא שם וטלפון'; return; }
    if (!f.ok.checked) { m.textContent = 'נא לאשר את מדיניות הפרטיות'; return; }
    var t = 'היי ערן, אשמח לשיעור ניסיון 🎸\nשם: ' + f.n.value + '\nטלפון: ' + f.p.value + '\nהשיעור: ' + f.w.value + '\nרמה: ' + f.l.value + (f.m.value.trim() ? '\n' + f.m.value : '');
    try { fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString(), keepalive: true }); } catch (x) {}
    window.open('https://wa.me/' + PH + '?text=' + encodeURIComponent(t), '_blank', 'noopener'); m.textContent = '✅ נפתח וואטסאפ – רק ללחוץ שליחה';
  });
  // accessibility
  var b = document.getElementById('a11yBtn'), p = document.getElementById('a11yPanel'), K = 'a11y', st = {};
  try { st = JSON.parse(localStorage.getItem(K) || '{}'); } catch (x) {}
  function apply() { document.documentElement.style.setProperty('--fs', st.fs || 1);
    ['hc', 'lt', 'ul', 'rf', 'still'].forEach(function (c) { document.body.classList.toggle(c, !!st[c]); });
    try { localStorage.setItem(K, JSON.stringify(st)); } catch (x) {} }
  apply();
  if (b) { b.onclick = function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); if (o) p.querySelector('button').focus(); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { p.hidden = true; b.setAttribute('aria-expanded', false); b.focus(); } });
    p.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'big') st.fs = Math.min(1.5, (st.fs || 1) + .1); else if (a === 'small') st.fs = Math.max(.85, (st.fs || 1) - .1);
      else if (a === 'contrast') { st.hc = !st.hc; st.lt = false; } else if (a === 'light') { st.lt = !st.lt; st.hc = false; }
      else if (a === 'links') st.ul = !st.ul; else if (a === 'font') st.rf = !st.rf; else if (a === 'still') st.still = !st.still; else if (a === 'reset') st = {};
      apply(); }); }
  if (S.GA_ID) { var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + S.GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', S.GA_ID); }
})();

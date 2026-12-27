/*
  BAHASA SITUS
  Bawaan: Inggris. Tombol EN | ID di bilah atas mengganti bahasa (diingat di browser).
  Alamat langsung: ?lang=en atau ?lang=id. Terjemahan ada di js/lang-en.js.
*/
(function () {
  var L = window.SITE_LANG || 'en';
  window.setSiteLang = function (l) {
    try { localStorage.setItem('site-lang', l); } catch (e) {}
    var q = location.search.replace(/([?&])lang=\w+&?/, '$1').replace(/[?&]$/, '');
    location.href = location.pathname + (q ? q + '&' : '?') + 'lang=' + l + location.hash;
  };

  var nav = document.querySelector('.nav'), toggle = document.querySelector('.nav-toggle');
  if (nav) {
    var sw = document.createElement('div');
    sw.className = 'nav-lang';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Language / Bahasa');
    sw.innerHTML = '<button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="id" lang="id">ID</button>';
    sw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === L); });
    nav.insertBefore(sw, toggle || null);
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b && b.getAttribute('data-lang') !== L) window.setSiteLang(b.getAttribute('data-lang'));
    });
  }
  if (L !== 'en' || typeof LANG_EN === 'undefined') return;

  var D = LANG_EN, S = window.LANG_EN_SMALL || {};
  var RULES = [
    [/^Lihat (\d+) gambar$/, function (m) { return 'See ' + m[1] + ' images'; }],
    [/^Buka (\d+) gambar: (.+)$/, function (m) { return 'Open ' + m[1] + ' images: ' + (D[m[2]] || m[2]); }],
    [/^Buka (\d+) slide: (.+)$/, function (m) { return 'Open ' + m[1] + ' slides: ' + m[2]; }],
    [/^(\d+) slide$/, function (m) { return m[1] + ' slides'; }],
    [/^Buka PDF: (.+)$/, function (m) { return 'Open PDF: ' + m[1]; }],
    [/^([\d.]+) komponen$/, function (m) { return m[1].replace(/\./g, ',') + ' components'; }],
    [/^Lihat karya (.+)$/, function (m) { return 'See ' + m[1] + ' works'; }],
    [/^(.+), slide (\d+)$/, function (m) { return D[m[1]] ? D[m[1]] + ', slide ' + m[2] : null; }]
  ];
  function tr(t, el) {
    if (el && el.tagName === 'SMALL' && S[t]) return S[t];
    if (Object.prototype.hasOwnProperty.call(D, t)) return D[t];
    for (var i = 0; i < RULES.length; i++) { var m = RULES[i][0].exec(t); if (m) return RULES[i][1](m); }
    return null;
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  function text(n) {
    var p = n.parentNode, v = n.nodeValue, t = v.trim();
    if (!t || !p || SKIP[p.nodeName]) return;
    var r = tr(t, p);
    if (r == null || r === t) return;
    if (p.nodeType === 1 && p.childNodes.length === 1 && !p.hasAttribute('data-orig')) p.setAttribute('data-orig', t);
    n.nodeValue = v.replace(t, function () { return r; });
  }
  var ATTR = ['alt', 'aria-label', 'title', 'data-judul', 'data-ket', 'data-foto', 'placeholder'];
  function attrs(el) {
    for (var i = 0; i < ATTR.length; i++) {
      var v = el.getAttribute(ATTR[i]);
      if (v) { var r = tr(v.trim(), null); if (r != null && r !== v) el.setAttribute(ATTR[i], r); }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    attrs(root);
    var w = document.createTreeWalker(root, 5), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) text(n); else if (!SKIP[n.nodeName]) attrs(n); }
  }
  walk(document.documentElement);
  if (document.title === 'Pengalaman – Andreas Calvin Soetjijo') document.title = D[document.title];
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', 'Portfolio of Andreas Calvin Soetjijo: urban and regional planner (ITB) with experience in GIS, BIM, drone/TLS/LiDAR surveys and infrastructure project management at Indonesia\'s Ministry of Public Works.');

  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') attrs(m.target);
      else if (m.type === 'characterData') text(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();

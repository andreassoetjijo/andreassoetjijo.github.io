/*
  BAHASA SITUS
  Bawaan: Inggris. Tombol EN | ID | 中文 | DE di bilah atas mengganti bahasa (diingat di browser).
  Alamat langsung: ?lang=en, id, zh, atau de. Terjemahan ada di js/lang-en.js.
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
    sw.innerHTML = '<button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="id" lang="id">ID</button><button type="button" data-lang="zh" lang="zh-CN">中文</button><button type="button" data-lang="de" lang="de">DE</button>';
    sw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === L); });
    nav.insertBefore(sw, toggle || null);
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b && b.getAttribute('data-lang') !== L) window.setSiteLang(b.getAttribute('data-lang'));
    });
  }
  function tampil() { document.documentElement.classList.remove('tunggu'); }
  // Judul tab: Inggris ditulis di <title>, Indonesia di data-judul-id pada <html>
  if (L === 'id') document.title = document.documentElement.getAttribute('data-judul-id') || document.title;
  if (L === 'id' || typeof LANG_EN === 'undefined') return tampil();

  var D = LANG_EN, S = window.LANG_EN_SMALL || {};
  if (L !== 'en' && typeof LANG_MULTI !== 'undefined') D = Object.assign({}, LANG_EN, LANG_MULTI[L]);
  function pilih(en, zh, de) { return L === 'zh' ? zh : L === 'de' ? de : en; }
  if (L !== 'en') {
    var bagian = document.title.split(' – ');
    var JUDUL = { 'Works': ['作品', 'Projekte'], 'Experience': ['经历', 'Erfahrung'], 'Contact': ['联系', 'Kontakt'], 'Skills': ['技能', 'Kenntnisse'], 'Skills & Software': ['技能与软件', 'Kenntnisse & Software'], 'Publications': ['出版物', 'Publikationen'], 'Organization': ['组织', 'Organisation'], 'Workshop': ['工作坊', 'Workshop'], 'Summary': ['概要', 'Überblick'], 'About': ['关于', 'Über mich'], 'Software': ['软件', 'Software'] };
    if (JUDUL[bagian[0]]) { bagian[0] = JUDUL[bagian[0]][L === 'zh' ? 0 : 1]; document.title = bagian.join(' – '); }
  }
  var RULES = [
    [/^Lihat (\d+) gambar$/, function (m) { return pilih('See ' + m[1] + (m[1] === '1' ? ' image' : ' images'), '查看 ' + m[1] + ' 张图片', m[1] + (m[1] === '1' ? ' Bild ansehen' : ' Bilder ansehen')); }],
    [/^Buka (\d+) gambar: (.+)$/, function (m) { var j = D[m[2]] || m[2]; return pilih('Open ' + m[1] + ' images: ' + j, '打开 ' + m[1] + ' 张图片：' + j, m[1] + ' Bilder öffnen: ' + j); }],
    [/^Buka (\d+) slide: (.+)$/, function (m) { return pilih('Open ' + m[1] + ' slides: ' + m[2], '打开 ' + m[1] + ' 页幻灯片：' + m[2], m[1] + ' Folien öffnen: ' + m[2]); }],
    [/^PDF, (\d+) halaman$/, function (m) { return pilih('PDF, ' + m[1] + ' pages', 'PDF，' + m[1] + ' 页', 'PDF, ' + m[1] + ' Seiten'); }],
    [/^(\d+) slide$/, function (m) { return pilih(m[1] + ' slides', m[1] + ' 页', m[1] + ' Folien'); }],
    [/^Buka PDF: (.+)$/, function (m) { return pilih('Open PDF: ', '打开 PDF：', 'PDF öffnen: ') + m[1]; }],
    [/^([\d.]+) komponen$/, function (m) { return pilih(m[1].replace(/\./g, ',') + ' components', m[1].replace(/\./g, ',') + ' 个构件', m[1] + ' Bauteile'); }],
    [/^Lihat karya (.+)$/, function (m) { return pilih('See ' + m[1] + ' works', '查看 ' + m[1] + ' 作品', m[1] + '-Projekte ansehen'); }],
    [/^(.+), slide (\d+)$/, function (m) { return D[m[1]] ? D[m[1]] + pilih(', slide ', '，第 ', ', Folie ') + m[2] + pilih('', ' 页', '') : null; }]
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
  tampil();

  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') attrs(m.target);
      else if (m.type === 'characterData') text(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();

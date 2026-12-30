(function () {
  var grid = document.getElementById('works-grid');
  var filters = document.getElementById('filters');
  var active = 'Semua';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function media(w, img) {
    var n = (w.photos || []).length;
    if (n) return '<button type="button" class="card-media" data-buka="' + esc(w.title) + '" aria-label="Buka ' + n + ' gambar: ' + esc(w.title) + '">' + img + '<span class="tag-foto">Lihat ' + n + ' gambar</span></button>';
    var ilustrasi = (w.image || '').indexOf('assets/works/') === 0;
    return '<div class="card-media">' + img + (ilustrasi ? '<span class="tag-foto">Ilustrasi</span>' : '') + '</div>';
  }

  function render() {
    grid.classList.toggle('all', active === 'Semua');
    var list = WORKS.filter(function (w) { return active === 'Semua' || w.category === active; });
    grid.innerHTML = list.map(function (w) {
      var img = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy">'
        : '<div class="placeholder">' + esc(w.category) + '</div>';
      var impact = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
      var tags = (w.tags || []).map(function (t) { return esc(t); }).join(', ');
      var link = w.link
        ? '<a class="card-link" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Lihat karya') + '</a>'
        : '';
      (w.links || []).forEach(function (l) { link += '<br><a class="card-link" href="' + esc(l[0]) + '" target="_blank" rel="noopener">' + esc(l[1]) + '</a>'; });
      return '<article class="card">' +
        media(w, img) +
        '<div class="card-body">' +
          '<div class="card-meta"><span>' + esc(w.category) + '</span><span>' + esc(w.year) + '</span></div>' +
          '<h3>' + esc(w.title) + '</h3>' +
          '<p>' + esc(w.summary) + '</p>' +
          (impact ? '<ul class="impact">' + impact + '</ul>' : '') +
          '<div class="tags">' + tags + '</div>' + link +
        '</div></article>';
    }).join('');
  }

  if (grid && filters) {
    var cats = ['Semua'].concat(WORKS.map(function (w) { return w.category; })
      .filter(function (c, i, a) { return a.indexOf(c) === i; }));
    filters.innerHTML = cats.map(function (c) {
      return '<button class="chip" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    var pick = function (cat) {
      active = cat;
      filters.querySelectorAll('.chip').forEach(function (x) {
        var on = x.getAttribute('data-cat') === cat;
        x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
      });
      render();
    };
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) pick(b.getAttribute('data-cat'));
    });
    // Tautan dari halaman lain: works.html?cat=BIM membuka satu kategori, works.html?karya=awal+judul menyorot satu karya
    var tanya = new URLSearchParams(location.search), cat = tanya.get('cat'), karya = tanya.get('karya');
    pick(cats.indexOf(cat) > 0 ? cat : active);
    if (karya) WORKS.some(function (w, i) {
      if (w.title.indexOf(karya) !== 0) return false;
      var kartu = grid.children[i];
      kartu.classList.add('sorot');
      addEventListener('load', function () { kartu.scrollIntoView({ block: 'center', behavior: 'instant' }); });
      setTimeout(function () { kartu.classList.remove('sorot'); }, 4000);
      return true;
    });
  }

  // Headline di bawah menu, isinya dari js/kabar.js: hanya 31 hari terakhir dan yang akan datang
  var bilah = document.querySelector('.nav');
  if (bilah && typeof KABAR !== 'undefined') {
    var hari = new Date(); hari.setHours(0, 0, 0, 0);
    var bulan = (window.SITE_LANG === 'id' ? 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des' : 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ');
    var kabar = KABAR.map(function (k) {
      var t = k.tanggal.split('-'), d = new Date(+t[0], t[1] - 1, +t[2]);
      return { k: k, umur: Math.round((hari - d) / 864e5), tgl: (k.hanyaBulan ? '' : +t[2] + ' ') + bulan[t[1] - 1] + ' ' + t[0] };
    }).filter(function (x) { return x.umur <= 31; }).sort(function (x, y) { return x.umur - y.umur; }).slice(0, 4);
    if (kabar.length) bilah.insertAdjacentHTML('afterend', '<nav class="kabar" aria-label="Kabar bulan ini">' + kabar.map(function (x) {
      return '<a href="' + esc(x.k.link) + '">' + (x.k.gambar ? '<img src="' + esc(x.k.gambar) + '" width="360" height="192" alt="">' : '') +
        '<span class="kabar-isi"><b>' + (x.umur < 0 ? '<span>Akan datang</span>, ' : '') + x.tgl + '</b><span>' + esc(x.k.teks) + '</span></span></a>';
    }).join('') + '</nav>');
  }

  // Ringkasan proyek: satu baris per karya di js/works.js, dengan capaian pertamanya
  var proyek = document.getElementById('proyek-grid');
  if (proyek) proyek.innerHTML = WORKS.map(function (w) {
    var hasil = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
    return '<li><div><h2>' + esc(w.title) + '</h2><p class="proyek-meta"><span>' + esc(w.category) + '</span><span>' + esc(w.year) + '</span></p></div>' +
      '<div><p>' + esc(w.summary) + '</p>' + (hasil ? '<ul class="impact">' + hasil + '</ul>' : '') +
      '<a class="card-link" href="works.html?karya=' + encodeURIComponent(w.title) + '">Lihat karya</a></div></li>';
  }).join('');

  // Artikel: dikelompokkan per tahun, sampul dan judul membuka PDF-nya
  var artikel = document.getElementById('articles-grid');
  if (artikel) artikel.innerHTML = ARTICLES.map(function (a) { return a.tahun; }).filter(function (t, i, l) { return l.indexOf(t) === i; }).map(function (t) {
    return '<h3 class="artikel-tahun">' + t + '</h3><div class="artikel">' + ARTICLES.filter(function (a) { return a.tahun === t; }).map(function (a) {
      var pdf = 'assets/artikel/' + esc(a.file) + '.pdf';
      return '<article><a class="artikel-sampul" href="' + pdf + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/artikel/sampul/' + esc(a.file) + '.webp" width="720" height="480" loading="lazy" alt=""></a>' +
        '<h4><a href="' + pdf + '" target="_blank" rel="noopener">' + esc(a.judul) + '</a></h4>' +
        '<p>' + esc(a.ringkas) + '</p>' +
        '<p class="artikel-meta">' + esc(a.penulis || 'Andreas Calvin Soetjijo') + ' <span>(' + a.tahun + ')</span></p>' +
        '<p class="artikel-meta"><a href="https://klop.pu.go.id/knowledge/' + {"2026-scan-to-bim":"Scan-to-BIM-Kementerian-PU","2026-pu-connect":"PU-Connect-Kementerian-Pekerjaan-Umum","2026-bim-library":"Pustaka-BIM-d377b9","2026-cde-pu":"Common-Data-Environment-Kementerian-Pekerjaan-Umum","2026-facility-management":"Facility-Management-Gedung-Pusdatin","2025-regulasi-bim":"Regulasi-BIM","2025-dashboard-bim":"Dashboard-BIM","2025-bim-fase-pengelolaan":"BIM-Fase-Pengelolaan","2025-bim-fase-pelaksanaan":"Fase-Pelaksanaan-BIM","2025-bim-fase-perencanaan":"BIM-Fase-Perencanaan"}[a.file] + '" target="_blank" rel="noopener">' + (window.SITE_LANG === 'id' ? 'Versi resmi di KLOP PU' : 'Official version on KLOP PU') + '</a></p>' +
        '<p class="artikel-meta"><span>PDF, ' + a.hal + ' halaman</span></p></article>';
    }).join('') + '</div>';
  }).join('');

  // Berkas yang punya versi Indonesia (data-href-id) dipakai saat situs berbahasa Indonesia
  if (window.SITE_LANG === 'id') document.querySelectorAll('[data-href-id]').forEach(function (a) { a.setAttribute('href', a.getAttribute('data-href-id')); });

  // Posting LinkedIn: sampul membuka semua slide
  function slide(p, n) { return 'assets/posting/' + esc(p.code) + '-' + n + '.webp'; }
  var posts = document.getElementById('posts-grid');
  if (posts) posts.innerHTML = POSTS.map(function (p, i) {
    return '<article class="post">' +
      '<button type="button" class="post-media" data-post="' + i + '" aria-label="Buka ' + p.slides + ' slide: ' + esc(p.title) + '">' +
        '<img src="' + slide(p, 1) + '" width="1080" height="1080" loading="lazy" alt=""></button>' +
      '<div><p class="post-date"><span>' + esc(p.date) + '</span><span>' + p.slides + ' slide</span></p>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<a class="card-link" href="assets/posting/Linkedin_' + esc(p.code) + '.pdf" target="_blank" rel="noopener" aria-label="Buka PDF: ' + esc(p.title) + '">Buka PDF →</a>' +
      '</div></article>';
  }).join('');

  // Penampil foto: dibuka dari kartu karya, posting LinkedIn, galeri dokumentasi, dan halaman Pengalaman
  (function () {
  var lihat = document.getElementById('lihat'), foto = [], ke = 0;
  if (!lihat) return;
  var gbr = lihat.querySelector('img'), ket = lihat.querySelector('.lihat-ket'), hit = lihat.querySelector('.lihat-hitung');
  var galeri = document.querySelectorAll('#photos [data-foto]');
  function tampil(n) {
    ke = (n + foto.length) % foto.length;
    gbr.src = foto[ke][0]; gbr.alt = ket.textContent = foto[ke][1];
    hit.textContent = (ke + 1) + ' / ' + foto.length;
    lihat.classList.toggle('satu', foto.length < 2);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-buka],[data-foto],[data-post],[data-lembar]');
    if (!b) return;
    var n = 0;
    if (b.hasAttribute('data-lembar')) {
      foto = [[b.getAttribute('data-lembar'), b.getAttribute('data-ket')]];
    } else if (b.hasAttribute('data-foto')) {
      foto = Array.prototype.map.call(galeri, function (x) { return [x.querySelector('img').getAttribute('src'), x.getAttribute('data-foto')]; });
      n = Array.prototype.indexOf.call(galeri, b);
    } else if (b.hasAttribute('data-post')) {
      var p = POSTS[+b.getAttribute('data-post')];
      foto = Array.apply(null, Array(p.slides)).map(function (_, i) { return [slide(p, i + 1), p.title + ', slide ' + (i + 1)]; });
    } else {
      var w = WORKS.filter(function (x) { return x.title.indexOf(b.getAttribute('data-buka')) === 0; })[0];
      if (!w || !w.photos) return;
      foto = w.photos; n = +(b.getAttribute('data-ke') || 0);
    }
    tampil(n); lihat.showModal();
  });
  lihat.addEventListener('click', function (e) {
    if (e.target === lihat || e.target.closest('.lihat-tutup')) lihat.close();
    else if (e.target.closest('.lihat-lalu')) tampil(ke - 1);
    else if (e.target.closest('.lihat-lanjut')) tampil(ke + 1);
  });
  lihat.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') tampil(ke - 1);
    if (e.key === 'ArrowRight') tampil(ke + 1);
  });
  })();

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); });


  document.getElementById('year').textContent = new Date().getFullYear();
})();

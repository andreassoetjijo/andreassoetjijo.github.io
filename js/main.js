(function () {
  var grid = document.getElementById('works-grid');
  var urut = 'tahun';
  // Saringan bersama untuk karya dan publikasi: perusahaan, tahun, bidang
  var ORG = { pu: 'Kementerian PU', mapid: 'MAPID', itdp: 'ITDP Indonesia', kemendagri: 'Kementerian Dalam Negeri', dlh: 'Dinas LH DKI Jakarta', itb: 'Institut Teknologi Bandung', lain: 'Lainnya' };
  var saring = { org: '', tahun: '', bidang: '' };
  function cocok(org, tahun, bidang) {
    return (!saring.org || saring.org === org) && (!saring.tahun || tahunDi(tahun).indexOf(saring.tahun) >= 0) && (!saring.bidang || saring.bidang === bidang);
  }
  function tahunDi(s) {
    var t = String(s).match(/\d{4}/g) || [];
    if (/\d{4}\s*[–-]\s*\d{4}/.test(s)) { var h = []; for (var y = +t[0]; y <= +t[t.length - 1]; y++) h.push(String(y)); return h; }
    return t;
  }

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

  function akhir(w) { return +String(w.year).match(/\d{4}(?!.*\d{4})/)[0]; }

  function render() {
    grid.classList.toggle('all', !saring.org && !saring.tahun && !saring.bidang);
    var list = WORKS.filter(function (w) { return cocok(w.org, w.year, w.category); });
    var kunci = urut === 'tahun' ? akhir : function (w) { return w.category; };
    list.sort(function (a, b) { return urut === 'tahun' ? akhir(b) - akhir(a) : a.category.localeCompare(b.category) || akhir(b) - akhir(a); });
    var lalu;
    grid.innerHTML = list.map(function (w) {
      var k = kunci(w), judul = k === lalu ? '' : '<h2 class="grup">' + esc(k) + '</h2>';
      lalu = k;
      var img = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy">'
        : '<div class="placeholder">' + esc(w.category) + '</div>';
      var impact = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
      var tags = (w.tags || []).map(function (t) { return esc(t); }).join(', ');
      var link = w.link
        ? '<a class="card-link" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Lihat karya') + '</a>'
        : '';
      (w.links || []).forEach(function (l) { link += '<br><a class="card-link" href="' + esc(l[0]) + '" target="_blank" rel="noopener">' + esc(l[1]) + '</a>'; });
      return judul + '<article class="card" data-judul="' + esc(w.title) + '">' +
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

  if (grid) {
    // Tautan dari halaman lain: ?org=pu, ?tahun=2026, ?bidang=GIS (atau ?cat=BIM), dan ?karya=awal+judul menyorot satu karya
    var tanya = new URLSearchParams(location.search), karya = tanya.get('karya');
    saring = { org: tanya.get('org') || '', tahun: tanya.get('tahun') || '', bidang: tanya.get('bidang') || tanya.get('cat') || '' };
    var tombolUrut = document.querySelectorAll('[data-urut]');
    var urutkan = function (u) {
      urut = u;
      tombolUrut.forEach(function (x) { var on = x.getAttribute('data-urut') === u; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      render();
    };
    tombolUrut.forEach(function (x) { x.addEventListener('click', function () { urutkan(x.getAttribute('data-urut')); }); });
    var pilihan = {
      org: Object.keys(ORG).filter(function (o) { return WORKS.some(function (w) { return w.org === o; }); }).map(function (o) { return [o, ORG[o]]; }),
      tahun: WORKS.reduce(function (l, w) { return l.concat(tahunDi(w.year)); }, []).concat(typeof ARTICLES !== 'undefined' ? ARTICLES.map(function (a) { return String(a.tahun); }) : [])
        .filter(function (t, i, l) { return l.indexOf(t) === i; }).sort().reverse().map(function (t) { return [t, t]; }),
      bidang: WORKS.map(function (w) { return w.category; }).filter(function (c, i, l) { return l.indexOf(c) === i; }).map(function (c) { return [c, c]; })
    };
    Object.keys(pilihan).forEach(function (k) {
      var s = document.getElementById('s-' + k);
      if (!s) return;
      s.insertAdjacentHTML('beforeend', pilihan[k].map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join(''));
      s.value = saring[k];
      if (s.value !== saring[k]) saring[k] = s.value = '';
      s.addEventListener('change', function () { saring[k] = s.value; terapkan(); });
    });
    var hapus = document.getElementById('s-reset');
    if (hapus) hapus.addEventListener('click', function () {
      Object.keys(saring).forEach(function (k) { saring[k] = ''; var s = document.getElementById('s-' + k); if (s) s.value = ''; });
      terapkan();
    });
    urutkan(tanya.get('urut') === 'bidang' ? 'bidang' : 'tahun');
    // Ditunda sampai semua penyiapan selesai: kartu digambar ulang sekali lagi setelah ini
    if (karya) setTimeout(function () { WORKS.some(function (w) {
      if (w.title.indexOf(karya) !== 0) return false;
      var kartu = Array.prototype.filter.call(grid.querySelectorAll('.card'), function (c) { return c.getAttribute('data-judul').indexOf(karya) === 0 || c.getAttribute('data-judul') === (window.LANG_EN || {})[w.title]; })[0];
      if (!kartu) return false;
      kartu.classList.add('sorot');
      var gulir = function () { kartu.scrollIntoView({ block: kartu.offsetHeight > innerHeight - 140 ? 'start' : 'center', behavior: 'instant' }); };
      if (document.readyState === 'complete') gulir(); else addEventListener('load', gulir);
      setTimeout(function () { kartu.classList.remove('sorot'); }, 4000);
      return true;
    }); }, 0);
  }

  function terapkan() {
    render(); gambarArtikel(); gambarPost();
    document.querySelectorAll('#highlights li[data-org], #medium article[data-org], #photos figure[data-org]').forEach(function (el) {
      el.hidden = !cocok(el.getAttribute('data-org'), el.getAttribute('data-tahun'), el.getAttribute('data-bidang'));
    });
    ['highlights', 'medium', 'photos'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) s.hidden = !s.querySelector('[data-org]:not([hidden])');
    });
    cekKosong();
  }
  function cekKosong() {
    var info = document.getElementById('s-kosong');
    if (!info) return;
    var pub = document.getElementById('tab-publikasi');
    info.hidden = pub.hidden ? !!grid.querySelector('.card') : !!pub.querySelector('section:not([hidden])');
  }

  // Jumlah karya di kartu perusahaan (beranda)
  document.querySelectorAll('[data-org-n]').forEach(function (el) {
    var n = WORKS.filter(function (w) { return w.org === el.getAttribute('data-org-n'); }).length;
    el.textContent = ({ id: 'Lihat ' + n + ' karya →', zh: '查看 ' + n + ' 个作品 →', de: n + (n === 1 ? ' Projekt ansehen →' : ' Projekte ansehen →') })[window.SITE_LANG] || 'See ' + n + (n === 1 ? ' work →' : ' works →');
  });

  // Headline di bawah menu, isinya dari js/kabar.js: hanya 31 hari terakhir dan yang akan datang
  var bilah = document.querySelector('.nav');
  if (bilah && typeof KABAR !== 'undefined') {
    var hari = new Date(); hari.setHours(0, 0, 0, 0);
    var bulan = (({ id: 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des', zh: '1月 2月 3月 4月 5月 6月 7月 8月 9月 10月 11月 12月', de: 'Jan Feb März Apr Mai Juni Juli Aug Sept Okt Nov Dez' })[window.SITE_LANG] || 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ');
    var kabar = KABAR.map(function (k) {
      var t = k.tanggal.split('-'), d = new Date(+t[0], t[1] - 1, +t[2]);
      return { k: k, umur: Math.round((hari - d) / 864e5), tgl: window.SITE_LANG === 'zh' ? t[0] + '年' + (+t[1]) + '月' + (k.hanyaBulan ? '' : +t[2] + '日') : (k.hanyaBulan ? '' : +t[2] + (window.SITE_LANG === 'de' ? '. ' : ' ')) + bulan[t[1] - 1] + ' ' + t[0] };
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
  function gambarArtikel() {
    if (!artikel) return;
    var daftar = ARTICLES.filter(function (a) { return cocok('pu', a.tahun, /pu-connect/.test(a.file) ? 'Data' : 'BIM'); });
    artikel.closest('section').hidden = !daftar.length;
    artikel.innerHTML = daftar.map(function (a) { return a.tahun; }).filter(function (t, i, l) { return l.indexOf(t) === i; }).map(function (t) {
    return '<h3 class="artikel-tahun">' + t + '</h3><div class="artikel">' + daftar.filter(function (a) { return a.tahun === t; }).map(function (a) {
      var pdf = 'assets/artikel/' + esc(a.file) + '.pdf';
      return '<article><a class="artikel-sampul" href="' + pdf + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/artikel/sampul/' + esc(a.file) + '.webp" width="720" height="480" loading="lazy" alt=""></a>' +
        '<h4><a href="' + pdf + '" target="_blank" rel="noopener">' + esc(a.judul) + '</a></h4>' +
        '<p>' + esc(a.ringkas) + '</p>' +
        '<p class="artikel-meta">' + esc(a.penulis || 'Andreas Calvin Soetjijo') + ' <span>(' + a.tahun + ')</span></p>' +
        '<p class="artikel-meta"><a href="https://klop.pu.go.id/knowledge/' + {"2026-scan-to-bim":"Scan-to-BIM-Kementerian-PU","2026-pu-connect":"PU-Connect-Kementerian-Pekerjaan-Umum","2026-bim-library":"Pustaka-BIM-d377b9","2026-cde-pu":"Common-Data-Environment-Kementerian-Pekerjaan-Umum","2026-facility-management":"Facility-Management-Gedung-Pusdatin","2025-regulasi-bim":"Regulasi-BIM","2025-dashboard-bim":"Dashboard-BIM","2025-bim-fase-pengelolaan":"BIM-Fase-Pengelolaan","2025-bim-fase-pelaksanaan":"Fase-Pelaksanaan-BIM","2025-bim-fase-perencanaan":"BIM-Fase-Perencanaan"}[a.file] + '" target="_blank" rel="noopener">' + (window.SITE_LANG === 'id' ? 'Versi resmi di KLOP PU' : 'Official version on KLOP PU') + '</a></p>' +
        '<p class="artikel-meta"><span>PDF, ' + a.hal + ' halaman</span></p></article>';
    }).join('') + '</div>';
  }).join('');
  }
  gambarArtikel();

  // Berkas yang punya versi Indonesia (data-href-id) dipakai saat situs berbahasa Indonesia
  if (window.SITE_LANG === 'id') document.querySelectorAll('[data-href-id]').forEach(function (a) { a.setAttribute('href', a.getAttribute('data-href-id')); });

  // Posting LinkedIn: sampul membuka semua slide
  function slide(p, n) { return 'assets/posting/' + esc(p.code) + '-' + n + '.webp'; }
  var posts = document.getElementById('posts-grid');
  function gambarPost() {
    if (!posts) return;
    var ada = 0;
    posts.innerHTML = POSTS.map(function (p, i) {
    if (!cocok('lain', p.date, p.bidang)) return '';
    ada++;
    return '<article class="post">' +
      '<button type="button" class="post-media" data-post="' + i + '" aria-label="Buka ' + p.slides + ' slide: ' + esc(p.title) + '">' +
        '<img src="' + slide(p, 1) + '" width="1080" height="1080" loading="lazy" alt=""></button>' +
      '<div><p class="post-date"><span>' + esc(p.date) + '</span><span>' + p.slides + ' slide</span></p>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<a class="card-link" href="assets/posting/Linkedin_' + esc(p.code) + '.pdf" target="_blank" rel="noopener" aria-label="Buka PDF: ' + esc(p.title) + '">Buka PDF →</a>' +
      '</div></article>';
  }).join('');
    posts.closest('section').hidden = !ada;
  }
  gambarPost();
  if (grid) terapkan();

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
      var tampak = Array.prototype.filter.call(galeri, function (x) { return !x.closest('[hidden]'); });
      foto = tampak.map(function (x) { return [x.querySelector('img').getAttribute('src'), x.getAttribute('data-foto')]; });
      n = tampak.indexOf(b);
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

  // Halaman Karya & Publikasi: dua tombol untuk berganti isi
  var tab = document.querySelectorAll('[data-tab]');
  if (tab.length) {
    var buka = function (nama) {
      tab.forEach(function (b) {
        var on = b.getAttribute('data-tab') === nama;
        b.setAttribute('aria-pressed', on);
        document.getElementById('tab-' + b.getAttribute('data-tab')).hidden = !on;
      });
      cekKosong();
    };
    tab.forEach(function (b) { b.addEventListener('click', function () { buka(b.getAttribute('data-tab')); history.replaceState(null, '', b.getAttribute('data-tab') === 'publikasi' ? '?tab=publikasi' : location.pathname); }); });
    var diHash = /^#(highlights|articles|posts|photos)$/.test(location.hash);
    if (diHash || new URLSearchParams(location.search).get('tab') === 'publikasi') {
      buka('publikasi');
      if (diHash) addEventListener('load', function () { document.querySelector(location.hash).scrollIntoView(); });
    }
  }

  // Beranda: daftar proyek ikut dibuka saat dicetak
  var semua = document.getElementById('semua-proyek');
  if (semua) addEventListener('beforeprint', function () { semua.open = true; });

  // Kontak: isi kotak pesan ikut terbawa ke WhatsApp atau email
  var isi = document.getElementById('isi-pesan');
  if (isi) ['wa', 'email'].forEach(function (cara) {
    document.getElementById('kirim-' + cara).addEventListener('click', function (e) {
      var teks = isi.value.trim(), info = document.getElementById('pesan-info');
      info.hidden = !!teks;
      if (!teks) { e.preventDefault(); isi.focus(); return; }
      var en = window.SITE_LANG !== 'id';
      this.href = cara === 'wa'
        ? 'https://wa.me/6287786562030?text=' + encodeURIComponent(teks)
        : 'mailto:andreas.soetjijo@gmail.com?subject=' + encodeURIComponent({ zh: '来自您网站的留言', de: 'Nachricht von Ihrer Website' }[window.SITE_LANG] || (en ? 'Message from your website' : 'Pesan dari website')) + '&body=' + encodeURIComponent(teks);
    });
  });

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); });


  var thn = document.getElementById('year'); if (thn) thn.textContent = new Date().getFullYear();
})();

// Tutup pilihan unduhan saat klik di luar, memilih, atau menekan Escape
['click', 'keydown'].forEach(function (jenis) {
  document.addEventListener(jenis, function (e) {
    if (jenis === 'keydown' && e.key !== 'Escape') return;
    document.querySelectorAll('.unduh[open]').forEach(function (d) {
      if (jenis === 'keydown' || !d.contains(e.target) || e.target.closest('a')) d.open = false;
    });
  });
});
/* Penghitung pengunjung harian & bulanan (layanan gratis Abacus, tanpa akun). */
(function () {
  var kaki = document.querySelector(".kaki-kanan") || document.querySelector(".footer");
  if (!kaki || location.hostname !== "andreassoetjijo.github.io") return;
  var p = document.createElement("p");
  p.style.cssText = "font-size:.75rem;opacity:.7;margin:4px 0 0";
  p.hidden = true;
  kaki.appendChild(p);
  function muat() {
    if (document.hidden) return;
    var hari = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); // tanggal WIB
    Promise.all([["hari", hari], ["bulan", hari.slice(0, 7)]].map(function (k) {
      var sudah = false;
      try {
        sudah = localStorage.getItem("kunjung-" + k[0]) === k[1];
        if (!sudah) localStorage.setItem("kunjung-" + k[0], k[1]);
      } catch (e) { sudah = true; }
      return fetch("https://abacus.jasoncameron.dev/" + (sudah ? "get" : "hit") + "/andreassoetjijo.github.io/" + k[1])
        .then(function (r) { if (r.status === 404) return { value: 0 }; if (!r.ok) throw r.status; return r.json(); });
    })).then(function (d) {
      var t = { id: ["Pengunjung hari ini", "Bulan ini"], en: ["Visitors today", "This month"], zh: ["今日访客", "本月"], de: ["Besucher heute", "Diesen Monat"] }[window.SITE_LANG] || ["Visitors today", "This month"];
      p.textContent = t[0] + ": " + d[0].value + " \u00b7 " + t[1] + ": " + d[1].value;
      p.hidden = false;
    }).catch(function () {});
  }
  muat();
  setInterval(muat, 15000);
  document.addEventListener("visibilitychange", muat);
})();

/*
  KPI TERUKUR (halaman Ringkasan, summary.html)
  Setiap angka di sini berasal dari CV dan dokumen kerja Andreas.
  Untuk menambah KPI: salin satu blok { ... } dan ubah isinya.
    role  : "binamarga", "pusdatin", "mapid", atau "magang"
    jenis : "efisiensi" (waktu, biaya, atau kerja yang dihemat), "capaian" (hasil dibanding target), atau "skala" (besar pekerjaan)
    val   : angka utama (angka saja, tanpa satuan)
    pre   : teks sebelum angka, misal "Rp" (boleh "")
    suf   : teks setelah angka, misal "%" atau " T" (boleh "")
    dec   : jumlah angka di belakang koma (0 atau 1)
    lbl   : apa yang diukur
    det   : rincian singkat
    bar   : isi bilah dalam persen (boleh dihapus)
    cmp   : perbandingan dua bilah [[label, persen], [label, persen]] (boleh dihapus)
    wide  : true supaya kartu selebar dua kolom (boleh dihapus)
    top   : true supaya tampil di tab "Utama" (boleh dihapus)
    page  : alamat halaman lain untuk tombolnya, dipakai kalau bukan karya (boleh dihapus)
    work  : awal judul karya terkait di js/works.js, untuk tombol "Lihat karya" (boleh dihapus)
    en    : terjemahan Inggris [lbl, det] untuk tombol bahasa EN
  Versi Inggris bisa dibuka langsung lewat alamat: https://andreassoetjijo.github.io/summary.html?lang=en
*/
var KPI = [
  { role: "binamarga", jenis: "efisiensi", val: 8.7, pre: "+", suf: " poin", dec: 1, lbl: "Anggaran terserap lebih cepat dari tahun sebelumnya", det: "Rp1,48 triliun lebih banyak terserap sampai triwulan III (Rp8,05 T pada 2024, Rp6,57 T pada 2023)", cmp: [["Q3 2023", 47.4], ["Q3 2024", 56.1]], wide: true, top: true, work: "Monitoring Proyek Jalan", en: ["Budget absorbed faster than the year before", "IDR 1.48 trillion more absorbed by the third quarter (IDR 8.05 T in 2024, IDR 6.57 T in 2023)"] },
  { role: "binamarga", jenis: "efisiensi", val: 245, suf: " → 1", lbl: "Paket dirangkum dalam satu laporan bulanan", det: "Pimpinan cukup membaca satu laporan kinerja untuk mengambil keputusan", top: true, work: "Monitoring Proyek Jalan", en: ["Packages condensed into one monthly report", "Leadership reads a single performance report to make decisions"] },
  { role: "pusdatin", jenis: "efisiensi", val: 1, suf: " hari", lbl: "Untuk menilai 11 finalis Lomba BIM 2026", det: "Presentasi dipandu dan skor akhir juri direkap pada hari yang sama", top: true, work: "Moderator Lomba BIM", en: ["To judge 11 finalists of the BIM Competition 2026", "Presentations moderated and the jury's final scores compiled on the same day"] },
  { role: "binamarga", jenis: "capaian", val: 87, suf: "%", lbl: "Paket konstruksi selesai tepat waktu", det: "214 dari 245 paket jalan dan jembatan SBSN yang dipantau, 2024", bar: 87, top: true, work: "Monitoring Proyek Jalan", en: ["Construction packages finished on time", "214 of 245 SBSN-funded road and bridge packages monitored, 2024"] },
  { role: "binamarga", jenis: "capaian", val: 91, suf: "%", lbl: "Paket SBSN 2025 dengan dokumen lengkap", det: "135 dari 148 paket siap per Maret 2025", bar: 91, top: true, work: "Monitoring Proyek Jalan", en: ["SBSN 2025 packages with complete documents", "135 of 148 packages ready as of March 2025"] },
  { role: "pusdatin", jenis: "capaian", val: 8, lbl: "Gedung Kementerian PU selesai dimodelkan dalam BIM", det: "Autodesk Revit, untuk manajemen aset digital", top: true, work: "Scan to BIM", en: ["Ministry buildings modelled in BIM", "Autodesk Revit, for digital asset management"] },
  { role: "mapid", jenis: "capaian", val: 91, lbl: "Peserta dibimbing sampai memublikasikan analisisnya", det: "6 batch MAPID Academy, Januari 2025 sampai September 2026", top: true, en: ["Learners mentored until they published their analysis", "6 MAPID Academy cohorts, January 2025 to September 2026"] },
  { role: "binamarga", jenis: "skala", val: 14.3, pre: "Rp", suf: " T", dec: 1, lbl: "Nilai anggaran paket yang dipantau", det: "Portofolio SBSN 2024, dilaporkan tiap bulan untuk pimpinan", top: true, work: "Monitoring Proyek Jalan", en: ["Budget of monitored packages", "SBSN portfolio 2024, reported monthly to leadership"] },
  { role: "pusdatin", jenis: "skala", val: 10, lbl: "Artikel terbit", det: "5 pada 2025 dan 5 pada 2026, tentang BIM, CDE, dan digital twin", top: true, page: "publications.html#articles", en: ["Articles published", "5 in 2025 and 5 in 2026, on BIM, CDE and digital twins"] },
  { role: "pusdatin", jenis: "skala", val: 2, lbl: "Lokasi survei drone, TLS, dan LiDAR", det: "Pembangunan UNIPI dan manajemen aset Bendungan Ciawi", work: "Monitoring Drone", en: ["Drone, TLS and LiDAR survey sites", "UNIPI campus construction and Ciawi Dam asset management"] },
  { role: "mapid", jenis: "skala", val: 30, lbl: "Peserta kelas tematik Smart Infrastructure", det: "Sebagai key speaker, 28–29 Maret 2026", work: "Smart Infrastructure", en: ["Participants in the Smart Infrastructure thematic class", "As key speaker, 28–29 March 2026"] },
  { role: "magang", jenis: "skala", val: 34, lbl: "Provinsi dipetakan untuk Proyek Strategis Nasional", det: "Kementerian Dalam Negeri, 2022", en: ["Provinces mapped for National Strategic Projects", "Ministry of Home Affairs, 2022"] },
  { role: "magang", jenis: "skala", val: 30, suf: "+", lbl: "Rapat pemerintah pusat dan daerah dilaporkan", det: "Kementerian Dalam Negeri, 2022", en: ["Central and regional government meetings reported", "Ministry of Home Affairs, 2022"] }
];

(function () {
  var T = {
    id: {
      roles: { utama: "Utama", binamarga: "Bina Marga", pusdatin: "Pusdatin PU", mapid: "MAPID", magang: "Magang", semua: "Semua (" + KPI.length + ")" },
      roleName: { binamarga: "Project Management Officer, Ditjen Bina Marga", pusdatin: "GIS & BIM, Pusdatin Kementerian PU", mapid: "Trainer & Mentor, MAPID", magang: "Magang, Kementerian Dalam Negeri" },
      link: "Lihat karya terkait →", baca: "Baca artikelnya →", pre: { "Rp": "Rp" }, suf: {}, dot: ",",
      grup: { efisiensi: ["Efisiensi", "Kerja yang jadi lebih cepat atau lebih ringkas"], capaian: ["Ketercapaian", "Hasil yang sudah diselesaikan"], skala: ["Skala pekerjaan", "Besar pekerjaan yang ditangani"] }
    },
    en: {
      roles: { utama: "Highlights", binamarga: "Bina Marga", pusdatin: "Pusdatin PU", mapid: "MAPID", magang: "Internship", semua: "All (" + KPI.length + ")" },
      roleName: { binamarga: "Project Management Officer, Directorate General of Highways", pusdatin: "GIS & BIM, Pusdatin, Ministry of Public Works", mapid: "Trainer & Mentor, MAPID", magang: "Intern, Ministry of Home Affairs" },
      link: "See related work →", baca: "Read the articles →", pre: { "Rp": "IDR " }, suf: { " poin": " pts", " hari": " day" }, dot: ".",
      grup: { efisiensi: ["Efficiency", "Work that became faster or leaner"], capaian: ["Achievement", "Results that were delivered"], skala: ["Scale of work", "Size of the work handled"] },
      tag: "Profile at a glance",
      h2: "GIS & BIM Analyst with a background in urban planning and infrastructure project management",
      facts: [
        ["Full-time experience", "2 years 7 months at the Ministry of Public Works (May 2024 – Dec 2026)"],
        ["Internship experience", "9 months: ITDP Indonesia (Nov 2023 – May 2024) and the Ministry of Home Affairs (Jun – Aug 2022)"],
        ["Latest role", "Spatial Data Analysis Assistant (GIS & BIM), Pusdatin, Ministry of Public Works"],
        ["Education", "Bachelor's in Urban and Regional Planning, Institut Teknologi Bandung"],
        ["Core skills", "ArcGIS, ArcGIS Enterprise, Autodesk Revit, AutoCAD, SketchUp, drone survey, TLS, LiDAR, disaster risk mapping, site selection and data cleansing"],
        ["Languages", "Indonesian, English (fluent), Mandarin, German (learning)"],
        ["Based in", "Jakarta"],
        ["Status", "Open to collaboration in GIS, BIM and infrastructure planning"]
      ],
      btns: ["See full experience", "Print summary"],
      head: ["Measured impact", "KPI terukur"],
      note: "Figures are taken from performance reports and work documents for each role."
    }
  };
  var grid = document.getElementById('kpi-grid'), tabs = document.getElementById('kpi-tabs');
  if (!grid || !tabs) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = 'utama';
  var lang = window.SITE_LANG === 'id' ? 'id' : 'en';
  // Bahasa mengikuti tombol EN | ID di bilah atas (js/lang-en.js)

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n, dec) { return n.toFixed(dec || 0).replace('.', T[lang].dot); }

  function card(k) {
    var L = T[lang], lbl = lang === 'en' && k.en ? k.en[0] : k.lbl, det = lang === 'en' && k.en ? k.en[1] : k.det;
    var pre = k.pre ? (L.pre[k.pre] || k.pre) : '';
    var suf = k.suf ? (L.suf[k.suf] || k.suf) : '';
    var bar = k.bar != null ? '<div class="bar"><i data-w="' + k.bar + '"></i></div>' : '';
    var cmp = k.cmp ? '<div class="bars-cmp">' + k.cmp.map(function (c, i) {
      return '<p><span>' + esc(c[0]) + '</span><span class="bar' + (i === 0 ? ' prev' : '') + '"><i data-w="' + c[1] + '"></i></span><b>' + fmt(c[1], 1) + '%</b></p>';
    }).join('') + '</div>' : '';
    return '<article class="kpi' + (k.wide ? ' wide' : '') + '">' +
      '<span class="kpi-val" data-val="' + k.val + '" data-dec="' + (k.dec || 0) + '" data-pre="' + esc(pre) + '" data-suf="' + esc(suf) + '">' + esc(pre) + fmt(k.val, k.dec) + esc(suf) + '</span>' +
      '<span class="kpi-lbl">' + esc(lbl) + '</span>' +
      '<span class="kpi-det">' + esc(det) + '</span>' + bar + cmp +
      '<span class="kpi-role">' + esc(L.roleName[k.role] || '') + '</span>' +
      (k.work || k.page ? '<a class="kpi-link" href="' + (k.page || 'works.html?karya=' + encodeURIComponent(k.work)) + '">' + (k.page ? L.baca : L.link) + '</a>' : '') +
      '</article>';
  }

  function animate() {
    grid.querySelectorAll('.bar i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
    if (still) return;
    grid.querySelectorAll('.kpi-val').forEach(function (el) {
      var to = parseFloat(el.getAttribute('data-val')), dec = +el.getAttribute('data-dec'), pre = el.getAttribute('data-pre'), suf = el.getAttribute('data-suf'), t0 = null;
      function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(to * e, dec) + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function render(run) {
    var list = KPI.filter(function (k) { return active === 'semua' || (active === 'utama' ? k.top : k.role === active); });
    var G = T[lang].grup;
    grid.innerHTML = Object.keys(G).map(function (g) {
      var isi = list.filter(function (k) { return k.jenis === g; });
      return isi.length ? '<h4 class="kpi-grup">' + G[g][0] + ' <small>' + G[g][1] + '</small></h4>' + isi.map(card).join('') : '';
    }).join('');
    if (run) requestAnimationFrame(function () { requestAnimationFrame(animate); });
  }

  function drawTabs() {
    var R = T[lang].roles;
    tabs.innerHTML = Object.keys(R).map(function (r) {
      return '<button type="button" data-role="' + r + '" aria-pressed="' + (r === active) + '">' + R[r] + '</button>';
    }).join('');
  }
  drawTabs();

  // Tombol bahasa ID / EN untuk bagian ini
  var sec = document.getElementById('ringkas'), left = sec && sec.firstElementChild;
  var saved = null;
  function q(sel) { return sec.querySelector(sel); }
  function snap() {
    saved = {
      tag: q('.hr-tag').innerHTML, h2: q('h2').textContent,
      facts: [].map.call(sec.querySelectorAll('.hr-facts div'), function (d) { return [d.querySelector('dt').textContent, d.querySelector('dd').textContent]; }),
      btns: [q('a[href="experience.html"]').textContent, q('#cetak').textContent],
      head: q('.kpi-head h3').innerHTML, note: q('.note').textContent
    };
  }
  function applyLang() {
    var E = T.en, en = lang === 'en';
    sec.setAttribute('lang', en ? 'en' : 'id');
    q('.hr-tag').innerHTML = en ? esc(E.tag) : saved.tag;
    q('h2').textContent = en ? E.h2 : saved.h2;
    [].forEach.call(sec.querySelectorAll('.hr-facts div'), function (d, i) {
      var f = en ? E.facts[i] : saved.facts[i];
      if (!f) return;
      d.querySelector('dt').textContent = f[0]; d.querySelector('dd').textContent = f[1];
    });
    q('a[href="experience.html"]').textContent = en ? E.btns[0] : saved.btns[0];
    q('#cetak').textContent = en ? E.btns[1] : saved.btns[1];
    q('.kpi-head h3').innerHTML = en ? esc(E.head[0]) + ' <small lang="id">' + esc(E.head[1]) + '</small>' : saved.head;
    q('.note').textContent = en ? E.note : saved.note;
    sw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });
    drawTabs();
  }
  var sw = document.createElement('div');
  sw.className = 'hr-lang';
  sw.setAttribute('role', 'group');
  sw.setAttribute('aria-label', 'Bahasa / Language');
  sw.innerHTML = '<button type="button" data-lang="id" lang="id">ID</button><button type="button" data-lang="en" lang="en">EN</button>';
  if (left) {
    snap();
    left.insertBefore(sw, left.firstChild);
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || b.getAttribute('data-lang') === lang) return;
      lang = b.getAttribute('data-lang');
      if (window.setSiteLang) { window.setSiteLang(lang); return; }
      applyLang();
      render(true);
    });
    applyLang();
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    active = b.getAttribute('data-role');
    tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    render(true);
  });

  render(false);
  if ('IntersectionObserver' in window && !still) {
    var seen = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { animate(); seen.disconnect(); }
    }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    seen.observe(grid);
  } else { animate(); }

  // Saat dicetak: tampilkan semua KPI dengan angka akhir, lalu kembalikan tab semula
  var before = null;
  window.addEventListener('beforeprint', function () {
    before = active; active = 'semua'; render(false);
    grid.querySelectorAll('.bar i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
  });
  window.addEventListener('afterprint', function () {
    if (before === null) return;
    active = before; before = null; render(false);
    grid.querySelectorAll('.bar i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
  });

  var cetak = document.getElementById('cetak');
  if (cetak) cetak.addEventListener('click', function () { window.print(); });
})();

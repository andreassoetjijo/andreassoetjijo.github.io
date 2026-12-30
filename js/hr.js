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

var KPI_MULTI = {"Budget absorbed faster than the year before": {"zh": ["预算执行快于上年", "截至第三季度多执行 1.48 万亿印尼盾（2024 年 8.05 万亿，2023 年 6.57 万亿）"], "de": ["Budget schneller abgerufen als im Vorjahr", "Bis zum 3. Quartal 1,48 Billionen IDR mehr abgerufen (8,05 Bio. 2024, 6,57 Bio. 2023)"]}, "Packages condensed into one monthly report": {"zh": ["工程包汇总为一份月报", "领导只需阅读一份绩效报告即可决策"], "de": ["Pakete in einem Monatsbericht gebündelt", "Die Leitung entscheidet anhand eines einzigen Leistungsberichts"]}, "To judge 11 finalists of the BIM Competition 2026": {"zh": ["完成 BIM 大赛 2026 的 11 支决赛队伍评审", "当天完成主持和评委最终评分汇总"], "de": ["Für die Bewertung von 11 Finalisten des BIM-Wettbewerbs 2026", "Moderation und Jurywertung am selben Tag"]}, "Construction packages finished on time": {"zh": ["施工包按期完工", "监控的 245 个 SBSN 道路与桥梁工程包中 214 个，2024 年"], "de": ["Baupakete termingerecht fertig", "214 von 245 überwachten SBSN-Straßen- und Brückenpaketen, 2024"]}, "SBSN 2025 packages with complete documents": {"zh": ["2025 年 SBSN 工程包文件齐全", "截至 2025 年 3 月，148 个中 135 个就绪"], "de": ["SBSN-Pakete 2025 mit vollständigen Unterlagen", "135 von 148 Paketen bereit (März 2025)"]}, "Ministry buildings modelled in BIM": {"zh": ["栋公共工程部建筑完成 BIM 建模", "Autodesk Revit，用于数字资产管理"], "de": ["Ministeriumsgebäude in BIM modelliert", "Autodesk Revit, für digitales Anlagenmanagement"]}, "Learners mentored until they published their analysis": {"zh": ["学员在指导下发布了自己的分析", "6 期 MAPID Academy，2025 年 1 月至 2026 年 9 月"], "de": ["Lernende bis zur eigenen Veröffentlichung betreut", "6 Jahrgänge der MAPID Academy, Januar 2025 bis September 2026"]}, "Budget of monitored packages": {"zh": ["受监控工程包预算", "2024 年 SBSN 组合，每月向领导报告"], "de": ["Budget der überwachten Pakete", "SBSN-Portfolio 2024, monatlich an die Leitung berichtet"]}, "Articles published": {"zh": ["篇已发表文章", "2025 年 5 篇、2026 年 5 篇，主题为 BIM、CDE 和数字孪生"], "de": ["Veröffentlichte Artikel", "5 in 2025 und 5 in 2026 zu BIM, CDE und digitalen Zwillingen"]}, "Drone, TLS and LiDAR survey sites": {"zh": ["个无人机、TLS 与 LiDAR 测量地点", "UNIPI 校园建设与 Ciawi 大坝资产管理"], "de": ["Orte mit Drohnen-, TLS- und LiDAR-Vermessung", "Bau des UNIPI-Campus und Anlagenmanagement Ciawi-Damm"]}, "Participants in the Smart Infrastructure thematic class": {"zh": ["智慧基础设施专题课学员", "担任主讲，2026 年 3 月 28–29 日"], "de": ["Teilnehmende im Themenkurs Smart Infrastructure", "Als Hauptreferent, 28.–29. März 2026"]}, "Provinces mapped for National Strategic Projects": {"zh": ["个省份完成国家战略项目制图", "内政部，2022 年"], "de": ["Provinzen für nationale strategische Projekte kartiert", "Innenministerium, 2022"]}, "Central and regional government meetings reported": {"zh": ["场中央与地方政府会议报告", "内政部，2022 年"], "de": ["Sitzungen von Zentral- und Regionalregierung protokolliert", "Innenministerium, 2022"]}};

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
        ["Latest role", "Spatial Data Analysis Assistant (GIS & BIM Consultant), Pusdatin, Ministry of Public Works"],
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
    ,
    zh: {
      roles: { utama: "重点", binamarga: "Bina Marga", pusdatin: "Pusdatin PU", mapid: "MAPID", magang: "实习", semua: "全部（" + KPI.length + "）" },
      roleName: { binamarga: "项目管理官，公路总司", pusdatin: "GIS 与 BIM，公共工程部 Pusdatin", mapid: "培训师与导师，MAPID", magang: "实习生，内政部" },
      link: "查看相关作品 →", baca: "阅读文章 →", pre: { "Rp": "印尼盾 " }, suf: { " poin": " 个百分点", " hari": " 天", " T": " 万亿" }, dot: ".",
      grup: { efisiensi: ["效率", "更快、更精简的工作"], capaian: ["达成情况", "已交付的成果"], skala: ["工作规模", "所处理工作的体量"] },
      tag: "个人速览",
      h2: "GIS 与 BIM 分析师，具有城市规划与基础设施项目管理背景",
      facts: [["全职经验", "公共工程部 2 年 7 个月（2024 年 5 月 – 2026 年 12 月）"], ["实习经验", "9 个月：ITDP Indonesia（2023 年 11 月 – 2024 年 5 月）和内政部（2022 年 6–8 月）"], ["最近职位", "公共工程部 Pusdatin 空间数据分析助理（GIS 与 BIM）"], ["学历", "万隆理工学院城市与区域规划学士"], ["核心技能", "ArcGIS、ArcGIS Enterprise、Autodesk Revit、AutoCAD、SketchUp、无人机测量、TLS、LiDAR、灾害风险制图、选址与数据清洗"], ["语言", "印尼语、英语（流利）、普通话、德语（学习中）"], ["所在地", "雅加达"], ["状态", "欢迎在 GIS、BIM 和基础设施规划领域合作"]],
      btns: ["查看完整经历", "打印概要"],
      head: ["量化成果", "KPI terukur"],
      note: "数字取自各职位的绩效报告和工作文件。"
    },
    de: {
      roles: { utama: "Highlights", binamarga: "Bina Marga", pusdatin: "Pusdatin PU", mapid: "MAPID", magang: "Praktikum", semua: "Alle (" + KPI.length + ")" },
      roleName: { binamarga: "Project Management Officer, Generaldirektion Straßenbau", pusdatin: "GIS & BIM, Pusdatin, Ministerium für öffentliche Arbeiten", mapid: "Trainer & Mentor, MAPID", magang: "Praktikant, Innenministerium" },
      link: "Zugehörige Arbeit ansehen →", baca: "Artikel lesen →", pre: { "Rp": "IDR " }, suf: { " poin": " Pkt.", " hari": " Tag", " T": " Bio." }, dot: ",",
      grup: { efisiensi: ["Effizienz", "Arbeit, die schneller oder schlanker wurde"], capaian: ["Zielerreichung", "Gelieferte Ergebnisse"], skala: ["Umfang", "Größe der bearbeiteten Aufgaben"] },
      tag: "Profil auf einen Blick",
      h2: "GIS- & BIM-Analyst mit Hintergrund in Stadtplanung und Infrastruktur-Projektmanagement",
      facts: [["Vollzeiterfahrung", "2 Jahre und 7 Monate im Ministerium für öffentliche Arbeiten (Mai 2024 – Dez. 2026)"], ["Praktika", "9 Monate: ITDP Indonesia (Nov. 2023 – Mai 2024) und Innenministerium (Juni – Aug. 2022)"], ["Letzte Position", "Assistent Geodatenanalyse (GIS & BIM), Pusdatin"], ["Ausbildung", "Bachelor in Stadt- und Regionalplanung, Institut Teknologi Bandung"], ["Kernkompetenzen", "ArcGIS, ArcGIS Enterprise, Autodesk Revit, AutoCAD, SketchUp, Drohnenvermessung, TLS, LiDAR, Risikokartierung, Standortwahl und Datenbereinigung"], ["Sprachen", "Indonesisch, Englisch (fließend), Mandarin, Deutsch (lernend)"], ["Wohnort", "Jakarta"], ["Status", "Offen für Zusammenarbeit in GIS, BIM und Infrastrukturplanung"]],
      btns: ["Gesamte Erfahrung", "Überblick drucken"],
      head: ["Messbare Wirkung", "KPI terukur"],
      note: "Die Zahlen stammen aus Leistungsberichten und Arbeitsunterlagen der jeweiligen Position."
    }
  };
  var grid = document.getElementById('kpi-grid'), tabs = document.getElementById('kpi-tabs');
  if (!grid || !tabs) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = 'utama';
  var lang = T[window.SITE_LANG] ? window.SITE_LANG : 'en';
  // Bahasa mengikuti tombol EN | ID di bilah atas (js/lang-en.js)

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n, dec) { return n.toFixed(dec || 0).replace('.', T[lang].dot); }

  function card(k) {
    var L = T[lang], asing = lang !== 'id' && (k[lang] || (KPI_MULTI[k.en && k.en[0]] || {})[lang] || k.en), lbl = asing ? asing[0] : k.lbl, det = asing ? asing[1] : k.det;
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
    var en = lang !== 'id', E = T[lang] || T.en;
    sec.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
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
  sw.innerHTML = '<button type="button" data-lang="id" lang="id">ID</button><button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="zh" lang="zh-CN">中文</button><button type="button" data-lang="de" lang="de">DE</button>';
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

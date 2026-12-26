/*
  KPI TERUKUR (bagian "Sekilas untuk HR")
  Setiap angka di sini berasal dari CV dan dokumen kerja Andreas.
  Untuk menambah KPI: salin satu blok { ... } dan ubah isinya.
    role  : "binamarga", "pusdatin", "mapid", atau "magang"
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
    work  : awal judul karya terkait di js/works.js, untuk tombol "Lihat karya" (boleh dihapus)
*/
var KPI = [
  { role: "binamarga", val: 87, suf: "%", lbl: "Paket konstruksi selesai tepat waktu", det: "214 dari 245 paket jalan dan jembatan SBSN yang dipantau, 2024", bar: 87, top: true, work: "Monitoring Proyek Jalan" },
  { role: "binamarga", val: 14.3, pre: "Rp", suf: " T", dec: 1, lbl: "Nilai anggaran paket yang dipantau", det: "Portofolio SBSN 2024, dilaporkan tiap bulan untuk pimpinan", top: true, work: "Monitoring Proyek Jalan" },
  { role: "binamarga", val: 56.1, suf: "%", dec: 1, lbl: "Realisasi anggaran Q3 2024", det: "Naik 8,7 poin dari 47,4% pada periode yang sama tahun sebelumnya", cmp: [["Q3 2023", 47.4], ["Q3 2024", 56.1]], wide: true, top: true, work: "Monitoring Proyek Jalan" },
  { role: "binamarga", val: 91, suf: "%", lbl: "Paket SBSN 2025 dengan dokumen lengkap", det: "135 dari 148 paket siap per Maret 2025", bar: 91, top: true, work: "Monitoring Proyek Jalan" },
  { role: "pusdatin", val: 8, lbl: "Gedung Kementerian PU dimodelkan dalam BIM", det: "Autodesk Revit, untuk manajemen aset digital", top: true, work: "Scan to BIM" },
  { role: "pusdatin", val: 8, lbl: "Artikel terbit", det: "Digitalisasi data infrastruktur, BIM, dan Urban Digital Twin" },
  { role: "pusdatin", val: 11, lbl: "Finalis Lomba BIM 2026 dipandu", det: "Sebagai moderator, termasuk rekap skor akhir juri", work: "Moderator Lomba BIM" },
  { role: "pusdatin", val: 2, lbl: "Lokasi survei drone, TLS, dan LiDAR", det: "Pembangunan UNIPI dan manajemen aset Bendungan Ciawi", work: "Survei Drone" },
  { role: "mapid", val: 91, lbl: "Peserta dibimbing di MAPID Academy", det: "6 batch, Januari 2025 sampai September 2026", top: true },
  { role: "mapid", val: 30, lbl: "Peserta kelas tematik Smart Infrastructure", det: "Sebagai key speaker, April 2025" },
  { role: "magang", val: 34, lbl: "Provinsi dipetakan untuk Proyek Strategis Nasional", det: "Kementerian Dalam Negeri, 2022" },
  { role: "magang", val: 30, suf: "+", lbl: "Rapat pemerintah pusat dan daerah dilaporkan", det: "Kementerian Dalam Negeri, 2022" }
];

(function () {
  var ROLES = { utama: "Utama", binamarga: "Bina Marga", pusdatin: "Pusdatin PU", mapid: "MAPID", magang: "Magang", semua: "Semua (" + KPI.length + ")" };
  var ROLE_NAME = { binamarga: "Project Management Officer, Ditjen Bina Marga", pusdatin: "GIS & BIM, Pusdatin Kementerian PU", mapid: "Trainer & Mentor, MAPID", magang: "Magang, Kementerian Dalam Negeri" };
  var grid = document.getElementById('kpi-grid'), tabs = document.getElementById('kpi-tabs');
  if (!grid || !tabs) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = 'utama';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n, dec) { return n.toFixed(dec || 0).replace('.', ','); }

  function card(k) {
    var bar = k.bar != null ? '<div class="bar"><i data-w="' + k.bar + '"></i></div>' : '';
    var cmp = k.cmp ? '<div class="bars-cmp">' + k.cmp.map(function (c, i) {
      return '<p><span>' + esc(c[0]) + '</span><span class="bar' + (i === 0 ? ' prev' : '') + '"><i data-w="' + c[1] + '"></i></span><b>' + fmt(c[1], 1) + '%</b></p>';
    }).join('') + '</div>' : '';
    return '<article class="kpi' + (k.wide ? ' wide' : '') + '">' +
      '<span class="kpi-val" data-val="' + k.val + '" data-dec="' + (k.dec || 0) + '" data-pre="' + esc(k.pre || '') + '" data-suf="' + esc(k.suf || '') + '">' + esc(k.pre || '') + fmt(k.val, k.dec) + esc(k.suf || '') + '</span>' +
      '<span class="kpi-lbl">' + esc(k.lbl) + '</span>' +
      '<span class="kpi-det">' + esc(k.det) + '</span>' + bar + cmp +
      '<span class="kpi-role">' + esc(ROLE_NAME[k.role] || '') + '</span>' +
      (k.work ? '<button type="button" class="kpi-link" data-work="' + esc(k.work) + '">Lihat karya terkait →</button>' : '') +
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
    grid.innerHTML = list.map(card).join('');
    if (run) requestAnimationFrame(function () { requestAnimationFrame(animate); });
  }

  tabs.innerHTML = Object.keys(ROLES).map(function (r) {
    return '<button type="button" data-role="' + r + '" aria-pressed="' + (r === active) + '">' + ROLES[r] + '</button>';
  }).join('');
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    active = b.getAttribute('data-role');
    tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    render(true);
  });

  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.kpi-link');
    if (!b) return;
    var want = b.getAttribute('data-work');
    var all = document.querySelector('#filters [data-cat="Semua"]');
    if (all && !all.classList.contains('on')) all.click();
    var hit = null;
    document.querySelectorAll('#works-grid article').forEach(function (a) {
      var h = a.querySelector('h3');
      if (!hit && h && h.textContent.indexOf(want) === 0) hit = a;
    });
    if (!hit) { location.hash = 'works'; return; }
    hit.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    hit.classList.add('sorot');
    setTimeout(function () { hit.classList.remove('sorot'); }, 2400);
  });

  render(false);
  if ('IntersectionObserver' in window && !still) {
    var seen = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { animate(); seen.disconnect(); }
    }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    seen.observe(grid);
  } else { animate(); }

  var copy = document.getElementById('salin-email');
  if (copy) copy.addEventListener('click', function () {
    var mail = copy.getAttribute('data-email');
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(function () { copy.textContent = 'Email tersalin'; setTimeout(function () { copy.textContent = 'Salin email'; }, 2000); }, function () {});
  });
  var cetak = document.getElementById('cetak');
  if (cetak) cetak.addEventListener('click', function () { window.print(); });
})();

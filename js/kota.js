/*
  KOTA KARYA: satu kota bundar berisi adegan tiap karya. Satuan meter.
  Adegan karya ada di js/petak.js, komponen di js/bangunan.js; berkas ini menyusun kota,
  menggerakkan kendaraan, menaruh penanda, dan menyediakan mode jalan kaki (Preview).
*/
(function () {
  var host = document.getElementById('city');
  if (!host || !window.THREE || !window.BANGUNAN || !window.PETAK) return;
  var T = THREE, B = window.BANGUNAN, A = window.PETAK.alat, PI = Math.PI;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R = 140, RJ = 128, RL = 117, SUNGAI = [57, 71];

  /* ---------- daftar adegan: [ikon, judul singkat, x, z, awalan judul karya, nomor adegan, daerah masuk] ---------- */
  var SEMUA = [-9, -9.5, 9, 9.5];
  var TEMPAT = [
    ['🗺️', 'Dashboard Routing & FM', 18, -44, 'Dashboard Routing', 0, [-7, -7.5, 7, 3.5]],
    ['🏆', 'GeoInnovation Award 2026', -18, -18, 'GeoInnovation', 1, [-7, -7.5, 7, 3.5]],
    ['🌿', 'ISF 2026', -18, -44, 'ISF 2026', 2, SEMUA],
    ['🥂', 'Malam Apresiasi APLUS 2024', -44, -18, 'Malam Apresiasi', 3, SEMUA],
    ['📐', 'BricsCAD Solution Event', -44, -44, 'BricsCAD', 4, [-7, -8, 7, -1]],
    ['🎤', 'Moderator Lomba BIM 2026', 18, -70, 'Moderator Lomba', 5, [-7.5, -8, 7.5, 5]],
    ['🏫', 'Gedung Kelas A: Smart Infrastructure', -70, -44, 'Smart Infrastructure', 6, [-7.5, -8, 7.5, 6], 'A'],
    ['🏫', 'Gedung Kelas B: Kebencanaan', 44, -44, 'Pemateri Kebencanaan', 7, SEMUA, 'B'],
    ['🏫', 'Gedung Kelas C: Mentor Karier BluScape', -70, 44, 'Mentor Karier', 8, [-6.5, -7.5, 6.5, 1.5], 'C'],
    ['🚗', 'Reformasi Parkir Jakarta', -18, 44, 'Jakarta Parking', 9, SEMUA],
    ['🗑️', 'Survei Sampah & Limbah B3', -70, 18, 'Survei Sampah', 10, SEMUA],
    ['🏛️', 'Kajian PSN dan Tata Ruang', 44, -18, 'Kajian Evaluasi', 11, SEMUA],
    ['🚌', 'TOD Kebon Jeruk', -18, 18, 'Redesain Kawasan', 12, SEMUA],
    ['⛰️', 'Setupatok Hills', -44, 70, 'Setupatok', 13, SEMUA],
    ['🏘️', 'Exquisite Residence', -70, -18, 'Exquisite', 14, SEMUA],
    ['🌊', 'Risiko Tsunami Sukabumi', 88, 18, 'Kajian Risiko', 15, SEMUA],
    ['🏢', 'Konsolidasi Lahan Ciroyom', -18, 70, 'Konsolidasi Lahan', 16, SEMUA],
    ['🏖️', 'Wisata Pesisir Ancol', 88, 44, 'Pariwisata Pesisir', 17, SEMUA],
    ['🚁', 'Drone & LiDAR: UNIPI dan Bendungan Ciawi', 88, -18, 'Survei & Monitoring', 18, SEMUA, '', true],
    ['📚', 'Artikel Pusdatin & Medium', 18, -96, null, 19, [-7, -7.5, 7, 2.5]],
    ['📍', 'Site Selection 15 Kota', 18, 70, 'Site Selection', 20, SEMUA],
    ['🍜', 'Analisis Lokasi F&B Bandung', 18, 44, 'Analisis Lokasi', 21, SEMUA],
    ['🏗️', 'Scan to BIM Gedung PU', 18, -18, 'Scan to BIM', 22, SEMUA],
    ['🌉', 'Monitoring Jalan & Jembatan SBSN', 44, -70, 'Monitoring Proyek', 23, SEMUA]
  ];
  var AKHIR = window.PETAK.daftar.slice();
  // Scan to BIM: gedung yang sedang dipindai laser, titik awan, dan model setengah jadi
  AKHIR[22] = function (k) {
    A.alas(k); k.at(-1.5, 0.29, -3, 0, 1, function () { B.menara(k, 11, 9, 4, 0xfbfaf4, 'surya', 'kantor'); });
    [[-7, 5], [0, 6.5], [6.5, 2], [7, -6]].forEach(function (p, i) { [0, 2.1, 4.2].forEach(function (a) { k.pipa(0x33474b, [p[0], 1.5, p[1]], [p[0] + Math.sin(a) * 0.45, 0.29, p[1] + Math.cos(a) * 0.45], 0.06); }); k.box(0xffc526, p[0], 1.5, p[1], 0.3, 0.42, 0.3); k.bola(0x18a7c9, p[0], 2.02, p[1], 0.16); if (i < 3) A.orang(k, p[0] + 0.8, p[1] + 0.3, PI); });
    for (var i = 0; i < 260; i++) k.box(i % 3 ? 0x18a7c9 : 0x7fe0f0, -7 + k.rnd() * 11.2, 0.6 + k.rnd() * 13.5, 2.1 + k.rnd() * 0.5, 0.09, 0.09, 0.09, 'e');
    A.layar(k, 4.6, 1, 7.4, 3.4, 1.9, 'peta'); A.papan(k, -5, 8, 0x1c7fa3);
  };
  // Jalan dan jembatan SBSN: ruas yang sedang diaspal, pilar jembatan, alat berat
  AKHIR[23] = function (k) {
    A.alas(k, 0xd9ccae); k.box(0x8d9793, 0, 0.29, 2.5, 18, 0.08, 5); [-6, -2, 2, 6].forEach(function (x) { k.box(0xfbfaf4, x, 0.38, 2.5, 1.6, 0.01, 0.18); });
    [-6, 0, 6].forEach(function (x) { k.box(0xd9d8cf, x, 0.29, -5, 1.6, 3.4, 1.6); k.box(0xc4c3b8, x, 3.69, -5, 2.4, 0.5, 3.2); }); k.box(0xbfc6bf, -3, 4.19, -5, 8.4, 0.45, 3.4); [-7, -5, -3, -1, 1].forEach(function (x) { k.box(0xffc526, x, 4.64, -3.35, 0.1, 0.9, 0.1); }); k.box(0xffc526, -3, 5.5, -3.35, 8.4, 0.08, 0.08); [-4.5, -1.5].forEach(function (x) { A.orang(k, x, -5, 0, 4.64); });
    k.box(0x33474b, 4.5, 0.37, 2.4, 2.6, 0.5, 1.8); k.box(0xffc526, 4.3, 0.87, 2.4, 1.8, 0.9, 1.5); k.kaca(4.3, 1.77, 2.4, 1, 0.8, 1); k.bar(0xffc526, [5.2, 1.6, 2.4], [6.6, 3, 2.4], 0.28); k.bar(0xffc526, [6.6, 3, 2.4], [7.7, 0.9, 2.4], 0.22); k.box(0x6f7a76, 7.8, 0.45, 2.4, 0.8, 0.5, 0.9);
    k.cyl(0x6f7a76, -5.4, 0.37, 2.5, 1.5, 0.2); k.arah('c', 0x5d6f73, [-5.4, 0.95, 1.6], [-5.4, 0.95, 3.4], 1.3, 1.3); k.box(0xf08a4b, -4.2, 0.8, 2.5, 1.5, 0.9, 1.4);
    [-8, -3.5, 1, 5.5].forEach(function (x) { k.cyl(0xf08a4b, x, 0.29, 6, 0.35, 0.8); k.cyl(0xfbfaf4, x, 0.6, 6, 0.37, 0.14); }); A.orang(k, -2, 2.4, PI / 2); A.orang(k, 1.4, 3.1, -PI / 2); A.papan(k, 3, 7.6, 0x2f7d4f);
  };

  function mulai() {
  var renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); }
  catch (e) { return; }
  var scene = new T.Scene(), k = new B.Kit();
  function lam(o) { return new T.MeshLambertMaterial(o || {}); }
  function datar(g) { g = g.toNonIndexed(); g.computeVertexNormals(); return g; }
  var genteng = (function () {
    var s = [[-0.5, 0], [-0.3, 0.75], [0, 1], [0.3, 0.75], [0.5, 0]], v = [], i;
    for (i = 0; i < 4; i++) { var a = s[i], b = s[i + 1]; v.push(a[0], a[1], 0.5, b[0], b[1], -0.5, a[0], a[1], -0.5, a[0], a[1], 0.5, b[0], b[1], 0.5, b[0], b[1], -0.5); }
    for (i = 0; i < 3; i++) v.push(-0.5, 0, 0.5, s[i + 2][0], s[i + 2][1], 0.5, s[i + 1][0], s[i + 1][1], 0.5);
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
  })();
  var kacaMat = lam({ transparent: true, opacity: 0.3, depthWrite: false, vertexColors: true }), lampuMat = lam({ emissive: 0x6b5a20, vertexColors: true }), warnaMat = lam({ vertexColors: true });
  var KIND = { b: [new T.BoxGeometry(1, 1, 1), 'padat'], f: [new T.BoxGeometry(1, 1, 1), 'rata'], g: [new T.BoxGeometry(1, 1, 1), 'kaca'], e: [new T.BoxGeometry(1, 1, 1), 'lampu'],
    c: [new T.CylinderGeometry(0.5, 0.5, 1, 8), 'padat'], r: [new T.CylinderGeometry(0.5, 0.5, 1, 24), 'padat'], gr: [new T.CylinderGeometry(0.5, 0.5, 1, 24), 'kaca'], n: [null, ''],
    u: [datar(new T.CylinderGeometry(0.5, 0.7, 1, 4).rotateY(PI / 4)), 'padat'], s: [new T.SphereGeometry(0.5, 7, 5), 'rata'], l: [new T.IcosahedronGeometry(0.5, 0), 'padat'], t: [genteng, 'padat'] };

  /* ---------- tanah bundar ---------- */
  function cakram(r, y, h, warna) { var m = new T.Mesh(new T.CylinderGeometry(r, r, h, 128), lam({ color: warna })); m.position.y = y - h / 2; m.receiveShadow = true; scene.add(m); return m; }
  cakram(R, 0, 1.2, 0xa6d06f); cakram(R - 0.4, -1.2, 1.4, 0x86653f); cakram(R - 0.2, -2.6, 2, 0xb99b74); cakram(R, -4.6, 1.4, 0xf1efe6); cakram(R + 1.2, -6, 1.6, 0xd9ab6c);
  function cincin(r0, r1, y, warna) { var m = new T.Mesh(new T.RingGeometry(r0, r1, 160), lam({ color: warna })); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); }
  // sungai: pita air yang dipotong lingkaran kota
  (function () {
    var s = new T.Shape(), n = 40, i, x0 = SUNGAI[0], x1 = SUNGAI[1];
    for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; s[i ? 'lineTo' : 'moveTo'](x, Math.sqrt(R * R - x * x) - 0.3); }
    for (i = n; i >= 0; i--) { x = x0 + (x1 - x0) * i / n; s.lineTo(x, -Math.sqrt(R * R - x * x) + 0.3); }
    var w = new T.Mesh(new T.ShapeGeometry(s), lam({ color: 0x52b7d3, side: T.DoubleSide })); w.rotation.x = PI / 2; w.position.y = 0.06; w.receiveShadow = true; scene.add(w);
  })();
  function panjangZ(x) { return Math.sqrt(Math.max(0, R * R - x * x)); }
  SUNGAI.forEach(function (x, i) { var h = panjangZ(SUNGAI[1]) - 2; k.box(0xb9bfb4, x + (i ? 0.4 : -0.4), 0, 0, 0.8, 0.3, h * 2); for (var z = -h; z <= h; z += 4) { if (Math.abs(z) < 9 || Math.abs(Math.abs(z) - 57) < 5 || Math.abs(Math.sqrt(x * x + z * z) - RJ) < 7) continue; k.box(0x5d6f73, x + (i ? 1 : -1), 0, z, 0.14, 1.05, 0.14); k.box(0x5d6f73, x + (i ? 1 : -1), 0.98, z + 2, 0.08, 0.08, 4); } });
  for (var kp = 0; kp < 6; kp++) k.at(SUNGAI[0] + 6 + (kp % 2) * 3, 0.1, -100 + kp * 38, PI / 2, 1, function () { B.kapal(k); });

  /* ---------- jalan: dua jalan utama, bundaran, dan jalan lingkar ---------- */
  var AB = 0x8d9793;
  cincin(RJ - 5, RJ + 5, 0.1, AB); cincin(RJ + 5, RJ + 7.6, 0.09, 0xf3eedc); cincin(RJ - 7.6, RJ - 5, 0.09, 0xf3eedc);
  for (var i = 0; i < 200; i++) { var a = i / 200 * PI * 2; k.at(Math.cos(a) * RJ, 0, Math.sin(a) * RJ, -a + PI / 2, 1, function () { k.box(0xfbfaf4, 0, 0.1, 0, 2, 0.02, 0.22); }); }
  var LJ = RJ - 5;
  k.box(AB, 0, 0, 0, LJ * 2, 0.12, 10); k.box(AB, 0, 0, 0, 10, 0.125, LJ * 2);
  for (var u = -LJ + 3; u < LJ - 2; u += 5) { if (Math.abs(u) > 12) { k.box(0xfbfaf4, u, 0.12, 0, 2.4, 0.015, 0.2); k.box(0xfbfaf4, 0, 0.126, u, 0.2, 0.015, 2.4); } }
  [-1, 1].forEach(function (s) {
    [[-LJ, -6.4], [6.4, SUNGAI[0] - 1], [SUNGAI[1] + 1, LJ]].forEach(function (g) { k.box(0xf3eedc, (g[0] + g[1]) / 2, 0, s * 6.4, g[1] - g[0], 0.16, 2.6); });
    [[-LJ, -8], [8, LJ]].forEach(function (g) { k.box(0xf3eedc, s * 6.4, 0, (g[0] + g[1]) / 2, 2.6, 0.16, g[1] - g[0]); });
    for (var z = -5; z <= 5; z += 1.6) { k.box(0xfbfaf4, s * 14, 0.125, z, 3, 0.015, 0.8); k.box(0xfbfaf4, z, 0.13, s * 14, 0.8, 0.015, 3); }
    for (var x = -112; x <= 112; x += 16) { if (Math.abs(x) < 12 || (x > SUNGAI[0] - 3 && x < SUNGAI[1] + 3)) continue; k.at(x, 0, s * 7.3, s > 0 ? PI : 0, 1, function () { B.tiangLampu(k, 0, 0, 0, 0); }); k.at(s * 7.3, 0, x, s > 0 ? -PI / 2 : PI / 2, 1, function () { B.tiangLampu(k, 0, 0, 0, 0); }); }
  });
  // bundaran dan tugu
  cakram(11, 0.16, 0.16, AB); cakram(5.5, 0.5, 0.5, 0xf3eedc); cakram(4.6, 0.62, 0.12, 0x52b7d3);
  k.cyl(0xfbfaf4, 0, 0.5, 0, 1.3, 6, 'r'); k.bola(0xffc526, 0, 7, 0, 1.8);
  // jembatan jalan kaki di atas sungai
  [-57, 57].forEach(function (z) { k.box(0xd9ab6c, 64, 0.08, z, 18, 0.14, 6); [-1, 1].forEach(function (s) { k.box(0x8a5a34, 64, 1.1, z + s * 3, 18, 0.12, 0.14); for (var x = 55; x <= 73; x += 1.5) k.box(0x8a5a34, x, 0.2, z + s * 3, 0.1, 0.95, 0.1); }); });
  // pagar jembatan jalan utama dan jalan lingkar
  [-1, 1].forEach(function (s) { k.box(0xfbfaf4, 64, 0.16, s * 7.8, 18, 0.9, 0.3); });
  // jalan setapak antarpetak
  [-57, -31, 31, 57].forEach(function (z) { var h = Math.sqrt(105 * 105 - z * z); k.box(0xf3eedc, (-h + SUNGAI[0] - 1) / 2, 0, z, SUNGAI[0] - 1 + h, 0.1, 2.4); if (h > SUNGAI[1] + 8) k.box(0xf3eedc, (SUNGAI[1] + 1 + h) / 2, 0, z, h - SUNGAI[1] - 1, 0.1, 2.4); });
  [-83, -57, -31, 31].forEach(function (x) { var h = Math.sqrt(105 * 105 - x * x); k.box(0xf3eedc, x, 0, 0, 2.4, 0.095, h * 2 - 2); });

  /* ---------- adegan tiap karya ---------- */
  var zona = [];
  TEMPAT.forEach(function (t) {
    k.at(t[2], 0, t[3], 0, 1, function () { AKHIR[t[5]](k); });
    zona.push([t[2] + t[6][0], t[3] + t[6][1], t[2] + t[6][2], t[3] + t[6][3]]);
    // huruf gedung kelas di atas atap dan di depan pintu
    if (t[7]) k.at(t[2], 0, t[3], 0, 1, function () {
      var H = { A: ['010', '101', '111', '101', '101'], B: ['110', '101', '110', '101', '110'], C: ['011', '100', '100', '100', '011'] }[t[7]];
      [[-8.2, 4.8, -7.6, 1.1], [-7.6, 0.3, 8.8, 0.42]].forEach(function (p) { k.box(0x33474b, p[0] + p[3], p[1], p[2], p[3] * 0.3, p[3] * 0.4, p[3] * 0.3); H.forEach(function (baris, j) { for (var i = 0; i < 3; i++) if (baris[i] === '1') k.box(0xe2574c, p[0] + i * p[3], p[1] + (4 - j) * p[3] + p[3] * 0.4, p[2], p[3], p[3], p[3] * 0.5); }); });
    });
  });

  /* ---------- isian kota: rumah, ruko, taman, menara ---------- */
  function terisi(x, z) { return TEMPAT.some(function (t) { return Math.abs(t[2] - x) < 18 && Math.abs(t[3] - z) < 18; }); }
  var WR = [0xfbfaf4, 0xefe9da, 0xf6e2c4, 0xdcebf0], AT = [0xe2574c, 0xf08a4b, 0x2b7a9b, 0x2f7d4f], isi = 0;
  [-96, -70, -44, -18, 18, 44, 88].forEach(function (x) {
    [-96, -70, -44, -18, 18, 44, 70, 96].forEach(function (z) {
      if (Math.hypot(Math.abs(x) + 9, Math.abs(z) + 9) > RL - 3 || terisi(x, z)) return;
      var j = isi++ % 4;
      k.at(x, 0, z, 0, 1, function () {
        if (j === 0 && Math.abs(z) > 20) { B.menara(k, 12, 11, 3 + (isi % 3), WR[isi % 4], isi % 2 ? 'hijau' : 'surya', 'kantor'); [-8, 8].forEach(function (a) { A.pohon(k, a, 7, 0.8); }); }
        else if (j === 2) { k.box(0x97c763, 0, 0, 0, 19, 0.12, 19); k.cyl(0x52b7d3, 0, 0.12, 0, 6, 0.1, 'r'); (window.AIR_PETAK = window.AIR_PETAK || []).push([x, z, 5, 5]); for (var i = 0; i < 12; i++) { var a = i / 12 * PI * 2; B.pohon(k, Math.cos(a) * 7.6, 0.1, Math.sin(a) * 7.6, 0.75); } [0, 1, 2, 3].forEach(function (q) { var a = q * PI / 2 + 0.6; B.orang(k, Math.cos(a) * 4.6, 0.12, Math.sin(a) * 4.6); }); }
        else { [-5.5, 1, 7].forEach(function (a, i) { [-5, 5].forEach(function (b, n) { A.rumah(k, a - 1, b, 4, 4.2, WR[(i + n + isi) % 4], AT[(i * 2 + n + isi) % 4]); }); }); A.pohon(k, -8.6, 0, 0.7); A.pohon(k, 8.6, 0, 0.7); }
      });
    });
  });
  // pepohonan dan rumah kecil di tepi lingkaran
  for (i = 0; i < 150; i++) { a = i / 150 * PI * 2; var rr = i % 3 ? 135.6 + k.rnd() * 2.4 : 121 + k.rnd() * 2, px = Math.cos(a) * rr, pz = Math.sin(a) * rr; if ((px > SUNGAI[0] - 3 && px < SUNGAI[1] + 3) || Math.abs(px) < 9 || Math.abs(pz) < 9) continue; B.pohon(k, px, 0, pz, 0.7 + k.rnd() * 0.5); }
  [[-96, -44], [-96, 44], [-44, -96], [-44, 96], [-70, -70], [-70, 70], [44, 70], [88, -44], [44, 44], [44, 18], [88, -70], [88, 70]].forEach(function (p, i) { if (terisi(p[0], p[1]) || Math.hypot(p[0], p[1]) > 112) return; for (var n = 0; n < 7; n++) B.pohon(k, p[0] - 6 + k.rnd() * 12, 0, p[1] - 6 + k.rnd() * 12, 0.7 + k.rnd() * 0.5); });
  // ladang surya dan kincir
  k.at(-100, 0, 20, 0, 1, function () { B.ladangSurya(k); });

  /* ---------- LRT lingkar layang dan MRT di atas jalan utama ---------- */
  var seg = 56, ls = 2 * PI * RL / seg;
  for (i = 0; i < seg; i++) { a = (i + 0.5) / seg * PI * 2; k.at(Math.cos(a) * RL, 0, Math.sin(a) * RL, -a + PI / 2, 1, function () { B.rel(k, -ls / 2 - 0.1, ls / 2 + 0.1); if (i % 2 === 0) B.pilar(k, 0); }); }
  for (var x = -104; x < 104; x += 13) B.rel(k, x, x + 13);
  for (x = -97.5; x <= 98; x += 26) B.pilar(k, x);
  // stasiun TOD di Kebon Jeruk: peron, atap, tangga turun
  [-1, 1].forEach(function (s) { k.box(0xfbfaf4, -18, 9.2, s * 5, 26, 0.5, 4); k.box(0x1c7fa3, -18, 13.6, s * 5, 27, 0.25, 4.6); for (var x = -30; x <= -6; x += 6) k.box(0xd2d8d1, x, 9.7, s * 6.8, 0.25, 3.9, 0.25); for (var n = 0; n < 24; n++) k.box(0xd9d8cf, -4 + n * 0.42, 9.2 - (n + 1) * 0.38, s * 7.6, 0.44, 0.2, 1.4); [-26, -20, -13].forEach(function (x) { B.orang(k, x, 9.7, s * 5.2); }); k.box(0x0b5e8a, -18, 12.6, s * 7.05, 9, 0.7, 0.1); });

  /* ---------- yang bergerak ---------- */
  function benda(nama, fn) { k.grup(nama); fn(); }
  var CAT = [0xe2574c, 0xfbfaf4, 0x2b7a9b, 0xffc526, 0x6b7f86, 0xf08a4b];
  benda('lrt', function () { B.kereta(k); });
  benda('mrt', function () { [-13, 0, 13].forEach(function (o) { k.box(0xfbfaf4, o, 0.9, 0, 12.6, 2.6, 2.8); k.box(0x1c5fa3, o, 1.3, 0, 12.64, 0.5, 2.84); k.box(0x24414a, o, 2.1, 0, 11.4, 0.9, 2.86); k.box(0x1c5fa3, o, 3.5, 0, 12.6, 0.25, 2.8); k.box(0x33474b, o, 0.4, 0, 9, 0.5, 2); }); });
  var bergerak = [];
  for (i = 0; i < 4; i++) benda('bus' + i, function () { B.bus(k); });
  for (i = 0; i < 14; i++) benda('mobil' + i, function () { B.mobil(k, CAT[i % 6]); });
  for (i = 0; i < 70; i++) benda('org' + i, function () { B.orang(k, 0, 0, 0, 0); });
  benda('drone', function () {
    k.box(0xfbfaf4, 0, -0.12, 0, 1.6, 0.34, 1); k.box(0x33474b, 0, 0.24, 0, 0.7, 0.14, 0.5); k.cyl(0x24414a, 0, -0.55, 0.05, 0.5, 0.4); k.cyl(0x18a7c9, 0, -0.45, 0.05, 0.54, 0.1);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { k.pipa(0x24414a, [q[0] * 0.5, 0, q[1] * 0.3], [q[0] * 1.5, 0.15, q[1] * 1.5], 0.16); k.cyl(0x24414a, q[0] * 1.5, 0, q[1] * 1.5, 0.34, 0.36); k.cyl(0xffc526, q[0] * 1.5, 0.36, q[1] * 1.5, 0.18, 0.1); });
  });

  /* ---------- peta halangan untuk jalan kaki (diambil dari komponen yang menyentuh badan) ---------- */
  var SEL = 0.25, N = Math.ceil(2 * R / SEL), halang = new Uint8Array(N * N), GEMUK = 0.24;
  function ubah(x0, z0, x1, z1, uji, nilai) {
    var i0 = Math.max(0, Math.floor((x0 + R) / SEL)), i1 = Math.min(N - 1, Math.floor((x1 + R) / SEL)), j0 = Math.max(0, Math.floor((z0 + R) / SEL)), j1 = Math.min(N - 1, Math.floor((z1 + R) / SEL));
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) { if (uji && !uji((i + 0.5) * SEL - R, (j + 0.5) * SEL - R)) continue; halang[j * N + i] = nilai; }
  }
  // air tidak bisa diinjak, jembatan membukanya kembali
  ubah(SUNGAI[0] - 0.6, -R, SUNGAI[1] + 0.6, R, null, 1);
  [[0, 7.4], [57, 2.7], [-57, 2.7]].forEach(function (p) { ubah(SUNGAI[0] - 1.6, p[0] - p[1], SUNGAI[1] + 1.6, p[0] + p[1], null, 0); });
  ubah(SUNGAI[0] - 1.6, -R, SUNGAI[1] + 1.6, R, function (x, z) { return Math.abs(Math.hypot(x, z) - RJ) < 6.5; }, 0);
  (window.AIR_PETAK || []).forEach(function (a) { ubah(a[0] - a[2] / 2, a[1] - a[3] / 2, a[0] + a[2] / 2, a[1] + a[3] / 2, null, 1); });
  ubah(-4.8, -4.8, 4.8, 4.8, null, 1);
  Object.keys(k.bag).forEach(function (id) {
    var b = k.bag[id]; if (b.g !== 'kota' || b.kind === 'n') return;
    for (var o = 0; o < b.m.length; o += 16) {
      var m = b.m, ax = m[o], ay = m[o + 1], az = m[o + 2], bx = m[o + 4], by = m[o + 5], bz = m[o + 6], cx = m[o + 8], cy = m[o + 9], cz = m[o + 10], tx = m[o + 12], ty = m[o + 13], tz = m[o + 14];
      var ey = (Math.abs(ay) + Math.abs(by) + Math.abs(cy)) / 2; if (b.kind === 't') ey = Math.abs(by);
      if (ty + ey < 0.62 || ty - ey > 1.75) continue;
      var ex = (Math.abs(ax) + Math.abs(bx) + Math.abs(cx)) / 2 + GEMUK, ez = (Math.abs(az) + Math.abs(bz) + Math.abs(cz)) / 2 + GEMUK, tegak = Math.abs(bx) + Math.abs(bz) < 0.02, uji = null;
      if (tegak) { var la = Math.hypot(ax, az), lc = Math.hypot(cx, cz); if (la > 1e-4 && lc > 1e-4) uji = (function (tx, tz, ux, uz, vx, vz, ha, hc) { return function (x, z) { var dx = x - tx, dz = z - tz; return Math.abs(dx * ux + dz * uz) <= ha && Math.abs(dx * vx + dz * vz) <= hc; }; })(tx, tz, ax / la, az / la, cx / lc, cz / lc, la / 2 + GEMUK, lc / 2 + GEMUK); }
      else if (ex * ez > 4) continue;
      ubah(tx - ex, tz - ez, tx + ex, tz + ez, uji, 1);
    }
  });
  function bisa(x, z) { if (x * x + z * z > (R - 2.4) * (R - 2.4)) return false; var i = Math.floor((x + R) / SEL), j = Math.floor((z + R) / SEL); return !halang[j * N + i]; }

  /* ---------- gabungkan komponen menjadi bongkah per petak ---------- */
  var mats = { padat: warnaMat, rata: warnaMat, kaca: kacaMat, lampu: lampuMat }, GRUP = {}, wadah = {};
  Object.keys(KIND).forEach(function (j) { var g = KIND[j][0]; if (!g) return; var d = KIND[j]; d.p = g.attributes.position.array; d.n = g.attributes.normal.array; d.i = g.index ? g.index.array : null; d.v = d.p.length / 3; d.t = g.index ? g.index.count : d.v; });
  Object.keys(k.bag).forEach(function (id) {
    var b = k.bag[id], d = KIND[b.kind]; if (!d[0]) return;
    for (var q = 0; q < b.c.length / 3; q++) {
      var petak = b.g === 'kota' ? Math.floor((b.m[q * 16 + 12] + R) / 48) + ',' + Math.floor((b.m[q * 16 + 14] + R) / 48) : '', kunci = b.g + '|' + d[1] + '|' + petak;
      var w = wadah[kunci] || (wadah[kunci] = { g: b.g, jenis: d[1], isi: [], v: 0, t: 0 }); w.isi.push(b, q); w.v += d.v; w.t += d.t;
    }
  });
  Object.keys(wadah).forEach(function (kunci) {
    var w = wadah[kunci], P = new Float32Array(w.v * 3), Nn = new Int8Array(w.v * 4), C = new Uint8Array(w.v * 4), I = new Uint32Array(w.t), v = 0, t = 0;
    for (var q = 0; q < w.isi.length; q += 2) {
      var b = w.isi[q], o = w.isi[q + 1] * 16, u3 = w.isi[q + 1] * 3, m = b.m, d = KIND[b.kind], p = d.p, n = d.n, i, s = [0, 4, 8].map(function (z) { return 1 / (m[o + z] * m[o + z] + m[o + z + 1] * m[o + z + 1] + m[o + z + 2] * m[o + z + 2] || 1); });
      for (i = 0; i < d.v; i++) {
        var x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = n[i * 3] * s[0], e = n[i * 3 + 1] * s[1], c = n[i * 3 + 2] * s[2], j = v + i;
        P[j * 3] = m[o] * x + m[o + 4] * y + m[o + 8] * z + m[o + 12]; P[j * 3 + 1] = m[o + 1] * x + m[o + 5] * y + m[o + 9] * z + m[o + 13]; P[j * 3 + 2] = m[o + 2] * x + m[o + 6] * y + m[o + 10] * z + m[o + 14];
        var nx = m[o] * a + m[o + 4] * e + m[o + 8] * c, ny = m[o + 1] * a + m[o + 5] * e + m[o + 9] * c, nz = m[o + 2] * a + m[o + 6] * e + m[o + 10] * c, l = 127 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        Nn[j * 4] = nx * l; Nn[j * 4 + 1] = ny * l; Nn[j * 4 + 2] = nz * l; C[j * 4] = b.c[u3] * 255; C[j * 4 + 1] = b.c[u3 + 1] * 255; C[j * 4 + 2] = b.c[u3 + 2] * 255; C[j * 4 + 3] = 255;
      }
      for (i = 0; i < d.t; i++) I[t + i] = v + (d.i ? d.i[i] : i);
      v += d.v; t += d.t;
    }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('normal', new T.BufferAttribute(Nn, 4, true)); geo.setAttribute('color', new T.BufferAttribute(C, 4, true)); geo.setIndex(new T.BufferAttribute(I, 1)); geo.computeBoundingSphere();
    var mesh = new T.Mesh(geo, mats[w.jenis]); mesh.castShadow = w.g === 'kota' && w.jenis === 'padat'; mesh.receiveShadow = w.jenis !== 'kaca'; if (w.jenis === 'kaca') mesh.renderOrder = 2;
    var g = GRUP[w.g]; if (!g) { g = GRUP[w.g] = new T.Group(); scene.add(g); } g.add(mesh);
  });
  wadah = null; k.bag = {};

  /* ---------- gerak kendaraan, orang, drone ---------- */
  var drone = GRUP.drone; drone.scale.setScalar(1.6);
  var kabut = new T.Mesh(new T.ConeGeometry(4, 11, 24, 1, true), new T.MeshBasicMaterial({ color: 0x18a7c9, transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false })); kabut.position.y = -5.8; drone.add(kabut);
  function lingkar(g, r, sudut, arah, y) { g.position.set(Math.cos(sudut) * r, y, Math.sin(sudut) * r); g.rotation.y = -sudut - arah * PI / 2; }
  function lurus(g, sumbu, pos, lajur, arah, y) { if (sumbu === 'x') { g.position.set(pos, y, lajur); g.rotation.y = arah > 0 ? 0 : PI; } else { g.position.set(lajur, y, pos); g.rotation.y = arah > 0 ? -PI / 2 : PI / 2; } g.scale.setScalar(Math.max(0.001, Math.min(1, (LJ - Math.abs(pos)) / 4))); }
  function putar(v, L) { return ((v % (2 * L)) + 2 * L) % (2 * L) - L; }
  var kendaraan = [], pejalan = [];
  for (i = 0; i < 4; i++) kendaraan.push({ g: GRUP['bus' + i], jenis: i < 2 ? 'x' : 'r', arah: i % 2 ? -1 : 1, v: 7, f: i * 57 + 20, r: 5.6 });
  for (i = 0; i < 14; i++) kendaraan.push({ g: GRUP['mobil' + i], jenis: ['x', 'z', 'r'][i % 3], arah: i % 2 ? -1 : 1, v: 8 + (i % 4), f: i * 37 + 3, r: 2.4 });
  for (i = 0; i < 70; i++) pejalan.push({ g: GRUP['org' + i], jenis: ['x', 'z', 'r', 'x', 'z'][i % 5], sisi: i % 2 ? -1 : 1, arah: i % 3 ? 1 : -1, v: 0.8 + (i % 5) * 0.12, f: i * 29.7 });
  var clock = 4;
  function step(dt) {
    clock += dt;
    var s = clock * 0.14; lingkar(GRUP.lrt, RL, s, 1, 9.3);
    var mx = putar(clock * 11, 120); GRUP.mrt.position.set(mx, 9.3, 0); GRUP.mrt.scale.setScalar(Math.max(0.001, Math.min(1, (90 - Math.abs(mx)) / 8 + 0.2)));
    kendaraan.forEach(function (q) {
      var p = q.f + clock * q.v;
      if (q.jenis === 'r') lingkar(q.g, RJ - q.arah * 2.4, q.arah * p / RJ, q.arah, 0.12);
      else lurus(q.g, q.jenis, putar(q.arah * p, LJ), (q.jenis === 'x' ? 1 : -1) * q.arah * 2.9, q.arah, 0.13);
    });
    pejalan.forEach(function (q, n) {
      var p = q.f + clock * q.v, y = 0.16 + Math.abs(Math.sin(p * 4)) * 0.05;
      if (q.jenis === 'r') { var an = q.arah * p / RJ; q.g.position.set(Math.cos(an) * (RJ + q.sisi * 6.3), y, Math.sin(an) * (RJ + q.sisi * 6.3)); q.g.rotation.y = -an + (q.arah > 0 ? 0 : PI); }
      else { var w = putar(q.arah * p, 110), x = q.jenis === 'x' ? w : q.sisi * 6.6, z = q.jenis === 'x' ? q.sisi * 6.6 : w; if (q.jenis === 'x' && x > SUNGAI[0] - 2 && x < SUNGAI[1] + 2) y = -30; q.g.position.set(x, y, z); q.g.rotation.y = q.jenis === 'x' ? q.arah * PI / 2 : (q.arah > 0 ? 0 : PI); }
    });
    drone.position.set(88 + Math.sin(clock * 0.35) * 11, 17 + Math.sin(clock * 1.6) * 0.5, -18 + Math.cos(clock * 0.35) * 9);
    drone.rotation.y = clock * 0.35;
  }

  /* ---------- cahaya ---------- */
  var sky = new T.HemisphereLight(0xffffff, 0xcfe3b4, 0.74), sun = new T.DirectionalLight(0xfff4d8, 0.52);
  sun.position.set(-80, 170, 110); sun.castShadow = true; scene.add(sky, sun, sun.target);
  var u4 = Math.min(4096, renderer.capabilities.maxTextureSize); sun.shadow.mapSize.set(u4, u4);
  var sc = sun.shadow.camera; sc.left = sc.bottom = -R - 4; sc.right = sc.top = R + 4; sc.near = 40; sc.far = 420; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.06;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;

  /* ---------- kamera atas, penanda, dan bubble ---------- */
  var cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1500), mata = new T.PerspectiveCamera(70, 1, 0.2, 700);
  var UTUH = { x: 0, y: 0, z: 0, half: 154, tall: 100 }, view = { x: 0, y: 0, z: 0, half: 154, tall: 100 }, tuju = UTUH, turn = 0, W = 1, H = 1, pilih = -1, jalan = false, zoom = 1;
  var canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true'); host.insertBefore(canvas, host.firstChild);
  function el(tag, cls, teks, induk) { var e = document.createElement(tag); if (cls) e.className = cls; if (teks) e.textContent = teks; if (induk) induk.appendChild(e); return e; }
  var karya = typeof WORKS !== 'undefined' ? WORKS : window.WORKS || [];
  function cari(t) { return t[4] ? karya.filter(function (w) { return w.title.indexOf(t[4]) === 0; })[0] : null; }
  function tautan(t) { var w = cari(t); return w ? 'works.html?karya=' + encodeURIComponent(w.title) : 'works.html?tab=publikasi'; }
  var tanda = TEMPAT.map(function (t, i) {
    var b = el('button', 'tanda', '', host); b.type = 'button'; b.setAttribute('aria-label', t[1]); b.dataset.i = i;
    var s = el('span', 'tanda-ikon', t[0], b); s.setAttribute('aria-hidden', 'true'); if (t[7]) el('i', '', t[7], s);
    el('em', '', t[1], b);
    b.addEventListener('click', function () { if (jalan) tawar(i); else buka(i); });
    return { el: b, p: new T.Vector3(t[2], t[8] ? 17 : 7, t[3]), v: new T.Vector3() };
  });

  var bubble = document.getElementById('bubble'), bGambar = bubble.querySelector('.bubble-gambar'), bJudul = bubble.querySelector('h2'), bKet = bubble.querySelector('.bubble-ket'), bTaut = bubble.querySelector('a'), putaran = null;
  function buka(i) {
    var t = TEMPAT[i], w = cari(t); pilih = i;
    bJudul.textContent = t[1];
    bKet.textContent = w ? w.summary : 'Perpustakaan berisi 10 artikel yang saya kerjakan di Pusdatin, ditambah tulisan di Medium.';
    bTaut.href = tautan(t);
    var foto = w ? (w.photos && w.photos.length ? w.photos.map(function (f) { return f[0]; }) : [w.image]) : ['assets/foto/bim-1.jpg'];
    if (w && foto.indexOf(w.image) < 0) foto.unshift(w.image);
    bGambar.textContent = ''; var img = foto.map(function (src, n) { var m = el('img', n ? '' : 'tampil', '', bGambar); m.alt = ''; if (n < 2) m.src = src; else m.dataset.src = src; return m; });
    clearInterval(putaran); var n = 0;
    if (img.length > 1) putaran = setInterval(function () { img[n].classList.remove('tampil'); n = (n + 1) % img.length; [n, (n + 1) % img.length].forEach(function (q) { if (img[q].dataset.src) { img[q].src = img[q].dataset.src; delete img[q].dataset.src; } }); img[n].classList.add('tampil'); }, 2200);
    bubble.hidden = false; host.classList.add('buka'); tuju = { x: t[2], y: 3, z: t[3], half: 30, tall: 21 }; zoom = 1;
    bubble.querySelector('.bubble-x').focus({ preventScroll: true });
    if (innerWidth <= 860) host.scrollIntoView({ block: 'start' });
    lanjut();
  }
  function tutup() { var i = pilih; pilih = -1; clearInterval(putaran); bubble.hidden = true; host.classList.remove('buka'); tuju = UTUH; zoom = 1; if (i >= 0) tanda[i].el.focus({ preventScroll: true }); lanjut(); }
  bubble.querySelector('.bubble-x').addEventListener('click', tutup);

  function gambar() {
    var c;
    if (jalan) { c = mata; mata.position.set(diri.x, 1.95, diri.z); mata.rotation.set(diri.dongak, diri.arah, 0, 'YXZ'); }
    else {
      var a = PI / 4 + turn, j = 600; c = cam;
      cam.position.set(view.x + Math.sin(a) * j, view.y + j * 0.72, view.z + Math.cos(a) * j); cam.lookAt(view.x, view.y, view.z);
      var hw = Math.max(view.half, view.tall * W / H) / zoom, hh = hw * H / W, g = pilih >= 0 && W > 700 ? hw * 0.28 : 0;
      cam.left = -hw + g; cam.right = hw + g; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix();
    }
    c.updateMatrixWorld(); renderer.render(scene, c);
    tanda.forEach(function (q, i) {
      if (i === 18) { q.p.copy(drone.position); q.p.y += 1.5; }
      var tampil = true;
      if (jalan) { var d = Math.hypot(q.p.x - diri.x, q.p.z - diri.z); q.v.copy(q.p).applyMatrix4(mata.matrixWorldInverse); tampil = d < 55 && q.v.z < -3; }
      else tampil = pilih < 0;
      q.v.copy(q.p).project(c); var x = (q.v.x + 1) / 2 * W, y = (1 - q.v.y) / 2 * H;
      if (x < -20 || x > W + 20 || y < -20 || y > H + 20) tampil = false;
      q.el.style.display = tampil ? '' : 'none'; if (tampil) q.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    });
  }
  function ukur() { W = host.clientWidth || 1; H = host.clientHeight || 1; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, jalan ? 1.5 : 2)); renderer.setSize(W, H, false); mata.aspect = W / H; mata.updateProjectionMatrix(); gambar(); }

  /* ---------- mode jalan kaki ---------- */
  var diri = { x: 5.4, z: 40, arah: 0, dongak: 0 }, tekan = {}, hud = document.getElementById('jalan-hud'), ajak = document.getElementById('jalan-ajak'), dalam = -1;
  function tawar(i) {
    var t = TEMPAT[i]; ajak.querySelector('h3').textContent = t[1]; ajak.querySelector('a').href = tautan(t); ajak.hidden = false; tekan = {};
  }
  function masukZona() {
    var n = -1; for (var i = 0; i < zona.length; i++) { var z = zona[i]; if (diri.x > z[0] && diri.x < z[2] && diri.z > z[1] && diri.z < z[3]) { n = i; break; } }
    if (n !== dalam) { dalam = n; if (n >= 0) tawar(n); else ajak.hidden = true; }
  }
  function langkah(dt) {
    var maju = (tekan.maju ? 1 : 0) - (tekan.mundur ? 1 : 0), geser = (tekan.kanan ? 1 : 0) - (tekan.kiri ? 1 : 0);
    diri.arah += ((tekan.putarKiri ? 1 : 0) - (tekan.putarKanan ? 1 : 0)) * dt * 1.9;
    if (!ajak.hidden || (!maju && !geser)) return;
    var v = (tekan.lari ? 11 : 6) * dt / Math.hypot(maju || 0, geser || 0), s = Math.sin(diri.arah), c = Math.cos(diri.arah), dx = (-s * maju + c * geser) * v, dz = (-c * maju - s * geser) * v, n = Math.ceil(Math.hypot(dx, dz) / 0.15);
    for (var i = 0; i < n; i++) { if (bisa(diri.x + dx / n, diri.z)) diri.x += dx / n; if (bisa(diri.x, diri.z + dz / n)) diri.z += dz / n; }
    // kendaraan yang lewat mendorong, tidak bisa ditembus
    kendaraan.forEach(function (q) { var ax = diri.x - q.g.position.x, az = diri.z - q.g.position.z, d = Math.hypot(ax, az); if (d < q.r && d > 0.01) { var nx = q.g.position.x + ax / d * q.r, nz = q.g.position.z + az / d * q.r; if (bisa(nx, nz)) { diri.x = nx; diri.z = nz; } } });
    // orang lewat juga tidak bisa ditembus
    pejalan.forEach(function (q) { var ax = diri.x - q.g.position.x, az = diri.z - q.g.position.z, d = Math.hypot(ax, az); if (q.g.position.y > -1 && d < 0.9 && d > 0.01) { var nx = q.g.position.x + ax / d * 0.9, nz = q.g.position.z + az / d * 0.9; if (bisa(nx, nz)) { diri.x = nx; diri.z = nz; } } });
    masukZona();
  }
  var TOMBOL = { w: 'maju', arrowup: 'maju', s: 'mundur', arrowdown: 'mundur', a: 'kiri', d: 'kanan', arrowleft: 'putarKiri', arrowright: 'putarKanan', q: 'putarKiri', e: 'putarKanan', shift: 'lari' };
  function tombol(ev, v) { if (!jalan) return; var n = TOMBOL[ev.key.toLowerCase()]; if (n) { tekan[n] = v; ev.preventDefault(); } if (v && ev.key === 'Escape') { if (!ajak.hidden) ajak.hidden = true; else keluar(); } }
  document.addEventListener('keydown', function (ev) { tombol(ev, true); if (!jalan && ev.key === 'Escape' && pilih >= 0) tutup(); });
  document.addEventListener('keyup', function (ev) { tombol(ev, false); });
  addEventListener('blur', function () { tekan = {}; });
  hud.querySelectorAll('[data-arah]').forEach(function (b) {
    var n = b.dataset.arah;
    b.addEventListener('pointerdown', function (ev) { ev.preventDefault(); b.setPointerCapture(ev.pointerId); tekan[n] = true; });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (e) { b.addEventListener(e, function () { tekan[n] = false; }); });
    b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  });
  var mulaiBtn = document.getElementById('mulai-jalan');
  function masuk() {
    if (pilih >= 0) tutup(); jalan = true; dalam = -1; diri.x = 5.4; diri.z = 40; diri.arah = 0; diri.dongak = 0; tekan = {};
    host.classList.add('jalan'); document.body.classList.add('sedang-jalan'); hud.hidden = false; ajak.hidden = true;
    scene.background = new T.Color(0xcfeaf5); scene.fog = new T.Fog(0xcfeaf5, 90, 330); ukur(); lanjut(); hud.querySelector('.jalan-keluar').focus({ preventScroll: true });
  }
  function keluar() { jalan = false; tekan = {}; host.classList.remove('jalan'); document.body.classList.remove('sedang-jalan'); hud.hidden = true; ajak.hidden = true; scene.background = null; scene.fog = null; ukur(); lanjut(); mulaiBtn.focus({ preventScroll: true }); }
  mulaiBtn.hidden = false; mulaiBtn.addEventListener('click', masuk);
  hud.querySelector('.jalan-keluar').addEventListener('click', keluar);
  ajak.querySelector('button').addEventListener('click', function () { ajak.hidden = true; });

  var seret = null;
  canvas.addEventListener('pointerdown', function (ev) { seret = { x: ev.clientX, y: ev.clientY, t: turn, a: diri.arah, d: diri.dongak }; canvas.setPointerCapture(ev.pointerId); lanjut(); });
  canvas.addEventListener('pointermove', function (ev) {
    if (!seret) return;
    if (jalan) { diri.arah = seret.a + (ev.clientX - seret.x) * 0.005; diri.dongak = Math.max(-0.7, Math.min(0.9, seret.d + (ev.clientY - seret.y) * 0.004)); }
    else turn = seret.t - (ev.clientX - seret.x) * 0.006;
    if (!on) gambar();
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { canvas.addEventListener(n, function () { seret = null; }); });
  host.querySelectorAll('[data-kali]').forEach(function (b) { b.addEventListener('click', function () { zoom = Math.max(1, Math.min(4, zoom * +b.dataset.kali)); if (!on) gambar(); }); });

  var on = false, last = 0, seen = true;
  function dekati(dt) { var s = still ? 1 : 1 - Math.pow(0.02, dt); ['x', 'y', 'z', 'half', 'tall'].forEach(function (n) { view[n] += (tuju[n] - view[n]) * s; }); }
  function loop(now) {
    if (!on) return;
    var dt = Math.min(0.08, (now - last) / 1000 || 0); last = now;
    if (!still) step(dt); if (jalan) langkah(dt); else dekati(dt); gambar();
    if (still && !jalan && !seret) { view.x = tuju.x; view.y = tuju.y; view.z = tuju.z; view.half = tuju.half; view.tall = tuju.tall; gambar(); on = false; return; }
    requestAnimationFrame(loop);
  }
  function lanjut() { if (!on && !document.hidden && (seen || jalan)) { on = true; last = performance.now(); requestAnimationFrame(loop); } }
  step(0); host.classList.add('live'); ukur();
  new ResizeObserver(ukur).observe(host);
  new IntersectionObserver(function (q) { seen = q[0].isIntersecting; if (seen) lanjut(); else if (!jalan) on = false; }).observe(host);
  document.addEventListener('visibilitychange', function () { if (document.hidden) on = false; else lanjut(); });
  lanjut();
  window.KOTA = { tempat: TEMPAT, zona: zona, bisa: bisa, diri: diri, langkah: langkah, masuk: masuk, keluar: keluar, gambar: gambar, renderer: renderer };
  }
  setTimeout(mulai, 60);
})();

/*
  ADEGAN KARYA (LOD 4 dan LOD 400)
  Satu petak untuk tiap karya, di sebelah selatan kota. Satuan komponen dalam meter, petak kira-kira 18 x 19 m.
  Lapis 0 tapak, 1 isi, 2 dinding dan rangka, 3 atap: dipakai saat petak diurai.
*/
(function () {
  var PI = Math.PI, B = window.BANGUNAN;
  if (!B) return;
  var P = 0xfbfaf4, H = 0xefe9da, KY = 0xd9ab6c, JT = 0x8a5a34, BT = 0xd9d8cf, BJ = 0x9fb0b3, GL = 0x33474b, KN = 0xffc526, BR = 0x1c7fa3, MR = 0xe2574c, OR = 0xf08a4b, HJ = 0x2f7d4f, RM = 0xa6d06f, TN = 0xb99b74, AIR = 0x52b7d3, PS = 0xf3eedc, AS = 0x8d9793, UG = 0x6b5b95, PASIR = 0xe9d39a;

  function alas(k, c) {
    k.lapis(0); k.box(BT, 0, 0, 0, 18.6, 0.18, 19.6); k.box(c || PS, 0, 0.18, 0, 18, 0.1, 19);
    for (var x = -9; x <= 9; x += 1.5) k.box(0xe2dccb, x, 0.28, 0, 0.05, 0.01, 19);
  }
  function orang(k, x, z, ry, y, duduk) { B.orang(k, x, y === undefined ? 0.29 : y, z, ry, duduk); }
  function pohon(k, x, z, s) { B.pohon(k, x, 0.25, z, s || 0.7); }
  function kursi(k, x, z, c, isi, y) {
    y = y === undefined ? 0.29 : y;
    k.box(c || BR, x, y + 0.42, z, 0.5, 0.08, 0.5); k.box(c || BR, x, y + 0.5, z + 0.23, 0.5, 0.5, 0.06);
    [-0.2, 0.2].forEach(function (a) { [-0.2, 0.2].forEach(function (b) { k.box(GL, x + a, y, z + b, 0.05, 0.42, 0.05); }); });
    if (isi) orang(k, x, z, PI, y, true);
  }
  function meja(k, x, z, w, d, c, y) {
    y = y === undefined ? 0.29 : y; k.box(c || KY, x, y + 0.72, z, w, 0.07, d);
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { k.box(GL, x + a * (w / 2 - 0.08), y, z + b * (d / 2 - 0.08), 0.07, 0.72, 0.07); }); });
    k.box(GL, x, y + 0.79, z, 0.5, 0.03, 0.34); k.box(BR, x, y + 0.82, z - 0.18, 0.5, 0.3, 0.03);
  }
  // layar besar: rangka, panel, dan isi berupa batang, peta, atau judul
  function layar(k, x, y, z, w, h, isi) {
    k.box(GL, x, y, z, w + 0.3, h + 0.3, 0.14); k.box(P, x, y + 0.15, z + 0.09, w, h, 0.03);
    if (isi === 'grafik') [0.35, 0.6, 0.45, 0.8, 0.7].forEach(function (t, i) { k.box(i % 2 ? BR : OR, x - w * 0.32 + i * w * 0.16, y + 0.3, z + 0.12, w * 0.1, h * t * 0.8, 0.02); });
    else if (isi === 'peta') { for (var i = 0; i < 6; i++) for (var j = 0; j < 4; j++) k.box([RM, 0x8cc455, AIR, KN, RM, OR][(i * 3 + j * 5) % 6], x - w * 0.4 + i * w * 0.16, y + 0.3 + j * h * 0.2, z + 0.12, w * 0.15, h * 0.18, 0.02); }
    else { k.box(HJ, x, y + h * 0.62, z + 0.12, w * 0.7, h * 0.16, 0.02); k.box(GL, x, y + h * 0.38, z + 0.12, w * 0.55, h * 0.07, 0.02); k.box(GL, x, y + h * 0.22, z + 0.12, w * 0.4, h * 0.07, 0.02); }
  }
  // ruang terbuka: kolom, dinding belakang dan kiri, jendela, balok atap (sisi depan dan kanan terbuka)
  function ruang(k, w, d, t, z0, c) {
    z0 = z0 || 0; var x0 = -w / 2, x1 = w / 2, za = z0 - d / 2, zb = z0 + d / 2;
    k.lapis(0); k.box(H, 0, 0.29, z0, w, 0.08, d); for (var i = 0.6; i < w; i += 0.6) k.box(0xded5bd, x0 + i, 0.37, z0, 0.02, 0.005, d);
    k.lapis(2);
    [[x0, za], [0, za], [x1, za], [x0, zb], [x1, zb], [x0, z0]].forEach(function (p) { k.box(BJ, p[0], 0.37, p[1], 0.24, t, 0.24); k.box(GL, p[0], 0.37, p[1], 0.44, 0.04, 0.44); });
    k.box(c || H, 0, 0.37, za - 0.06, w, 1.1, 0.14); k.box(c || H, 0, t - 0.4, za - 0.06, w, 0.77, 0.14); k.box(c || H, x0 - 0.06, 0.37, z0, 0.14, 1.1, d); k.box(c || H, x0 - 0.06, t - 0.4, z0, 0.14, 0.77, d);
    for (var u = x0; u <= x1 + 0.01; u += w / 6) { k.box(GL, u, 1.47, za - 0.06, 0.08, t - 1.87, 0.1); if (u < x1 - 0.1) k.kaca(u + w / 12, 1.47, za - 0.06, w / 6 - 0.1, t - 1.87, 0.04); }
    for (var v = za; v <= zb + 0.01; v += d / 4) { k.box(GL, x0 - 0.06, 1.47, v, 0.1, t - 1.87, 0.08); if (v < zb - 0.1) k.kaca(x0 - 0.06, 1.47, v + d / 8, 0.04, t - 1.87, d / 4 - 0.1); }
    var pintu = 2.8, sisi = (w - pintu) / 2;
    [-1, 1].forEach(function (s) { var cx = s * (pintu / 2 + sisi / 2); k.box(c || H, cx, 0.37, zb + 0.06, sisi, 0.35, 0.14); k.kaca(cx, 0.72, zb + 0.06, sisi - 0.1, 1.9, 0.05); k.box(GL, cx, 2.62, zb + 0.06, sisi, 0.1, 0.12);
      for (var u = 0; u <= sisi + 0.01; u += sisi / Math.max(1, Math.round(sisi / 2))) k.box(GL, s * (pintu / 2 + u), 0.37, zb + 0.06, 0.08, 2.35, 0.1);
      k.box(BR, s * (pintu / 2 + 0.66), 0.37, zb + 0.17, 1.3, 2.2, 0.06); });
    k.box(GL, 0, 2.62, zb + 0.06, pintu + 0.2, 0.14, 0.16); k.box(BR, 0, 2.8, zb + 0.08, 1.8, 0.4, 0.08);
    k.box(c || H, x1 + 0.06, 0.37, z0, 0.14, 0.35, d); k.kaca(x1 + 0.06, 0.72, z0, 0.05, 1.9, d); for (var rz = za; rz <= zb + 0.01; rz += d / 5) k.box(GL, x1 + 0.06, 0.37, rz, 0.1, 2.35, 0.08); k.box(GL, x1 + 0.06, 2.62, z0, 0.12, 0.1, d);
    k.lapis(3);
    [za, zb].forEach(function (z) { k.baja(BJ, [x0, t + 0.5, z], [x1, t + 0.5, z], 0.26, 0.16); });
    for (var q = x0; q <= x1 + 0.01; q += w / 4) { k.baja(BJ, [q, t + 0.5, za], [q, t + 0.5, zb], 0.22, 0.14); k.box(GL, q, t + 0.3, za, 0.34, 0.08, 0.34); }
    k.box(c || H, 0, t + 0.66, za + d * 0.14, w + 0.4, 0.12, d * 0.28 + 0.4);
    for (var s = x0 + 0.8; s < x1 - 0.5; s += 1.4) k.box(0x22507e, s, t + 0.8, za + d * 0.14, 1.2, 0.05, d * 0.24);
    k.lapis(1);
  }
  function penonton(k, x0, z0, nx, nz, dx, dz, peluang, y) {
    for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) kursi(k, x0 + i * dx, z0 + j * dz, (i + j) % 3 ? BR : OR, k.rnd() < (peluang === undefined ? 0.7 : peluang), y);
  }
  function podium(k, x, z, y) { y = y === undefined ? 0.29 : y; k.box(JT, x, y, z, 0.8, 1.1, 0.5); k.box(KY, x, y + 1.1, z, 0.95, 0.08, 0.65); k.pipa(GL, [x, y + 1.18, z], [x, y + 1.45, z + 0.15], 0.04); k.bola(GL, x, y + 1.47, z + 0.16, 0.09); }
  function panggung(k, w, z, d) { k.box(JT, 0, 0.37, z, w, 0.5, d); k.box(KY, 0, 0.87, z, w, 0.06, d); [0, 1].forEach(function (i) { k.box(KY, -w / 2 + 1.2, 0.37, z + d / 2 + 0.2 + i * 0.3, 1.6, 0.34 - i * 0.17, 0.3); }); }
  function rumah(k, x, z, w, d, dinding, atap, y) {
    y = y === undefined ? 0.29 : y; k.box(BT, x, y, z, w + 0.2, 0.15, d + 0.2); k.box(dinding, x, y + 0.15, z, w, 1.6, d);
    k.box(JT, x - w * 0.22, y + 0.15, z + d / 2 + 0.02, 0.55, 1.1, 0.04); k.kaca(x + w * 0.22, y + 0.65, z + d / 2 + 0.03, 0.7, 0.55, 0.04); k.kaca(x + w / 2 + 0.03, y + 0.65, z, 0.04, 0.55, 0.8);
    var t = w / 2 + 0.25, n = Math.hypot(t, 0.9), a = 0.9 / n, b = t / n;
    [-1, 1].forEach(function (s) { k.sumbu('b', atap, [b, -s * a, 0], [s * a, b, 0], [0, 0, 1], [x + s * t / 2, y + 2.2, z], n, 0.1, d + 0.4); for (var r = 0; r < 5; r++) k.pipa(GL, [x + s * t * r / 5, y + 2.72 - 0.9 * r / 5, z - d / 2 - 0.2], [x + s * t * r / 5, y + 2.72 - 0.9 * r / 5, z + d / 2 + 0.2], 0.04); });
    k.box(atap, x, y + 2.62, z, 0.18, 0.12, d + 0.45);
  }
  function papan(k, x, z, c) { k.box(GL, x - 0.6, 0.29, z, 0.08, 1.1, 0.08); k.box(GL, x + 0.6, 0.29, z, 0.08, 1.1, 0.08); k.box(c || BR, x, 1.3, z, 1.7, 0.9, 0.1); k.box(P, x, 1.65, z + 0.06, 1.3, 0.14, 0.01); k.box(P, x, 1.45, z + 0.06, 1, 0.08, 0.01); }
  function air(k, x, z, w, d, y) { var m = k.m; (window.AIR_PETAK = window.AIR_PETAK || []).push([m[0] * x + m[2] * z + m[3], m[8] * x + m[10] * z + m[11], Math.abs(m[0] * w) + Math.abs(m[2] * d), Math.abs(m[8] * w) + Math.abs(m[10] * d)]); k.box(AIR, x, y || 0.3, z, w, 0.05, d); for (var i = 0; i < 9; i++) k.box(0xd6f1f7, x + (k.rnd() - 0.5) * (w - 1), (y || 0.3) + 0.05, z + (k.rnd() - 0.5) * (d - 0.6), 0.7, 0.008, 0.05); }

  var PETAK = [
    // 0: dashboard routing dan facility management
    function (k) { alas(k); ruang(k, 14, 11, 4.2, -2); layar(k, 0, 1.6, -7.2, 6.5, 2.4, 'peta'); layar(k, -5, 1.6, -7.2, 2.4, 1.8, 'grafik'); layar(k, 5, 1.6, -7.2, 2.4, 1.8, 'grafik');
      [-3.6, 0, 3.6].forEach(function (x) { [-3.4, -0.4].forEach(function (z) { meja(k, x, z, 2, 0.9, P, 0.37); kursi(k, x, z + 0.8, GL, k.rnd() < 0.8, 0.37); }); });
      k.box(GL, 6, 0.37, 1.8, 1, 2.2, 0.8); for (var i = 0; i < 7; i++) k.box(i % 2 ? 0x3fb56a : AIR, 5.5, 0.6 + i * 0.27, 2.21, 0.06, 0.08, 0.02);
      k.lapis(0); k.box(BR, -4, 0.29, 6.5, 8, 0.02, 0.3); k.box(BR, 0, 0.29, 5, 0.3, 0.02, 3.3); k.bola(MR, 0, 1.2, 3.5, 0.6); k.pipa(MR, [0, 0.3, 3.5], [0, 1, 3.5], 0.12); orang(k, -3, 6.5, PI / 2); pohon(k, 7, 7.5); },
    // 1: GeoInnovation Award
    function (k) { alas(k, H); ruang(k, 14, 11, 4.6, -2); panggung(k, 9, -5.4, 3.4); layar(k, 0, 1.7, -7.25, 7, 2.6, 'peta'); podium(k, -3, -4.8, 0.93); orang(k, -3, -5.4, 0, 0.93);
      k.cyl(GL, 2.6, 0.93, -5, 0.8, 0.2); k.cyl(KN, 2.6, 1.13, -5, 0.14, 0.7); k.bola(KN, 2.6, 2.15, -5, 0.75); k.arah('r', KN, [2.6, 2.1, -5], [2.6, 2.2, -5], 1.1, 1.1); [0.5, 1.6].forEach(function (x) { orang(k, x, -5.1, 0, 0.93); });
      penonton(k, -5, -1.8, 9, 3, 1.25, 1.3); pohon(k, -7, 7); pohon(k, 7, 7); papan(k, 0, 6.8, HJ); },
    // 2: ISF 2026 forum keberlanjutan
    function (k) { alas(k, 0xe5f0d8); k.lapis(2); for (var i = 0; i < 9; i++) { var a = i / 8 * PI, b = (i + 1) / 8 * PI; [-6, -2, 2].forEach(function (z) { if (i < 8) k.pipa(BJ, [-7 * Math.cos(a), 0.3 + 5.5 * Math.sin(a), z], [-7 * Math.cos(b), 0.3 + 5.5 * Math.sin(b), z], 0.18); }); k.pipa(BJ, [-7 * Math.cos(a), 0.3 + 5.5 * Math.sin(a), -6], [-7 * Math.cos(a), 0.3 + 5.5 * Math.sin(a), 2], 0.09); }
      k.lapis(1); layar(k, 0, 1.2, -6, 6, 2.4, 'judul'); panggung(k, 7, -4.6, 2); [-2, -0.7, 0.7, 2].forEach(function (x) { kursi(k, x, -4.6, OR, true, 0.93); }); penonton(k, -4.4, -1.6, 8, 3, 1.25, 1.2);
      k.lapis(0); air(k, 0, 6, 15, 2.6, 0.3); k.box(BT, 0, 0.3, 4.5, 15, 0.7, 0.5); [-6, -3, 0, 3, 6].forEach(function (x) { pohon(k, x, 8.6, 0.42); });
      k.lapis(1); [-7.8, 7.8].forEach(function (x) { k.cyl(P, x, 0.3, 2, 0.2, 4); for (var j = 0; j < 3; j++) { var t = j * 2.09; k.pipa(P, [x, 4.3, 2.15], [x + Math.sin(t) * 1.7, 4.3 + Math.cos(t) * 1.7, 2.15], 0.12); } }); },
    // 3: malam apresiasi APLUS
    function (k) { alas(k, 0x3c4a63); k.lapis(1); panggung(k, 10, -6.5, 3); layar(k, 0, 1.4, -8.2, 7, 2.6, 'judul'); [-1.4, 0, 1.4].forEach(function (x) { orang(k, x, -6.4, 0, 0.93); });
      [[-5, -2], [0, -1.5], [5, -2], [-3, 2.8], [3, 2.8]].forEach(function (p) { k.cyl(P, p[0], 1, p[1], 2, 0.1, 'r'); k.cyl(GL, p[0], 0.29, p[1], 0.2, 0.72); k.cyl(KN, p[0], 1.1, p[1], 0.3, 0.2, 'e'); for (var i = 0; i < 5; i++) { var a = i * 1.256; kursi(k, p[0] + Math.sin(a) * 1.5, p[1] + Math.cos(a) * 1.5, UG, k.rnd() < 0.7); } });
      k.box(MR, 0, 0.29, 5.5, 2.4, 0.02, 7); [-8, 8].forEach(function (x) { [-7, 0, 7].forEach(function (z) { k.cyl(GL, x, 0.29, z, 0.12, 3); k.bola(0xfff3c4, x, 3.4, z, 0.45, 0.45, 0.45, 's'); k.box(0xfff3c4, x, 3.35, z, 0.3, 0.3, 0.3, 'e'); }); }); },
    // 4: BricsCAD: studio CAD dan permukaan TIN
    function (k) { alas(k); ruang(k, 14, 7, 3.8, -4.5); layar(k, -2.5, 1.5, -7.7, 4.5, 2, 'peta'); layar(k, 3.5, 1.5, -7.7, 3.5, 2, 'grafik'); [-4, -0.5, 3].forEach(function (x) { meja(k, x, -3.6, 2.2, 1, P, 0.37); kursi(k, x, -2.6, BR, true, 0.37); });
      k.lapis(1); var h = function (i, j) { return 0.5 + 1.3 * Math.max(0, Math.sin(i * 0.7) * Math.cos(j * 0.8)) + (i + j) * 0.06; }, X = function (i) { return -6 + i * 2; }, Z = function (j) { return 1.5 + j * 1.7; };
      for (var i = 0; i < 7; i++) for (var j = 0; j < 5; j++) { k.box(TN, X(i), 0.29, Z(j), 1.9, h(i, j) - 0.3, 1.6); k.box(RM, X(i), h(i, j) - 0.01, Z(j), 1.9, 0.05, 1.6); k.bola(MR, X(i), h(i, j) + 0.1, Z(j), 0.18); if (i < 6) k.pipa(GL, [X(i), h(i, j) + 0.1, Z(j)], [X(i + 1), h(i + 1, j) + 0.1, Z(j)], 0.05); if (j < 4) k.pipa(GL, [X(i), h(i, j) + 0.1, Z(j)], [X(i), h(i, j + 1) + 0.1, Z(j + 1)], 0.05); if (i < 6 && j < 4) k.pipa(GL, [X(i), h(i, j) + 0.1, Z(j)], [X(i + 1), h(i + 1, j + 1) + 0.1, Z(j + 1)], 0.04); }
      orang(k, 7.6, 3); orang(k, 7.6, 5.5); },
    // 5: moderator lomba BIM
    function (k) { alas(k, H); ruang(k, 15, 13, 4.8, -1.5); panggung(k, 11, -5.8, 3.8); layar(k, 0, 1.8, -8.1, 6, 2.8, 'judul'); podium(k, -4.4, -5, 0.93); orang(k, -4.4, -5.6, 0, 0.93);
      k.box(BR, 3.6, 0.93, -4.8, 2.6, 0.9, 0.8); [2.8, 3.6, 4.4].forEach(function (x) { orang(k, x, -5.5, 0, 0.93, true); });
      [[0, BR], [1, OR], [2, HJ]].forEach(function (q) { var x = -1.6 + q[0] * 1.3; k.box(q[1], x, 0.93, -6.3, 0.8, 0.6 + (2 - q[0]) * 0.3, 0.5); });
      penonton(k, -5.6, -1.6, 10, 4, 1.25, 1.25); papan(k, -5, 7.5, KN); papan(k, 5, 7.5, KN); },
    // 6: kelas smart infrastructure, 30 peserta
    function (k) { alas(k); ruang(k, 15, 14, 4, -1); layar(k, -2, 1.5, -8.1, 5.5, 2.2, 'peta'); layar(k, 4.6, 1.5, -8.1, 3, 2.2, 'grafik'); podium(k, -5.8, -6.6, 0.37); orang(k, -5.8, -7.2, 0, 0.37);
      for (var i = 0; i < 6; i++) for (var j = 0; j < 5; j++) { var x = -5.6 + i * 2.25, z = -4.6 + j * 2; k.box(KY, x, 1.05, z - 0.45, 1.3, 0.06, 0.55); k.box(GL, x, 0.37, z - 0.45, 0.08, 0.68, 0.4); k.box(BR, x, 1.11, z - 0.55, 0.45, 0.28, 0.03); kursi(k, x, z + 0.2, BR, true, 0.37); }
      pohon(k, 8, 8, 0.5); },
    // 7: posko kebencanaan, 10 peserta, titik dan rute evakuasi
    function (k) { alas(k, 0xe5f0d8); k.lapis(3); k.box(OR, -3, 3.3, -4.5, 9, 0.14, 6); [-1, 1].forEach(function (s) { k.sumbu('b', MR, [0.94, -0.34 * s, 0], [0.34 * s, 0.94, 0], [0, 0, 1], [-3 + s * 2.2, 4, -4.5], 4.8, 0.1, 6.2); });
      k.lapis(2); [-7.3, -3, 1.3].forEach(function (x) { [-7.3, -1.7].forEach(function (z) { k.cyl(BJ, x, 0.29, z, 0.18, 3.05); }); });
      k.lapis(1); layar(k, -3, 1.1, -7.4, 4.5, 1.9, 'peta'); meja(k, -3, -5.6, 3, 1); orang(k, -3, -6.4, 0); for (var i = 0; i < 10; i++) kursi(k, -5.6 + (i % 5) * 1.3, -3.6 + Math.floor(i / 5) * 1.2, BR, true);
      [[5, -6], [6.6, -6], [5, -4.3], [6.6, -4.3]].forEach(function (p, j) { k.box(j % 2 ? MR : P, p[0], 0.29, p[1], 1.1, 0.8, 0.9); k.box(j % 2 ? P : MR, p[0], 1.09, p[1], 0.5, 0.02, 0.18); });
      k.box(P, 5, 0.29, 0, 4.2, 1.5, 1.9); k.box(P, 7.6, 0.29, 0, 1.2, 1.1, 1.9); k.box(MR, 5, 1, 0.97, 3, 0.25, 0.02); k.box(MR, 4.2, 1.8, 0, 0.5, 0.2, 0.8, 'e'); [3.6, 7].forEach(function (x) { [-1, 1].forEach(function (s) { k.arah('c', GL, [x, 0.6, s * 0.85], [x, 0.6, s * 1.05], 0.75, 0.75); }); });
      k.lapis(0); k.box(HJ, 0, 0.29, 5.6, 6, 0.03, 3.4); k.box(P, 0, 0.32, 5.6, 2, 0.01, 0.5); k.box(P, 0, 0.32, 5.6, 0.5, 0.01, 2); [-7, -5.4, -3.8].forEach(function (x) { k.box(KN, x, 0.29, 5.6, 0.9, 0.02, 0.35); k.box(KN, x + 0.45, 0.29, 5.6, 0.35, 0.025, 0.9); }); k.lapis(1); papan(k, 4.6, 5.6, HJ); orang(k, -5, 6.4, PI / 2); orang(k, -6.4, 6.4, PI / 2); pohon(k, 7.6, 7.8); },
    // 8: mentoring karier BluScape
    function (k) { alas(k); ruang(k, 13, 9, 3.8, -3); layar(k, 0, 1.5, -7.6, 5, 2.1, 'judul'); [-3.6, 3.6].forEach(function (x) { k.cyl(KY, x, 1.05, -2.5, 2.2, 0.09, 'r'); k.cyl(GL, x, 0.37, -2.5, 0.2, 0.68); [0, 1.57, 3.14, 4.71].forEach(function (a) { kursi(k, x + Math.sin(a) * 1.55, -2.5 + Math.cos(a) * 1.55, a % 3 > 1 ? OR : BR, true, 0.37); }); });
      k.lapis(1); [-6, -2, 2, 6].forEach(function (x) { k.box(KY, x, 0.75, 4.6, 2, 0.1, 0.6); k.box(GL, x, 0.29, 4.6, 0.1, 0.46, 0.5); orang(k, x, 4.6, 0, 0.4, true); pohon(k, x, 7.6, 0.45); }); },
    // 9: reformasi parkir Dukuh Atas
    function (k) { alas(k, AS); k.lapis(0); for (var x = -8; x <= 8; x += 2.3) { k.box(P, x, 0.29, -5.6, 0.1, 0.01, 4.4); k.box(P, x, 0.29, 1.6, 0.1, 0.01, 4.4); } k.box(PS, 0, 0.29, 7, 18, 0.14, 4.6); k.box(HJ, 0, 0.29, 4.4, 18, 0.03, 0.9);
      k.lapis(1); [[-6.8, -5.6, MR], [-4.5, -5.6, P], [0.1, -5.6, BR], [4.7, -5.6, KN], [-4.5, 1.6, OR], [2.4, 1.6, P], [7, 1.6, GL]].forEach(function (p) { k.at(p[0], 0.29, p[1], PI / 2, 1, function () { B.mobil(k, p[2]); }); });
      [-3, 1.5].forEach(function (x) { k.box(GL, x, 0.43, 5.6, 0.14, 1.1, 0.14); k.box(BR, x, 1.53, 5.6, 0.5, 0.65, 0.3); k.box(P, x, 1.75, 5.77, 0.28, 0.24, 0.02); });
      k.box(BR, -7.6, 0.43, 5.4, 0.12, 2.2, 0.12); k.box(BR, -7.6, 2.6, 5.4, 1.1, 1.1, 0.14); k.box(P, -7.75, 2.78, 5.49, 0.18, 0.75, 0.02); k.box(P, -7.5, 3.32, 5.49, 0.5, 0.18, 0.02); k.box(P, -7.5, 3.02, 5.49, 0.5, 0.18, 0.02); k.box(P, -7.3, 3.17, 5.49, 0.16, 0.33, 0.02);
      [[-1, 7.4], [0, 7.6], [3.5, 7.2], [6, 8]].forEach(function (p) { orang(k, p[0], p[1], PI / 2, 0.43); }); k.at(-4, 0.43, 8.2, 0, 1, function () { B.sepeda(k, 0, 0, 0); B.sepeda(k, 1.6, 0, 0); }); pohon(k, 8, 7.6, 0.55); },
    // 10: survei sampah dan limbah B3
    function (k) { alas(k, BT); k.lapis(3); k.box(HJ, -3, 4.3, -4.5, 10.4, 0.14, 7.4); k.box(0x22507e, -3, 4.44, -5.6, 8, 0.06, 4);
      k.lapis(2); [-7.8, -3, 1.8].forEach(function (x) { [-7.8, -1.2].forEach(function (z) { k.box(BJ, x, 0.29, z, 0.2, 4, 0.2); }); }); k.box(H, -3, 0.29, -8, 10, 1.4, 0.16);
      k.lapis(1); [[-6.6, HJ], [-4.4, KN], [-2.2, BR], [0, MR]].forEach(function (p) { k.box(p[1], p[0], 0.29, -6.6, 1.6, 1.3, 1.5); k.box(GL, p[0], 1.59, -6.6, 1.7, 0.12, 1.6); k.box(P, p[0], 0.8, -5.84, 0.7, 0.4, 0.02); });
      k.box(BJ, -3, 1, -3, 7, 0.14, 1.1); [-6, -3, 0].forEach(function (x) { k.box(GL, x, 0.29, -3, 0.12, 0.72, 0.9); }); for (var i = 0; i < 12; i++) k.bola([HJ, KN, BR, TN, P][i % 5], -6 + i * 0.55, 1.28, -3 + (i % 3 - 1) * 0.22, 0.32, 0.28, 0.32, 'l'); [-5, -2, 1].forEach(function (x) { orang(k, x, -1.8, PI); });
      [4.2, 5.8, 7.4].forEach(function (x) { k.cyl(MR, x, 0.29, -6, 1.1, 1.5); [0.6, 1.3].forEach(function (y) { k.cyl(GL, x, y, -6, 1.16, 0.08); }); k.box(KN, x, 0.9, -5.44, 0.4, 0.4, 0.02); });
      k.box(HJ, 3.6, 0.8, 3.5, 4.2, 1.9, 2.4); k.box(P, 6.4, 0.8, 3.5, 1.3, 1.6, 2.3); k.box(GL, 4.2, 0.55, 3.5, 6, 0.25, 2); [2.2, 3.6, 6.3].forEach(function (x) { [-1, 1].forEach(function (s) { k.arah('c', GL, [x, 0.75, 3.5 + s * 0.95], [x, 0.75, 3.5 + s * 1.25], 0.95, 0.95); }); });
      meja(k, -5, 3.5, 2, 1); orang(k, -5, 2.6, 0); orang(k, -5, 4.6, PI); pohon(k, -7.6, 7.6, 0.55); },
    // 11: kajian PSN dan RTRW: gedung Kemendagri dan papan pola ruang
    function (k) { alas(k); k.lapis(0); k.box(BT, -2, 0.29, -5.5, 12, 0.5, 6);
      k.lapis(2); for (var f = 0; f < 3; f++) { k.box(P, -2, 0.79 + f * 1.9, -5.5, 11.4, 0.22, 5.4); for (var x = -7.4; x <= 3.4; x += 1.35) k.box(P, x, 1.01 + f * 1.9, -2.95, 0.24, 1.68, 0.24); k.kaca(-2, 1.01 + f * 1.9, -3.4, 10.8, 1.68, 0.05); k.box(H, -2, 1.01 + f * 1.9, -8.1, 11, 1.68, 0.2); for (x = -6.5; x <= 2.5; x += 1.8) { k.box(GL, x, 1.01 + f * 1.9, -3.36, 0.07, 1.68, 0.08); if (f < 2) orang(k, x + 0.6, -4.6, 0, 1.01 + f * 1.9); } }
      k.lapis(3); k.box(MR, -2, 6.5, -5.5, 12.2, 0.3, 6.2); k.box(MR, -2, 6.8, -5.5, 9, 0.3, 4.4); k.box(MR, -2, 7.1, -5.5, 5, 0.3, 2.4);
      k.lapis(1); k.cyl(BJ, 6.6, 0.29, -5, 0.14, 6); k.box(MR, 7.3, 5.9, -5, 1.3, 0.45, 0.06); k.box(P, 7.3, 5.45, -5, 1.3, 0.45, 0.06);
      layar(k, -3, 1.2, 2.6, 6.5, 3, 'peta'); k.box(GL, -5.5, 0.29, 2.6, 0.14, 0.9, 0.14); k.box(GL, -0.5, 0.29, 2.6, 0.14, 0.9, 0.14); [-4.8, -3, -1.4].forEach(function (x) { k.cyl(MR, x, 3.3 + k.rnd() * 0.6, 2.85, 0.28, 0.28); }); orang(k, -5.6, 4.4, PI); orang(k, -1.5, 4.6, PI);
      meja(k, 4.5, 4, 2.6, 1.2); [0, 1, 2].forEach(function (i) { k.box([P, KN, AIR][i], 3.7 + i * 0.7, 1.08, 4.3, 0.55, 0.04, 0.7); }); orang(k, 4.5, 5.2, PI); pohon(k, 7.5, 7.5); },
    // 12: redesain Kebon Jeruk: ruko, plaza, halte, sepeda
    function (k) { alas(k); k.lapis(2); [[-6.2, KN, 2], [-2.1, OR, 3], [2, P, 2], [6.1, AIR, 3]].forEach(function (g) { var x = g[0]; for (var f = 0; f < g[2]; f++) { k.box(g[1], x, 0.29 + f * 1.9, -6.4, 3.8, 1.9, 3.6); [-1.1, 0.1, 1.2].forEach(function (u) { k.kaca(x + u, 0.8 + f * 1.9, -4.57, 0.8, f ? 0.9 : 1.2, 0.04); k.box(GL, x + u, 0.76 + f * 1.9, -4.56, 0.9, 0.06, 0.06); }); } k.box(MR, x, 2.2, -4.2, 3.6, 0.1, 0.9); k.box(JT, x, 0.29 + g[2] * 1.9, -6.4, 4, 0.22, 3.8); [-1, 0.6].forEach(function (u) { k.bola(HJ, x + u, 0.75 + g[2] * 1.9, -6.4, 0.9, 0.7, 0.9, 'l'); }); });
      k.lapis(0); k.box(AS, 0, 0.29, 0, 18, 0.04, 3.4); for (var x = -8; x < 9; x += 2) k.box(P, x, 0.34, 0, 1, 0.01, 0.1); k.box(HJ, 0, 0.29, 2.3, 18, 0.05, 0.8); k.box(0xe9e0c6, 0, 0.29, 6.2, 17, 0.08, 6);
      k.lapis(1); k.at(-3.5, 0.33, 0.7, 0, 0.62, function () { B.bus(k); }); k.at(3.5, 0.3, 3.9, PI, 1, function () { B.halte(k); }); [-7, -4, 5, 7.5].forEach(function (x) { pohon(k, x, 7.6, 0.6); }); k.cyl(BT, 0, 0.37, 6.4, 3, 0.4, 'r'); k.cyl(AIR, 0, 0.75, 6.4, 2.6, 0.06, 'r'); [-5.5, -2.6, 2.6, 4.4].forEach(function (x) { orang(k, x, 5.6, undefined, 0.37); }); k.at(-6, 0.3, 2.3, 0, 1, function () { B.sepeda(k, 0, 0, 0); B.sepeda(k, 3, 0, 0); }); },
    // 13: Setupatok Hills: taman wisata di tepi waduk
    function (k) { alas(k, RM); k.lapis(0); air(k, 0, 6.2, 17.6, 6, 0.3); k.box(PASIR, 0, 0.3, 2.9, 17.6, 0.08, 0.7);
      k.lapis(1); [[-5.5, -5.5, 3.6], [4.8, -6, 3]].forEach(function (p) { for (var i = 0; i < 4; i++) k.cyl([0x74b54b, 0x8cc455, 0x74b54b, 0xa6d06f][i], p[0], 0.29 + i * 0.5, p[1], (p[2] - i * 0.7) * 2, 0.5, 'r'); pohon(k, p[0], p[1], 0.6); });
      for (var i = 0; i < 6; i++) k.box(JT, -0.2, 0.3, 3.6 + i * 0.7, 2, 0.14, 0.62); [-1.1, 0.7].forEach(function (x) { k.box(JT, x, 0.3, 7.4, 0.14, 0.9, 0.14); });
      [[-3, 7], [3.6, 5.4]].forEach(function (p, j) { k.box(j ? MR : KN, p[0], 0.36, p[1], 1.8, 0.35, 0.9); orang(k, p[0], p[1], PI / 2, 0.3, true); });
      k.box(PS, 0, 0.3, -1, 14, 0.02, 0.9); k.box(PS, 0, 0.3, 1, 0.9, 0.02, 4); [-1.8, 1.8].forEach(function (x) { [-3.6, -1.9].forEach(function (z) { k.box(JT, x, 0.29, z, 0.18, 2.3, 0.18); }); }); k.lapis(3); k.box(MR, 0, 2.6, -2.75, 4.6, 0.16, 2.7); k.box(MR, 0, 2.76, -2.75, 2.8, 0.3, 1.7);
      k.lapis(1); k.box(OR, -5.5, 0.3, 0.6, 3.6, 0.03, 2); k.box(P, -5.5, 0.33, 0.6, 0.08, 0.01, 2); [-7, -4].forEach(function (x) { orang(k, x, 0.6); }); [[-8, -1], [8, -2], [7, 1], [-2.6, -7.5], [1.6, -7.8], [8, -7.6]].forEach(function (p) { pohon(k, p[0], p[1], 0.6); }); },
    // 14: Exquisite Residence: rencana tapak perumahan di Serang
    function (k) { alas(k, RM); k.lapis(0); k.box(AS, 0, 0.29, 0, 1.9, 0.04, 19); [-4.8, 4.8].forEach(function (z) { k.box(AS, 0, 0.3, z, 18, 0.035, 1.3); }); for (var z = -8.5; z < 9; z += 1.5) k.box(P, 0, 0.34, z, 0.08, 0.01, 0.7);
      k.lapis(2); [-7.2, -4.6, -2.4, 2.4, 4.6, 7.2].forEach(function (x, i) { [-7.6, -2.2, 2.2, 7.6].forEach(function (z, j) { if ((j === 2 && x > 2 && x < 8)) return; rumah(k, x, z, 1.7, 2.3, [P, H, 0xf6e2c4][(i + j) % 3], [MR, OR, BR][(i + 2 * j) % 3]); }); });
      k.lapis(1); k.box(0x74b54b, 4.8, 0.29, 2.2, 5.6, 0.08, 3); pohon(k, 3, 1.5, 0.45); pohon(k, 6.8, 2.8, 0.45); orang(k, 4.4, 2.2); orang(k, 5.2, 2.6); k.at(0.45, 0.33, -2, PI / 2, 0.85, function () { B.mobil(k, BR); }); },
    // 15: risiko tsunami Sukabumi: pantai, zona bahaya, menara dan jalur evakuasi
    function (k) { alas(k, RM); k.lapis(0); air(k, 0, 6.6, 17.6, 5.4, 0.32); [4, 4.6].forEach(function (z, i) { for (var x = -8.4; x < 9; x += 1.6) k.bola(0xf4fbfd, x + i * 0.6, 0.42, z, 1.3, 0.25, 0.4); }); k.box(PASIR, 0, 0.29, 2.6, 17.6, 0.1, 2.2);
      [[1.2, MR], [-1.2, OR], [-3.6, KN]].forEach(function (q) { k.box(q[1], -8.4, 0.3, q[0], 0.8, 0.04, 2.2); k.box(q[1], 8.4, 0.3, q[0], 0.8, 0.04, 2.2); });
      k.lapis(2); [-1.3, 1.3].forEach(function (x) { [-6.3, -3.7].forEach(function (z) { k.box(BJ, x, 0.29, z, 0.24, 5.4, 0.24); }); }); [1.4, 3.2].forEach(function (y) { [-6.3, -3.7].forEach(function (z) { k.pipa(BJ, [-1.3, y, z], [1.3, y + 1.7, z], 0.1); k.pipa(BJ, [1.3, y, z], [-1.3, y + 1.7, z], 0.1); }); });
      k.lapis(3); k.box(P, 0, 5.7, -5, 4, 0.2, 3.8); [-1.9, 1.9].forEach(function (x) { k.box(KN, x, 5.9, -5, 0.1, 0.9, 3.8); }); k.box(KN, 0, 5.9, -6.85, 3.8, 0.9, 0.1); k.box(MR, 0, 8, -5, 4.2, 0.18, 4); [-1.8, 1.8].forEach(function (x) { k.box(BJ, x, 5.9, -6.6, 0.14, 2.1, 0.14); k.box(BJ, x, 5.9, -3.4, 0.14, 2.1, 0.14); }); [-0.9, 0.2, 1].forEach(function (x) { orang(k, x, -4.6, 0, 5.9); });
      k.lapis(1); for (var i = 0; i < 13; i++) k.box(H, 2.6, 0.29 + i * 0.42, -1.4 - i * 0.22, 1.2, 0.12, 0.34); [1.6, 0.2].forEach(function (z) { k.box(HJ, 3.6, 0.3, z, 0.5, 0.03, 0.8); k.box(HJ, 3.6, 0.3, z - 0.55, 1, 0.035, 0.25); });
      [[-6.4, -0.8], [-4, -2], [5.6, -0.6], [6.8, -3.4]].forEach(function (p) { rumah(k, p[0], p[1], 1.7, 1.9, P, OR); }); papan(k, -3.4, 1.4, HJ); [[-6, 2.4], [-3, 2.8], [4, 2.6]].forEach(function (p) { orang(k, p[0], p[1], PI); }); [[-7.6, -7], [-5, -7.6], [4.5, -7.6], [7.6, -6.5]].forEach(function (p) { pohon(k, p[0], p[1], 0.65); }); },
    // 16: konsolidasi lahan Ciroyom: rumah susun dan permukiman
    function (k) { alas(k); k.lapis(2); for (var f = 0; f < 5; f++) { var y = 0.29 + f * 1.55; k.box(P, -3, y, -5, 11, 0.16, 4.6); k.box(f % 2 ? H : 0xf6e2c4, -3, y + 0.16, -5.6, 10.8, 1.39, 3.2); for (var x = -7.4; x <= 1.4; x += 1.75) { k.kaca(x, y + 0.6, -3.97, 0.8, 0.7, 0.05); k.box(JT, x + 0.65, y + 0.16, -3.98, 0.42, 1.05, 0.05); k.box(BR, x, y + 0.45, -2.75, 1.4, 0.06, 0.06); if (k.rnd() < 0.5) k.box([MR, AIR, KN][f % 3], x, y + 0.6, -2.72, 0.5, 0.5, 0.04); } for (x = -8.4; x <= 2.4; x += 1.8) k.box(BJ, x, y + 0.16, -2.75, 0.08, 1.39, 0.08); }
      k.lapis(3); k.box(JT, -3, 8.04, -5, 11.4, 0.2, 5); [-6, -3, 0].forEach(function (x) { k.cyl(BR, x, 8.24, -5.4, 1.3, 1); });
      k.lapis(1); k.box(0x74b54b, 6, 0.29, -5, 4, 0.06, 6); pohon(k, 6, -6.5); pohon(k, 6.5, -3.4, 0.55); orang(k, 5, -4);
      k.lapis(2); [-7, -4.2, -1.4, 1.4, 4.2, 7].forEach(function (x, i) { rumah(k, x, 3.6, 2.2, 2.4, [P, H, AIR][i % 3], [MR, OR][i % 2]); }); k.lapis(0); k.box(AS, 0, 0.29, 0.4, 18, 0.04, 2); k.lapis(1); [-5, -1, 3].forEach(function (x) { orang(k, x, 0.4, PI / 2); }); [-7.5, -2.5, 2.5, 7.5].forEach(function (x) { pohon(k, x, 7.6, 0.5); }); },
    // 17: pantai Ancol: dermaga, tanggul, perahu
    function (k) { alas(k, PASIR); k.lapis(0); air(k, 0, 4.6, 17.6, 9.4, 0.31); k.box(BT, 0, 0.29, -0.3, 17.6, 0.6, 0.6);
      k.lapis(1); for (var i = 0; i < 12; i++) { k.box(KY, 1.5, 0.95, 0.2 + i * 0.7, 2.2, 0.12, 0.62); if (i % 3 === 0) [0.5, 2.5].forEach(function (x) { k.cyl(JT, x, 0.2, 0.2 + i * 0.7, 0.24, 1.4); }); } k.box(KY, 1.5, 0.95, 8.6, 5, 0.14, 1.8); [-0.4, 3.4].forEach(function (x) { orang(k, x, 8.6, 0, 1.09); });
      k.at(-4, 0.35, 5.2, 0.4, 0.9, function () { B.kapal(k); }); k.at(6.4, 0.35, 3, 1.9, 0.6, function () { B.kapal(k); });
      [[-6, -4], [-2, -5.4], [3, -4.4], [6.6, -5.6]].forEach(function (p, j) { k.cyl(P, p[0], 0.29, p[1], 0.14, 1.9); k.cyl([MR, KN, BR, OR][j], p[0], 2.19, p[1], 2.6, 0.14, 'r'); k.cyl([MR, KN, BR, OR][j], p[0], 2.33, p[1], 1.3, 0.22, 'r'); k.box(AIR, p[0] + 0.9, 0.3, p[1] + 0.9, 0.8, 0.06, 1.8); orang(k, p[0] - 1, p[1] + 0.8); });
      for (var x = -8; x <= 8; x += 2.6) pohon(k, x, -8.2, 0.55); },
    // 18: Bendungan Ciawi: tubuh bendungan urugan, pelimpah, dan titik survei
    function (k) { alas(k, RM); k.lapis(0); air(k, 0, -6.2, 17.6, 6, 0.33); air(k, 0, 7, 3, 4.6, 0.33);
      [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) k.cyl([0x74b54b, 0x8cc455][i % 2], s * 8, 0.29 + i * 0.9, 0.5, 6 - i * 1.3, 0.9, 'r'); pohon(k, s * 8, -2.2, 0.5); pohon(k, s * 7.6, 4, 0.55); });
      k.lapis(2); for (var i = 0; i < 7; i++) { var y = 0.29 + i * 0.5, d = 7.2 - i * 0.9; [-4.2, 4.2].forEach(function (x) { k.box([TN, 0xa07f57][i % 2], x, y, 0.5, 5.6, 0.5, d); k.box(i % 2 ? 0x74b54b : BT, x, y + 0.5, 0.5, 5.6, 0.03, d - 0.1); }); }
      k.lapis(1); [-1.5, 1.5].forEach(function (x) { k.box(BT, x, 0.29, 0.5, 0.5, 4.2, 6.6); }); for (i = 0; i < 9; i++) k.box(AIR, 0, 3.6 - i * 0.4, -1.4 + i * 0.55, 2.5, 0.1, 0.6);
      k.lapis(3); k.box(AS, 0, 4.5, 0.2, 14.2, 0.16, 1.5); [-1, 1].forEach(function (s) { for (var x = -7; x <= 7; x += 0.9) k.box(GL, x, 4.66, 0.2 + s * 0.68, 0.07, 0.6, 0.07); k.box(P, 0, 5.24, 0.2 + s * 0.68, 14.2, 0.07, 0.07); }); k.at(-3, 4.66, 0.2, 0, 0.6, function () { B.mobil(k, KN); });
      k.lapis(1); [[-5, 3.4], [5, 3.4]].forEach(function (p) { [0, 2.1, 4.2].forEach(function (a) { k.pipa(GL, [p[0], 2, p[1]], [p[0] + Math.sin(a) * 0.5, 1, p[1] + Math.cos(a) * 0.5], 0.07); }); k.box(KN, p[0], 2, p[1], 0.35, 0.4, 0.35); orang(k, p[0] + 1, p[1] + 0.4, PI, 1.2); }); },
    // 19: perpustakaan artikel: 10 artikel Pusdatin dan tulisan Medium
    function (k) { alas(k); ruang(k, 14, 10, 4.4, -2.5, 0xf6e2c4); for (var u = -6; u <= 6; u += 2.4) { k.box(JT, u, 0.37, -7, 2, 3, 0.6); for (var j = 0; j < 4; j++) { k.box(KY, u, 0.9 + j * 0.65, -6.68, 1.85, 0.06, 0.1); for (var i = 0; i < 9; i++) k.box([MR, BR, KN, HJ, UG, OR][(i + j) % 6], u - 0.8 + i * 0.2, 0.96 + j * 0.65, -6.66, 0.14, 0.42 + k.rnd() * 0.12, 0.08); } }
      for (var n = 0; n < 10; n++) { var x = -4.8 + (n % 5) * 2.4, z = -3.4 + Math.floor(n / 5) * 2.4; k.box(GL, x, 0.37, z, 0.1, 1, 0.1); k.box(P, x, 1.37, z, 1.1, 1.4, 0.08); k.box(n % 2 ? BR : HJ, x, 2.35, z + 0.05, 0.9, 0.3, 0.02); [0, 1, 2, 3].forEach(function (l) { k.box(GL, x, 1.55 + l * 0.18, z + 0.05, 0.85, 0.05, 0.01); }); }
      [-4, 0, 4].forEach(function (x) { meja(k, x, 4.6, 2.2, 1.1); kursi(k, x, 5.6, BR, true); }); pohon(k, -7.8, 7.6, 0.55); pohon(k, 7.8, 7.6, 0.55); },
    // 20: site selection: peta grid 5 kelas kesesuaian dan gerai di titik terpilih
    function (k) { alas(k); k.lapis(0); for (var i = 0; i < 12; i++) for (var j = 0; j < 7; j++) { var n = Math.floor(k.rnd() * 5); k.box([MR, OR, KN, 0x8cc455, HJ][n], -7.7 + i * 1.4, 0.29, -8 + j * 1.4, 1.32, 0.05 + n * 0.09, 1.32); }
      k.lapis(1); [[-4.9, -5.2], [1.4, -6.6], [5.6, -2.4], [-2.1, -1], [3.5, 0]].forEach(function (p) { k.cyl(GL, p[0], 0.7, p[1], 0.1, 1.5); k.bola(MR, p[0], 2.5, p[1], 0.9); k.bola(P, p[0], 2.5, p[1] + 0.42, 0.35); });
      k.lapis(2); [-7, -1].forEach(function (x) { [2.6, 6.6].forEach(function (z) { k.box(JT, x, 0.29, z, 0.2, 2.7, 0.2); }); }); k.box(H, -4, 0.29, 2.6, 6, 2.6, 0.14); k.lapis(3); k.box(HJ, -4, 2.99, 4.6, 6.6, 0.18, 4.6); k.box(P, -4, 3.17, 4.6, 6.6, 0.1, 1.4);
      k.lapis(1); k.box(JT, -4, 0.29, 4.4, 4.6, 1, 0.8); k.box(KY, -4, 1.29, 4.4, 4.8, 0.08, 0.95); [-5.6, -4.8, -4].forEach(function (x) { k.cyl(P, x, 1.37, 4.4, 0.22, 0.3); k.bola([KY, MR, KN][Math.round((x + 5.6) / 0.8)], x + 0.35, 1.45, 4.55, 0.24); }); orang(k, -3.6, 3.5, 0); orang(k, -3.6, 5.6, PI);
      [[2.6, 4], [6, 5.2]].forEach(function (p) { meja(k, p[0], p[1], 1.6, 1); kursi(k, p[0], p[1] + 0.9, BR, true); kursi(k, p[0] - 1.3, p[1], OR, false); }); pohon(k, 8, 8, 0.5); pohon(k, 1, 8, 0.5); }
    ,
    // 21: analisis lokasi gerai F&B Bandung: resto, lingkaran radius area tangkapan, dan kompetitor
    function (k) { alas(k); k.lapis(0); [[8, 0x8cc455], [5.4, KN], [2.8, OR]].forEach(function (r, i) { k.cyl(r[1], 0, 0.29, 0, r[0] * 2, 0.04 + i * 0.03, 'r'); }); k.box(AS, 0, 0.29, 2.4, 18, 0.14, 1.3); k.box(AS, -2.6, 0.29, 0, 1.3, 0.145, 19);
      k.lapis(1); rumah(k, 0.6, -0.8, 3, 2.6, H, MR, 0.4); papan(k, 0.6, 1.3, HJ); [[-6.4, -5.6], [4.6, -6], [6.4, 0], [-6, 5.4], [3.4, 6.2]].forEach(function (p, i) { rumah(k, p[0], p[1], 1.5, 1.7, P, [BR, UG, BR][i % 3]); k.cyl(GL, p[0], 3.1, p[1], 0.08, 0.9); k.bola(BR, p[0], 4.2, p[1], 0.6); });
      [[-1, -3.4], [3, -2], [-4.6, -1.4], [2, 4.4], [-4, 3.6]].forEach(function (p) { orang(k, p[0], p[1], undefined, 0.42); }); k.at(3.4, 0.43, 2.4, 0, 0.9, function () { B.mobil(k, KN); }); [[-8, -8], [8, -8], [8, 8], [-8, 8]].forEach(function (p) { pohon(k, p[0], p[1], 0.55); }); }
  ];

  window.PETAK = { daftar: PETAK, alat: { alas: alas, orang: orang, pohon: pohon, kursi: kursi, meja: meja, layar: layar, ruang: ruang, rumah: rumah, papan: papan, air: air } };
})();

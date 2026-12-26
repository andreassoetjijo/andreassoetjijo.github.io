/*
  KOMPONEN BANGUNAN (LOD 4 dan LOD 400)
  Tiap bangunan disusun dari komponen terpisah dalam satuan meter: pondasi, rangka, lapisan dinding,
  sambungan, penutup atap, sampai perabot. Sumbu x ke kanan, y ke atas, z ke arah depan bangunan.
  k.lapis(n) menentukan kelompok yang bergerak bersama saat bangunan diurai.
*/
(function () {
  var PI = Math.PI, hypot = Math.hypot;

  /* ==================== alat susun ==================== */
  function Kit() { this.m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; this.bag = {}; this.g = 'kota'; this.l = 0; this.seed = 7; }
  var P = Kit.prototype;
  P.rnd = function () { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; };
  P.pilih = function (a) { return a[Math.floor(this.rnd() * a.length)]; };
  P.grup = function (n) { this.g = n; this.l = 0; };
  P.lapis = function (n) { this.l = this.g === 'kota' ? 0 : n; };
  P.tas = function (kind) {
    var id = this.g + '|' + this.l + '|' + kind;
    return this.bag[id] || (this.bag[id] = { g: this.g, l: this.l, kind: kind, m: [], c: [] });
  };
  P.raw = function (kind, c, a, b, d, e, f, g, h, i, j, x, y, z) {
    var m = this.m, t = this.tas(kind);
    t.m.push(m[0] * a + m[1] * b + m[2] * d, m[4] * a + m[5] * b + m[6] * d, m[8] * a + m[9] * b + m[10] * d, 0,
      m[0] * e + m[1] * f + m[2] * g, m[4] * e + m[5] * f + m[6] * g, m[8] * e + m[9] * f + m[10] * g, 0,
      m[0] * h + m[1] * i + m[2] * j, m[4] * h + m[5] * i + m[6] * j, m[8] * h + m[9] * i + m[10] * j, 0,
      m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11], 1);
    t.c.push((c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255);
  };
  P.at = function (x, y, z, ry, s, fn) {
    var o = this.m, c = Math.cos(ry) * s, n = Math.sin(ry) * s, r = [], i;
    for (i = 0; i < 12; i += 4) r.push(o[i] * c - o[i + 2] * n, o[i + 1] * s, o[i] * n + o[i + 2] * c, o[i] * x + o[i + 1] * y + o[i + 2] * z + o[i + 3]);
    this.m = r; fn(this); this.m = o;
  };
  // balok tegak: alas di y
  P.box = function (c, x, y, z, w, h, d, kind) { this.raw(kind || 'b', c, w, 0, 0, 0, h, 0, 0, 0, d, x, y + h / 2, z); };
  P.kaca = function (x, y, z, w, h, d, c) { this.box(c || 0xbfe3e6, x, y, z, w, h, d, 'g'); };
  P.cyl = function (c, x, y, z, d, h, kind) { this.raw(kind || 'c', c, d, 0, 0, 0, h, 0, 0, 0, d, x, y + h / 2, z); };
  P.bola = function (c, x, y, z, a, b, d, kind) { this.raw(kind || 's', c, a, 0, 0, 0, b || a, 0, 0, 0, d || a, x, y, z); };
  // balok atau pipa dari titik a ke titik b
  P.arah = function (kind, c, a, b, h, w, naik, geser) {
    var x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], n = hypot(x, y, z), dx = x / n, dy = y / n, dz = z / n; if (n < 1e-5) return;
    var sx, sy, sz, q;
    if (Math.abs(dy) > 0.995) { sx = 1; sy = 0; sz = 0; } else { q = hypot(dx, dz); sx = -dz / q; sy = 0; sz = dx / q; }
    var ux = sy * dz - sz * dy, uy = sz * dx - sx * dz, uz = sx * dy - sy * dx; naik = naik || 0; geser = geser || 0;
    var cx = (a[0] + b[0]) / 2 + ux * naik + sx * geser, cy = (a[1] + b[1]) / 2 + uy * naik + sy * geser, cz = (a[2] + b[2]) / 2 + uz * naik + sz * geser;
    if (kind === 'c' || kind === 'n' || kind === 'r') this.raw(kind, c, sx * w, sy * w, sz * w, x, y, z, ux * h, uy * h, uz * h, cx, cy, cz);
    else this.raw(kind, c, x, y, z, ux * h, uy * h, uz * h, sx * w, sy * w, sz * w, cx, cy, cz);
  };
  P.bar = function (c, a, b, h, w, naik, geser) { this.arah('b', c, a, b, h, w || h, naik, geser); };
  P.pipa = function (c, a, b, d) { this.arah('c', c, a, b, d, d); };
  P.baut = function (c, a, b, d) { this.arah('n', c, a, b, d, d); };
  // baja profil I: dua sayap dan satu badan
  P.baja = function (c, a, b, h, w) {
    var t = h * 0.09;
    this.arah('b', c, a, b, t, w, h / 2 - t / 2); this.arah('b', c, a, b, t, w, -h / 2 + t / 2); this.arah('b', c, a, b, h - 2 * t, w * 0.09);
  };
  P.sumbu = function (kind, c, X, Y, Z, p, sx, sy, sz) {
    this.raw(kind, c, X[0] * sx, X[1] * sx, X[2] * sx, Y[0] * sy, Y[1] * sy, Y[2] * sy, Z[0] * sz, Z[1] * sz, Z[2] * sz, p[0], p[1], p[2]);
  };

  var PUTIH = 0xfbfaf4, HANGAT = 0xefe9da, KAYU = 0xd9ab6c, KACA = 0xbfe3e6, HIJAU = 0x7fb84e, SURYA = 0x22507e, BETON = 0xd9d8cf,
      BAJA = 0x9fb0b3, GELAP = 0x33474b, KUNING = 0xffc526, BIRU = 0x1c7fa3, JATI = 0x8a5a34, JATI2 = 0xa06c3f, KAMPER = 0xcda274, PINUS = 0xe6cb97,
      BESI = 0xb5653a, DAUN = [0x5fa23f, 0x74b54b, 0x4a8f3b, 0x8cc455], BAJU = [0xe2574c, 0x2b7a9b, 0xffc526, 0xfbfaf4, 0x6b5b95, 0x2f7d4f, 0xf08a4b, 0x24414a],
      KULIT = [0xc68a5e, 0xa66f48, 0xe0ac82], GENTENG = [0xc9663a, 0xd1734a, 0xbd5b33, 0xd67f52];
  function tiap(n, fn) { for (var i = 0; i < n; i++) fn(i); }
  function deret(a, b, jarak, fn) { var n = Math.max(1, Math.round((b - a) / jarak)); for (var i = 0; i <= n; i++) fn(a + (b - a) * i / n, i, n); }
  function sudut(x, z, fn) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q, i) { fn(q[0] * x, q[1] * z, i, q); }); }

  /* ==================== isi ruang ==================== */
  function orang(k, x, y, z, ry, duduk) {
    k.at(x, y, z, ry === undefined ? k.rnd() * 6 : ry, 1, function () {
      var b = k.pilih(BAJU), s = k.pilih(KULIT), c = k.pilih([0x2d3b4a, 0x4b4038, 0x5b6b73]), h = duduk ? 0.45 : 0.82;
      if (duduk) { k.box(c, -0.1, 0.42, 0.2, 0.15, 0.14, 0.45); k.box(c, 0.1, 0.42, 0.2, 0.15, 0.14, 0.45); k.box(c, -0.1, 0, 0.4, 0.13, 0.42, 0.13); k.box(c, 0.1, 0, 0.4, 0.13, 0.42, 0.13); }
      else { k.box(c, -0.1, 0, 0.04, 0.15, 0.84, 0.17); k.box(c, 0.1, 0, -0.06, 0.15, 0.84, 0.17); }
      k.box(b, 0, h, 0, 0.42, 0.6, 0.24); k.box(b, -0.27, h + 0.04, 0.04, 0.11, 0.55, 0.13); k.box(b, 0.27, h + 0.04, 0.04, 0.11, 0.55, 0.13);
      k.bola(s, 0, h + 0.76, 0, 0.26, 0.3, 0.27); k.bola(0x2a2320, 0, h + 0.82, -0.03, 0.28, 0.26, 0.27);
    });
  }
  function kursi(k, x, y, z, ry, c) {
    k.at(x, y, z, ry || 0, 1, function () {
      k.box(c || 0x2b7a9b, 0, 0.42, 0, 0.46, 0.07, 0.46); k.box(c || 0x2b7a9b, 0, 0.55, -0.22, 0.44, 0.45, 0.05);
      k.cyl(GELAP, 0, 0.08, 0, 0.06, 0.34); k.box(GELAP, 0, 0.03, 0, 0.5, 0.05, 0.07); k.box(GELAP, 0, 0.03, 0, 0.07, 0.05, 0.5);
    });
  }
  function bangku(k, x, y, z) { k.cyl(KAMPER, x, y + 0.42, z, 0.36, 0.05); sudut(0.11, 0.11, function (a, b) { k.box(JATI, x + a, y, z + b, 0.04, 0.42, 0.04); }); }
  function meja(k, x, y, z, w, d, c) { k.box(c || KAMPER, x, y + 0.71, z, w, 0.04, d); sudut(w / 2 - 0.05, d / 2 - 0.05, function (a, b) { k.box(GELAP, x + a, y, z + b, 0.05, 0.71, 0.05); }); }
  function kerja(k, x, y, z, ry) {
    k.at(x, y, z, ry || 0, 1, function () {
      meja(k, 0, 0, 0, 1.5, 0.75, PUTIH); k.box(GELAP, 0, 0.88, -0.2, 0.6, 0.36, 0.03); k.box(GELAP, 0, 0.75, -0.2, 0.06, 0.14, 0.05);
      k.box(0xd7dcd9, 0, 0.75, 0.1, 0.42, 0.02, 0.15); k.box(0xc9cfc4, 0.55, 0.02, 0, 0.36, 0.6, 0.55); kursi(k, 0, 0, 0.62, PI);
      if (k.rnd() < 0.55) orang(k, 0, 0.02, 0.58, PI, true);
    });
  }
  function rapat(k, x, y, z) {
    k.box(KAYU, x, y + 0.7, z, 2.6, 0.06, 1.1); k.box(GELAP, x - 0.8, y, z, 0.08, 0.7, 0.6); k.box(GELAP, x + 0.8, y, z, 0.08, 0.7, 0.6);
    [-0.85, 0, 0.85].forEach(function (a) { kursi(k, x + a, y, z + 0.85, PI, 0xf08a4b); kursi(k, x + a, y, z - 0.85, 0, 0xf08a4b); });
  }
  function sofa(k, x, y, z, ry, c) {
    k.at(x, y, z, ry || 0, 1, function () {
      k.box(c, 0, 0.12, 0, 1.8, 0.28, 0.8); k.box(c, 0, 0.4, -0.32, 1.8, 0.4, 0.18); k.box(c, -0.84, 0.4, 0.03, 0.14, 0.2, 0.74); k.box(c, 0.84, 0.4, 0.03, 0.14, 0.2, 0.74);
      k.box(PUTIH, -0.4, 0.42, 0.02, 0.4, 0.12, 0.4); k.box(KUNING, 0.45, 0.42, -0.12, 0.38, 0.32, 0.12);
    });
  }
  function ranjang(k, x, y, z, ry, w, c) {
    k.at(x, y, z, ry || 0, 1, function () {
      k.box(KAMPER, 0, 0, 0, w, 0.24, 2.05); k.box(PUTIH, 0, 0.24, 0, w - 0.06, 0.2, 2); k.box(c || 0x7fb5a6, 0, 0.44, 0.3, w - 0.02, 0.05, 1.36);
      k.box(KAMPER, 0, 0, -1.04, w, 0.85, 0.06); [-1, 1].forEach(function (q) { k.box(PUTIH, q * w / 4, 0.44, -0.76, w * 0.4, 0.12, 0.36); });
    });
  }
  function kloset(k, x, y, z, ry) { k.at(x, y, z, ry || 0, 1, function () { k.box(PUTIH, 0, 0, 0.1, 0.24, 0.32, 0.38); k.cyl(PUTIH, 0, 0.32, 0.14, 0.4, 0.09); k.box(PUTIH, 0, 0.3, -0.18, 0.4, 0.42, 0.17); k.box(BAJA, 0, 0.72, -0.18, 0.08, 0.02, 0.05); }); }
  function wastafel(k, x, y, z, ry) { k.at(x, y, z, ry || 0, 1, function () { k.box(KAMPER, 0, 0, 0, 0.7, 0.76, 0.44); k.box(PUTIH, 0, 0.76, 0, 0.72, 0.05, 0.46); k.cyl(0xe8f1f0, 0, 0.8, 0.03, 0.34, 0.03); k.pipa(BAJA, [0, 0.8, -0.16], [0, 1, -0.16], 0.03); k.pipa(BAJA, [0, 1, -0.16], [0, 0.98, -0.02], 0.025); k.box(0xd5eaf0, 0, 1.15, -0.2, 0.55, 0.7, 0.02); }); }
  // dapur lurus: lemari, meja batu, bak cuci, kompor, tudung, rak, kulkas
  function dapur(k, x, y, z, ry, n) {
    k.at(x, y, z, ry || 0, 1, function () {
      var L = n * 0.6;
      tiap(n, function (i) { var u = -L / 2 + 0.3 + i * 0.6; k.box(0xf2ead8, u, 0.1, 0, 0.58, 0.76, 0.56); k.box(0x7fa48b, u, 0.12, 0.29, 0.56, 0.72, 0.02); k.box(BAJA, u, 0.74, 0.315, 0.22, 0.02, 0.02); });
      k.box(GELAP, 0, 0, -0.03, L, 0.1, 0.48); k.box(0xb9bdb6, 0, 0.86, 0, L + 0.04, 0.04, 0.62);
      k.box(0x8b9798, -L / 2 + 0.55, 0.9, 0.02, 0.56, 0.01, 0.4); k.pipa(BAJA, [-L / 2 + 0.55, 0.9, -0.22], [-L / 2 + 0.55, 1.18, -0.22], 0.03); k.pipa(BAJA, [-L / 2 + 0.55, 1.18, -0.22], [-L / 2 + 0.55, 1.14, -0.04], 0.025);
      var q = L / 2 - 0.55; k.box(0x20282a, q, 0.9, 0.02, 0.58, 0.02, 0.48); [[-0.14, 0.12], [0.14, 0.12], [-0.14, -0.1], [0.14, -0.1]].forEach(function (p) { k.cyl(0x5a6466, q + p[0], 0.92, p[1], 0.17, 0.015); });
      k.box(BAJA, q, 1.55, -0.06, 0.6, 0.12, 0.42); k.box(BAJA, q, 1.67, -0.16, 0.22, 0.6, 0.2);
      tiap(Math.round(L / 0.2), function (i) { tiap(3, function (j) { k.box((i + j) % 2 ? 0xe9f2ee : 0xcfe4dc, -L / 2 + 0.1 + i * 0.2, 0.92 + j * 0.2, -0.29, 0.19, 0.19, 0.012); }); });
      k.box(KAMPER, -L / 2 + 0.6, 1.6, -0.16, 1.1, 0.03, 0.26); tiap(5, function (i) { k.cyl(k.pilih([PUTIH, 0xe2574c, 0x2b7a9b, KUNING]), -L / 2 + 0.2 + i * 0.2, 1.63, -0.14, 0.11, 0.13); });
    });
  }
  function kulkas(k, x, y, z, ry) { k.at(x, y, z, ry || 0, 1, function () { k.box(0xdfe5e4, 0, 0.04, 0, 0.6, 1.1, 0.6); k.box(0xdfe5e4, 0, 1.16, 0, 0.6, 0.54, 0.6); k.box(GELAP, 0.24, 0.7, 0.32, 0.03, 0.36, 0.03); k.box(GELAP, 0.24, 1.22, 0.32, 0.03, 0.26, 0.03); }); }
  function rak(k, x, y, z, ry, w, h) {
    k.at(x, y, z, ry || 0, 1, function () {
      k.box(KAMPER, -w / 2, 0, 0, 0.03, h, 0.3); k.box(KAMPER, w / 2, 0, 0, 0.03, h, 0.3);
      deret(0.02, h - 0.03, 0.36, function (v, i, n) { k.box(KAMPER, 0, v, 0, w, 0.03, 0.3); if (i < n) tiap(Math.floor(w / 0.12), function (j) { if (k.rnd() < 0.75) k.box(k.pilih(BAJU), -w / 2 + 0.08 + j * 0.12, v + 0.03, 0, 0.07, 0.2 + k.rnd() * 0.08, 0.2); }); });
    });
  }
  function pot(k, x, y, z, s) { k.cyl(0xc9663a, x, y, z, 0.36 * s, 0.34 * s); k.bola(k.pilih(DAUN), x, y + 0.62 * s, z, 0.62 * s, 0.74 * s, 0.62 * s, 'l'); }
  function lampu(k, x, y, z) { k.box(0x33474b, x, y + 0.24, z, 0.015, 0.5, 0.015); k.cyl(0xfff0b8, x, y, z, 0.32, 0.22, 'e'); }

  /* ==================== lapisan dinding ==================== */
  // bagi bidang u0..u1 jadi strip, dipotong di bukaan
  function strip(u0, u1, v0, v1, jarak, buka, fn) {
    var t = [u0, u1], u; for (u = u0 + jarak; u < u1 - 0.02; u += jarak) t.push(u);
    buka.forEach(function (b) { t.push(b[0], b[1]); });
    t = t.filter(function (a) { return a >= u0 - 1e-6 && a <= u1 + 1e-6; }).sort(function (a, b) { return a - b; });
    for (var i = 0; i + 1 < t.length; i++) {
      var a = t[i], b = t[i + 1], c = (a + b) / 2; if (b - a < 0.02) continue;
      var potong = buka.filter(function (q) { return c > q[0] && c < q[1]; }).sort(function (p, q) { return p[2] - q[2]; }), v = v0;
      potong.forEach(function (q) { if (q[2] - v > 0.03) fn(a, b, v, q[2], i); v = Math.max(v, q[3]); });
      if (v1 - v > 0.03) fn(a, b, v, v1, i);
    }
  }
  // o: u0,u1,v0,v1, buka[[u0,u1,v0,v1]], tebal, stud, dalam, rangka, luar (nomor lapis), kulit 'papan'|'logam', warna, isi
  function dinding(k, o) {
    var t = o.tebal, B = o.buka || [], kr = o.warnaRangka || PINUS;
    k.lapis(o.rangka);
    k.box(kr, (o.u0 + o.u1) / 2, o.v0, 0, o.u1 - o.u0, 0.045, t); k.box(kr, (o.u0 + o.u1) / 2, o.v1 - 0.09, 0, o.u1 - o.u0, 0.045, t); k.box(kr, (o.u0 + o.u1) / 2, o.v1 - 0.045, 0, o.u1 - o.u0, 0.045, t);
    B.forEach(function (b) {
      [b[0] - 0.06, b[1] + 0.06].forEach(function (u) { k.box(kr, u, o.v0 + 0.045, 0, 0.076, o.v1 - o.v0 - 0.135, t); });
      k.box(kr, (b[0] + b[1]) / 2, b[3] + 0.01, 0, b[1] - b[0] + 0.05, 0.16, t); if (b[2] > o.v0 + 0.1) k.box(kr, (b[0] + b[1]) / 2, b[2] - 0.045, 0, b[1] - b[0] + 0.05, 0.04, t);
      [b[0] - 0.02, b[1] + 0.02].forEach(function (u) { k.baut(GELAP, [u, b[3] + 0.09, t / 2], [u, b[3] + 0.09, t / 2 + 0.012], 0.03); });
    });
    deret(o.u0 + 0.02, o.u1 - 0.02, o.stud, function (u) {
      strip(u - 0.019, u + 0.019, o.v0 + 0.045, o.v1 - 0.09, 9, B, function (a, b, c, d) { k.box(kr, u, c, 0, 0.038, d - c, t); });
    });
    deret(o.u0 + 0.3, o.u1 - 0.3, 1.2, function (u) { k.cyl(BAJA, u, o.v0 - 0.12, 0, 0.016, 0.2); k.baut(GELAP, [u, o.v0 + 0.045, 0], [u, o.v0 + 0.065, 0], 0.032); });
    if (o.isi !== 0) strip(o.u0 + 0.04, o.u1 - 0.04, o.v0 + 0.05, o.v1 - 0.1, o.stud, B, function (a, b, c, d) { if (b - a > 0.12) k.box(0xf6d77a, (a + b) / 2, c + 0.01, -0.005, b - a - 0.05, d - c - 0.02, t * 0.72); });
    k.lapis(o.dalam);
    strip(o.u0, o.u1, o.v0, o.v1, 1.2, B, function (a, b, c, d) { k.box(o.warnaDalam || 0xf7f1e2, (a + b) / 2, c, -t / 2 - 0.012, b - a - 0.008, d - c, 0.016); });
    k.lapis(o.luar);
    strip(o.u0, o.u1, o.v0, o.v1, 1.2, B, function (a, b, c, d) { k.box(o.warnaPapan || 0xc9b58c, (a + b) / 2, c, t / 2 + 0.01, b - a - 0.008, d - c, 0.014); });
    deret(o.v0 + 0.1, o.v1 - 0.1, 0.6, function (v) { strip(o.u0, o.u1, v, v + 0.05, 9, B.filter(function (b) { return v > b[2] - 0.05 && v < b[3]; }), function (a, b) { k.box(KAMPER, (a + b) / 2, v, t / 2 + 0.03, b - a, 0.045, 0.025); }); });
    var lebar = o.kulit === 'logam' ? 0.4 : 0.14;
    strip(o.u0, o.u1, o.v0 - (o.turun || 0), o.v1, lebar, B, function (a, b, c, d, i) {
      var w = o.warna[i % o.warna.length];
      k.box(w, (a + b) / 2, c, t / 2 + 0.054, b - a - (o.kulit === 'logam' ? 0 : 0.012), d - c, 0.02);
      if (o.kulit === 'logam') k.box(w, a, c, t / 2 + 0.075, 0.022, d - c, 0.035);
    });
    B.forEach(function (b) { if (!b[4]) jendela(k, b, t / 2 + 0.02, o.warnaKusen || GELAP, b[5] || Math.max(1, Math.round((b[1] - b[0]) / 0.65))); });
  }
  function jendela(k, b, n, c, daun) {
    var w = b[1] - b[0], h = b[3] - b[2], u = (b[0] + b[1]) / 2;
    k.box(c, u, b[2], n, w, 0.05, 0.12); k.box(c, u, b[3] - 0.05, n, w, 0.05, 0.12); k.box(c, b[0] + 0.025, b[2], n, 0.05, h, 0.12); k.box(c, b[1] - 0.025, b[2], n, 0.05, h, 0.12);
    k.box(BETON, u, b[2] - 0.05, n + 0.06, w + 0.12, 0.04, 0.16);
    tiap(daun, function (i) {
      var a = b[0] + 0.05 + i * (w - 0.1) / daun, e = (w - 0.1) / daun, m = a + e / 2;
      k.box(c, a + 0.02, b[2] + 0.05, n + 0.02, 0.04, h - 0.1, 0.05); k.box(c, a + e - 0.02, b[2] + 0.05, n + 0.02, 0.04, h - 0.1, 0.05); k.box(c, m, b[2] + 0.05, n + 0.02, e, 0.04, 0.05); k.box(c, m, b[3] - 0.09, n + 0.02, e, 0.04, 0.05);
      k.kaca(m, b[2] + 0.08, n + 0.02, e - 0.06, h - 0.16, 0.012); k.box(BAJA, a + e - 0.03, b[2] + h * 0.45, n + 0.06, 0.02, 0.12, 0.03);
    });
  }

  /* ==================== atap limas ==================== */
  // o: ox,oz tepi bawah; ix,iz tepi atas; yo,yi tinggi; L: [rangka, reng, genteng]
  function limas(k, o) {
    tiap(4, function (s) {
      var px = s % 2 === 0, sg = s < 2 ? 1 : -1, oh = px ? o.ox : o.oz, ih = px ? o.ix : o.iz, od = px ? o.oz : o.ox, id = px ? o.iz : o.ix;
      var run = od - id, rise = o.yi - o.yo, len = hypot(run, rise), a = rise / len, b = run / len;
      function v3(u, y, d) { return px ? [u, y, sg * d] : [sg * d, y, u]; }
      function T(u, v, n) { return v3(u, o.yo + rise * v + n * b, od - run * v + n * a); }
      var Y = v3(0, b, a), Z = v3(0, -a, b), X = [Y[1] * Z[2] - Y[2] * Z[1], Y[2] * Z[0] - Y[0] * Z[2], Y[0] * Z[1] - Y[1] * Z[0]];
      function hw(v) { return oh + (ih - oh) * v; }
      function baris(kind, c, v, n, tebal, lebar, kurang) { k.sumbu(kind, c, X, Y, Z, T(0, v, n), 2 * hw(v) - (kurang || 0), tebal, lebar); }
      k.lapis(o.L[0]);
      deret(-oh + 0.12, oh - 0.12, 0.35, function (u) { var e = Math.min(1, (oh - Math.abs(u)) / (oh - ih)); if (e * len > 0.2) k.bar(KAMPER, T(u, 0, 0.04), T(u, e, 0.04), 0.08, 0.06); });
      k.sumbu('b', JATI, X, [0, 1, 0], v3(0, 0, 1), v3(0, o.yo + 0.02, od + 0.03), 2 * oh + 0.06, 0.18, 0.03);
      k.lapis(o.L[1]);
      deret(0.1 / len, 1 - 0.1 / len, 0.19 / len, function (v, i) { baris('b', i % 2 ? 0xd8b283 : 0xcfa674, v, 0.09, 0.014, 0.185); });
      deret(0.12 / len, 1 - 0.12 / len, 0.3 / len, function (v) { baris('b', 0xd4dde0, v, 0.1, 0.006, 0.29, 0.05); });
      deret(0.03 / len, 1 - 0.05 / len, 0.25 / len, function (v) { baris('b', PINUS, v, 0.122, 0.03, 0.04); });
      k.lapis(o.L[2]);
      deret(0.08 / len, 1 - 0.08 / len, 0.25 / len, function (v) {
        var h = hw(v); for (var u = -Math.floor(h / 0.2) * 0.2; u <= h; u += 0.2) if (Math.abs(u) < h + 0.06) k.sumbu('t', k.pilih(GENTENG), X, Y, Z, T(u, v, 0.152), 0.205, 0.05, 0.31);
      });
    });
    sudut(1, 1, function (x, z) {
      var A = [x * o.ox, o.yo, z * o.oz], B = [x * o.ix, o.yi, z * o.iz], n = hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]);
      k.lapis(o.L[0]); k.bar(JATI, [A[0], A[1] + 0.02, A[2]], [B[0], B[1] + 0.02, B[2]], 0.14, 0.08);
      k.lapis(o.L[2]); deret(0.1 / n, 1, 0.27 / n, function (t) {
        var e = Math.min(1, t + 0.32 / n), f = function (q) { return [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q + 0.2, A[2] + (B[2] - A[2]) * q]; };
        k.arah('b', 0xb4552f, f(t), f(e), 0.09, 0.36);
      });
    });
  }

  /* ==================== joglo mungil ==================== */
  function joglo(k) {
    var F = 0.34, i;
    /* pondasi dan lantai */
    k.lapis(0);
    k.box(0xb9b7ab, 0, 0, 0, 8.5, 0.05, 8); k.box(BETON, 0, 0.03, 0, 7.5, 0.25, 6.9);
    deret(-3.55, 3.55, 0.4, function (x) { [-3.47, 3.47].forEach(function (z) { k.box(k.pilih([0x9aa19b, 0x8b938e, 0xa9afa6]), x, 0.02, z, 0.38, 0.3, 0.16); }); });
    deret(-3.2, 3.2, 0.4, function (z) { [-3.77, 3.77].forEach(function (x) { k.box(k.pilih([0x9aa19b, 0x8b938e, 0xa9afa6]), x, 0.02, z, 0.16, 0.3, 0.38); }); });
    for (i = 0; i < 17; i++) for (var j = 0; j < 15; j++) { var tx = -3.36 + i * 0.42, tz = -2.94 + j * 0.42, pola = (i + j) % 2; k.box(j > 9 && (i === 8 || pola) ? (pola ? 0xc98a62 : 0xf1e3c6) : pola ? 0xe9dcc2 : 0xddcba8, tx, 0.28, tz, 0.405, 0.06, 0.405, 'f'); }
    k.box(0xaab0a7, 0, 0, 3.86, 2.6, 0.12, 0.62); k.box(0xb8beb4, 0, 0, 3.72, 2.3, 0.23, 0.36);
    /* rangka utama: umpak, soko guru, blandar, tumpang sari */
    k.lapis(1);
    sudut(1.6, 1.3, function (x, z, n, q) {
      k.box(0x7f8783, x, F, z, 0.4, 0.05, 0.4); k.raw('u', 0x8f9792, 0.38, 0, 0, 0, 0.2, 0, 0, 0, 0.38, x, F + 0.15, z);
      k.cyl(BAJA, x, F + 0.2, z, 0.05, 0.08); k.box(JATI, x, F + 0.25, z, 0.2, 2.62, 0.2);
      k.box(0x6b4224, x, F + 0.25, z, 0.23, 0.06, 0.23); k.box(0x6b4224, x, 2.98, z, 0.24, 0.05, 0.24);
      [2.28, 2.56].forEach(function (y) { k.baut(GELAP, [x - 0.12, y, z], [x + 0.12, y, z], 0.035); k.baut(GELAP, [x, y + 0.05, z - 0.12], [x, y + 0.05, z + 0.12], 0.035); });
      k.bar(JATI2, [x, 2.62, z], [q[0] * 3.1, 2.62, z], 0.12, 0.08); k.bar(JATI2, [x, 2.58, z], [x, 2.58, q[1] * 2.8], 0.12, 0.08);
      [[2.95, 0], [0, 2.65]].forEach(function (p) { if (p[0]) k.baut(GELAP, [q[0] * p[0], 2.62, z - 0.06], [q[0] * p[0], 2.62, z + 0.06], 0.03); else k.baut(GELAP, [x - 0.06, 2.58, q[1] * p[1]], [x + 0.06, 2.58, q[1] * p[1]], 0.03); });
      k.baut(GELAP, [x, 3.36, z], [x, 3.4, z], 0.05);
    });
    function gelang(hx, hz, y, h, t, c, lebih) {
      [-1, 1].forEach(function (s) { k.box(c, 0, y, s * hz, 2 * hx + lebih, h, t); k.box(c, s * hx, y, 0, t, h, 2 * hz + lebih); });
      sudut(hx, hz, function (x, z) { k.cyl(0x5d3a20, x, y + h * 0.3, z, 0.03, h * 0.9); });
    }
    gelang(1.6, 1.3, 3.2, 0.17, 0.16, JATI, 0.5); gelang(1.6, 1.3, 2.86, 0.12, 0.07, JATI2, 0);
    [0.1, 0.2, 0.3].forEach(function (g, n) { gelang(1.6 + g, 1.3 + g, 3.37 + n * 0.11, 0.1, 0.12, n % 2 ? JATI : JATI2, 0.18); });
    [0.1, 0.22, 0.34, 0.46, 0.58].forEach(function (g, n) { gelang(1.6 - g, 1.3 - g, 3.37 + n * 0.1, 0.095, 0.1, n % 2 ? JATI2 : JATI, 0); });
    k.box(JATI, 0, 3.86, 0, 0.1, 0.1, 1.5); k.box(JATI, 0, 3.86, 0, 2.1, 0.1, 0.1);
    var tiang = []; [-3.1, -1.6, 1.6, 3.1].forEach(function (x) { tiang.push([x, 2.8], [x, -2.8]); }); [-3.1, 3.1].forEach(function (x) { tiang.push([x, 1.3], [x, -1.3]); });
    tiang.forEach(function (p) {
      k.raw('u', 0x8f9792, 0.27, 0, 0, 0, 0.17, 0, 0, 0, 0.27, p[0], F + 0.085, p[1]); k.box(JATI, p[0], F + 0.17, p[1], 0.12, 2.2, 0.12); k.box(0x6b4224, p[0], F + 0.17, p[1], 0.145, 0.05, 0.145);
      k.baut(GELAP, [p[0] - 0.08, F + 0.32, p[1]], [p[0] + 0.08, F + 0.32, p[1]], 0.03);
      if (p[1] > 2) [-1, 1].forEach(function (s) { if (Math.abs(p[0] + s * 0.45) < 3.2) k.bar(JATI2, [p[0] + s * 0.05, 2.32, p[1]], [p[0] + s * 0.42, 2.7, p[1]], 0.07, 0.05); });
    });
    gelang(3.1, 2.8, 2.7, 0.16, 0.12, JATI, 0.4);
    /* isi rumah */
    k.lapis(2);
    [-1.2, -0.7, -0.2, 0.3, 0.8, 1.25].forEach(function (x) { k.box(KAMPER, x, 2.49, -0.05, 0.05, 0.13, 2.4); });
    deret(-1.42, 1.42, 0.15, function (x, n) { k.box(n % 2 ? 0xdcb484 : 0xd2a874, x, 2.62, x > 0.55 ? 0.35 : 0, 0.142, 0.03, x > 0.55 ? 1.7 : 2.4); });
    ranjang(k, -0.55, 2.65, 0.1, PI / 2, 1.4, 0x9fc6b4); rak(k, -0.6, 2.65, -1.05, 0, 1.2, 0.74); lampu(k, 0, 3.2, 0.2);
    [[-1.45, 1.18, 1.45, 1.18], [1.45, 1.18, 1.45, -0.5], [0.55, -0.5, 1.45, -0.5], [-1.45, -1.18, -1.45, 1.18]].forEach(function (g) {
      var n = hypot(g[2] - g[0], g[3] - g[1]); k.bar(JATI, [g[0], 3.5, g[1]], [g[2], 3.5, g[3]], 0.05, 0.05); k.bar(JATI, [g[0], 2.74, g[1]], [g[2], 2.74, g[3]], 0.04, 0.04);
      deret(0, 1, 0.12 / n, function (t) { k.box(JATI2, g[0] + (g[2] - g[0]) * t, 2.65, g[1] + (g[3] - g[1]) * t, 0.022, 0.84, 0.022); });
    });
    tiap(9, function (n) { var x = -1.3 + n * 0.25, y = F + 0.25 * (n + 1); k.box(0xe2bd8d, x + 0.12, y - 0.03, -0.87, 0.28, 0.035, 0.62); k.box(0xf0e2c4, x + 0.24, F, -0.87, 0.02, y - F - 0.03, 0.6); if (n % 2) k.box(0x7fa48b, x, F + 0.02, -0.56, 0.46, Math.max(0.1, y - F - 0.12), 0.02); });
    k.bar(JATI, [-1.25, F + 1.1, -0.57], [0.9, F + 3.1, -0.57], 0.05, 0.045); [-1.2, -0.45, 0.3, 0.85].forEach(function (x, n) { k.box(GELAP, x, F + 0.25 + n * 0.68, -0.57, 0.03, 0.86, 0.03); });
    dapur(k, -1.3, F, -2.4, 0, 4); kulkas(k, -2.72, F, -2.38);
    [[1.12, -2.05, 0.05, 1.4], [2.1, -1.36, 1.92, 0.05]].forEach(function (d) { k.box(0xf3eddd, d[0], F, d[1], d[2] || 0.05, 2.1, d[3]); });
    tiap(8, function (a) { tiap(6, function (b) { k.box((a + b) % 2 ? 0xcfe6e6 : 0xe6f2f0, 1.27 + a * 0.24, F, -2.66 + b * 0.24, 0.23, 0.01, 0.23, 'f'); }); });
    kloset(k, 1.5, F, -2.48, 0); wastafel(k, 2.15, F, -2.5, 0); k.box(PUTIH, 2.72, F, -2.1, 0.6, 0.06, 1.2); k.kaca(2.4, F, -2.1, 0.02, 1.9, 1.2); k.pipa(BAJA, [2.95, F + 0.9, -2.5], [2.95, F + 2, -2.5], 0.03); k.cyl(BAJA, 2.85, F + 1.98, -2.4, 0.2, 0.02);
    sofa(k, -2.55, F, 0.1, PI / 2, 0xe08b5a); meja(k, -1.75, F - 0.32, 0.15, 0.9, 0.5); k.box(0xe6cda0, -1.9, F + 0.005, 0.1, 2.1, 0.012, 1.7, 'f');
    meja(k, 2.45, F, 0.1, 0.75, 1.3); [-0.35, 0.45].forEach(function (z) { bangku(k, 1.8, F, z); }); orang(k, 1.75, F + 0.03, 0.45, PI / 2, true);
    rak(k, 2.86, F, -0.95, -PI / 2, 0.8, 1.8); lampu(k, 2.3, 1.9, 0.1); pot(k, -2.8, F, 1, 1.1); k.box(PUTIH, 1.08, 1.6, -1.6, 0.06, 0.3, 0.24); k.cyl(0xd8342b, 0.95, F + 0.4, -1.3, 0.13, 0.4);
    /* teras */
    k.box(JATI2, -2.35, F + 0.4, 2.05, 1.2, 0.05, 0.42); [-2.85, -1.85].forEach(function (x) { k.box(JATI, x, F, 2.05, 0.06, 0.4, 0.38); }); k.box(JATI2, -2.35, F + 0.55, 1.86, 1.2, 0.36, 0.03);
    pot(k, 2.8, F, 2.45, 1.2); pot(k, 2.35, F, 2.55, 0.9); lampu(k, 0, 2.15, 2.1); orang(k, -2.2, F + 0.03, 2.02, 0, true);
    /* dinding depan: gebyok */
    k.lapis(3);
    k.box(0x6b4224, 0, F, 1.3, 6, 0.12, 0.14); k.box(JATI, 0, 2.05 + F, 1.3, 6, 0.1, 0.13); k.box(JATI, 0, 2.62, 1.3, 6, 0.08, 0.12);
    [-3.0, -2.3, -1.72, -1.48, -0.85, 0.85, 1.48, 1.72, 2.3, 3.0].forEach(function (x) { k.box(JATI, x, F + 0.12, 1.3, 0.08, 2.2, 0.12); });
    [-2.65, -2.01, -1.16, 1.16, 2.01, 2.65].forEach(function (x) {
      k.box(JATI2, x, F + 0.16, 1.3, 0.5, 0.7, 0.05); k.box(0x6b4224, x, F + 0.26, 1.33, 0.34, 0.5, 0.03); k.bola(KUNING, x, F + 0.51, 1.35, 0.13, 0.13, 0.03); k.box(JATI, x, F + 0.86, 1.3, 0.56, 0.05, 0.1);
      deret(F + 0.98, F + 1.98, 0.1, function (y) { k.box(JATI2, x, y, 1.3, 0.5, 0.055, 0.045); });
    });
    [-0.42, 0.42].forEach(function (x) {
      [F + 0.14, F + 0.95, F + 1.9].forEach(function (y) { k.box(JATI2, x, y, 1.32, 0.8, 0.12, 0.06); }); [-0.36, 0.36].forEach(function (a) { k.box(JATI2, x + a, F + 0.14, 1.32, 0.09, 1.88, 0.06); });
      k.box(0x6b4224, x, F + 0.26, 1.31, 0.63, 0.69, 0.03); k.box(JATI, x, F + 0.36, 1.33, 0.42, 0.48, 0.03); k.box(0x6b4224, x, F + 1.07, 1.31, 0.63, 0.83, 0.03); k.bola(JATI2, x, F + 1.48, 1.335, 0.42, 0.56, 0.03);
      [F + 0.4, F + 1.1, F + 1.7].forEach(function (y) { k.cyl(BAJA, x * 1.98, y, 1.36, 0.03, 0.1); }); k.bola(KUNING, x * 0.2, F + 1.02, 1.37, 0.06);
    });
    deret(-2.95, 2.95, 0.16, function (x) { k.box(JATI2, x, F + 2.15, 1.3, 0.04, 0.16, 0.05); }); k.kaca(0, F + 2.15, 1.27, 5.9, 0.16, 0.012);
    /* dinding kanan, belakang, kiri: lapis demi lapis */
    var PAPAN = [0xa87649, 0x9d6c41, 0xb1804f], v0 = 0.55, v1 = 2.7;
    function bata(u0, u1, L) { k.lapis(L); tiap(3, function (r) { strip(u0, u1, 0, 1, 0.22, [], function (a, b) { k.box(k.pilih([0xc9744c, 0xbd6840, 0xd38159]), (a + b) / 2, F + r * 0.07, 0, b - a - 0.012, 0.062, 0.12); }); }); }
    k.at(3.06, 0, 0, PI / 2, 1, function () {
      bata(-1.24, 2.74, 5);
      dinding(k, { u0: -1.24, u1: 2.74, v0: v0, v1: v1, tebal: 0.07, stud: 0.45, buka: [[-0.755, 0.455, 1.295, 2.205], [1.495, 2.005, 1.845, 2.255]], dalam: 4, rangka: 5, luar: 6, warna: PAPAN, warnaKusen: 0x6b4224, warnaRangka: KAMPER });
      k.lapis(5); [[-1.2, -0.8], [1.2, 0.5], [2.7, 2.05]].forEach(function (d) { k.bar(KAMPER, [d[0], 0.59, 0], [d[1], 1.5, 0], 0.045, 0.06); k.bar(KAMPER, [d[1], 1.5, 0], [d[0], 2.41, 0], 0.045, 0.06); });
    });
    k.at(-3.06, 0, 0, -PI / 2, 1, function () { bata(-2.74, 1.24, 7); dinding(k, { u0: -2.74, u1: 1.24, v0: v0, v1: v1, tebal: 0.07, stud: 0.45, buka: [[-0.455, 0.755, 1.295, 2.205]], dalam: 7, rangka: 7, luar: 7, warna: PAPAN, warnaKusen: 0x6b4224, warnaRangka: KAMPER }); });
    k.at(0, 0, -2.76, PI, 1, function () { bata(-3.0, 3.0, 8); dinding(k, { u0: -3.0, u1: 3.0, v0: v0, v1: v1, tebal: 0.07, stud: 0.45, buka: [[0.6, 1.9, 1.3, 2.2]], dalam: 8, rangka: 8, luar: 8, warna: PAPAN, warnaKusen: 0x6b4224, warnaRangka: KAMPER }); });
    /* atap bawah (emper) dan atap atas (brunjung) */
    limas(k, { ox: 4.155, oz: 4, ix: 1.75, iz: 1.595, yo: 2.3, yi: 3.688, L: [9, 10, 11] });
    limas(k, { ox: 2.1125, oz: 1.9533, ix: 0.6475, iz: 0.02, yo: 3.62, yi: 6.5, L: [9, 10, 12] });
    k.lapis(9); k.box(JATI, 0, 6.32, 0, 1.5, 0.2, 0.12); [-0.55, 0.55].forEach(function (x) { k.box(JATI, x, 4.5, 0, 0.12, 1.85, 0.12); k.box(JATI, x, 4.4, 0, 0.12, 0.14, 2.7); k.bar(JATI2, [x, 4.6, 0.5], [x, 5.4, 0.04], 0.07, 0.05); k.bar(JATI2, [x, 4.6, -0.5], [x, 5.4, -0.04], 0.07, 0.05); });
    k.lapis(12); deret(-0.75, 0.75, 0.25, function (x) { k.box(0xb4552f, x, 6.62, 0, 0.27, 0.12, 0.24); }); [-0.8, 0.8].forEach(function (x) { k.box(0xb4552f, x, 6.66, 0, 0.1, 0.3, 0.2); k.bola(0xb4552f, x, 7, 0, 0.16); });
    k.cyl(0xb4552f, 0, 6.72, 0, 0.2, 0.14); k.bola(KUNING, 0, 6.98, 0, 0.24); k.cyl(KUNING, 0, 7.05, 0, 0.05, 0.3);
    /* talang */
    k.lapis(11);
    [-1, 1].forEach(function (s) {
      k.box(BESI, 0, 2.2, s * 4.12, 8.5, 0.02, 0.13); k.box(BESI, 0, 2.2, s * 4.18, 8.5, 0.11, 0.015); k.box(BESI, s * 4.27, 2.2, 0, 0.13, 0.02, 8.2); k.box(BESI, s * 4.33, 2.2, 0, 0.015, 0.11, 8.2);
      deret(-3.9, 3.9, 0.65, function (u) { k.box(GELAP, u, 2.18, s * 4.12, 0.025, 0.02, 0.16); k.box(GELAP, s * 4.27, 2.18, u, 0.16, 0.02, 0.025); });
      deret(0.12, 2.15, 0.13, function (y) { k.bola(BESI, s * 4.27, y, 4.12, 0.07, 0.09, 0.07); });
    });
  }

  /* ==================== tiny home ==================== */
  function tiny(k) {
    var W = 1.8288, D = 3.6576, H = 2.845, i;
    k.lapis(0);
    k.box(0xb9b7ab, 0, 0, 0, 4.7, 0.06, 8.6); k.box(0xf0a7a0, 0, 0.05, 0, 3.8, 0.1, 7.5); k.box(BETON, 0, 0.15, 0, 3.72, 0.13, 7.4);
    deret(-1.7, 1.7, 0.4, function (x) { k.pipa(BESI, [x, 0.17, -3.78], [x, 0.17, 3.78], 0.02); }); deret(-3.5, 3.5, 0.4, function (z) { k.pipa(BESI, [-1.95, 0.19, z], [1.95, 0.19, z], 0.02); });
    tiap(4, function (a) { tiap(2, function (b) { k.box(k.pilih([0xc9cfc4, 0xbcc4b8]), -0.78 + a * 0.52, 0.02, 4.02 + b * 0.5, 0.48, 0.07, 0.46); }); });
    deret(-1.62, 1.62, 0.18, function (x, n) { [[-3.4, -1.2], [-1.2, 0.7], [0.7, 2.4]].forEach(function (p, m) { k.box((n + m) % 3 ? 0xe0bd8b : 0xd6ae78, x, 0.28, (p[0] + p[1]) / 2, 0.172, 0.02, p[1] - p[0] - 0.01, 'f'); }); });
    k.at(0, 0.3, 0, 0, 1, function () {
      /* isi rumah */
      k.lapis(1);
      sofa(k, -1.2, 0, 1.15, PI / 2, 0x6fa8a0); k.box(KAMPER, -0.4, 0, 1.15, 0.5, 0.36, 0.9); k.box(0xdfe8d2, -0.7, 0.005, 1.15, 1.7, 0.012, 2.2, 'f');
      dapur(k, -1.3, 0, -1.35, PI / 2, 4); kulkas(k, -1.3, 0, -2.95, PI / 2); meja(k, 1.25, 0, 1.7, 0.6, 0.9); bangku(k, 0.72, 0, 1.5); bangku(k, 0.72, 0, 1.95); orang(k, 0.7, 0.02, 1.5, PI / 2, true);
      tiap(9, function (n) { var z = 0.9 - n * 0.2, y = 0.23 * (n + 1); k.box(0xead8b5, 1.32, y - 0.03, z, 0.7, 0.035, 0.24); k.box(0xf3e7cd, 1.32, 0, z - 0.1, 0.66, y - 0.03, 0.02); k.box(0xf3e7cd, 1.0, 0, z, 0.02, y - 0.03, 0.2); if (n % 2 && n > 1) tiap(2, function (q) { k.box(k.pilih(BAJU), 0.985, 0.1 + q * 0.5, z, 0.03, 0.26, 0.24); }); });
      k.bar(GELAP, [0.95, 1.05, 0.95], [0.95, 2.9, -0.75], 0.04, 0.04); [0.8, 0.2, -0.4].forEach(function (z, n) { k.box(GELAP, 0.95, 0.35 + n * 0.62, z, 0.025, 0.86, 0.025); });
      /* loteng */
      [-3.4, -3, -2.6, -2.2, -1.8, -1.4, -1].forEach(function (z) { k.box(PINUS, 0, 2.08, z, 3.3, 0.14, 0.045); [-1.6, 1.6].forEach(function (x) { k.box(BAJA, x, 2.06, z, 0.07, 0.17, 0.09); }); });
      k.box(PINUS, 0, 2.04, -0.85, 3.3, 0.2, 0.09); deret(-1.55, 1.55, 0.2, function (x, n) { k.box(n % 2 ? 0xe5c594 : 0xdab782, x, 2.22, -2.15, 0.194, 0.025, 2.65); });
      ranjang(k, -0.25, 2.25, -2.35, PI / 2, 1.5, 0xf08a4b); k.bar(GELAP, [-1.6, 3.15, -0.85], [0.85, 3.15, -0.85], 0.04, 0.04); deret(-1.6, 0.85, 0.12, function (x) { k.box(GELAP, x, 2.24, -0.85, 0.02, 0.9, 0.02); });
      /* kamar mandi */
      k.box(0xf7f1e2, 0.18, 0, -2.5, 0.09, 2.02, 1.95); k.box(0xf7f1e2, 0.95, 0, -1.5, 1.45, 2.02, 0.09); tiap(6, function (a) { tiap(8, function (b) { k.box((a + b) % 2 ? 0xcfe6e6 : 0xe6f2f0, 0.36 + a * 0.24, 0, -3.35 + b * 0.24, 0.23, 0.012, 0.23, 'f'); }); });
      kloset(k, 0.55, 0, -3.2, 0); wastafel(k, 1.35, 0, -1.82, PI); k.box(PUTIH, 1.2, 0, -3.05, 0.8, 0.08, 0.8); k.kaca(0.8, 0.08, -3.05, 0.02, 1.8, 0.8); k.pipa(BAJA, [1.52, 0.9, -3.35], [1.52, 1.9, -3.35], 0.03); k.cyl(BAJA, 1.4, 1.88, -3.2, 0.18, 0.02);
      k.box(PUTIH, 0, 2.35, 2.2, 0.8, 0.28, 0.2); lampu(k, -0.4, 1.75, 1.15); lampu(k, 1.25, 1.65, 1.7); pot(k, -1.4, 0, 2.15, 0.9);
      k.box(KAYU, 0, 0, 2.48 + 0.55, 3.3, 0.03, 0.95, 'f');
      /* dinding kanan lima lapis, kiri, belakang */
      var LOGAM = [0x53696c, 0x587074];
      k.at(W - 0.07, 0, 0, PI / 2, 1, function () { dinding(k, { u0: -D, u1: D, v0: 0, v1: H, tebal: 0.14, stud: 0.4064, buka: [[-2.3, -1.1, 0.8, 1.9], [-0.1, 0.8, 1.1, 1.75], [2.3, 3, 1.3, 1.8]], dalam: 2, rangka: 3, luar: 4, kulit: 'logam', warna: LOGAM, warnaKusen: 0x24353a }); });
      k.at(-W + 0.07, 0, 0, -PI / 2, 1, function () { dinding(k, { u0: -D, u1: D, v0: 0, v1: H, tebal: 0.14, stud: 0.4064, buka: [[0.4, 1.9, 0.8, 2.0], [-1.9, -0.9, 1.12, 1.72]], dalam: 5, rangka: 5, luar: 5, kulit: 'logam', warna: LOGAM, warnaKusen: 0x24353a }); });
      var CEDAR = [0xd08f55, 0xc68349, 0xda9b62];
      k.at(0, 0, -D + 0.07, PI, 1, function () { dinding(k, { u0: -W + 0.15, u1: W - 0.15, v0: 0, v1: H, tebal: 0.14, stud: 0.4064, buka: [[-0.5, 0.5, 2.3, 2.75]], dalam: 6, rangka: 6, luar: 6, warna: CEDAR, warnaKusen: 0x24353a }); });
      /* depan: pintu kaca ganda di bawah teras beratap */
      k.at(0, 0, 2.48, 0, 1, function () {
        dinding(k, { u0: -W + 0.15, u1: W - 0.15, v0: 0, v1: H, tebal: 0.14, stud: 0.4064, buka: [[-0.95, 0.95, 0.02, 2.1, 1]], dalam: 7, rangka: 7, luar: 7, warna: CEDAR });
        k.lapis(7); [-0.92, 0.92].forEach(function (x) { k.box(0x24353a, x, 0, 0.08, 0.06, 2.1, 0.14); }); k.box(0x24353a, 0, 2.05, 0.08, 1.9, 0.06, 0.14);
        [-0.45, 0.45].forEach(function (x) { [-0.4, 0.4].forEach(function (a) { k.box(0x24353a, x + a, 0.03, 0.1, 0.09, 2, 0.05); }); [0.03, 0.95, 1.94].forEach(function (y) { k.box(0x24353a, x, y, 0.1, 0.8, 0.09, 0.05); }); k.kaca(x, 0.1, 0.1, 0.74, 1.86, 0.015); k.pipa(KUNING, [x * 0.2, 0.95, 0.16], [x * 0.2, 1.25, 0.16], 0.03); [0.3, 1, 1.8].forEach(function (y) { k.cyl(BAJA, x * 1.93, y, 0.14, 0.025, 0.1); }); });
      });
      /* pelana ujung */
      [[-D + 0.07, 6], [2.48, 7]].forEach(function (g) { k.lapis(g[1]); deret(-1.6, 1.6, 0.16, function (x) { var h = 1.72 - Math.abs(x); if (h > 0.08) { k.box(k.pilih(CEDAR), x, H, g[0] + (g[0] > 0 ? 0.1 : -0.1), 0.15, h, 0.03); if (Math.abs(x) > 0.45) k.box(PINUS, x, H, g[0], 0.04, h, 0.09); } }); });
      /* rangka atap, papan, logam, panel surya */
      var puncak = 4.72, kaki = 2.9, bx = 1.98; function A(s, t, n) { var q = Math.SQRT1_2; return [s * (0.04 + (bx - 0.04) * t + n * q), puncak - (bx - 0.04) * t + n * q]; }
      function bidang(s, t0, t1, n, z0, z1, tebal, c, kind) { var a = A(s, t0, n), b = A(s, t1, n), q = Math.SQRT1_2; k.sumbu(kind || 'b', c, [s * q, -q, 0], [s * q, q, 0], [0, 0, s], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2], hypot(a[0] - b[0], a[1] - b[1]), tebal, z1 - z0); }
      k.lapis(8); k.box(PINUS, 0, puncak - 0.34, 0, 0.09, 0.36, 2 * D);
      deret(-D + 0.02, D - 0.02, 0.4064, function (z) { [-1, 1].forEach(function (s) { bidang(s, 0, 1, -0.09, z - 0.019, z + 0.019, 0.18, PINUS); k.box(BAJA, s * 0.06, puncak - 0.3, z, 0.03, 0.2, 0.06); k.box(BAJA, s * 1.76, H - 0.02, z, 0.09, 0.12, 0.05); }); });
      [-1, 1].forEach(function (s) {
        k.lapis(9);
        deret(-D + 0.22, D - 0.24, 0.4064, function (z) { bidang(s, 0.03, 0.95, -0.08, z - 0.17, z + 0.17, 0.12, 0xf6d77a); });
        tiap(3, function (a) { tiap(6, function (b) { bidang(s, a / 3 + 0.004, (a + 1) / 3 - 0.004, 0.02, -D - 0.1 + b * 1.255, -D - 0.1 + (b + 1) * 1.255 - 0.01, 0.018, b % 2 ? 0xcfb98d : 0xc4ad7f); }); });
        bidang(s, 0, 1.01, 0.034, -D - 0.1, D + 0.1, 0.006, 0x8fb7c4);
        k.lapis(10);
        for (i = 0; i < 18; i++) { var za = -D - 0.12 + i * 0.4175; bidang(s, 0, 1.05, 0.05, za, za + 0.4175, 0.014, i % 2 ? 0x5f767a : 0x5a7175); bidang(s, 0, 1.05, 0.075, za - 0.012, za + 0.012, 0.045, 0x5a7175); }
        bidang(s, 1.04, 1.07, 0.02, -D - 0.12, D + 0.12, 0.12, 0x40565a); bidang(s, 0, 1.06, -0.03, D + 0.1, D + 0.13, 0.2, 0x40565a); bidang(s, 0, 1.06, -0.03, -D - 0.13, -D - 0.1, 0.2, 0x40565a);
      });
      k.box(0x40565a, 0, puncak + 0.05, 0, 0.22, 0.05, 2 * D + 0.26);
      k.lapis(11);
      tiap(4, function (a) { var z0 = -2.6 + a * 1.1; bidang(1, 0.18, 0.84, 0.17, z0, z0 + 1.04, 0.035, 0xc9d3d6); bidang(1, 0.2, 0.82, 0.195, z0 + 0.03, z0 + 1.01, 0.01, SURYA); tiap(5, function (c) { bidang(1, 0.2 + c * 0.124, 0.206 + c * 0.124, 0.202, z0 + 0.03, z0 + 1.01, 0.008, 0x7fa3c7); }); [0.34, 0.68].forEach(function (c) { bidang(1, 0.2, 0.82, 0.202, z0 + c - 0.005, z0 + c + 0.005, 0.008, 0x7fa3c7); }); });
      [0.3, 0.72].forEach(function (t) { bidang(1, t - 0.015, t + 0.015, 0.13, -2.7, 1.9, 0.045, BAJA); });
      k.lapis(5); k.box(PUTIH, -2.15, 0.05, -2.6, 0.32, 0.6, 0.85); k.cyl(0x9aa8a6, -2.33, 0.12, -2.65, 0.02, 0.4); k.pipa(PUTIH, [-1.98, 0.6, -2.4], [-1.98, 2.4, -2.4], 0.07);
    });
  }

  /* ==================== gedung tinggi ==================== */
  function panelSurya(k, x, y, z, w, d) {
    var nx = Math.max(1, Math.floor(w / 1.75)), nz = Math.max(1, Math.floor(d / 1.55)), c = Math.cos(0.3), s = Math.sin(0.3);
    tiap(nz, function (b) {
      var pz = z - d / 2 + (b + 0.5) * d / nz;
      k.box(BAJA, x, y + 0.3, pz + 0.38, w - 0.3, 0.05, 0.05); k.box(BAJA, x, y + 0.56, pz - 0.38, w - 0.3, 0.05, 0.05);
      tiap(nx, function (a) {
        var px = x - w / 2 + (a + 0.5) * w / nx;
        k.sumbu('b', 0xc9d3d6, [1, 0, 0], [0, c, s], [0, -s, c], [px, y + 0.5, pz], 1.66, 0.04, 1.02); k.sumbu('b', SURYA, [1, 0, 0], [0, c, s], [0, -s, c], [px, y + 0.525, pz + 0.008], 1.6, 0.012, 0.96);
        [-0.4, 0, 0.4].forEach(function (g) { k.sumbu('f', 0x7fa3c7, [1, 0, 0], [0, c, s], [0, -s, c], [px + g, y + 0.533, pz + 0.01], 0.02, 0.012, 0.96); });
        k.box(BAJA, px, y, pz + 0.38, 0.05, 0.32, 0.05); k.box(BAJA, px, y, pz - 0.38, 0.05, 0.58, 0.05);
      });
    });
  }
  function pagar(k, c, a, b, h, jarak) {
    var n = hypot(b[0] - a[0], b[2] - a[2]); k.bar(c, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.05, 0.06); k.bar(c, [a[0], a[1] + h * 0.5, a[2]], [b[0], b[1] + h * 0.5, b[2]], 0.03, 0.03);
    deret(0, 1, jarak / n, function (t) { k.box(c, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 0.045, h, 0.045); });
  }
  function atapHijau(k, y, w, d) {
    k.box(0x8b6a48, 0, y, 0, w - 0.7, 0.12, d - 0.7); k.box(HIJAU, 0, y + 0.12, 0, w - 0.8, 0.1, d - 0.8); k.box(0xf0e4c8, 0, y + 0.2, 0.2, w - 2, 0.05, 1.1); k.box(0xf0e4c8, -w * 0.18, y + 0.2, 0, 1.1, 0.05, d - 2);
    tiap(Math.round(w * d / 9), function () { k.bola(k.pilih(DAUN), (k.rnd() - 0.5) * (w - 2), y + 0.36, (k.rnd() - 0.5) * (d - 2), 0.7, 0.6, 0.7, 'l'); });
    [[-0.3, 0.3], [0.3, 0.28], [0.32, -0.3]].forEach(function (p) { pohon(k, p[0] * w, y + 0.2, p[1] * d, 0.62); }); k.box(KAYU, w * 0.1, y + 0.6, 0.95, 1.7, 0.07, 0.42); k.box(GELAP, w * 0.1 - 0.7, y + 0.2, 0.95, 0.07, 0.4, 0.36); k.box(GELAP, w * 0.1 + 0.7, y + 0.2, 0.95, 0.07, 0.4, 0.36);
    orang(k, w * 0.05, y + 0.25, 0.1); orang(k, -w * 0.18, y + 0.25, d * 0.2);
  }
  function menara(k, w, d, n, skin, atas, tipe) {
    var fh = 3.6, x, z, f, h = n * fh, kx = Math.round((w - 1) / 1.5), kz = Math.round((d - 1) / 1.5);
    for (f = 0; f < n; f++) (function (y) {
      k.box(skin, 0, y, 0, w, 0.3, d); k.box(0xe9e1cf, 0, y + 0.3, 0, w - 1.1, 0.05, d - 1.1, 'f'); k.box(0xf3f0e6, 0, y + fh - 0.1, 0, w - 1.2, 0.05, d - 1.2);
      sudut(w / 2 - 0.55, d / 2 - 0.55, function (a, b) { k.box(skin, a, y + 0.3, b, 0.62, fh - 0.3, 0.62); });
      [-1, 1].forEach(function (s) {
        k.kaca(0, y + 0.35, s * (d / 2 - 0.5), w - 1.4, fh - 0.4, 0.04); k.kaca(s * (w / 2 - 0.5), y + 0.35, 0, 0.04, fh - 0.4, d - 1.4);
        k.box(GELAP, 0, y + 1.15, s * (d / 2 - 0.5), w - 1.4, 0.07, 0.1); k.box(GELAP, s * (w / 2 - 0.5), y + 1.15, 0, 0.1, 0.07, d - 1.4);
        deret(-w / 2 + 1, w / 2 - 1, (w - 2) / kx, function (u) { k.box(skin, u, y + 0.3, s * (d / 2 - 0.42), 0.09, fh - 0.3, 0.22); });
        deret(-d / 2 + 1, d / 2 - 1, (d - 2) / kz, function (u) { k.box(skin, s * (w / 2 - 0.42), y + 0.3, u, 0.22, fh - 0.3, 0.09); });
      });
      /* inti: lift dan tangga */
      k.box(0xc8cdc4, -1, y + 0.3, -1, 3.4, fh - 0.4, 0.2); k.box(0xc8cdc4, -2.7, y + 0.3, 0.2, 0.2, fh - 0.4, 2.4); k.box(0xc8cdc4, 0.7, y + 0.3, 0.2, 0.2, fh - 0.4, 2.4);
      [-1.9, -0.6].forEach(function (a) { k.box(BAJA, a, y + 0.35, 1.36, 1, 2.2, 0.06); k.box(GELAP, a, y + 0.35, 1.4, 0.03, 2.2, 0.03); }); k.box(0xc8cdc4, -1, y + 2.55, 1.36, 3.4, 0.95, 0.14);
      if (tipe === 'hunian') {
        k.box(0xf7f1e2, w * 0.17, y + 0.3, d * 0.3, 0.12, fh - 0.5, d * 0.36); k.box(0xf7f1e2, w * 0.3, y + 0.3, d * 0.04, w * 0.36, fh - 0.5, 0.12); k.box(0xf7f1e2, -w * 0.2, y + 0.3, d * 0.32, 0.12, fh - 0.5, d * 0.3);
        ranjang(k, w * 0.33, y + 0.35, d * 0.24, 0, 1.6, k.pilih([0x7fb5a6, 0xf08a4b, 0x6b8fb5])); rak(k, w * 0.22, y + 0.35, d * 0.16, PI / 2, 1, 1.9);
        sofa(k, -w * 0.02, y + 0.35, d * 0.2, 0, k.pilih([0xe08b5a, 0x6fa8a0, 0x8d86b8])); k.box(KAMPER, -w * 0.02, y + 0.35, d * 0.31, 1.1, 0.36, 0.6);
        meja(k, w * 0.33, y + 0.35, -d * 0.12, 1.4, 0.8); kursi(k, w * 0.33, y + 0.35, -d * 0.12 + 0.75, PI, 0xf08a4b); dapur(k, w * 0.3, y + 0.35, -d * 0.36, 0, 4); ranjang(k, -w * 0.33, y + 0.35, d * 0.28, 0, 1.4);
        orang(k, w * 0.05, y + 0.35, d * 0.36); if (k.rnd() < 0.7) orang(k, w * 0.4, y + 0.35, -d * 0.2);
        k.box(skin, w * 0.2, y + 0.05, d / 2 + 0.55, w * 0.4, 0.18, 1.3); pagar(k, GELAP, [w * 0.01, y + 0.23, d / 2 + 1.15], [w * 0.39, y + 0.23, d / 2 + 1.15], 1, 0.3); pot(k, w * 0.05, y + 0.23, d / 2 + 0.7, 1); pot(k, w * 0.35, y + 0.23, d / 2 + 0.7, 1.2);
        k.box(skin, w / 2 + 0.55, y + 0.05, -d * 0.05, 1.3, 0.18, d * 0.4); pagar(k, GELAP, [w / 2 + 1.15, y + 0.23, -d * 0.24], [w / 2 + 1.15, y + 0.23, d * 0.14], 1, 0.3); pot(k, w / 2 + 0.7, y + 0.23, -d * 0.2, 1.1);
      } else {
        for (z = d * 0.5 - 1.7; z > d * 0.5 - 4.4; z -= 2.1) for (x = -w * 0.5 + 1.8; x < w * 0.5 - 1.2; x += 1.9) kerja(k, x, y + 0.35, z, 0);
        k.kaca(w * 0.3, y + 0.35, 0.05, w * 0.34, 2.5, 0.05); k.box(GELAP, w * 0.3, y + 2.85, 0.05, w * 0.34, 0.07, 0.08); rapat(k, w * 0.31, y + 0.35, -d * 0.2); k.box(PUTIH, w * 0.31, y + 1.3, -d * 0.2 - 1.9, 1.8, 1, 0.05); pot(k, w * 0.42, y + 0.35, d * 0.08, 1.2);
        orang(k, w * 0.15, y + 0.35, 0.9); orang(k, w * 0.38, y + 0.35, -d * 0.33);
        k.pipa(0xc3cdd0, [-w / 2 + 1.2, y + fh - 0.42, d * 0.22], [w / 2 - 1.2, y + fh - 0.42, d * 0.22], 0.38); k.pipa(0xe2574c, [-w / 2 + 1, y + fh - 0.25, d * 0.33], [w / 2 - 1, y + fh - 0.25, d * 0.33], 0.07);
      }
      deret(-w / 2 + 2, w / 2 - 2, 2.8, function (u) { k.box(0xfff3c4, u, y + fh - 0.14, d * 0.3, 1.2, 0.04, 0.16, 'e'); k.box(0xfff3c4, u, y + fh - 0.14, -d * 0.2, 1.2, 0.04, 0.16, 'e'); });
    })(f * fh);
    k.box(skin, 0, h, 0, w, 0.35, d); [-1, 1].forEach(function (s) { k.box(skin, 0, h + 0.35, s * (d / 2 - 0.12), w, 0.7, 0.24); k.box(skin, s * (w / 2 - 0.12), h + 0.35, 0, 0.24, 0.7, d - 0.48); });
    if (atas === 'surya') { panelSurya(k, 1, h + 0.35, 0.3, w - 4, d - 1.6); k.box(0xdfe5e4, -w / 2 + 1.5, h + 0.35, -d * 0.2, 1.6, 1.3, 2.6); tiap(2, function (a) { k.cyl(GELAP, -w / 2 + 1.5, h + 1.65, -d * 0.2 - 0.6 + a * 1.2, 0.9, 0.06); }); k.cyl(0x6fa8d0, -w / 2 + 1.6, h + 0.35, d * 0.25, 1.4, 1.7); }
    else { atapHijau(k, h + 0.35, w, d); k.box(PUTIH, -w * 0.3, h + 0.35, -d * 0.3, 3, 2.4, 2.6); k.box(GELAP, -w * 0.3 + 0.6, h + 0.4, -d * 0.3 + 1.31, 0.9, 2, 0.05); k.cyl(BAJA, -w * 0.3, h + 2.75, -d * 0.3, 0.08, 2.6); }
    /* lobi */
    k.box(0xf0e4c8, 0, 0, d / 2 + 1.2, w * 0.7, 0.1, 2.4); k.box(skin, 0, 3.05, d / 2 + 0.9, w * 0.42, 0.16, 2); [-1, 1].forEach(function (s) { k.cyl(BAJA, s * w * 0.18, 0.1, d / 2 + 1.6, 0.14, 2.95); });
    k.at(w / 2 + 1, 0, -d * 0.1, 0, 1, function () { deret(-2, 2, 1, function (u) { k.cyl(BAJA, 0, 0, u, 0.05, 0.8); k.cyl(BAJA, 0.5, 0, u, 0.05, 0.8); k.bar(BAJA, [0, 0.8, u], [0.5, 0.8, u], 0.05); }); });
  }

  /* ==================== gedung BIM: separuh jadi, separuh konstruksi ==================== */
  function gedungBIM(k) {
    var fh = 3.72, X = [0, 4.4, 8.8, 13.2], Z = [-9, -3, 3, 9], f;
    function kolom(x, z, y, h) {
      k.baja(BIRU, [x, y, z], [x, y + h, z], 0.36, 0.34);
      k.box(0x186c8b, x, y + 0.32, z, 0.42, 0.03, 0.4); if (y > 1) { [-0.2, 0.2].forEach(function (a) { k.box(0x7fc4d8, x, y + 0.7, z + a, 0.3, 0.6, 0.03); tiap(3, function (b) { [-0.09, 0.09].forEach(function (c) { k.baut(GELAP, [x + c, y + 0.8 + b * 0.19, z + a], [x + c, y + 0.8 + b * 0.19, z + a * 1.25], 0.045); }); }); }); }
    }
    for (f = 0; f < 6; f++) (function (f, y) {
      k.lapis(f);
      if (f === 0) {
        k.box(BETON, 6.6, 0, 0, 15, 0.16, 20.4);
        X.forEach(function (x) { Z.forEach(function (z) { k.box(0xc4c3b8, x, 0.1, z, 1.3, 0.2, 1.3); k.box(0x7f8f93, x, 0.3, z, 0.62, 0.05, 0.62); sudut(0.24, 0.24, function (a, b) { k.cyl(BAJA, x + a, 0.3, z + b, 0.04, 0.16); k.baut(GELAP, [x + a, 0.35, z + b], [x + a, 0.39, z + b], 0.075); }); [[0.2, 0], [-0.2, 0], [0, 0.2], [0, -0.2]].forEach(function (p) { k.box(BIRU, x + p[0], 0.35, z + p[1], p[0] ? 0.16 : 0.02, 0.22, p[1] ? 0.16 : 0.02); }); }); });
      }
      X.forEach(function (x) { Z.forEach(function (z) { kolom(x, z, y + (f ? 0 : 0.35), f ? fh : fh - 0.35); }); });
      /* balok lantai atas, sambungan pelat ujung dan baut */
      var t = y + fh;
      Z.forEach(function (z) { tiap(3, function (i) {
        k.baja(BIRU, [X[i] + 0.2, t - 0.25, z], [X[i + 1] - 0.2, t - 0.25, z], 0.42, 0.22);
        [X[i] + 0.2, X[i + 1] - 0.2].forEach(function (x, q) { k.box(0x7fc4d8, x, t - 0.5, z, 0.03, 0.5, 0.26); [-0.08, 0.08].forEach(function (a) { [-0.38, -0.25, -0.12].forEach(function (b) { k.baut(GELAP, [x, t + b, z + a], [x + (q ? -0.05 : 0.05), t + b, z + a], 0.05); }); }); });
      }); });
      X.forEach(function (x) { tiap(3, function (i) { k.baja(BIRU, [x, t - 0.25, Z[i] + 0.2], [x, t - 0.25, Z[i + 1] - 0.2], 0.42, 0.22); [Z[i] + 0.2, Z[i + 1] - 0.2].forEach(function (z, q) { k.box(0x7fc4d8, x, t - 0.5, z, 0.26, 0.5, 0.03); [-0.08, 0.08].forEach(function (a) { [-0.38, -0.12].forEach(function (b) { k.baut(GELAP, [x + a, t + b, z], [x + a, t + b, z + (q ? -0.05 : 0.05)], 0.05); }); }); }); }); });
      tiap(3, function (i) { [-7, -5, -1, 1, 5, 7].forEach(function (z) { k.baja(0x3b9bbd, [X[i] + 0.15, t - 0.17, z], [X[i + 1] - 0.15, t - 0.17, z], 0.26, 0.14); }); });
      /* ikatan angin */
      if (f < 5) { k.pipa(KUNING, [13.2, y + 0.4, -8.8], [13.2, t - 0.4, -3.2], 0.13); k.pipa(KUNING, [13.2, y + 0.4, -3.2], [13.2, t - 0.4, -8.8], 0.13); [[y + 0.4, -8.8], [t - 0.4, -3.2], [y + 0.4, -3.2], [t - 0.4, -8.8]].forEach(function (p) { k.box(0x7fc4d8, 13.2, p[0] - 0.18, p[1], 0.03, 0.4, 0.4); }); }
      /* dek komposit, tulangan, beton: makin ke bawah makin selesai */
      if (f < 4) deret(-8.9, 8.9, 0.3, function (z, n) { if (f < 3 && n % 2) return; k.box(n % 2 ? 0xb8c6c9 : 0xa7b7ba, 6.6, t - 0.02 + (n % 2 ? 0.04 : 0), z, 13.2, 0.03, f < 3 ? 0.58 : 0.29); });
      if (f < 3) k.box(BETON, 6.6, t + 0.05, 0, f === 2 ? 8 : 13.4, 0.12, 18.4);
      if (f === 2 || f === 3) { deret(-8.7, 8.7, 0.45, function (z) { k.pipa(BESI, [0.2, t + 0.13, z], [13, t + 0.13, z], 0.035); }); deret(0.4, 12.8, 0.45, function (x) { k.pipa(BESI, [x, t + 0.16, -8.8], [x, t + 0.16, 8.8], 0.035); }); }
      if (f < 4) Z.forEach(function (z) { deret(0.5, 12.7, 0.6, function (x) { k.cyl(BAJA, x, t, z, 0.05, 0.12); }); });
      /* pagar pengaman, jaring, pekerja */
      if (f > 0 && f < 5) { pagar(k, KUNING, [13.5, y + 0.1, -9], [13.5, y + 0.1, 9], 1.1, 1.5); pagar(k, KUNING, [0.4, y + 0.1, 9.3], [13.5, y + 0.1, 9.3], 1.1, 1.5); }
      if (f < 4) tiap(3, function () { var a = 1.5 + k.rnd() * 10.5, b = -7 + k.rnd() * 14; k.at(0, 0, 0, 0, 1, function () { orang(k, a, y + 0.17, b); k.bola(KUNING, a, y + 1.78, b, 0.34, 0.24, 0.36); }); });
      /* instalasi: saluran udara, pipa, rak kabel */
      if (f < 3) { k.box(0xc9d4d7, 6.4, t - 1.02, 1.2, 13, 0.42, 0.7); deret(0.6, 12.4, 1.5, function (x) { k.box(0x8fa0a4, x, t - 1.04, 1.2, 0.05, 0.46, 0.76); k.box(GELAP, x, t - 0.6, 0.86, 0.02, 0.35, 0.02); k.box(GELAP, x, t - 0.6, 1.54, 0.02, 0.35, 0.02); }); k.pipa(0xe2574c, [0, t - 0.7, 4.4], [13, t - 0.7, 4.4], 0.12); deret(1, 12, 2.2, function (x) { k.pipa(0xe2574c, [x, t - 0.7, 4.4], [x, t - 0.95, 4.4], 0.05); }); k.pipa(0x2f9d6a, [0, t - 0.7, 5.1], [13, t - 0.7, 5.1], 0.16); k.box(KUNING, 6.4, t - 0.75, -4.4, 13, 0.06, 0.4); [-0.2, 0.2].forEach(function (a) { k.box(KUNING, 6.4, t - 0.75, -4.4 + a, 13, 0.14, 0.03); }); }
      if (f === 0 || f === 1) { deret(1, 6.4, 0.5, function (x) { k.box(BAJA, x, y + 0.17, 5.9, 0.06, 2.9, 0.09); }); k.box(BAJA, 3.7, y + 0.17, 5.9, 5.5, 0.05, 0.1); k.box(BAJA, 3.7, y + 3.02, 5.9, 5.5, 0.05, 0.1); k.box(0xf4efe2, 2.2, y + 0.2, 5.98, 2.4, 2.8, 0.02); }
      if (f === 3) { k.box(BESI, 5, t + 0.2, -5, 3.4, 0.16, 0.5); k.box(KAYU, 10.4, t + 0.2, 4.4, 1.4, 0.9, 1.2); }

      /* separuh kiri: selesai, lengkap dengan isi */
      k.box(PUTIH, -6.7, y, 0, 13.4, 0.22, 19.6); k.box(0xb8b7ac, -6.7, y + 0.22, 0, 12.6, 0.07, 18.8); k.box(0xe7d8ba, -6.7, y + 0.29, 0, 12.6, 0.04, 18.8, 'f');
      [-12.4, -6.6].forEach(function (x) { Z.forEach(function (z) { k.box(PUTIH, x, y + 0.3, z * 0.98, 0.5, fh - 0.3, 0.5); }); });
      k.box(0xc8cdc4, -9.4, y + 0.3, -3.2, 5, fh - 0.4, 0.2); k.box(0xc8cdc4, -9.4, y + 0.3, -8.4, 5, fh - 0.4, 0.2); k.box(0xc8cdc4, -6.9, y + 0.3, -5.8, 0.2, fh - 0.4, 5); [-10.6, -8.6].forEach(function (x) { k.box(BAJA, x, y + 0.33, -3.06, 1.2, 2.3, 0.06); k.box(GELAP, x, y + 0.33, -3.02, 0.04, 2.3, 0.03); });
      tiap(12, function (i) { k.box(BETON, -6.2, y + 0.3 + i * 0.29, -8.2 + i * 0.3, 1.2, 0.14, 0.32); }); pagar(k, GELAP, [-5.6, y + 0.4, -8.2], [-5.6, y + 3.7, -4.7], 0.9, 0.6);
      if (f % 2) { [7.6, 5.2].forEach(function (z) { deret(-12, -2, 1.95, function (x) { kerja(k, x, y + 0.33, z, 0); }); }); k.kaca(-6.6, y + 0.33, 2.4, 11.6, 2.6, 0.06); rapat(k, -10.4, y + 0.33, -0.4); rapat(k, -4, y + 0.33, -0.2); pot(k, -7.4, y + 0.33, 1.4, 1.4); }
      else { sofa(k, -11, y + 0.33, 6.6, 0, 0x6fa8a0); sofa(k, -8.2, y + 0.33, 6.6, 0, 0xe08b5a); k.box(KAMPER, -9.6, y + 0.33, 7.9, 1.3, 0.38, 0.7); [-5.4, -3.2, -1.2].forEach(function (x) { rapat(k, x - 0.2, y + 0.33, 6.6); }); rak(k, -11.8, y + 0.33, 1.4, PI / 2, 2.6, 2.1); [-9, -7, -5, -3, -1.4].forEach(function (x) { kerja(k, x, y + 0.33, 2.2, 0); }); pot(k, -12, y + 0.33, 8.2, 1.4); }
      [[-5, 4], [-9, 3.6], [-2.4, 8.2], [-2.2, -2]].forEach(function (p) { orang(k, p[0], y + 0.33, p[1]); });
      k.box(0xc9d4d7, -6.6, t - 0.75, 1.2, 12, 0.4, 0.7); k.pipa(0xe2574c, [-12.6, t - 0.5, 4.4], [0, t - 0.5, 4.4], 0.1); deret(-11.6, -1.6, 2, function (x) { k.box(0xfff3c4, x, t - 0.16, 6.4, 1.3, 0.05, 0.2, 'e'); k.box(0xfff3c4, x, t - 0.16, 3, 1.3, 0.05, 0.2, 'e'); });
      /* dinding tirai: rusuk, panel, kaca, braket */
      function tirai(u0, u1, n) {
        k.box(PUTIH, (u0 + u1) / 2, y, n + 0.1, u1 - u0, 0.42, 0.2); k.box(PUTIH, (u0 + u1) / 2, y + 0.42, n + 0.2, u1 - u0 + 0.1, 0.07, 0.5); k.box(GELAP, (u0 + u1) / 2, y + 1.2, n + 0.06, u1 - u0, 0.07, 0.12); k.box(GELAP, (u0 + u1) / 2, y + fh - 0.42, n + 0.06, u1 - u0, 0.07, 0.12);
        deret(u0 + 0.04, u1 - 0.04, 1.1, function (u, i, m) {
          k.box(GELAP, u, y + 0.42, n + 0.07, 0.07, fh - 0.42, 0.17); k.box(BAJA, u, y + 0.16, n - 0.02, 0.12, 0.14, 0.14); k.baut(GELAP, [u, y + 0.23, n + 0.2], [u, y + 0.23, n + 0.24], 0.06);
          if (i < m) { var e = (u1 - u0 - 0.08) / m; k.kaca(u + e / 2, y + 0.5, n + 0.07, e - 0.08, 0.7, 0.03); k.kaca(u + e / 2, y + 1.27, n + 0.07, e - 0.08, fh - 1.7, 0.03); k.kaca(u + e / 2, y + fh - 0.35, n + 0.07, e - 0.08, 0.34, 0.03, 0x8fbcc4); }
        });
      }
      k.lapis(10 + f); tirai(-13.3, -0.1, 9.6);
      k.lapis(f); k.at(-6.65, 0, 0, -PI / 2, 1, function () { tirai(-9.6, 9.6, 6.6); }); k.at(-6.7, 0, 0, PI, 1, function () { tirai(-6.6, 6.6, 9.6); });
    })(f, f * fh);
    /* atap */
    k.lapis(20); var h = 6 * fh;
    k.box(PUTIH, -6.7, h, 0, 13.6, 0.35, 19.8); [-1, 1].forEach(function (s) { k.box(PUTIH, -6.7, h + 0.35, s * 9.75, 13.6, 0.6, 0.22); }); k.box(PUTIH, -13.4, h + 0.35, 0, 0.22, 0.6, 19.4); k.box(PUTIH, -0.05, h + 0.35, 0, 0.22, 0.6, 19.4);
    k.at(-6.7, 0, 4.2, 0, 1, function () { atapHijau(k, h + 0.35, 13, 10); }); k.at(0, 0, 0, 0, 1, function () { panelSurya(k, -5, h + 0.35, -5.4, 8, 7); }); k.box(0xdfe5e4, -11.3, h + 0.35, -5, 2.4, 1.6, 4.4); [-6.3, -3.8].forEach(function (z) { k.cyl(GELAP, -11.3, h + 1.95, z, 1.5, 0.08); });
  }
  function derek(k) {
    var h = 33, a = 0.75, y, i, K = KUNING;
    k.box(BETON, 0, 0, 0, 4, 0.7, 4);
    for (y = 0.7; y < h; y += 1.5) { sudut(a, a, function (x, z) { k.box(K, x, y, z, 0.14, 1.5, 0.14); }); [[-a, -a, a, -a], [a, -a, a, a], [a, a, -a, a], [-a, a, -a, -a]].forEach(function (s, n) { k.bar(K, [s[0], y, s[1]], [s[2], y, s[3]], 0.08); var g = (Math.round(y / 1.5) + n) % 2; k.bar(K, [g ? s[0] : s[2], y, g ? s[1] : s[3]], [g ? s[2] : s[0], y + 1.5, g ? s[3] : s[1]], 0.07); }); }
    k.cyl(GELAP, 0, h, 0, 2, 0.5); k.box(PUTIH, 1.1, h + 0.5, 1, 1.2, 1.7, 1.3); k.kaca(1.72, h + 0.9, 1, 0.05, 1, 1.2); k.box(K, 0, h + 0.5, 0, 0.7, 5.6, 0.7);
    k.at(0, h + 1.2, 0, 2.75, 1, function () {
      for (i = -9; i < 27; i += 1.5) { [-0.6, 0.6].forEach(function (z) { k.bar(K, [i, 0, z], [i + 1.5, 0, z], 0.11); }); k.bar(K, [i, 1.1, 0], [i + 1.5, 1.1, 0], 0.11); [-0.6, 0.6].forEach(function (z) { k.bar(K, [i, 0, z], [i + 0.75, 1.1, 0], 0.06); k.bar(K, [i + 0.75, 1.1, 0], [i + 1.5, 0, z], 0.06); }); k.bar(K, [i, 0, -0.6], [i, 0, 0.6], 0.06); }
      k.box(0x8f9a94, -7.6, -1.2, 0, 2.2, 2, 1.4); k.pipa(GELAP, [0, 5, 0], [18, 1.1, 0], 0.09); k.pipa(GELAP, [0, 5, 0], [-7.5, 1.1, 0], 0.09); k.box(GELAP, 16, -0.35, 0, 1.3, 0.3, 1.1); k.pipa(GELAP, [16, -0.3, 0], [16, -8, 0], 0.07); k.box(K, 16, -8.6, 0, 0.5, 0.6, 0.4);
      k.pipa(GELAP, [16, -8.6, 0], [14.6, -10, 0], 0.04); k.pipa(GELAP, [16, -8.6, 0], [17.4, -10, 0], 0.04); k.baja(BIRU, [13.6, -10.2, 0], [18.4, -10.2, 0], 0.42, 0.24);
    });
  }

  /* ==================== balai kota berkubah ==================== */
  function balai(k) {
    var R = 8.4, n = 32, i, j;
    k.cyl(0xe8dcc0, 0, 0, 0, 2 * R + 1.6, 0.25, 'r'); k.cyl(0xd9c49c, 0, 0.25, 0, 2 * R - 0.6, 0.06, 'r');
    [6.6, 5.5, 4.4].forEach(function (r, q) { for (i = 0; i < 26; i++) { var a = PI * 0.55 + i / 25 * PI * 1.35; k.at(Math.sin(a) * r, 0.3, Math.cos(a) * r, a + PI, 1, function () { k.box(BETON, 0, 0, 0, 1.7 * r / 6.6, (2 - q) * 0.4 + 0.05, 1.05); k.box([0xe2574c, 0xf08a4b, KUNING][q], 0, (2 - q) * 0.4 + 0.4, 0, 0.5, 0.08, 0.45); k.box([0xe2574c, 0xf08a4b, KUNING][q], 0, (2 - q) * 0.4 + 0.45, -0.22, 0.5, 0.42, 0.06); if (k.rnd() < 0.6) orang(k, 0, (2 - q) * 0.4 + 0.04, -0.02, 0, true); }); } });
    k.at(1.6, 0.3, 1.6, PI / 4 + PI, 1, function () { k.box(KAYU, 0, 0, 0, 4.4, 0.35, 2.2); k.box(PUTIH, 0, 0.6, -1.3, 4, 2.2, 0.08); k.box(0x2b7a9b, 0, 0.7, -1.24, 3.7, 1.9, 0.03); k.box(JATI, 1.4, 0.35, 0.3, 0.6, 1.1, 0.45); orang(k, 1.4, 0.35, -0.1, 0); });
    for (i = 0; i < n; i++) (function (a, b) {
      var s = Math.sin(a), c = Math.cos(a), depan = Math.abs(a - PI / 4) < 0.62;
      k.at(s * R, 0.25, c * R, a, 1, function () { k.box(PUTIH, 0, 0, 0, 0.22, 3.6, 0.5); k.box(BAJA, 0, 0, 0.1, 0.34, 0.06, 0.6); });
      k.at(Math.sin(b) * R * 0.995, 0.25, Math.cos(b) * R * 0.995, b, 1, function () { k.kaca(0, 0.5, 0, 1.4, 3, 0.05); k.box(PUTIH, 0, 0, 0, 1.45, 0.5, 0.2); k.box(GELAP, 0, 1.9, 0, 1.45, 0.06, 0.1); k.box(PUTIH, 0, 3.5, 0, 1.7, 0.4, 0.7); });
      /* rusuk kubah dan panel hijau; sisi depan dibuka supaya ruang dalam terlihat */
      for (j = 0; j < 6; j++) {
        var t = j / 6 * 1.36, u = (j + 1) / 6 * 1.36, m = (t + u) / 2, rr = R + 0.1, hh = 5.1, y0 = 3.95;
        var A = [s * rr * Math.cos(t), y0 + hh * Math.sin(t), c * rr * Math.cos(t)], B = [s * rr * Math.cos(u), y0 + hh * Math.sin(u), c * rr * Math.cos(u)], s2 = Math.sin(a + 2 * PI / n), c2 = Math.cos(a + 2 * PI / n), C = [s2 * rr * Math.cos(t), y0 + hh * Math.sin(t), c2 * rr * Math.cos(t)];
        k.bar(KAYU, A, B, 0.26, 0.14); k.bar(KAYU, A, C, 0.16, 0.1); k.bola(BAJA, A[0], A[1], A[2], 0.24);
        if (!depan || j < 1) {
          var ny = Math.sin(m) / hh, nr = Math.cos(m) / rr, q = hypot(ny, nr), N = [Math.sin(b) * nr / q, ny / q, Math.cos(b) * nr / q], X = [Math.cos(b), 0, -Math.sin(b)], Zz = [X[1] * N[2] - X[2] * N[1], X[2] * N[0] - X[0] * N[2], X[0] * N[1] - X[1] * N[0]];
          var p = [Math.sin(b) * rr * Math.cos(m) + N[0] * 0.2, y0 + hh * Math.sin(m) + N[1] * 0.2, Math.cos(b) * rr * Math.cos(m) + N[2] * 0.2], lb = 2 * rr * Math.cos(m) * Math.sin(PI / n), pj = hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
          k.sumbu('b', j % 2 ? 0x86c153 : 0x7dba4b, X, N, Zz, p, lb * 1.02, 0.2, pj * 1.0);
        }
      }
    })(i / n * 2 * PI, (i + 0.5) / n * 2 * PI);
    k.cyl(PUTIH, 0, 8.85, 0, 4, 0.22, 'r'); k.cyl(KACA, 0, 9.05, 0, 3.4, 0.18, 'gr'); k.bar(PUTIH, [-1.7, 9.2, 0], [1.7, 9.2, 0], 0.1); k.bar(PUTIH, [0, 9.2, -1.7], [0, 9.2, 1.7], 0.1);
  }

  /* ==================== LRT ==================== */
  function rel(k, a, b) {
    k.box(0xe4e8e2, (a + b) / 2, 8.9, 0, b - a - 0.06, 0.4, 5.6); k.box(0xd2d8d1, (a + b) / 2, 8.1, 0, b - a - 0.06, 0.8, 2.8);
    [-1, 1].forEach(function (s) { k.box(PUTIH, (a + b) / 2, 9.3, s * 2.7, b - a - 0.06, 0.9, 0.22); k.pipa(BAJA, [a, 10.5, s * 2.7], [b, 10.5, s * 2.7], 0.07); deret(a + 0.5, b - 0.5, 1.6, function (x) { k.box(BAJA, x, 10.2, s * 2.7, 0.06, 0.3, 0.06); });
      k.box(0x8d9aa0, (a + b) / 2, 9.48, s * 0.72, b - a, 0.05, 0.16); k.box(0x6f7d83, (a + b) / 2, 9.53, s * 0.72, b - a, 0.12, 0.07); });
    deret(a + 0.35, b - 0.35, 0.75, function (x) { k.box(0xbfc6bf, x, 9.3, 0, 0.26, 0.18, 2.3); [-0.88, -0.56, 0.56, 0.88].forEach(function (z) { k.box(GELAP, x, 9.48, z, 0.1, 0.05, 0.07); }); });
    k.box(KUNING, (a + b) / 2, 9.5, 1.55, b - a, 0.12, 0.16); k.box(GELAP, (a + b) / 2, 9.3, -2.2, b - a, 0.18, 0.4);
  }
  function pilar(k, x) {
    k.box(0xc4c9c0, x, 0, 0, 3, 0.35, 3); k.cyl(PUTIH, x, 0.35, 0, 1.6, 6.5, 'r'); k.box(PUTIH, x, 6.85, 0, 1.7, 0.45, 2.8); k.box(PUTIH, x, 7.3, 0, 1.9, 0.55, 4);
    [-0.5, 0.5].forEach(function (a) { [-1, 1].forEach(function (b) { k.box(GELAP, x + a, 7.85, b, 0.5, 0.12, 0.6); k.box(0x8d9aa0, x + a, 7.97, b, 0.6, 0.13, 0.7); }); }); k.pipa(0x6fa8d0, [x + 0.85, 0.3, 0.3], [x + 0.85, 7, 0.3], 0.14);
  }
  function stasiun(k) {
    var L = 25.2, y = 10.15, i;
    k.lapis(0); [-11, -3.7, 3.7, 11].forEach(function (x) { [-5, 5].forEach(function (z) { k.box(0xc4c9c0, x, 0, z, 2, 0.3, 2); k.box(PUTIH, x, 0.3, z, 0.8, 8.4, 0.8); }); k.box(PUTIH, x, 8.2, 0, 0.8, 0.8, 13.4); });
    [-1, 1].forEach(function (s) {
      k.box(PUTIH, 0, 9, s * 4.75, L, 0.35, 4.1); k.box(BETON, 0, 9.35, s * 4.75, L, 0.65, 3.9);
      deret(-L / 2 + 0.6, L / 2 - 0.6, 1.2, function (x, n) { tiap(3, function (j) { k.box((n + j) % 2 ? 0xf3ead6 : 0xe6dabf, x, 10, s * (3.6 + j * 1.2), 1.17, 0.06, 1.17, 'f'); }); });
      deret(-L / 2 + 0.3, L / 2 - 0.3, 0.6, function (x) { k.box(KUNING, x, 10.02, s * 3.05, 0.56, 0.06, 0.3, 'f'); });
      deret(-L / 2 + 0.4, L / 2 - 0.4, 1.9, function (x, n, m) { k.box(BAJA, x, 10.05, s * 2.8, 0.14, 1.5, 0.16); if (n < m) k.kaca(x + 0.95, 10.1, s * 2.8, 1.6, 1.35, 0.05); k.box(0x2f7d4f, x, 11.55, s * 2.8, 0.3, 0.12, 0.2); });
      [-8, -2, 4, 9].forEach(function (x) { k.box(KAYU, x, y + 0.36, s * 5.4, 1.9, 0.07, 0.45); k.box(KAYU, x, y + 0.6, s * 5.62, 1.9, 0.35, 0.05); [-0.8, 0.8].forEach(function (a) { k.box(GELAP, x + a, y, s * 5.4, 0.06, 0.38, 0.4); }); if (k.rnd() < 0.7) orang(k, x - 0.4, y, s * 5.42, s > 0 ? PI : 0, true); });
      tiap(6, function () { orang(k, -11 + k.rnd() * 22, y, s * (3.6 + k.rnd() * 1.3)); });
      [-5, 6.5].forEach(function (x) { k.box(0x1b5e3c, x, 12.6, s * 4.4, 2.6, 0.5, 0.1); k.box(PUTIH, x - 0.3, 12.76, s * 4.4, 1.5, 0.16, 0.13); [-1, 1].forEach(function (a) { k.box(GELAP, x + a, 13.1, s * 4.4, 0.04, 0.9, 0.04); }); });
    });
    k.box(0xdfe5e4, 11, y, 5.4, 0.9, 1.9, 0.7); k.box(0x2b7a9b, 11, y + 1, 5.76, 0.6, 0.6, 0.03);
    /* tangga, eskalator, lift ke jalan */
    k.at(0.6, 0, 6.8, 0, 1, function () {
      tiap(26, function (n) { k.box(BETON, -4 - n * 0.42, 10 - (n + 1) * 0.385, 1.1, 0.44, 0.2, 1.9); if (n % 2) k.box(KUNING, -4 - n * 0.42 - 0.2, 10 - (n + 1) * 0.385 + 0.2, 1.1, 0.05, 0.02, 1.9, 'f'); });
      [0.1, 2.1].forEach(function (z) { k.bar(PUTIH, [-3.8, 9.7, z], [-14.9, -0.2, z], 0.5, 0.12); pagar(k, BAJA, [-3.8, 9.95, z], [-14.8, 0.05, z], 1, 1.3); });
      k.box(PUTIH, 0.5, 9.4, 1.1, 9, 0.5, 2.4); pagar(k, BAJA, [-3.8, 9.9, 2.25], [5, 9.9, 2.25], 1.05, 0.9); [-1.5, 4].forEach(function (x) { k.box(PUTIH, x, 0, 1.4, 0.6, 9.4, 0.6); }); [-1.5, 0, 1.5].forEach(function (x) { k.box(GELAP, x, 9.9, 0.5, 0.26, 1, 1.1); k.box(0xe2574c, x + 0.4, 10.4, 0.5, 0.5, 0.36, 0.05); });
      orang(k, -6.4, 7.72, 1.1, -PI / 2); orang(k, -10.4, 4.0, 1.4, PI / 2); orang(k, 3, 9.9, 1.4);
    });
    k.at(7.4, 0, 8.3, 0, 1, function () { sudut(1.1, 1.1, function (x, z) { k.box(BAJA, x, 0, z, 0.16, 13.4, 0.16); }); deret(0, 13.3, 2.66, function (h) { [-1.1, 1.1].forEach(function (a) { k.box(BAJA, 0, h, a, 2.2, 0.12, 0.12); k.box(BAJA, a, h, 0, 0.12, 0.12, 2.2); }); }); k.kaca(0, 0.1, 1.1, 2, 13, 0.04); k.kaca(1.1, 0.1, 0, 0.04, 13, 2); k.box(PUTIH, 0, 13.4, 0, 2.6, 0.2, 2.6); k.box(0xf3ead6, 0, 5, 0, 1.8, 2.3, 1.8); });
    /* rangka atap baja, lalu penutup */
    k.lapis(1);
    deret(-L / 2 + 1, L / 2 - 1, 3.87, function (x) {
      [-1, 1].forEach(function (s) { k.pipa(PUTIH, [x, 10, s * 5.9], [x, 13.2, s * 5.9], 0.26); k.pipa(PUTIH, [x, 13.2, s * 5.9], [x, 15.4, s * 3.4], 0.18); k.pipa(PUTIH, [x, 13.2, s * 5.9], [x, 15.4, s * 7], 0.18); k.box(BAJA, x, 10, s * 5.9, 0.5, 0.05, 0.5); sudut(0.19, 0.19, function (a, b) { k.baut(GELAP, [x + a, 10.05, s * 5.9 + b], [x + a, 10.09, s * 5.9 + b], 0.07); }); });
      k.bar(PUTIH, [x, 15.5, -7.2], [x, 15.5, 7.2], 0.12); k.bar(PUTIH, [x, 16.3, -7.2], [x, 16.3, 7.2], 0.12); tiap(9, function (n) { var z = -7.2 + n * 1.6; k.bar(PUTIH, [x, 15.5, z], [x, 16.3, z + 0.8], 0.07); k.bar(PUTIH, [x, 16.3, z + 0.8], [x, 15.5, z + 1.6], 0.07); });
    });
    deret(-7.2, 7.2, 1.44, function (z) { k.box(BAJA, 0, 16.36, z, L + 1, 0.16, 0.1); });
    k.lapis(2); k.box(0xc9b58c, 0, 16.54, 0, L + 1.6, 0.08, 15.2); k.box(0x4d5f62, 0, 16.62, 0, L + 1.6, 0.05, 15.2); k.box(0x8b6a48, 0, 16.67, 0, L + 1.3, 0.16, 14.9); k.box(HIJAU, 0, 16.83, 0, L + 1.2, 0.12, 14.8); [-1, 1].forEach(function (s) { k.box(PUTIH, 0, 16.4, s * 7.65, L + 1.8, 0.65, 0.16); k.box(PUTIH, s * (L / 2 + 0.85), 16.4, 0, 0.16, 0.65, 15.4); });
    k.lapis(3); panelSurya(k, 0, 16.95, 0, 21.5, 11.6);
    k.lapis(2); tiap(34, function () { var x = (k.rnd() - 0.5) * L, z = (k.rnd() < 0.5 ? -1 : 1) * (6.4 + k.rnd() * 0.7); k.bola(k.pilih(DAUN), x, 17.1, z, 0.7, 0.55, 0.7, 'l'); });
  }
  function kereta(k) {
    // dua gerbong, panjang 12,6 m per gerbong, dari x = -12,9 sampai 12,9
    [-6.5, 6.5].forEach(function (o, g) {
      k.box(0x59686c, o, 0.75, 0, 12.4, 0.2, 2.5); k.box(0xefe9da, o, 0.95, 0, 12.2, 0.06, 2.4, 'f'); k.box(0xf2b90f, o, 3.2, 0, 12.6, 0.24, 2.7); k.box(0xdfe5e4, o - 3, 3.44, 0, 2.6, 0.3, 1.6); k.box(0xdfe5e4, o + 3, 3.44, 0, 2.6, 0.3, 1.6); [-3.6, -2.4, 2.4, 3.6].forEach(function (a) { k.cyl(GELAP, o + a, 3.74, 0, 0.8, 0.04); });
      [-1, 1].forEach(function (s) {
        k.box(KUNING, o, 0.9, s * 1.33, 12.6, 0.85, 0.08); k.box(KUNING, o, 2.85, s * 1.33, 12.6, 0.36, 0.08); k.box(0x1b5e3c, o, 1.3, s * 1.375, 12.6, 0.12, 0.02);
        [-6.2, -4.6, -2.9, -1.2, 1.2, 2.9, 4.6, 6.2].forEach(function (a) { k.box(KUNING, o + a, 1.7, s * 1.33, 0.22, 1.2, 0.08); }); k.kaca(o, 1.72, s * 1.34, 12.3, 1.15, 0.03, 0x9fd0d8);
        [-3.75, 0, 3.75].forEach(function (a) { [-0.36, 0.36].forEach(function (b) { k.box(0xf7d860, o + a + b, 0.95, s * 1.38, 0.66, 1.0, 0.03); [-0.3, 0.3].forEach(function (c) { k.box(0xf7d860, o + a + b + c, 1.95, s * 1.38, 0.07, 0.95, 0.03); }); }); k.box(GELAP, o + a, 0.95, s * 1.4, 0.03, 2, 0.02); });
        [-5.4, -2, 2, 5.4].forEach(function (a) { k.box(0x2f7d4f, o + a, 1.4, s * 0.98, 1.3, 0.1, 0.42); k.box(0x2f7d4f, o + a, 1.5, s * 1.18, 1.3, 0.5, 0.06); if (k.rnd() < 0.75) orang(k, o + a, 1, s * 1.02, s > 0 ? PI : 0, true); });
      });
      k.pipa(BAJA, [o - 5.8, 2.95, 0.6], [o + 5.8, 2.95, 0.6], 0.05); k.pipa(BAJA, [o - 5.8, 2.95, -0.6], [o + 5.8, 2.95, -0.6], 0.05); [-3.7, 0, 3.7].forEach(function (a) { k.cyl(BAJA, o + a, 1, 0, 0.05, 2.2); }); orang(k, o + 0.5, 1, 0.1); orang(k, o - 2.7, 1, -0.2);
      [-4.2, 4.2].forEach(function (a) { k.box(GELAP, o + a, 0.38, 0, 2.6, 0.3, 1.9); [-0.8, 0.8].forEach(function (b) { [-0.72, 0.72].forEach(function (z) { k.arah('c', 0x4d5a5e, [o + a + b, 0.34, z - 0.07], [o + a + b, 0.34, z + 0.07], 0.68, 0.68); }); k.pipa(0x4d5a5e, [o + a + b, 0.34, -0.8], [o + a + b, 0.34, 0.8], 0.14); }); }); k.box(0x59686c, o, 0.3, 0, 3.4, 0.45, 1.8);
      var u = g ? 1 : -1; k.box(KUNING, o + u * 6.35, 0.8, 0, 0.14, 1, 2.6); k.kaca(o + u * 6.4, 1.8, 0, 0.04, 1.1, 2.3, 0x4d7f8c); k.box(KUNING, o + u * 6.35, 2.9, 0, 0.14, 0.3, 2.6); [-0.9, 0.9].forEach(function (z) { k.box(0xfff6d0, o + u * 6.45, 1.1, z, 0.05, 0.2, 0.36, 'e'); }); k.box(KUNING, o - u * 6.28, 0.9, 0, 0.08, 2.4, 2.5);
    });
    k.box(GELAP, 0, 0.9, 0, 0.6, 2.3, 1.9); k.box(GELAP, 0, 0.6, 0, 0.8, 0.2, 0.3);
  }

  /* ==================== jembatan kabel ==================== */
  function jembatan(k) {
    var L = 15, W = 6.3, y = 1.05, i;
    k.lapis(0);
    [-1, 1].forEach(function (s) {
      k.box(0xaab0a7, 0, -0.1, s * 6.4, 3.4, 0.8, 2.6); k.box(BETON, 0, 0.7, s * 6.4, 2.6, 0.5, 2);
      k.box(PUTIH, 0, 1.2, s * 6.4, 1.5, 12, 1.05); k.box(PUTIH, 0, 13.2, s * 6.3, 1.25, 7, 0.95); k.box(PUTIH, 0, 20.2, s * 6.2, 1.05, 5.4, 0.85); k.box(0xe2574c, 0, 25.6, s * 6.2, 0.3, 0.5, 0.3); k.box(0xd2d8d1, 0, 13, s * 6.35, 1.7, 0.35, 1.25);
      for (i = 1; i <= 7; i++) [-1, 1].forEach(function (q) {
        var a = [q * 0.5, 14.6 + i * 1.45, s * 6.2], b = [q * (1.6 + i * 1.75), y + 0.5, s * 6.05], d = [b[0] + (a[0] - b[0]) * 0.06, b[1] + (a[1] - b[1]) * 0.06, b[2] + (a[2] - b[2]) * 0.06];
        k.pipa(KUNING, b, a, 0.15); k.pipa(0xe0a21f, b, d, 0.32); k.box(GELAP, b[0], y + 0.2, b[2], 0.6, 0.35, 0.5); k.box(BAJA, a[0] + q * 0.08, a[1] - 0.25, a[2], 0.3, 0.5, 0.5);
      });
    });
    k.box(PUTIH, 0, 21, 0, 0.9, 1.2, 12); k.box(PUTIH, 0, 13.3, 0, 0.9, 0.9, 12.2); k.box(PUTIH, 0, 0.2, 0, 1.2, 0.7, 12.4);
    k.lapis(1);
    [-1, 1].forEach(function (s) { k.baja(0x7f9599, [-L, y - 0.2, s * 5.6], [L, y - 0.2, s * 5.6], 0.95, 0.45); k.baja(0x7f9599, [-L, y - 0.15, s * 1.9], [L, y - 0.15, s * 1.9], 0.7, 0.35); });
    deret(-L + 0.4, L - 0.4, 1.9, function (x) { k.baja(0x93a8ab, [x, y - 0.12, -5.4], [x, y - 0.12, 5.4], 0.6, 0.3); [-5.4, 5.4].forEach(function (z) { k.box(0xb9c8ca, x, y - 0.45, z, 0.4, 0.6, 0.04); [-0.1, 0.1].forEach(function (a) { [-0.3, -0.1, 0.1].forEach(function (b) { k.baut(GELAP, [x + a, y + b - 0.05, z], [x + a, y + b - 0.05, z * 1.012], 0.08); }); }); }); });
    k.lapis(2);
    deret(-L + 1.25, L - 1.25, 2.5, function (x) { k.box(0xe4e8e2, x, y + 0.2, 0, 2.46, 0.25, 12.4); });
    k.box(0xaab3b0, 0, y + 0.45, 0, 2 * L, 0.07, 9.2, 'f');
    k.lapis(3);
    k.box(0xc3cac3, 0, y + 0.52, 0, 2 * L, 0.05, 9, 'f'); deret(-L + 1, L - 1, 2.8, function (x) { k.box(PUTIH, x, y + 0.57, 0, 1.4, 0.02, 0.16, 'f'); }); [-4.2, 4.2].forEach(function (z) { k.box(PUTIH, 0, y + 0.57, z, 2 * L, 0.02, 0.12, 'f'); });
    [-1, 1].forEach(function (s) { k.box(0xf3eedc, 0, y + 0.45, s * 5.1, 2 * L, 0.24, 1.4); k.box(0xd2d8d1, 0, y + 0.45, s * 4.45, 2 * L, 0.3, 0.16); pagar(k, 0x1b5e3c, [-L, y + 0.69, s * 5.75], [L, y + 0.69, s * 5.75], 1.1, 1); [-11, 11].forEach(function (x) { tiangLampu(k, x, y + 0.69, s * 5.5, s > 0 ? PI : 0); }); orang(k, -8 * s, y + 0.69, s * 5.1); orang(k, 5 * s, y + 0.69, s * 5); });
    k.box(GELAP, -L + 0.1, y + 0.5, 0, 0.25, 0.12, 9.2); k.box(GELAP, L - 0.1, y + 0.5, 0, 0.25, 0.12, 9.2);
  }

  /* ==================== jalan dan taman ==================== */
  function pohon(k, x, y, z, s) {
    k.at(x, y, z, k.rnd() * 6, s, function () {
      var c = Math.floor(k.rnd() * 4), h = 2.1 + k.rnd() * 0.5; k.cyl(0x8f6a45, 0, 0, 0, 0.36, h);
      [[1, 0.2], [-0.7, 0.8], [-0.2, -1]].forEach(function (p) { k.pipa(0x8f6a45, [0, h - 0.4, 0], [p[0] * 0.9, h + 1, p[1] * 0.9], 0.17); k.bola(DAUN[(c + 1) % 4], p[0] * 1.05, h + 1.3, p[1] * 1.05, 2.3, 2, 2.3, 'l'); });
      k.bola(DAUN[c], 0, h + 2, 0, 2.9, 2.9, 2.9, 'l'); k.bola(DAUN[(c + 3) % 4], 0.3, h + 3.1, -0.2, 1.7, 1.6, 1.7, 'l');
    });
  }
  function tiangLampu(k, x, y, z, ry) {
    k.at(x, y, z, ry, 1, function () { k.box(0x5d6f73, 0, 0, 0, 0.42, 0.06, 0.42); sudut(0.15, 0.15, function (a, b) { k.baut(GELAP, [a, 0.06, b], [a, 0.11, b], 0.07); }); k.cyl(0x5d6f73, 0, 0.06, 0, 0.15, 6.2); k.bar(0x5d6f73, [0, 6.2, 0], [0, 6.6, 1.7], 0.09); k.box(0x5d6f73, 0, 6.52, 1.9, 0.3, 0.1, 0.8); k.box(0xfff3c4, 0, 6.47, 1.9, 0.24, 0.05, 0.7, 'e'); k.box(SURYA, 0, 6.8, -0.1, 0.7, 0.04, 0.5); });
  }
  function mobil(k, c) {
    k.box(c, 0, 0.35, 0, 4.2, 0.5, 1.75); k.box(c, -0.2, 0.85, 0, 2.5, 0.12, 1.6); k.kaca(-0.2, 0.92, 0, 2.3, 0.46, 1.5, 0x5b8c98); k.box(c, -0.25, 1.38, 0, 2.0, 0.07, 1.45); [-1.3, 0, 0.85].forEach(function (x) { [-0.74, 0.74].forEach(function (z) { k.box(c, x, 0.92, z, 0.09, 0.5, 0.06); }); });
    [-1.3, 1.35].forEach(function (x) { [-0.82, 0.82].forEach(function (z) { k.arah('c', 0x2c3538, [x, 0.34, z - 0.1], [x, 0.34, z + 0.1], 0.68, 0.68); k.arah('c', 0xc9d3d6, [x, 0.34, z - 0.105], [x, 0.34, z + 0.105], 0.36, 0.36); }); });
    [-0.6, 0.6].forEach(function (z) { k.box(0xfff6d0, 2.11, 0.6, z, 0.03, 0.14, 0.36, 'e'); k.box(0xe2574c, -2.11, 0.62, z, 0.03, 0.14, 0.36); }); k.box(PUTIH, 2.12, 0.42, 0, 0.02, 0.12, 0.5); k.box(0xefe9da, 0.1, 0.7, 0.35, 0.5, 0.45, 0.45); k.box(0xefe9da, 0.1, 0.7, -0.35, 0.5, 0.45, 0.45);
  }
  function bus(k) {
    var c = 0x2f9d5a; k.box(GELAP, 0, 0.35, 0, 11, 0.3, 2.4); k.box(c, 0, 0.65, 0, 11.2, 0.75, 2.5); k.box(c, 0, 2.55, 0, 11.2, 0.3, 2.5); k.box(PUTIH, -1, 2.85, 0, 5, 0.3, 1.7); panelSurya(k, 3.4, 2.7, 0, 3.6, 1.8);
    [-1, 1].forEach(function (s) { [-5.5, -3.9, -2.3, -0.7, 0.9, 2.5, 4.1, 5.5].forEach(function (x) { k.box(c, x, 1.4, s * 1.22, 0.14, 1.2, 0.07); }); k.kaca(0, 1.4, s * 1.22, 11, 1.15, 0.03, 0x8fc4cc); [-4.6, -3, -1.4, 0.2, 1.8].forEach(function (x) { k.box(0xf08a4b, x, 1.0, s * 0.75, 0.45, 0.12, 0.85); k.box(0xf08a4b, x - 0.2, 1.1, s * 0.75, 0.08, 0.62, 0.85); if (k.rnd() < 0.6) orang(k, x, 0.6, s * 0.75, PI / 2, true); });
      [-3.6, 3.4].forEach(function (x) { k.arah('c', 0x2c3538, [x, 0.5, s * 1.05], [x, 0.5, s * 1.28], 1, 1); k.arah('c', 0xc9d3d6, [x, 0.5, s * 1.06], [x, 0.5, s * 1.3], 0.5, 0.5); }); });
    [4.7, 0.9].forEach(function (x) { k.box(0x1f7a43, x, 0.6, 1.27, 1.1, 1.9, 0.03); k.kaca(x, 1, 1.28, 0.9, 1.4, 0.04, 0x8fc4cc); }); k.kaca(5.58, 1.2, 0, 0.05, 1.35, 2.3, 0x6fa8b4); k.box(c, 5.58, 0.65, 0, 0.12, 0.6, 2.5); k.box(0xfff3c4, 5.62, 2.58, 0, 0.05, 0.22, 1.6, 'e'); [-0.95, 0.95].forEach(function (z) { k.box(0xfff6d0, 5.65, 0.75, z, 0.04, 0.2, 0.32, 'e'); }); k.box(c, -5.58, 0.65, 0, 0.12, 2.2, 2.5);
  }
  function sepeda(k, x, z, ry) {
    k.at(x, 0.36, z, ry, 1, function () { var c = k.pilih(BAJU); [-0.52, 0.52].forEach(function (a) { k.arah('c', 0x2c3538, [a, 0.34, -0.025], [a, 0.34, 0.025], 0.66, 0.66); k.arah('c', 0xe9efe9, [a, 0.34, -0.03], [a, 0.34, 0.03], 0.54, 0.54); }); k.pipa(c, [-0.52, 0.34, 0], [-0.15, 0.85, 0], 0.05); k.pipa(c, [-0.15, 0.8, 0], [0.42, 0.85, 0], 0.05); k.pipa(c, [-0.02, 0.36, 0], [0.42, 0.82, 0], 0.05); k.pipa(c, [0.52, 0.34, 0], [0.4, 1.05, 0], 0.05); k.box(GELAP, -0.17, 0.9, 0, 0.26, 0.06, 0.16); k.box(GELAP, 0.38, 1.03, 0, 0.05, 0.05, 0.5); orang(k, -0.12, 0.42, 0, PI / 2, true); });
  }
  function halte(k) {
    k.box(0xe8dcc0, 0, 0, 0, 6.4, 0.18, 2.4); [-2.8, 0, 2.8].forEach(function (x) { k.box(BAJA, x, 0.18, -0.95, 0.12, 2.6, 0.12); k.bar(BAJA, [x, 2.75, -1.1], [x, 2.95, 1.1], 0.1); }); k.box(HIJAU, 0, 2.85, 0, 6.6, 0.18, 2.5); [-1.4, 1.4].forEach(function (x) { k.kaca(x, 0.5, -0.95, 2.6, 2, 0.05); }); k.box(KAYU, -0.8, 0.6, -0.6, 2.8, 0.08, 0.45); [-2, 0.4].forEach(function (x) { k.box(GELAP, x, 0.18, -0.6, 0.08, 0.42, 0.4); }); k.box(0x2b7a9b, 2.5, 0.6, -0.4, 0.1, 1.7, 1); orang(k, -1.3, 0.2, -0.55, 0, true); orang(k, 1.3, 0.18, 0.3);
  }
  function rumahKaca(k) {
    var L = 7, W = 4; k.box(BETON, 0, 0, 0, L + 0.3, 0.2, W + 0.3); deret(-L / 2, L / 2, 1, function (x) { [-1, 1].forEach(function (s) { k.box(PUTIH, x, 0.2, s * W / 2, 0.08, 2.2, 0.08); k.bar(PUTIH, [x, 2.4, s * W / 2], [x, 3.7, 0], 0.08); }); }); k.box(PUTIH, 0, 3.66, 0, L, 0.1, 0.1);
    [-1, 1].forEach(function (s) { k.box(PUTIH, 0, 2.36, s * W / 2, L, 0.09, 0.09); k.kaca(0, 0.3, s * W / 2, L, 2.05, 0.03); k.kaca(s * L / 2, 0.3, 0, 0.03, 2.05, W); var q = hypot(W / 2, 1.3), a = 1.3 / q, b = W / 2 / q; k.sumbu('g', KACA, [1, 0, 0], [0, b, s * a], [0, -s * a, b], [0, 3.06, s * W / 4], L, 0.03, q); k.box(KAYU, 0, 0.2, s * 1.1, L - 0.6, 0.7, 1); tiap(12, function (i) { k.bola(k.pilih(DAUN), -3 + i * 0.54, 1.1, s * 1.1, 0.5, 0.6, 0.6, 'l'); if (i % 2) k.bola(0xe2574c, -3 + i * 0.54, 1.2, s * 1.1 + 0.25, 0.14); }); }); orang(k, 1, 0.2, 0);
  }
  function kapal(k) { k.box(JATI, 0, 0, 0, 5.2, 0.5, 1.7); k.box(JATI2, 2.9, 0.1, 0, 0.8, 0.4, 1); k.box(PUTIH, 0, 0.5, 0, 5.3, 0.1, 1.8); [-1.8, 1.4].forEach(function (x) { [-0.75, 0.75].forEach(function (z) { k.box(GELAP, x, 0.6, z, 0.07, 1.6, 0.07); }); }); k.box(0xf08a4b, -0.2, 2.2, 0, 4, 0.1, 2); [-1.4, -0.3, 0.8].forEach(function (x) { k.box(KAYU, x, 0.8, 0, 0.4, 0.07, 1.4); orang(k, x, 0.45, 0.35, PI / 2, true); }); }
  function kincir(k, h) {
    k.cyl(BETON, 0, 0, 0, 4.4, 0.5, 'r'); k.cyl(PUTIH, 0, 0.5, 0, 1.6, h * 0.36, 'r'); k.cyl(PUTIH, 0, 0.5 + h * 0.36, 0, 1.3, h * 0.33, 'r'); k.cyl(PUTIH, 0, 0.5 + h * 0.69, 0, 1.05, h * 0.31 - 0.6, 'r'); [0.5, 0.5 + h * 0.36, 0.5 + h * 0.69].forEach(function (y, q) { k.cyl(BAJA, 0, y, 0, [2.1, 1.75, 1.45][q], 0.12, 'r'); });
    tiap(14, function (i) { var a = i / 14 * 2 * PI; k.baut(GELAP, [Math.sin(a) * 0.95, 0.62, Math.cos(a) * 0.95], [Math.sin(a) * 0.95, 0.76, Math.cos(a) * 0.95], 0.13); }); k.box(0x5d6f73, 0, 1, 0.8, 0.7, 1.7, 0.08); tiap(4, function (i) { k.box(BAJA, 0, 0.12 + i * 0.22, 1.9 - i * 0.28, 0.9, 0.06, 0.3); });
  }
  function ladangSurya(k) {
    tiap(4, function (r) { tiap(2, function (c) { k.at(c * 8.6, 0, -r * 6.2, 0, 1, function () {
      var a = 0.42, s = Math.sin(a), q = Math.cos(a); [-2.6, 0, 2.6].forEach(function (x) { k.cyl(BAJA, x, 0, 1.2, 0.14, 1.1); k.cyl(BAJA, x, 0, -1.2, 0.14, 2.15); k.bar(BAJA, [x, 1.0, 1.7], [x, 2.35, -1.7], 0.1); k.box(BETON, x, 0, 1.2, 0.5, 0.15, 0.5); k.box(BETON, x, 0, -1.2, 0.5, 0.15, 0.5); });
      tiap(6, function (i) { tiap(2, function (j) { var x = -3 + i * 1.2, m = (j - 0.5) * 2.02, p = [x, 1.78 - m * s, m * q]; k.sumbu('b', 0xc9d3d6, [1, 0, 0], [0, q, s], [0, -s, q], p, 1.16, 0.05, 1.98); k.sumbu('b', SURYA, [1, 0, 0], [0, q, s], [0, -s, q], [x, p[1] + 0.03 * q, p[2] + 0.03 * s], 1.1, 0.014, 1.92); [-0.6, 0, 0.6].forEach(function (g) { k.sumbu('f', 0x7fa3c7, [1, 0, 0], [0, q, s], [0, -s, q], [x, p[1] + 0.042 * q - g * s, p[2] + 0.042 * s + g * q], 1.1, 0.01, 0.025); }); k.sumbu('f', 0x7fa3c7, [1, 0, 0], [0, q, s], [0, -s, q], [x, p[1] + 0.042 * q, p[2] + 0.042 * s], 0.025, 0.01, 1.92); }); });
    }); }); }); k.box(0xdfe5e4, 4.2, 0, 3.4, 1.6, 1.7, 1); k.box(0x2f7d4f, 4.2, 0.5, 3.92, 0.6, 0.6, 0.03);
  }

  window.BANGUNAN = { Kit: Kit, joglo: joglo, tiny: tiny, menara: menara, gedungBIM: gedungBIM, derek: derek, balai: balai, rel: rel, pilar: pilar, stasiun: stasiun, kereta: kereta, jembatan: jembatan, pohon: pohon,
    tiangLampu: tiangLampu, mobil: mobil, bus: bus, sepeda: sepeda, halte: halte, rumahKaca: rumahKaca, kapal: kapal, kincir: kincir, ladangSurya: ladangSurya, orang: orang, pagar: pagar, pot: pot, deret: deret };
})();

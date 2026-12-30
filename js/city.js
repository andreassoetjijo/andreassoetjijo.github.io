/*
  MODEL KOTA BERKELANJUTAN, LOD 4 dan LOD 400
  Maket 3D di halaman depan. 1 satuan = 6 meter. Sumbu x dan z ada di tanah (-12 sampai 12), y ke atas.
  Komponen tiap bangunan ada di js/bangunan.js; berkas ini menaruhnya di kota, mengatur cahaya, kamera, dan label.
*/
(function () {
  var host = document.getElementById('city');
  if (!host || !window.THREE || !window.BANGUNAN) return;
  var T = THREE, B = window.BANGUNAN, U = 1 / 6, PI = Math.PI, SHOT = window.CITY_SHOT, still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mulai() {
  var renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!SHOT }); }
  catch (e) { return; }
  var scene = new T.Scene(), world = new T.Group();
  scene.add(world);
  // tepi bayangan dihaluskan dengan 4 sampel saja (bawaan three.js 17), jauh lebih ringan untuk kartu grafis lama
  T.ShaderChunk.shadowmap_pars_fragment = T.ShaderChunk.shadowmap_pars_fragment.replace(/#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?\( 1\.0 \/ 17\.0 \);/,
    '#if defined( SHADOWMAP_TYPE_PCF )\nvec2 g = shadowCoord.xy * shadowMapSize - 0.5, f = fract( g ), px = 1.0 / shadowMapSize, uv = ( floor( g ) + 0.5 ) * px;\nshadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( px.x, 0.0 ), shadowCoord.z ), f.x ), mix( texture2DCompare( shadowMap, uv + vec2( 0.0, px.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + px, shadowCoord.z ), f.x ), f.y );');

  /* ---------- bahan dan bentuk dasar ---------- */
  function lam(o) { return new T.MeshLambertMaterial(o || {}); }
  function datar(g) { g = g.toNonIndexed(); g.computeVertexNormals(); return g; }
  var genteng = (function () {
    var s = [[-0.5, 0], [-0.3, 0.75], [0, 1], [0.3, 0.75], [0.5, 0]], v = [], i;
    for (i = 0; i < 4; i++) { var a = s[i], b = s[i + 1]; v.push(a[0], a[1], 0.5, b[0], b[1], -0.5, a[0], a[1], -0.5, a[0], a[1], 0.5, b[0], b[1], 0.5, b[0], b[1], -0.5); }
    for (i = 0; i < 3; i++) v.push(-0.5, 0, 0.5, s[i + 2][0], s[i + 2][1], 0.5, s[i + 1][0], s[i + 1][1], 0.5);
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
  })();
  var kacaMat = lam({ transparent: true, opacity: 0.3, depthWrite: false }), lampuMat = lam({ emissive: 0x6b5a20 });
  // jenis: [bentuk, bahan, membuat bayangan]
  var KIND = {
    b: [new T.BoxGeometry(1, 1, 1), lam(), 1], f: [new T.BoxGeometry(1, 1, 1), lam(), 0], g: [new T.BoxGeometry(1, 1, 1), kacaMat, 0], e: [new T.BoxGeometry(1, 1, 1), lampuMat, 0],
    c: [new T.CylinderGeometry(0.5, 0.5, 1, 8), lam(), 1], r: [new T.CylinderGeometry(0.5, 0.5, 1, 32), lam(), 1], gr: [new T.CylinderGeometry(0.5, 0.5, 1, 32), kacaMat, 0], n: [new T.CylinderGeometry(0.5, 0.5, 1, 6), lam(), 0],
    u: [datar(new T.CylinderGeometry(0.5, 0.7, 1, 4).rotateY(PI / 4)), lam(), 1], s: [new T.SphereGeometry(0.5, 8, 6), lam(), 0], l: [new T.IcosahedronGeometry(0.5, 1), lam(), 1], t: [genteng, lam(), 1]
  };
  var k = new B.Kit();
  function put(c, x, y, z, w, h, d) { k.box(c, x, y, z, w, h, d); }
  function rata(c, x, y, z, w, h, d) { k.box(c, x, y, z, w, h, d, 'f'); }
  function taruh(x, z, ry, fn, y) { k.at(x, y || 0, z, ry, U, fn); }
  function pohon(x, z, s, y) { taruh(x, z, 0, function () { B.pohon(k, 0, 0, 0, s || 0.8 + k.rnd() * 0.4); }, y); }

  var WHITE = 0xfbfaf4, WARM = 0xefe9da, TIMBER = 0xd9ab6c, LAWN = 0xa6d06f, PATH = 0xf3eedc, ROAD = 0xc3cac3, STEEL = 0xe4e8e2, KERB = 0xd9ddd3;

  /* ---------- tanah: irisan lapisan di tepi maket ---------- */
  [[TIMBER, -1.4, 0.3, 25.4], [0xf1efe6, -1.1, 0.24, 25], [0xcfc7b4, -0.86, 0.16, 25], [0xb99b74, -0.7, 0.22, 25], [0xa07f57, -0.48, 0.24, 25], [0x86653f, -0.24, 0.1, 25], [LAWN, -0.14, 0.14, 25]].forEach(function (l) { put(l[0], 0, l[1], 0, l[3], l[2], l[3]); });
  // lapisan jalan dan jaringan pipa yang terpotong di tepi
  [[-3, 12.5, 1.5, 0], [12.5, 0, 0, 1.7]].forEach(function (p) {
    [[0x8f9a94, -0.03, 0.05], [0x6f7a76, -0.08, 0.05], [0xb8b3a4, -0.18, 0.1], [0xd2cab5, -0.32, 0.14]].forEach(function (q, i) { put(q[0], p[0], q[1], p[1], p[2] ? p[2] + i * 0.12 : 0.03, q[2], p[3] ? p[3] + i * 0.12 : 0.03); });
  });
  function pipaTepi(c, u, y, d, sisi) { var a = sisi ? [12.2, y, u] : [u, y, 12.2], b = sisi ? [12.62, y, u] : [u, y, 12.62], e = sisi ? [12.63, y, u] : [u, y, 12.63]; k.arah('r', c, a, b, d, d); k.arah('r', 0x33474b, b, e, d * 0.72, d * 0.72); }
  [[0x2b7a9b, -4.15, -0.42, 0.17], [0x2b7a9b, 1.15, -0.4, 0.17]].forEach(function (p, i) { pipaTepi(p[0], p[1], p[2], p[3], i); });
  [[0xc9744c, -1.75, -0.52, 0.26, 0], [0xffc526, -1.4, -0.36, 0.1, 0], [0xf08a4b, -4.5, -0.34, 0.08, 0], [0x6b5b95, -4.62, -0.34, 0.08, 0], [0xc9744c, -1.3, -0.52, 0.26, 1], [0xffc526, 1.45, -0.36, 0.1, 1], [0xf08a4b, -1.62, -0.34, 0.08, 1]].forEach(function (p) { pipaTepi(p[0], p[1], p[2], p[3], p[4]); });

  /* ---------- perluasan selatan: distrik karya ---------- */
  [[TIMBER, -1.4, 0.3, 25.4], [0xf1efe6, -1.1, 0.24, 25], [0xcfc7b4, -0.86, 0.16, 25], [0xb99b74, -0.7, 0.22, 25], [0xa07f57, -0.48, 0.24, 25], [0x86653f, -0.24, 0.1, 25], [LAWN, -0.14, 0.14, 25]].forEach(function (l) { put(l[0], 0, l[1], 22, l[3], l[2], l[3] - 6); });
  put(0x52b7d3, 7.2, -0.01, 22, 3.2, 0.035, 19); [5.55, 8.85].forEach(function (x) { put(0xb9bfb4, x, 0, 22, 0.1, 0.09, 19); });
  put(0x8d9793, -3, -0.02, 22, 1.66, 0.05, 19); rata(ROAD, -3, 0, 22, 1.5, 0.042, 19); B.deret(12.8, 31.2, 0.62, function (z) { rata(WHITE, -3, 0.042, z, 0.035, 0.012, 0.32); });
  [16.35, 20.05, 23.75, 27.45].forEach(function (z) { rata(PATH, -8.1, 0, z, 8.4, 0.045, 0.22); rata(PATH, 1.65, 0, z, 7.6, 0.045, 0.22); });
  if (window.DISTRIK) window.DISTRIK.bangun(k, U);

  /* ---------- sungai dan tepiannya ---------- */
  var KIRI = [[4.6, -12.5], [5.6, -6], [4.2, -3], [5.2, 0], [6.2, 4], [4.4, 8], [5.6, 12.5]], river = new T.Shape();
  river.moveTo(4.6, -12.5); river.bezierCurveTo(5.6, -6, 4.2, -3, 5.2, 0); river.bezierCurveTo(6.2, 4, 4.4, 8, 5.6, 12.5);
  river.lineTo(8.8, 12.5); river.bezierCurveTo(7.6, 8, 9.2, 4, 8.2, 0); river.bezierCurveTo(7.2, -3, 8.8, -6, 7.6, -12.5);
  function tepi(q, t) { var i = t < 0.5 ? 0 : 3, s = t < 0.5 ? t * 2 : t * 2 - 1, r = 1 - s; return [0, 1].map(function (d) { return r * r * r * q[i][d] + 3 * r * r * s * q[i + 1][d] + 3 * r * s * s * q[i + 2][d] + s * s * s * q[i + 3][d]; }); }
  var KANAN = [[7.6, -12.5], [8.8, -6], [7.2, -3], [8.2, 0], [9.2, 4], [7.6, 8], [8.8, 12.5]];
  var water = new T.Mesh(new T.ShapeGeometry(river, 24), lam({ color: 0x52b7d3, side: T.DoubleSide }));
  water.rotation.x = PI / 2; water.position.y = 0.025; water.receiveShadow = true; world.add(water);
  [KIRI, KANAN].forEach(function (q, s) {
    var n = 84; for (var i = 0; i < n; i++) {
      var a = tepi(q, i / n), b = tepi(q, (i + 1) / n), o = s ? 0.09 : -0.09;
      k.bar([0xb9bfb4, 0xaab0a6, 0xc6cbc0][i % 3], [a[0], 0.05, a[1]], [b[0] - (b[0] - a[0]) * 0.05, 0.05, b[1] - (b[1] - a[1]) * 0.05], 0.1, 0.09); k.arah('f', PATH, [a[0] + o * 2.1, 0.01, a[1]], [b[0] + o * 2.1, 0.01, b[1]], 0.05, 0.27);
      if (Math.abs(a[1]) > 1.3 && i % 2) { put(0x5d6f73, a[0] + o * 0.6, 0.08, a[1], 0.018, 0.17, 0.018); var c = tepi(q, Math.min(1, (i + 2) / n)); if (Math.abs(c[1]) > 1.3) k.bar(0x5d6f73, [a[0] + o * 0.6, 0.25, a[1]], [c[0] + o * 0.6, 0.25, c[1]], 0.014); }
    }
  });
  taruh(6.7, 4.6, 1.75, function () { B.kapal(k); }, 0.02); taruh(6.3, -7.6, 1.4, function () { B.kapal(k); }, 0.02);

  /* ---------- jalan, trotoar, jalur sepeda ---------- */
  put(0x8d9793, -3.6, -0.02, 0, 17.8, 0.05, 1.86); put(0x8d9793, 10.8, -0.02, 0, 3.4, 0.05, 1.86); put(0x8d9793, -3, -0.02, 0, 1.66, 0.05, 25);
  rata(ROAD, -3.9, 0, 0, 17.2, 0.04, 1.7); rata(ROAD, 11, 0, 0, 3, 0.04, 1.7); rata(ROAD, -3, 0, 0, 1.5, 0.042, 25);
  [[-8.15, 8.7], [1.15, 5.9]].forEach(function (s) { [-1, 1].forEach(function (q) {
    put(PATH, s[0], 0, q * 1.17, s[1], 0.065, 0.5); put(KERB, s[0], 0, q * 0.89, s[1], 0.075, 0.06);
    B.deret(s[0] - s[1] / 2 + 0.06, s[0] + s[1] / 2 - 0.06, 0.13, function (x) { rata(0xdfd8c0, x, 0.06, q * 1.17, 0.008, 0.008, 0.5); }); B.deret(s[0] - s[1] / 2 + 0.05, s[0] + s[1] / 2 - 0.05, 0.1, function (x) { rata(0xffc526, x, 0.06, q * 1.05, 0.085, 0.008, 0.05); });
  }); });
  [[-6.7, 11.5], [6.7, 11.5]].forEach(function (s) { put(KERB, -3.78, 0, s[0], 0.06, 0.075, s[1]); put(KERB, -2.22, 0, s[0], 0.06, 0.075, s[1]); put(PATH, -4.03, 0, s[0], 0.42, 0.065, s[1]); rata(0x7fc095, -1.95, 0, s[0], 0.45, 0.06, s[1]); B.deret(s[0] - s[1] / 2 + 0.4, s[0] + s[1] / 2 - 0.4, 1.2, function (z) { rata(WHITE, -1.95, 0.055, z, 0.03, 0.01, 0.5); }); });
  B.deret(-12.2, 3.4, 0.62, function (x) { if (Math.abs(x + 3) > 1.35) rata(WHITE, x, 0.04, 0, 0.32, 0.012, 0.035); }); B.deret(9.9, 12.2, 0.62, function (x) { rata(WHITE, x, 0.04, 0, 0.32, 0.012, 0.035); });
  B.deret(-12.2, 12.2, 0.62, function (z) { if (Math.abs(z) > 1.4) rata(WHITE, -3, 0.042, z, 0.035, 0.012, 0.32); });
  [-1, 1].forEach(function (q) {
    B.deret(-0.68, 0.68, 0.15, function (u) { rata(WHITE, -3 + q * 1.06, 0.04, u, 0.42, 0.014, 0.075); rata(WHITE, -3 + u * 0.9, 0.042, q * 1.17, 0.07, 0.014, 0.42); });
    rata(WHITE, -3 + q * 1.38, 0.04, q * -0.42, 0.05, 0.014, 0.76); rata(WHITE, -3 + q * 0.37, 0.042, q * 1.5, 0.66, 0.014, 0.05);
    [-1, 1].forEach(function (p) { taruh(-3 + q * 0.92, p * 1.05, 0, function () { k.cyl(0x33474b, 0, 0.3, 0, 0.16, 4.2); k.box(0x33474b, 0, 3.4, 0, 0.4, 1.15, 0.36); [[0xe2574c, 4.2], [0xffc526, 3.86], [0x3fb56a, 3.52]].forEach(function (l) { k.bola(l[0], -q * 0.2, l[1], 0, 0.1, 0.26, 0.26); k.bola(l[0], 0, l[1], p * 0.19, 0.26, 0.26, 0.1); }); k.box(0x2b7a9b, 0, 2.3, 0, 0.3, 0.42, 0.24); }); });
  });
  // tutup lubang, saluran, lampu jalan
  [[-8, 0.2], [-1, -0.2], [2.6, 0.3], [-6, -0.3]].forEach(function (p) { k.cyl(0x7d8884, p[0], 0.036, p[1], 0.15, 0.01); }); B.deret(-11.5, 3, 1.5, function (x) { if (Math.abs(x + 3) > 1.2) [-0.83, 0.83].forEach(function (z) { rata(0x6f7a76, x, 0.036, z, 0.2, 0.01, 0.06); }); });
  [-11.4, -9.2, -7, -4.9, -0.7, 1.4, 3.1].forEach(function (x) { taruh(x, 0.98, PI, function () { B.tiangLampu(k, 0, 0.35, 0, 0); }); taruh(x + 0.6, -0.98, 0, function () { B.tiangLampu(k, 0, 0.35, 0, 0); }); });
  [-11, -8.6, -6.2, -3.8, 3.2, 5.4, 8.6, 12.1].forEach(function (z) { taruh(-3.88, z, PI / 2, function () { B.tiangLampu(k, 0, 0.35, 0, 0); }); });
  // tanjakan ke jembatan
  [[3.3, 4.12], [9.9, 9.08]].forEach(function (r) { for (var i = 0; i < 6; i++) { var a = r[0] + (r[1] - r[0]) * i / 6, b = r[0] + (r[1] - r[0]) * (i + 1) / 6; k.bar(ROAD, [a, 0.02 + i * 0.041, 0], [b, 0.02 + (i + 1) * 0.041, 0], 0.05, 1.62); [-1, 1].forEach(function (s) { k.bar(PATH, [a, 0.03 + i * 0.045, s * 0.98], [b, 0.03 + (i + 1) * 0.045, s * 0.98], 0.07, 0.34); put(0xb9bfb4, (a + b) / 2, 0, s * 1.16, Math.abs(b - a), 0.03 + (i + 0.5) * 0.045, 0.05); }); } });
  // kendaraan, pesepeda, pejalan kaki
  var CAT = [0xe2574c, 0xfbfaf4, 0x2b7a9b, 0xffc526, 0x6b7f86, 0xf08a4b, 0x3d5a5f];
  [[-3.36, -9.6, 1], [-3.36, -5.2, 1], [-2.62, -7.7, -1], [-2.62, -3.4, -1], [-3.36, 4.1, 1], [-2.62, 3, -1], [-3.36, 10.3, 1], [-2.62, 8.9, -1], [-3.36, 1.95, 1]].forEach(function (p, i) { taruh(p[0], p[1], -p[2] * PI / 2, function () { B.mobil(k, CAT[i % 7]); }, 0.04); });
  [[-1.95, -9, 1], [-1.95, -4.6, 0], [-1.86, 2.6, 1], [-2.02, 5.6, 0], [-1.9, 10.9, 1]].forEach(function (p) { taruh(0, 0, 0, function () { B.sepeda(k, p[0] * 6, p[1] * 6, p[2] ? PI / 2 : -PI / 2); }); });
  [[-11.5, 1.2], [-10.2, 1.12], [-8.1, 1.25], [-5.7, 1.2], [-4.5, 1.1], [-1.3, 1.2], [0.6, 1.15], [2.2, 1.25], [-9.6, -1.2], [-7.4, -1.12], [-1, -1.2], [1.7, -1.15], [3, -1.2], [-4.05, -9.7], [-4.05, -6.6], [-4, -2.2], [-4.05, 5], [-4.02, 8.4], [-4.05, 11.6]].forEach(function (p) { taruh(p[0], p[1], 0, function () { B.orang(k, 0, 0.39, 0); if (k.rnd() < 0.4) B.orang(k, 0.7, 0.39, 0.2); }); });
  taruh(-5.6, 1.17, 0, function () { B.halte(k); }, 0.065); taruh(0.6, -1.2, PI, function () { B.halte(k); }, 0.065);

  /* ---------- pusat kota ---------- */
  [[-10.3, -10.2, 15, 15, 10, WHITE, 'hijau', 'kantor'], [-6.7, -10.4, 16, 13.2, 7, TIMBER, 'surya', 'hunian'], [-10.4, -6.6, 14.4, 15.4, 6, WARM, 'surya', 'kantor'], [-6.8, -7.1, 14.4, 13.2, 8, WHITE, 'hijau', 'hunian'],
   [-10.3, -3.1, 15.6, 13.2, 4, TIMBER, 'hijau', 'hunian'], [-6.7, -3.3, 16.6, 15, 5, WHITE, 'surya', 'kantor'], [-0.1, -10.6, 14.4, 12, 5, WARM, 'hijau', 'hunian'], [2.9, -10.5, 12.4, 12.4, 4, WHITE, 'surya', 'kantor']]
    .forEach(function (m) { rata(PATH, m[0], 0, m[1] + 0.1, m[2] * U + 0.6, 0.03, m[3] * U + 0.7); taruh(m[0], m[1], 0, function () { B.menara(k, m[2], m[3], m[4], m[5], m[6], m[7]); }); });
  [-8.5, -4.55].forEach(function (x) { for (var z = -11.7; z < -1.6; z += 1.15) pohon(x, z, 0.72 + k.rnd() * 0.2); });

  /* ---------- gedung BIM dan alat derek ---------- */
  var bx = 1.1, bz = -5.6;
  rata(PATH, bx, 0, bz, 5.5, 0.05, 4.4); rata(0xd8c9a6, bx + 1.4, 0.04, bz, 2.7, 0.02, 4.2);
  k.grup('bim'); taruh(bx, bz, 0, function () { B.gedungBIM(k); }, 0.05);
  k.grup('kota'); taruh(4.05, -6.7, 0, function () { B.derek(k); });
  taruh(4.0, -4.6, PI / 2, function () { [[0, 0, 0xf08a4b], [0, 2.7, 0x2b7a9b]].forEach(function (q) { k.box(q[2], 0, q[1] + 0.2, 0, 6, 2.5, 2.4); [-2, 0, 2].forEach(function (x) { k.kaca(x, q[1] + 1.2, 1.21, 1.1, 0.9, 0.04); }); }); k.box(0xb8c0bb, 3.6, 0, 0.8, 0.9, 2.8, 0.1); });
  taruh(2.3, -3.75, 0, function () { for (var i = 0; i < 7; i++) { k.baja(0x1c7fa3, [-3, 0.35 + (i % 3) * 0.45, -0.8 + i * 0.28], [4, 0.35 + (i % 3) * 0.45, -0.8 + i * 0.28], 0.36, 0.22); } for (i = 0; i < 12; i++) k.pipa(0xb5653a, [6, 0.2 + (i % 2) * 0.12, -1 + i * 0.13], [11, 0.2 + (i % 2) * 0.12, -1 + i * 0.13], 0.09); });
  B.deret(-1.55, 3.75, 0.35, function (x) { put(0xffc526, x, 0.05, -3.42, 0.3, 0.2, 0.015); put(0x33474b, x + 0.16, 0.05, -3.42, 0.02, 0.24, 0.03); });

  /* ---------- plaza dan balai kota ---------- */
  rata(PATH, 1.2, 0, 3.6, 5.2, 0.05, 3.9);
  for (var gx = 0; gx < 13; gx++) for (var gz = 0; gz < 10; gz++) if ((gx + gz) % 2) rata(0xe9e0c6, -1.2 + gx * 0.4, 0.045, 1.8 + gz * 0.4, 0.39, 0.008, 0.39);
  taruh(0.4, 3.6, 0, function () { B.balai(k); }, 0.05);
  k.cyl(0xd2d8d1, 3.05, 0.05, 2.95, 1.2, 0.07, 'r'); k.cyl(0x52b7d3, 3.05, 0.1, 2.95, 1.06, 0.03, 'r'); for (var a8 = 0; a8 < 9; a8++) k.pipa(0xd6f1f7, [3.05 + Math.sin(a8 * 0.7) * 0.3, 0.12, 2.95 + Math.cos(a8 * 0.7) * 0.3], [3.05 + Math.sin(a8 * 0.7) * 0.16, 0.42, 2.95 + Math.cos(a8 * 0.7) * 0.16], 0.02);
  [[2.3, 4.95], [3.5, 4.6], [3.7, 1.95], [-1.15, 5.15], [2.15, 1.95], [-1.2, 2.0], [4.1, 3.5]].forEach(function (p) { put(0x9a7148, p[0], 0.05, p[1], 0.42, 0.06, 0.42); pohon(p[0], p[1], 0.82, 0.08); });
  [[2.5, 3.9, 0.4], [3.6, 3.75, -0.5], [2.35, 2.5, 1.2]].forEach(function (p) { taruh(p[0], p[1], p[2], function () { k.box(TIMBER, 0, 0.4, 0, 2.2, 0.1, 0.55); k.box(0x33474b, -0.8, 0, 0, 0.1, 0.4, 0.5); k.box(0x33474b, 0.8, 0, 0, 0.1, 0.4, 0.5); B.orang(k, -0.4, 0.05, 0, 0, true); }, 0.05); });
  [[2.1, 3.3], [2.9, 4.4], [1.9, 4.5], [3.9, 2.6], [2.6, 2], [1.5, 2]].forEach(function (p) { taruh(p[0], p[1], 0, function () { B.orang(k, 0, 0.3, 0); B.orang(k, 0.6, 0.3, 0.3); }); });

  /* ---------- kampung: joglo dan tiny home ---------- */
  function pekarangan(x, z, w, d) {
    rata(0x97c763, x, 0, z, w, 0.02, d); var y = 0.02;
    [[x - w / 2, z - d / 2, x + w / 2, z - d / 2], [x - w / 2, z - d / 2, x - w / 2, z + d / 2], [x + w / 2, z - d / 2, x + w / 2, z + d / 2]].forEach(function (s) { var n = Math.hypot(s[2] - s[0], s[3] - s[1]); k.bar(TIMBER, [s[0], y + 0.12, s[1]], [s[2], y + 0.12, s[3]], 0.02, 0.012); k.bar(TIMBER, [s[0], y + 0.05, s[1]], [s[2], y + 0.05, s[3]], 0.02, 0.012); B.deret(0, 1, 0.07 / n, function (t) { put(0xe3bd84, s[0] + (s[2] - s[0]) * t, 0, s[1] + (s[3] - s[1]) * t, 0.03, 0.17, 0.014); }); });
    for (var i = 0; i < 5; i++) k.bola([0x5fa23f, 0x74b54b, 0x4a8f3b][i % 3], x - w / 2 + 0.12, 0.07, z - d / 2 + 0.2 + i * (d - 0.4) / 5, 0.14, 0.15, 0.16, 'l');
  }
  [[-11.05, 2.95, 0], [-9.15, 2.95, 1], [-7.25, 2.95, 0], [-5.35, 2.95, 1], [-11.05, 5.3, 1], [-9.15, 5.3, 0], [-7.25, 5.3, 1], [-5.35, 5.3, 0]].forEach(function (h) { pekarangan(h[0], h[1], 1.8, 1.95); taruh(h[0], h[1], h[2] ? PI / 2 : 0, function () { (h[2] ? B.tiny : B.joglo)(k); }, 0.02); });
  rata(PATH, -8.2, 0, 4.12, 7.7, 0.045, 0.28); rata(PATH, -8.2, 0, 8.35, 7.7, 0.045, 0.3);
  [[-10.1, 4.05], [-8.2, 6.35], [-6.3, 4.05], [-4.45, 4.15], [-4.45, 2.2], [-11.9, 6.4], [-4.5, 6.3]].forEach(function (p) { pohon(p[0], p[1], 0.62); });
  pekarangan(-5.95, 10.35, 3, 3.1); pekarangan(-9.75, 10.35, 3.3, 3.1);
  k.grup('joglo'); taruh(-5.95, 10.35, 0, function () { B.joglo(k); }, 0.02);
  k.grup('tiny'); taruh(-9.75, 10.3, 0, function () { B.tiny(k); }, 0.02);
  k.grup('kota');
  [[-4.75, 9.2], [-7.1, 9.1], [-8.35, 9.2], [-11.1, 9.1], [-11.9, 11.9], [-7.85, 11.95]].forEach(function (p) { pohon(p[0], p[1], 0.7); });
  [[-6.9, 11.65], [-8.7, 11.5]].forEach(function (p) { taruh(p[0], p[1], 0, function () { k.box(0x9a7148, 0, 0, 0, 2.6, 0.3, 1.1); for (var i = 0; i < 7; i++) k.bola([0x5fa23f, 0x8cc455, 0xe2574c][i % 3], -1.05 + i * 0.35, 0.42, 0, 0.36, 0.4, 0.5, 'l'); B.orang(k, 1.9, 0, 0.3); }, 0.02); });
  taruh(-10.9, 10.7, 0, function () { [-1.3, 1.3].forEach(function (z) { k.box(0x5d6f73, 0, 0, z, 0.08, 1.9, 0.08); }); k.pipa(WHITE, [0, 1.85, -1.3], [0, 1.85, 1.3], 0.03); [0xe2574c, 0x2b7a9b, 0xffc526, WHITE].forEach(function (c, i) { k.box(c, 0, 1.15, -0.9 + i * 0.6, 0.04, 0.68, 0.48); }); }, 0.02);

  /* ---------- kebun kota ---------- */
  rata(0xc9a878, 1.5, 0, 10.35, 5.6, 0.03, 3.5);
  for (var r = 0; r < 5; r++) {
    [-0.17, 0.17].forEach(function (d) { put(0xb98a5a, 0.55, 0.02, 9.05 + r * 0.66 + d, 3.3, 0.12, 0.03); }); [-1.1, 2.2].forEach(function (x) { put(0xb98a5a, x, 0.02, 9.05 + r * 0.66, 0.03, 0.12, 0.36); }); rata(0x7a5a3a, 0.55, 0.02, 9.05 + r * 0.66, 3.26, 0.1, 0.32); k.pipa(0x33474b, [-1.05, 0.13, 9.05 + r * 0.66], [2.15, 0.13, 9.05 + r * 0.66], 0.015);
    for (var c = 0; c < 21; c++) { var px = -1 + c * 0.155, pz = 9.05 + r * 0.66, jn = r % 3; k.bola([0x5fa23f, 0x8cc455, 0x4a8f3b][jn], px, 0.17, pz, 0.12, jn === 1 ? 0.12 : 0.22, 0.14, 'l'); if (jn === 0 && c % 2) k.bola(0xe2574c, px + 0.03, 0.2, pz + 0.05, 0.045); if (jn === 2) put(TIMBER, px, 0.12, pz, 0.012, 0.24, 0.012); }
  }
  taruh(3.35, 10.45, PI / 2, function () { B.rumahKaca(k); }, 0.02); [[-0.4, 9.38], [1.3, 10.04], [2, 11.36], [2.55, 9.4]].forEach(function (p) { taruh(p[0], p[1], 0, function () { B.orang(k, 0, 0.15, 0); }); });
  taruh(2.6, 11.8, 0, function () { k.cyl(0x2f7d4f, 0, 0, 0, 1.5, 1.6); k.box(TIMBER, 2, 0, 0, 1.4, 0.8, 1); k.box(0x7a5a3a, 2, 0.8, 0, 1.2, 0.1, 0.8); }, 0.02);

  /* ---------- LRT layang ---------- */
  k.at(0, -0.5 * U, 7.3, 0, U, function () { for (var x = -73.2; x < 73; x += 13.2) B.rel(k, x, Math.min(x + 13.2, 74)); for (x = -66.6; x < 74; x += 13.2) if (Math.abs(x - 7.2) > 13.5) B.pilar(k, x); });
  k.grup('stasiun'); taruh(1.2, 7.3, 0, function () { B.stasiun(k); });

  /* ---------- jembatan ---------- */
  k.grup('jembatan'); taruh(6.6, 0, 0, function () { B.jembatan(k); });

  /* ---------- seberang sungai: energi ---------- */
  k.grup('kota');
  taruh(10.05, -2.3, 0, function () { B.ladangSurya(k); });
  for (var n = 0; n < 24; n++) { var tz = n < 7 ? -11.7 + k.rnd() * 3 : 2 + k.rnd() * 10; if (Math.abs(tz - 7.3) > 0.9) pohon(9.75 + k.rnd() * 2.1, tz); }
  [[4.15, -2.35], [-1.35, 11.6], [-1.35, 8.9]].forEach(function (p) { pohon(p[0], p[1], 0.8); });
  var rotors = [], putih = lam({ color: 0xffffff }), bilah = (function () { var s = new T.Shape(); s.moveTo(-0.35, 0); s.lineTo(0.35, 0); s.lineTo(0.62, 1.6); s.lineTo(0.12, 10); s.lineTo(-0.12, 10); s.closePath(); var g = new T.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false }); g.translate(0, 0.6, -0.11); return g; })();
  function kincir(x, z, h) {
    taruh(x, z, 0.5, function () { B.kincir(k, h); k.box(WHITE, 0, h - 0.6, 0.3, 1.5, 1.5, 4.2); k.box(0xe2574c, 0, h - 0.6, -1.85, 1.52, 1.52, 0.35); k.cyl(0x5d6f73, 0, h + 0.9, -1.2, 0.08, 1); });
    var g = new T.Group(); for (var i = 0; i < 3; i++) { var b = new T.Mesh(bilah, putih); b.rotation.order = 'ZYX'; b.scale.y = h / 24; b.rotation.y = 0.25; b.rotation.z = i * PI * 2 / 3; g.add(b); }
    var hub = new T.Mesh(new T.SphereGeometry(0.85, 14, 10), putih); hub.scale.z = 1.3; g.add(hub);
    g.scale.setScalar(U); g.position.set(x + Math.sin(0.5) * 2.7 * U, (h + 0.15) * U, z + Math.cos(0.5) * 2.7 * U); g.rotation.y = 0.5; g.userData.v = 0.7 + k.rnd() * 0.5; rotors.push(g); world.add(g);
  }
  kincir(10.4, -9.6, 33); kincir(11.3, -7.3, 28); kincir(9.6, -11.5, 27);

  /* ---------- yang bergerak: LRT, bus, mobil, drone ---------- */
  k.grup('kereta'); k.at(0, 0, 0, 0, U, function () { B.kereta(k); });
  k.grup('bus'); k.at(0, 0, 0, 0, U, function () { B.bus(k); });
  [0, 1, 2].forEach(function (i) { k.grup('mobil' + i); k.at(0, 0, 0, 0, U, function () { B.mobil(k, CAT[i * 2]); }); });
  k.grup('drone');
  put(WHITE, 0, -0.07, 0, 0.5, 0.12, 0.3); put(0xe4e8e2, 0, 0.05, 0, 0.36, 0.05, 0.22); put(0x33474b, -0.06, 0.1, 0, 0.2, 0.05, 0.14); k.cyl(WHITE, 0.17, 0.1, 0, 0.09, 0.05); k.cyl(0x24414a, 0, -0.2, 0.02, 0.17, 0.13); k.cyl(0x18a7c9, 0, -0.17, 0.02, 0.18, 0.03); put(0x24414a, 0.2, -0.15, 0, 0.09, 0.09, 0.11); k.arah('c', 0x5b8c98, [0.25, -0.105, 0], [0.275, -0.105, 0], 0.06, 0.06);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { k.pipa(0x24414a, [q[0] * 0.18, 0.01, q[1] * 0.1], [q[0] * 0.5, 0.05, q[1] * 0.5], 0.05); k.cyl(0x24414a, q[0] * 0.5, 0, q[1] * 0.5, 0.11, 0.12); k.cyl(0xffc526, q[0] * 0.5, 0.12, q[1] * 0.5, 0.06, 0.03); k.bola(q[0] > 0 ? 0x3fb56a : 0xe2574c, q[0] * 0.5, -0.01, q[1] * 0.5, 0.05); k.pipa(0x24414a, [q[0] * 0.16, -0.04, q[1] * 0.13], [q[0] * 0.2, -0.3, q[1] * 0.24], 0.025); });
  [-1, 1].forEach(function (z) { k.pipa(0x24414a, [-0.28, -0.3, z * 0.24], [0.28, -0.3, z * 0.24], 0.03); });

  /* ---------- gabungkan komponen jadi beberapa bongkah besar supaya ringan ---------- */
  // padat: membuat bayangan; rata: tanpa bayangan; kota dibagi 3 x 3 petak supaya yang di luar layar tidak ikut digambar
  var GRUP = {}, jumlah = 0, warnaMat = lam({ vertexColors: true }), bahan = { padat: warnaMat, rata: warnaMat, baut: warnaMat, kaca: kacaMat, lampu: lampuMat };
  kacaMat.vertexColors = lampuMat.vertexColors = true;
  function kelas(kind) { return kind === 'g' || kind === 'gr' ? 'kaca' : kind === 'e' ? 'lampu' : kind === 'n' ? 'baut' : KIND[kind][2] ? 'padat' : 'rata'; }
  Object.keys(KIND).forEach(function (j) { var g = KIND[j][0]; KIND[j].p = g.attributes.position.array; KIND[j].n = g.attributes.normal.array; KIND[j].i = g.index ? g.index.array : null; KIND[j].v = KIND[j].p.length / 3; KIND[j].t = g.index ? g.index.count : KIND[j].v; });
  var wadah = {};
  Object.keys(k.bag).forEach(function (id) {
    var b = k.bag[id], jenis = kelas(b.kind), n = b.c.length / 3, g = GRUP[b.g] || (GRUP[b.g] = { grup: new T.Group(), lapis: {}, n: 0, baut: [] });
    g.n += n; jumlah += n; if (b.g === 'kota' && jenis === 'baut') return;
    for (var q = 0; q < n; q++) {
      var o = q * 16, petak = b.g === 'kota' ? Math.max(0, Math.min(2, Math.floor((b.m[o + 12] + 12.5) / 8.34))) * 3 + Math.max(0, Math.min(2, Math.floor((b.m[o + 14] + 12.5) / 8.34))) : 0, kunci = b.g + '|' + b.l + '|' + jenis + '|' + petak;
      var w = wadah[kunci] || (wadah[kunci] = { g: b.g, l: b.l, jenis: jenis, isi: [], v: 0, t: 0 }), d = KIND[b.kind];
      w.isi.push(b, q); w.v += d.v; w.t += d.t;
    }
  });
  Object.keys(wadah).forEach(function (kunci) {
    var w = wadah[kunci], g = GRUP[w.g], P = new Float32Array(w.v * 3), N = new Int8Array(w.v * 4), C = new Uint8Array(w.v * 4), I = new Uint32Array(w.t), v = 0, t = 0;
    for (var q = 0; q < w.isi.length; q += 2) {
      var b = w.isi[q], o = w.isi[q + 1] * 16, u = w.isi[q + 1] * 3, m = b.m, d = KIND[b.kind], p = d.p, n = d.n, i, s = [0, 4, 8].map(function (z) { return 1 / (m[o + z] * m[o + z] + m[o + z + 1] * m[o + z + 1] + m[o + z + 2] * m[o + z + 2] || 1); });
      var r = b.c[u] * 255, gr = b.c[u + 1] * 255, bl = b.c[u + 2] * 255;
      for (i = 0; i < d.v; i++) {
        var x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = n[i * 3] * s[0], e2 = n[i * 3 + 1] * s[1], c = n[i * 3 + 2] * s[2], j = v + i;
        P[j * 3] = m[o] * x + m[o + 4] * y + m[o + 8] * z + m[o + 12]; P[j * 3 + 1] = m[o + 1] * x + m[o + 5] * y + m[o + 9] * z + m[o + 13]; P[j * 3 + 2] = m[o + 2] * x + m[o + 6] * y + m[o + 10] * z + m[o + 14];
        var nx = m[o] * a + m[o + 4] * e2 + m[o + 8] * c, ny = m[o + 1] * a + m[o + 5] * e2 + m[o + 9] * c, nz = m[o + 2] * a + m[o + 6] * e2 + m[o + 10] * c, l = 127 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        N[j * 4] = nx * l; N[j * 4 + 1] = ny * l; N[j * 4 + 2] = nz * l; C[j * 4] = r; C[j * 4 + 1] = gr; C[j * 4 + 2] = bl; C[j * 4 + 3] = 255;
      }
      for (i = 0; i < d.t; i++) I[t + i] = v + (d.i ? d.i[i] : i);
      v += d.v; t += d.t;
    }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('normal', new T.BufferAttribute(N, 4, true)); geo.setAttribute('color', new T.BufferAttribute(C, 4, true)); geo.setIndex(new T.BufferAttribute(I, 1)); geo.computeBoundingSphere();
    var mesh = new T.Mesh(geo, bahan[w.jenis]); mesh.castShadow = w.jenis === 'padat'; mesh.receiveShadow = w.jenis !== 'kaca'; if (w.jenis === 'kaca') mesh.renderOrder = 2;
    if (!g.lapis[w.l]) { g.lapis[w.l] = new T.Group(); g.grup.add(g.lapis[w.l]); }
    g.lapis[w.l].add(mesh); if (w.jenis === 'baut') { g.baut.push(mesh); mesh.visible = false; }
    if (!g.grup.parent) world.add(g.grup);
  });
  wadah = null;
  k.bag = {};
  var train = GRUP.kereta.grup, bus = GRUP.bus.grup, drone = GRUP.drone.grup, mobil = [0, 1, 2].map(function (i) { return GRUP['mobil' + i].grup; }), props = [];
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var p = new T.Mesh(new T.BoxGeometry(0.56, 0.012, 0.05), lam({ color: 0x33474b })); p.position.set(q[0] * 0.5, 0.15, q[1] * 0.5); drone.add(p); props.push(p); });
  var cone = new T.Mesh(new T.ConeGeometry(1.5, 3.9, 28, 1, true), new T.MeshBasicMaterial({ color: 0x18a7c9, transparent: true, opacity: 0.2, side: T.DoubleSide, depthWrite: false }));
  cone.position.y = -2.15; cone.renderOrder = 3; drone.add(cone);

  /* ---------- bangunan yang bisa dibuka: arah gerak tiap lapis [x, y, z, mulai, selesai] dalam meter ---------- */
  var URAI = {
    joglo: { 3: [0, 0, 4.4, 0.45, 1], 4: [2.2, 0, 0, 0.45, 1], 5: [3.9, 0, 0, 0.4, 0.95], 6: [5.6, 0, 0, 0.35, 0.9], 7: [-3.6, 0, 0, 0.45, 1], 8: [0, 0, -3.6, 0.45, 1], 9: [0, 3.5, 0, 0.2, 0.8], 10: [0, 6.2, 0, 0.1, 0.7], 11: [0, 8.4, 0, 0, 0.6], 12: [0, 10.4, 0, 0, 0.6] },
    tiny: { 2: [1.5, 0, 0, 0.45, 1], 3: [3, 0, 0, 0.4, 0.95], 4: [4.5, 0, 0, 0.35, 0.9], 5: [-3, 0, 0, 0.45, 1], 6: [0, 0, -2.6, 0.45, 1], 7: [0, 0, 3, 0.45, 1], 8: [0, 2.2, 0, 0.2, 0.8], 9: [0, 3.9, 0, 0.1, 0.7], 10: [0, 5.5, 0, 0, 0.6], 11: [0, 6.9, 0, 0, 0.55] },
    bim: {}, stasiun: { 1: [0, 3.4, 0, 0.2, 1], 2: [0, 7.4, 0, 0.1, 0.9], 3: [0, 10, 0, 0, 0.8] },
    jembatan: { 1: [0, 0.2, 0, 0, 1], 2: [0, 3.2, 0, 0.1, 1], 3: [0, 6, 0, 0, 0.9] }
  };
  for (var fl = 0; fl < 6; fl++) { URAI.bim[fl] = [0, fl * 3.4, 0, 0.1, 0.9]; URAI.bim[10 + fl] = [0, fl * 3.4, 6.5, 0.2, 1]; } URAI.bim[20] = [0, 21.5, 0, 0, 0.8];
  // kamera: pusat, setengah lebar, setengah tinggi, saat utuh dan saat terurai penuh
  var LIHAT = {
    kota: [[0, 1.2, 9.4, 26.4, 16.6]], joglo: [[-5.95, 0.6, 10.35, 1.5, 1.05], [-5.85, 1.2, 10.45, 2.4, 2.15]], tiny: [[-9.75, 0.45, 10.3, 1.35, 0.95], [-9.65, 0.85, 10.35, 1.9, 1.6]],
    bim: [[1.1, 1.9, -5.6, 4.1, 3.7], [1.1, 3.4, -5.2, 5.2, 5.6]], stasiun: [[1.0, 1.5, 7.6, 3.6, 2.6], [1.0, 2.1, 7.6, 3.9, 3.3]], jembatan: [[6.6, 1.6, 0, 3.4, 2.9], [6.6, 1.7, 0, 3.4, 3.1]], drone: [[0, 5.3, 3.4, 1.5, 1.2]]
  };
  // petak distrik karya: atap dan dinding terangkat saat dibuka
  if (window.DISTRIK) for (var pi = 0; pi < window.DISTRIK.jumlah; pi++) { var lt = window.DISTRIK.letak(pi); if ([0, 1, 2, 4, 5, 6, 7, 8, 10, 11, 19, 20].indexOf(pi) >= 0) URAI['p' + pi] = { 2: [0, 5, 0, 0.2, 1], 3: [0, 10, 0, 0, 0.8] }; LIHAT['p' + pi] = [[lt[0], 0.6, lt[1], 2.6, 2.1], [lt[0], 1.3, lt[1], 2.8, 2.7]]; }
  function halus(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  function urai(nama, e) {
    var g = GRUP[nama], u = URAI[nama]; if (!g || !u) return;
    Object.keys(u).forEach(function (l) { if (!g.lapis[l]) return; var o = u[l], t = halus((e - o[3]) / (o[4] - o[3])) * U; g.lapis[l].position.set(o[0] * t, o[1] * t, o[2] * t); });
  }

  /* ---------- cahaya: siang dan malam ---------- */
  var sky = new T.HemisphereLight(0xffffff, 0xcfe3b4, 0.72), sun = new T.DirectionalLight(0xfff4d8, 0.52);
  sun.castShadow = true;  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.01; sun.shadow.radius = 2; scene.add(sky, sun, sun.target);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  // peta bayangan besar untuk seluruh kota, lebih kecil saat satu bangunan dibuka karena diperbarui terus
  function bayang(x, y, z, r) {
    var u = SHOT || r > 10 ? Math.min(4096, renderer.capabilities.maxTextureSize) : 2048; if (sun.shadow.mapSize.x !== u) { sun.shadow.mapSize.set(u, u); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    sun.target.position.set(x, y, z); sun.position.set(x - 9 * 1.3, y + 20 * 1.3, z + 13 * 1.3); var s = sun.shadow.camera; s.left = s.bottom = -r; s.right = s.top = r; s.near = 1; s.far = 75; s.updateProjectionMatrix(); sun.shadow.bias = r > 10 ? -0.0004 : -0.0002; renderer.shadowMap.needsUpdate = true;
  }
  var root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  function light() {
    var night = SHOT ? SHOT === 'night' : (root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches);
    sky.intensity = night ? 0.4 : 0.72; sky.color.setHex(night ? 0xa8c8ff : 0xffffff);
    sun.intensity = night ? 0.24 : 0.52; sun.color.setHex(night ? 0xbcd4ff : 0xfff4d8);
    kacaMat.emissive.setHex(night ? 0xd99a2b : 0x000000); kacaMat.opacity = night ? 0.42 : 0.3; lampuMat.emissive.setHex(night ? 0xffd98a : 0x6b5a20);
    renderer.shadowMap.needsUpdate = true; draw();
  }

  /* ---------- kamera isometrik dan label ---------- */
  var cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 400), base = PI / 4, turn = 0, W = 1, H = 1;
  var view = { x: 0, y: 1.2, z: 9.4, half: 26.4, tall: 16.6, top: 27 }, buka = null, e = 0, eTuju = 0, zoom = 1, maju = 1, dari = null;
  var pins = [].slice.call(host.querySelectorAll('[data-at]')).map(function (el) {
    var p = el.dataset.at.split(',').map(Number); return { el: el, p: new T.Vector3(p[0], p[1], p[2]), v: new T.Vector3(), l: 0 };
  });
  function aim() {
    var a = base + turn;
    cam.position.set(view.x + Math.sin(a) * 42, view.y + view.top, view.z + Math.cos(a) * 42);
    cam.lookAt(view.x, view.y, view.z);
    var hw = Math.max(view.half, view.tall * W / H) / zoom, hh = hw * H / W, g = W > 700 ? hw * 0.26 * (buka ? halus(maju) : 1 - halus(maju)) * (buka || maju < 1 ? 1 : 0) : 0;
    cam.left = -hw + g; cam.right = hw + g; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  function draw() {
    aim(); renderer.render(scene, cam);
    if (!buka) pins.forEach(function (q) {
      if (q.el.dataset.follow) { q.p.copy(drone.position); q.p.y += 0.45; }
      q.v.copy(q.p).project(cam);
      var x = (q.v.x + 1) / 2 * W, s = q.l ? Math.max(kiri + q.l / 2 + 6 - x, Math.min(0, kanan - q.l / 2 - 6 - x)) : 0;
      if (s !== q.s) { q.s = s; q.el.style.setProperty('--s', s.toFixed(1) + 'px'); }
      q.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + ((1 - q.v.y) / 2 * H).toFixed(1) + 'px)';
    });
  }
  var rasio = Math.min(window.devicePixelRatio || 1, 2), kiri = 0, kanan = 1;
  function size() {
    W = host.clientWidth || 1; H = host.clientHeight || 1;
    // label dijaga tetap di dalam layar
    var r = host.getBoundingClientRect(); kiri = Math.max(0, -r.left); kanan = Math.min(W, document.documentElement.clientWidth - r.left);
    pins.forEach(function (q) { q.l = q.el.firstElementChild ? q.el.firstElementChild.offsetWidth : 0; });
    renderer.setPixelRatio(rasio); renderer.setSize(W, H, false); draw();
  }

  /* ---------- membuka satu bangunan ---------- */
  function tujuan() {
    var l = LIHAT[buka || 'kota'], a = l[0], b = l[1] || a, r = a.map(function (v, i) { return v + (b[i] - v) * halus(e); });
    if (buka === 'drone') { r[0] = drone.position.x; r[1] = drone.position.y - 0.3; r[2] = drone.position.z; }
    return r;
  }
  function pandang(t) {
    var r = tujuan(), d = dari || r, s = halus(t);
    ['x', 'y', 'z', 'half', 'tall'].forEach(function (n, i) {
      view[n] = i < 3 ? d[i] + (r[i] - d[i]) * s : d[i] * Math.pow(r[i] / d[i], s);
    });
  }
  function fokus(nama) {
    var lama = buka; if (nama === lama) return;
    if (lama) { urai(lama, 0); GRUP[lama].baut.forEach(function (m) { m.visible = false; }); }
    dari = [view.x, view.y, view.z, view.half / zoom, view.tall / zoom]; zoom = 1; maju = 0; buka = nama; e = 0; eTuju = nama && URAI[nama] ? 1 : 0;
    host.classList.toggle('buka', !!nama);
    drone.visible = !nama || nama === 'drone'; bus.visible = nama !== 'jembatan'; mobil.forEach(function (g) { g.visible = bus.visible; });
    if (nama) { GRUP[nama].baut.forEach(function (m) { m.visible = true; }); var b = LIHAT[nama][1] || LIHAT[nama][0]; bayang(b[0], b[1], b[2], Math.max(b[3], b[4]) * 1.5 + 1); }
    else bayang(0, 0, 9.4, 28);
    if (still) { maju = 1; e = eTuju; if (nama) urai(nama, e); renderer.shadowMap.needsUpdate = true; pandang(1); }
    if (!on) { draw(); play(true); } kabar();
  }
  var dengar = null; function kabar() { if (dengar) dengar(buka, e, buka ? GRUP[buka].n : jumlah); }

  var hitungan = 0, clock = 0, last = 0, on = false, drag = null, sway = 0;
  function naik(x) { return x < 3.3 ? 0.04 : x < 4.12 ? 0.04 + (x - 3.3) / 0.82 * 0.235 : x < 9.08 ? 0.275 : x < 9.9 ? 0.275 - (x - 9.08) / 0.82 * 0.235 : 0.04; }
  function jalan(g, x, z, arah) { g.position.set(x, naik(x), z); g.rotation.y = arah > 0 ? 0 : PI; g.rotation.z = arah * (naik(x + 0.3) - naik(x - 0.3)) / 0.6; g.scale.setScalar(Math.max(0.001, Math.min(1, (12.3 - Math.abs(x)) * 2.2))); }
  function step(dt, nyata) {
    clock += dt; nyata = nyata || dt;
    rotors.forEach(function (g) { for (var i = 0; i < 3; i++) g.children[i].rotation.z = i * PI * 2 / 3 - clock * g.userData.v; });
    props.forEach(function (p, i) { p.rotation.y = clock * 24 + i; });
    // kereta: berhenti di stasiun, lanjut ke ujung, lalu kembali
    var t = (clock + 5) % 30, x = t < 6 ? -10 + 11.2 * halus(t / 6) : t < 10 ? 1.2 : t < 15 ? 1.2 + 8.8 * halus((t - 10) / 5) : t < 17 ? 10 : t < 22 ? 10 - 8.8 * halus((t - 17) / 5) : t < 25 ? 1.2 : 1.2 - 11.2 * halus((t - 25) / 5);
    train.position.set(x, 9.3 * U, 7.3);
    jalan(bus, -12.3 + (clock * 1.3 + 3) % 24.6, 0.42, 1);
    mobil.forEach(function (g, i) { jalan(g, i === 2 ? -12.3 + (clock * 1.3 + 14) % 24.6 : 12.3 - (clock * 1.7 + 3 + i * 9.5) % 24.6, i === 2 ? 0.42 : -0.42, i === 2 ? 1 : -1); });
    drone.position.set(1.2 + Math.sin(clock * 0.45) * 3, 5.6 + Math.sin(clock * 1.7) * 0.1, 3.4 + Math.cos(clock * 0.45) * 1.6);
    if (!drag) { sway += dt; turn += (Math.sin(sway * 0.22) * 0.16 - turn) * Math.min(1, dt * (buka ? 0.35 : 0.8)); }
    if (maju < 1) maju = Math.min(1, maju + nyata / 1.3);
    if (buka && maju > 0.55 && e !== eTuju) { var d = nyata / 1.6; e = e < eTuju ? Math.min(eTuju, e + d) : Math.max(eTuju, e - d); urai(buka, e); if (e === eTuju || ++hitungan % 3 === 0) renderer.shadowMap.needsUpdate = true; kabar(); }
    pandang(maju);
  }
  // kalau perangkat terasa berat, ketajaman diturunkan bertahap, lalu kota hanya digambar saat disentuh
  var catat = 0, lambat = 0, diam = false;
  function loop(now) {
    if (!on) return;
    var dt = (now - last) / 1000 || 0; step(Math.min(0.05, dt), Math.min(0.25, dt)); last = now; draw();
    if (++catat > 20 && dt < 0.5) { lambat = lambat * 0.95 + dt * 0.05; if (catat > 80 && lambat > 0.036) { if (rasio > 1) { rasio = Math.max(1, rasio - 0.5); size(); } else if (lambat > 0.055) diam = true; catat = 0; lambat = 0; } }
    if (diam && maju >= 1 && e === eTuju && !drag) { on = false; return; }
    requestAnimationFrame(loop);
  }
  function play(v) { v = v && !still && !document.hidden; if (v && !on) { on = true; catat = 0; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false; }

  var canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true');
  host.insertBefore(canvas, host.firstChild);
  canvas.addEventListener('pointerdown', function (ev) { drag = { x: ev.clientX, t: turn }; canvas.setPointerCapture(ev.pointerId); play(true); });
  canvas.addEventListener('pointermove', function (ev) { if (drag) { turn = drag.t - (ev.clientX - drag.x) * 0.008; if (!on) draw(); } });
  ['pointerup', 'pointercancel'].forEach(function (n) { canvas.addEventListener(n, function () { drag = null; }); });

  bayang(0, 0, 9.4, 28);
  if (SHOT) {
    window.city = { T: T, world: world, view: view, draw: draw, step: step, size: size, light: light, bayang: bayang, urai: urai, grup: GRUP, jumlah: jumlah, renderer: renderer, setTurn: function (v) { turn = v; }, setClock: function (v) { clock = v; }, lihat: function (a, z) { ['x', 'y', 'z', 'half', 'tall', 'top'].forEach(function (n, i) { if (a[i] !== undefined) view[n] = a[i]; }); zoom = z || 1; }, drone: drone, cone: cone, train: train, bus: bus };
    step(0); view.x = 0; light(); size(); return;
  }

  step(0); light(); size(); host.classList.add('live'); size();
  var ro = new ResizeObserver(size); ro.observe(host);
  var seen = false, io = new IntersectionObserver(function (q) { seen = q[0].isIntersecting; play(seen); }); io.observe(host);
  document.addEventListener('visibilitychange', function () { play(seen); });
  if (mq.addEventListener) mq.addEventListener('change', light);
  new MutationObserver(light).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- panel urai ---------- */
  var panel = document.getElementById('kupas'), asal = null;
  if (!panel) return;
  var geser = panel.querySelector('input'), judul = panel.querySelector('h2'), ket = panel.querySelector('.kupas-ket'), hitung = panel.querySelector('.kupas-hitung'), taut = panel.querySelector('.card-link'), baris = panel.querySelector('.kupas-geser');
  function tutup() { fokus(null); panel.hidden = true; if (asal) asal.focus({ preventScroll: true }); asal = null; }
  dengar = function (nama, v, n) { if (nama && document.activeElement !== geser) geser.value = Math.round(v * 100); };
  host.addEventListener('click', function (ev) {
    var p = ev.target.closest('.pin'); if (!p) return;
    asal = p; var d = p.dataset; judul.textContent = d.judul; ket.textContent = d.ket; panel.hidden = false;
    geser.value = 0; baris.hidden = !URAI[d.fokus]; fokus(d.fokus);
    hitung.textContent = GRUP[d.fokus].n.toLocaleString('id-ID') + ' komponen'; taut.hidden = !(d.cat || d.karya || d.taut);
    if (d.karya) { taut.href = 'works.html?karya=' + encodeURIComponent(d.karya); taut.textContent = 'Lihat karya terkait'; }
    else if (d.taut) { taut.href = d.taut; taut.textContent = 'Baca artikelnya'; }
    else if (d.cat) { taut.href = 'works.html?cat=' + d.cat; taut.textContent = 'Lihat karya ' + d.cat; }
    panel.querySelector('.kupas-tutup').focus({ preventScroll: true });
    if (innerWidth <= 860) host.scrollIntoView({ block: 'start' });
  });
  // daftar semua karya di bawah model: sama dengan memilih labelnya
  var daftar = document.getElementById('daftar-kota');
  if (daftar) { daftar.hidden = false; daftar.addEventListener('click', function (ev) { var b = ev.target.closest('[data-pilih]'); if (!b) return; var p = host.querySelector('.pin[data-fokus="' + b.dataset.pilih + '"]'); if (p) { if (buka) tutup(); p.click(); asal = b; host.scrollIntoView({ block: 'center' }); } }); }
  geser.addEventListener('input', function () { eTuju = e = geser.value / 100; urai(buka, e); renderer.shadowMap.needsUpdate = true; if (!on) { pandang(1); draw(); } });
  panel.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.classList.contains('kupas-tutup')) tutup(); else { zoom = Math.max(1, Math.min(9, zoom * +b.dataset.kali)); if (!on) draw(); }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && buka) tutup(); });
  }

  if (SHOT) mulai(); else setTimeout(mulai, 60);
})();

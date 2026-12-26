/*
  MODEL KOTA BERKELANJUTAN
  Maket 3D di halaman depan. Semua bentuk ditaruh lewat put(jenis, warna, x, y, z, lebar, tinggi, dalam).
  Sumbu x dan z ada di tanah (-12 sampai 12), y ke atas.
*/
(function () {
  var host = document.getElementById('city');
  if (!host || !window.THREE) return;
  var T = THREE, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!window.CITY_SHOT }); }
  catch (e) { return; }

  var scene = new T.Scene(), world = new T.Group();
  scene.add(world);

  /* ---------- bahan dan bentuk dasar ---------- */
  function lam(o) { return new T.MeshLambertMaterial(o || {}); }
  function up(g) { g.translate(0, 0.5, 0); return g; }
  var prism = (function () {
    var s = new T.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, 1); s.closePath();
    var g = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -0.5); return g;
  })();
  var KIND = {
    box: [up(new T.BoxGeometry(1, 1, 1)), lam(), 1],
    glass: [up(new T.BoxGeometry(1, 1, 1)), lam(), 1],
    prism: [prism, lam(), 1],
    leaf: [new T.IcosahedronGeometry(0.5, 1), lam({ flatShading: true }), 1],
    cyl: [up(new T.CylinderGeometry(0.5, 0.5, 1, 20)), lam(), 1],
    dome: [new T.SphereGeometry(0.5, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), lam({ flatShading: true }), 1],
    flat: [up(new T.BoxGeometry(1, 1, 1)), lam(), 0]
  };
  var bag = {};
  function put(kind, color, x, y, z, sx, sy, sz, rx, ry, rz) {
    (bag[kind] = bag[kind] || []).push([color, x, y, z, sx, sy, sz, rx || 0, ry || 0, rz || 0]);
  }
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  var WHITE = 0xfbfaf4, WARM = 0xefe9da, TIMBER = 0xd9ab6c, GLASS = 0xa9d3d8, ROOF = 0x7fb84e, LAWN = 0xa6d06f,
      PATH = 0xf3eedc, ROAD = 0xc9cfc4, SOLAR = 0x22507e, SUN = 0xffc526, BLUE = 0x1c7fa3, STEEL = 0xe4e8e2;
  var LEAF = [0x5fa23f, 0x74b54b, 0x4a8f3b, 0x8cc455];

  /* ---------- elemen kota ---------- */
  function tree(x, z, s, y) {
    s = s || 0.7 + rnd() * 0.5; y = y || 0;
    put('cyl', 0x9a7148, x, y, z, 0.09, 0.45 * s, 0.09);
    put('leaf', LEAF[Math.floor(rnd() * 4)], x, y + 0.75 * s, z, 0.85 * s, 1.05 * s, 0.85 * s, 0, rnd() * 3, 0);
  }
  function solar(x, y, z, w, d) {
    var n = Math.max(1, Math.round(d / 0.62));
    for (var i = 0; i < n; i++) put('box', SOLAR, x, y + 0.1, z - d / 2 + (i + 0.5) * d / n, w, 0.05, 0.46, 0.38, 0, 0);
  }
  function tower(x, z, w, d, floors, skin, roof) {
    var fh = 0.46, h = floors * fh, i;
    put('glass', GLASS, x, 0, z, w - 0.16, h, d - 0.16);
    for (i = 0; i <= floors; i++) put('box', skin || WHITE, x, i * fh, z, w, 0.13, d);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c) {
      put('box', skin || WHITE, x + c[0] * (w / 2 - 0.09), 0, z + c[1] * (d / 2 - 0.09), 0.18, h, 0.18);
    });
    var top = h + 0.13;
    if (roof === 'solar') solar(x, top, z, w - 0.4, d - 0.3);
    else {
      put('box', ROOF, x, top, z, w - 0.2, 0.08, d - 0.2);
      for (i = 0; i < 3; i++) tree(x + (rnd() - 0.5) * (w - 0.9), z + (rnd() - 0.5) * (d - 0.9), 0.55, top);
    }
    return top;
  }
  function house(x, z, turn, color) {
    var w = turn ? 1.5 : 1.15, d = turn ? 1.15 : 1.5;
    put('box', color || WHITE, x, 0, z, w, 0.75, d);
    put('glass', GLASS, x, 0.18, z, w + 0.02, 0.32, d * 0.55);
    put('glass', GLASS, x, 0.18, z, w * 0.55, 0.32, d + 0.02);
    put('prism', turn ? 0xd98f5c : 0xe2a06c, x, 0.75, z, 1.32, 0.62, 1.66, 0, turn ? Math.PI / 2 : 0, 0);
    if (turn) put('box', SOLAR, x, 1.03, z + 0.36, 0.95, 0.04, 0.5, 0.75, 0, 0);
    else put('box', SOLAR, x + 0.36, 1.03, z, 0.5, 0.04, 0.95, 0, 0, -0.75);
  }

  /* ---------- tanah, sungai, jalan ---------- */
  put('box', WHITE, 0, -1.1, 0, 25, 0.75, 25);
  put('box', TIMBER, 0, -1.4, 0, 25.4, 0.3, 25.4);
  put('box', LAWN, 0, -0.36, 0, 25, 0.36, 25);

  var river = new T.Shape();
  river.moveTo(4.6, -12.2); river.bezierCurveTo(5.6, -6, 4.2, -3, 5.2, 0); river.bezierCurveTo(6.2, 4, 4.4, 8, 5.6, 12.2);
  river.lineTo(8.8, 12.2); river.bezierCurveTo(7.6, 8, 9.2, 4, 8.2, 0); river.bezierCurveTo(7.2, -3, 8.8, -6, 7.6, -12.2);
  var water = new T.Mesh(new T.ShapeGeometry(river, 24), lam({ color: 0x52b7d3 }));
  water.rotation.x = Math.PI / 2; water.material.side = T.DoubleSide; water.position.y = 0.025; water.receiveShadow = true;
  world.add(water);

  put('flat', ROAD, -3.5, 0, 0, 17.4, 0.04, 1.7);
  put('flat', ROAD, 10.3, 0, 0, 3.8, 0.04, 1.7);
  put('flat', ROAD, -3, 0, 0, 1.5, 0.045, 24.4);
  put('flat', PATH, -3.5, 0, 1.15, 17.4, 0.06, 0.5);
  put('flat', PATH, -3.5, 0, -1.15, 17.4, 0.06, 0.5);
  put('flat', 0x8fc7a0, -1.95, 0, 0, 0.45, 0.06, 24.4);
  for (var k = -12; k < 12; k += 1.1) {
    if (k < 4.6 || k > 8.6) put('flat', WHITE, k + 0.3, 0.04, 0, 0.5, 0.02, 0.07);
    put('flat', WHITE, -3, 0.045, k + 0.3, 0.07, 0.02, 0.5);
  }

  /* ---------- jembatan kabel ---------- */
  put('box', STEEL, 6.6, 0.12, 0, 5, 0.18, 2.1);
  put('flat', ROAD, 6.6, 0.3, 0, 5, 0.03, 1.5);
  [-1, 1].forEach(function (s) {
    put('box', WHITE, 6.6, -0.2, s * 1.0, 0.24, 4.4, 0.2);
    for (var i = 1; i <= 5; i++) [-1, 1].forEach(function (q) {
      var dx = i * 0.46, h = 1.5 + i * 0.5, len = Math.sqrt(dx * dx + h * h);
      put('box', SUN, 6.6 + q * dx, 0.3, s * 1.0, 0.045, len, 0.045, 0, 0, q * Math.atan2(dx, h));
    });
  });
  put('box', WHITE, 6.6, 3.5, 0, 0.2, 0.2, 2);

  /* ---------- pusat kota ---------- */
  tower(-10.3, -10.2, 2.5, 2.5, 13, WHITE, 'green');
  tower(-6.7, -10.4, 2.7, 2.2, 9, TIMBER, 'solar');
  tower(-10.4, -6.6, 2.4, 2.6, 8, WARM, 'solar');
  tower(-6.8, -7.1, 2.4, 2.2, 11, WHITE, 'green');
  tower(-10.3, -3.1, 2.6, 2.2, 5, TIMBER, 'green');
  tower(-6.7, -3.3, 2.8, 2.5, 6, WHITE, 'solar');
  tower(-0.1, -10.6, 2.4, 1.9, 7, WARM, 'green');
  tower(2.9, -10.5, 2.0, 2.0, 5, WHITE, 'solar');
  [-8.5, -4.6].forEach(function (x) { for (var z = -11.5; z < -1.5; z += 1.15) tree(x, z, 0.75); });

  /* ---------- gedung BIM: separuh jadi, separuh kerangka digital ---------- */
  var bx = 1.1, bz = -5.6, fh = 0.62, nf = 6;
  put('glass', GLASS, bx - 1.15, 0, bz, 1.9, nf * fh, 3.0);
  for (var f = 0; f <= nf; f++) {
    put('box', WHITE, bx - 1.1, f * fh, bz, 2.2, 0.13, 3.2);
    [-1.6, -0.53, 0.53, 1.6].forEach(function (z) { put('box', BLUE, bx + 1.15, f * fh + 0.03, bz + z, 2.3, 0.07, 0.07); });
    [0.75, 1.5, 2.27].forEach(function (x) { put('box', BLUE, bx + x, f * fh + 0.03, bz, 0.07, 0.07, 3.27); });
  }
  [0.75, 1.5, 2.27].forEach(function (x) { [-1.6, -0.53, 0.53, 1.6].forEach(function (z) { put('box', BLUE, bx + x, 0, bz + z, 0.09, nf * fh + 0.1, 0.09); }); });
  put('box', ROOF, bx - 1.1, nf * fh + 0.13, bz, 1.9, 0.08, 2.9);
  put('flat', PATH, bx, 0, bz, 5.4, 0.05, 4.4);

  /* ---------- taman, plaza, gedung publik ---------- */
  put('flat', PATH, 1.2, 0, 3.6, 5.2, 0.05, 3.9);
  put('cyl', WHITE, 0.4, 0.05, 3.6, 2.9, 0.75, 2.9);
  put('glass', GLASS, 0.4, 0.25, 3.6, 2.2, 0.35, 2.2);
  put('dome', ROOF, 0.4, 0.8, 3.6, 2.7, 1.7, 2.7);
  put('cyl', 0x52b7d3, 3.1, 0.05, 2.9, 1.1, 0.05, 1.1);
  [[2.3, 4.9], [3.5, 4.6], [3.6, 1.9], [-1.1, 5.1], [2.2, 1.9], [-1.2, 2.0], [4, 3.4]].forEach(function (p) { tree(p[0], p[1], 0.85); });

  /* ---------- kampung hijau ---------- */
  [[-11, 2.7, 0], [-9.2, 2.7, 0, WARM], [-7.4, 2.7, 0], [-5.4, 2.7, 0, WARM], [-11, 5.0, 1], [-8.9, 5.0, 1, WARM], [-6.6, 5.0, 1],
   [-10.9, 9.6, 1, WARM], [-8.7, 9.6, 1], [-6.4, 9.6, 1, WARM], [-10.9, 11.3, 1], [-8.7, 11.3, 1, WARM], [-6.4, 11.3, 1]]
    .forEach(function (h) { house(h[0], h[1], h[2], h[3]); });
  [[-10.1, 3.6], [-8.3, 3.7], [-6.4, 3.6], [-4.4, 4.9], [-4.4, 3.2], [-9.8, 10.4], [-7.5, 10.4], [-4.6, 9.8], [-4.6, 11.3], [-11.9, 3.9], [-11.8, 10.4]]
    .forEach(function (p) { tree(p[0], p[1], 0.75); });

  /* ---------- kebun kota ---------- */
  for (var r = 0; r < 5; r++) {
    put('flat', 0xb98a5a, 1.4, 0, 9.1 + r * 0.62, 4.6, 0.1, 0.36);
    for (var c = 0; c < 9; c++) put('leaf', LEAF[(r + c) % 4], -0.6 + c * 0.5, 0.2, 9.1 + r * 0.62, 0.3, 0.3, 0.3);
  }

  /* ---------- LRT layang ---------- */
  put('box', STEEL, 0, 1.5, 7.3, 24.4, 0.16, 0.95);
  put('box', WHITE, 0, 1.66, 6.88, 24.4, 0.14, 0.08);
  put('box', WHITE, 0, 1.66, 7.72, 24.4, 0.14, 0.08);
  for (k = -11; k <= 12; k += 2.2) put('cyl', WHITE, k, 0, 7.3, 0.3, 1.5, 0.3);
  put('box', WHITE, 1.2, 1.35, 7.3, 4.2, 0.14, 2.3);
  put('glass', GLASS, 1.2, 1.5, 8.3, 4, 0.7, 0.06);
  [-0.6, 3].forEach(function (x) { [6.35, 8.25].forEach(function (z) { put('box', WHITE, x, 1.5, z, 0.12, 1.3, 0.12); }); });
  put('box', ROOF, 1.2, 2.8, 7.3, 4.4, 0.12, 2.5);
  solar(1.2, 2.92, 7.3, 3.6, 1.7);

  /* ---------- seberang sungai: energi ---------- */
  for (r = 0; r < 4; r++) for (c = 0; c < 2; c++) put('box', SOLAR, 10.1 + c * 1.4, 0.35, -2.4 - r * 1.05, 1.25, 0.06, 0.75, 0.42, 0, 0);
  for (var n = 0; n < 26; n++) {
    var tz = n < 9 ? -11.6 + rnd() * 4.4 : 1.8 + rnd() * 10;
    if (Math.abs(tz - 7.3) > 0.9) tree(9.7 + rnd() * 2.1, tz);
  }
  [[4.1, -8], [4.1, -2.2], [3.9, 10.2], [4.2, 11.6], [-1.3, 11.4], [-1.3, 9.5]].forEach(function (p) { tree(p[0], p[1], 0.8); });
  var rotors = [];
  function turbine(x, z, h) {
    put('cyl', WHITE, x, 0, z, 0.2, h, 0.2);
    var g = new T.Group(), m = lam({ color: 0xffffff });
    for (var i = 0; i < 3; i++) {
      var b = new T.Mesh(new T.BoxGeometry(0.14, h * 0.42, 0.05), m), a = new T.Group();
      b.position.y = h * 0.21; a.add(b); a.rotation.z = i * Math.PI * 2 / 3; g.add(a);
    }
    var hub = new T.Mesh(new T.SphereGeometry(0.16, 12, 8), m); g.add(hub);
    g.position.set(x, h, z + 0.2); g.rotation.y = 0.5; g.userData.v = 0.7 + rnd() * 0.5; rotors.push(g); world.add(g);
  }
  turbine(10.4, -9.6, 5.6); turbine(11.2, -6.9, 4.8); turbine(9.6, -11.4, 4.6);

  /* ---------- jadikan satu per jenis supaya ringan ---------- */
  var o3 = new T.Object3D(), col = new T.Color(), glassMat = KIND.glass[1];
  Object.keys(bag).forEach(function (kind) {
    var d = KIND[kind], list = bag[kind], m = new T.InstancedMesh(d[0], d[1], list.length);
    list.forEach(function (p, i) {
      o3.position.set(p[1], p[2], p[3]); o3.scale.set(p[4], p[5], p[6]); o3.rotation.set(p[7], p[8], p[9]); o3.updateMatrix();
      m.setMatrixAt(i, o3.matrix); m.setColorAt(i, col.setHex(p[0]));
    });
    m.castShadow = !!d[2]; m.receiveShadow = true; m.frustumCulled = false; world.add(m);
  });

  /* ---------- yang bergerak: LRT, bus, drone ---------- */
  function part(g, w, h, d, c, x, y, z) {
    var m = new T.Mesh(new T.BoxGeometry(w, h, d), lam({ color: c })); m.position.set(x, y, z); g.add(m); return m;
  }
  var train = new T.Group();
  for (var t = 0; t < 3; t++) { part(train, 1.75, 0.62, 0.62, SUN, t * 1.85, 0.4, 0); part(train, 1.5, 0.24, 0.64, 0x24414a, t * 1.85, 0.5, 0); }
  train.position.set(-6, 1.66, 7.3); world.add(train);
  var bus = new T.Group(); part(bus, 1.3, 0.5, 0.46, 0x2f9e5b, 0, 0.36, 0); part(bus, 1.1, 0.2, 0.48, 0x24414a, 0, 0.44, 0);
  bus.position.set(-9, 0, 0.42); world.add(bus);

  var drone = new T.Group(), props = [];
  part(drone, 0.6, 0.2, 0.42, 0xffffff, 0, 0, 0); part(drone, 0.18, 0.16, 0.18, 0x24414a, 0, -0.16, 0);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
    part(drone, 0.1, 0.06, 0.1, 0x24414a, q[0] * 0.5, 0.08, q[1] * 0.5);
    var arm = part(drone, 0.72, 0.05, 0.06, 0x24414a, q[0] * 0.25, 0.04, q[1] * 0.25); arm.rotation.y = -q[0] * q[1] * Math.PI / 4;
    var pr = part(drone, 0.62, 0.02, 0.07, 0x24414a, q[0] * 0.5, 0.14, q[1] * 0.5); props.push(pr);
  });
  var cone = new T.Mesh(new T.ConeGeometry(1.5, 3.9, 28, 1, true), new T.MeshBasicMaterial({ color: 0x18a7c9, transparent: true, opacity: 0.2, side: T.DoubleSide, depthWrite: false }));
  cone.position.y = -2.15; drone.add(cone);
  drone.position.set(0.4, 5.6, 3.6); world.add(drone);

  /* ---------- cahaya: siang dan malam ---------- */
  var sky = new T.HemisphereLight(0xffffff, 0xcfe3b4, 0.72), sun = new T.DirectionalLight(0xfff4d8, 0.52);
  sun.position.set(-9, 20, 13); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  var sc = sun.shadow.camera; sc.left = sc.bottom = -19; sc.right = sc.top = 19; sc.near = 1; sc.far = 60; sun.shadow.bias = -0.0006;
  sun.shadow.radius = 3; scene.add(sky, sun);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;

  var root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  function light() {
    var night = window.CITY_SHOT ? window.CITY_SHOT === 'night' : (root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches);
    sky.intensity = night ? 0.36 : 0.72; sky.color.setHex(night ? 0xa8c8ff : 0xffffff);
    sun.intensity = night ? 0.24 : 0.52; sun.color.setHex(night ? 0xbcd4ff : 0xfff4d8);
    glassMat.emissive.setHex(night ? 0xd99a2b : 0x000000);
    renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; draw();
  }

  /* ---------- kamera isometrik dan label ---------- */
  var cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 600), base = Math.PI / 4, turn = 0, W = 1, H = 1;
  var view = { x: 0, y: 1.9, z: 0, half: 17.9, tall: 12.6 };
  var pins = [].slice.call(host.querySelectorAll('[data-at]')).map(function (el) {
    var p = el.dataset.at.split(',').map(Number); return { el: el, p: new T.Vector3(p[0], p[1], p[2]), v: new T.Vector3() };
  });
  function aim() {
    var a = base + turn;
    cam.position.set(view.x + Math.sin(a) * 42, view.y + (view.top || 27), view.z + Math.cos(a) * 42);
    cam.lookAt(view.x, view.y, view.z);
    var hw = Math.max(view.half, view.tall * W / H), hh = hw * H / W;
    cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  function draw() {
    aim(); renderer.render(scene, cam);
    pins.forEach(function (q) {
      if (q.el.dataset.follow) { q.p.copy(drone.position); q.p.y += 0.5; }
      q.v.copy(q.p).project(cam);
      q.el.style.transform = 'translate(' + ((q.v.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - q.v.y) / 2 * H).toFixed(1) + 'px)';
    });
  }
  function size() {
    W = host.clientWidth || 1; H = host.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(W, H, false); draw();
  }

  var clock = 0, last = 0, on = false, drag = null, sway = 0;
  function step(dt) {
    clock += dt;
    rotors.forEach(function (g) { g.children.forEach(function (c, i) { if (i < 3) c.rotation.z = i * Math.PI * 2 / 3 - clock * g.userData.v; }); });
    props.forEach(function (p) { p.rotation.y = clock * 24; });
    train.position.x = -12 + (clock * 2.1 + 5) % 20.2;
    bus.position.x = -11.6 + (clock * 1.3 + 3) % 16;
    drone.position.set(1.2 + Math.sin(clock * 0.45) * 3, 5.6 + Math.sin(clock * 1.7) * 0.1, 3.4 + Math.cos(clock * 0.45) * 1.6);
    if (!drag) { sway += dt; turn += (Math.sin(sway * 0.22) * 0.16 - turn) * Math.min(1, dt * 0.8); }
  }
  function loop(now) {
    if (!on) return;
    step(Math.min(0.05, (now - last) / 1000 || 0)); last = now; draw(); requestAnimationFrame(loop);
  }
  function play(v) { v = v && !still && !document.hidden; if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false; }

  var canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true');
  host.insertBefore(canvas, host.firstChild);
  canvas.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, t: turn }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', function (e) { if (drag) { turn = drag.t - (e.clientX - drag.x) * 0.008; if (!on) draw(); } });
  ['pointerup', 'pointercancel'].forEach(function (n) { canvas.addEventListener(n, function () { drag = null; }); });

  if (window.CITY_SHOT) { window.city = { T: T, world: world, view: view, draw: draw, step: step, size: size, setTurn: function (v) { turn = v; }, drone: drone, cone: cone, train: train, bus: bus }; light(); size(); return; }

  step(0); light(); size(); host.classList.add('live');
  var ro = new ResizeObserver(size); ro.observe(host);
  var seen = false, io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; play(seen); }); io.observe(host);
  document.addEventListener('visibilitychange', function () { play(seen); });
  if (mq.addEventListener) mq.addEventListener('change', light);
  new MutationObserver(light).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();

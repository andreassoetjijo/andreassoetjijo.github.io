/*
  GAMBAR OTOMATIS UNTUK KARTU KARYA (tidak perlu diubah)
  Karya yang kolom image-nya kosong otomatis mendapat gambar bertema kota
  sesuai kategorinya. Polanya dihitung dari judul, jadi tiap karya berbeda.
*/
var WARNA_KATEGORI = {
  BIM: '#e0a21f', GIS: '#2b7a9b', Planning: '#2f7d4f', Data: '#6b5b95', Acara: '#c4573a', Publikasi: '#48625c'
};

var ILUSTRASI = (function () {
  var W = 480, H = 300, P = '#f6faf7';

  function acak(teks) {
    var h = 2166136261;
    for (var i = 0; i < teks.length; i++) { h ^= teks.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }
  function f(n) { return n.toFixed(1); }
  function garis(d, w, o) { return '<path d="' + d + '" fill="none" stroke="' + P + '" stroke-width="' + w + '" opacity="' + (o || 1) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function bidang(d, warna, o) { return '<path d="' + d + '" fill="' + warna + '" opacity="' + (o || 1) + '"/>'; }

  /* GIS: garis kontur (marching squares) dan titik ukur */
  function gis(r) {
    var n = 4, puncak = [], s = 8, kol = W / s, brs = H / s, i, j, k, out = '';
    for (i = 0; i < n; i++) puncak.push([r() * W, r() * H, 60 + r() * 90, .6 + r() * .7]);
    function z(x, y) {
      return puncak.reduce(function (a, p) {
        var dx = x - p[0], dy = (y - p[1]) * 1.25;
        return a + p[3] * Math.exp(-(dx * dx + dy * dy) / (2 * p[2] * p[2]));
      }, 0);
    }
    var g = [];
    for (j = 0; j <= brs + 1; j++) { g[j] = []; for (i = 0; i <= kol; i++) g[j][i] = z(i * s, j * s); }
    for (k = 1; k <= 24; k++) {
      var t = k * .115, d = '';
      for (j = 0; j <= brs; j++) for (i = 0; i < kol; i++) {
        var a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], e = g[j + 1][i], q = [];
        if ((a > t) !== (b > t)) q.push([i + (t - a) / (b - a), j]);
        if ((b > t) !== (c > t)) q.push([i + 1, j + (t - b) / (c - b)]);
        if ((e > t) !== (c > t)) q.push([i + (t - e) / (c - e), j + 1]);
        if ((a > t) !== (e > t)) q.push([i, j + (t - a) / (e - a)]);
        for (var m = 0; m + 1 < q.length; m += 2) d += 'M' + f(q[m][0] * s) + ' ' + f(q[m][1] * s) + 'L' + f(q[m + 1][0] * s) + ' ' + f(q[m + 1][1] * s);
      }
      out += garis(d, k % 4 === 0 ? 3 : 1.4, k % 4 === 0 ? .95 : .65);
    }
    var pts = [];
    for (i = 0; i < 5; i++) pts.push([50 + i * 92 + r() * 24, 50 + r() * 200]);
    out += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + '" fill="none" stroke="#f4b83a" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>';
    pts.forEach(function (p) { out += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="8" fill="#f4b83a" stroke="#0e2a25" stroke-width="3"/>'; });
    return out;
  }

  /* BIM: gedung isometrik per lantai */
  function bim(r) {
    var out = '', cx = W / 2, cy = 236, a = 104, b = 60, lt = 6 + Math.floor(r() * 2), h = 21, i;
    function lantai(y, a, b, atas, sisi, sisi2, t) {
      return bidang('M' + (cx - a) + ' ' + y + 'l' + a + ' ' + b + 'v' + t + 'l' + -a + ' ' + -b + 'z', sisi) +
        bidang('M' + (cx + a) + ' ' + y + 'l' + -a + ' ' + b + 'v' + t + 'l' + a + ' ' + -b + 'z', sisi2) +
        bidang('M' + cx + ' ' + (y - b) + 'l' + a + ' ' + b + 'l' + -a + ' ' + b + 'l' + -a + ' ' + -b + 'z', atas);
    }
    for (i = -3; i <= 9; i++) out += garis('M' + (i * 80 - 160) + ' 300l520 -300M' + (i * 80 - 160) + ' 0l520 300', 1, .28);
    for (i = 0; i < lt; i++) {
      var y = cy - 34 - i * h, ka = i > 3 ? a * .72 : a, kb = i > 3 ? b * .72 : b;
      out += lantai(y, ka, kb, i === 3 ? '#4e9f5b' : '#dcebe3', '#2f6b66', '#0f4a3c', 14);
      out += lantai(y - 6, ka + 3, kb + 2, i === 3 || i === lt - 1 ? '#4e9f5b' : P, P, '#c3d6cf', 5);
    }
    var ty = cy - 34 - (lt - 1) * h - 6;
    out += bidang('M' + (cx - 34) + ' ' + (ty - 2) + 'l30 -18 30 18 -30 18z', '#1f4e79');
    return out;
  }

  /* Planning: peta blok kota dengan jalan diagonal, taman, dan kali */
  function plan(r) {
    var out = bidang('M0 0H480V300H0Z', '#2f7d4f'), x = -20, warna = ['#dcebe3', '#dcebe3', '#dcebe3', '#a9cdbf', '#f3e4b8', '#7dbb6a'], bid = '';
    while (x < W + 40) {
      var w = 44 + r() * 46, y = -30;
      while (y < H + 40) {
        var h = 30 + r() * 44, c = warna[Math.floor(r() * warna.length)];
        if (r() < .4 && w > 58) {
          bid += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w / 2 - 2) + '" height="' + f(h) + '" fill="' + c + '"/><rect x="' + f(x + w / 2 + 2) + '" y="' + f(y) + '" width="' + f(w / 2 - 2) + '" height="' + f(h) + '" fill="' + warna[Math.floor(r() * 5)] + '"/>';
        } else bid += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + c + '"/>';
        y += h + 9;
      }
      x += w + 11;
    }
    var sudut = -14 + r() * 28;
    out += '<g transform="rotate(' + f(sudut) + ' 240 150) scale(1.25) translate(-48 -30)">' + bid + '</g>';
    var T = '#2f7d4f', varian = Math.floor(r() * 3), i;
    function jalan(d) { return '<path d="' + d + '" fill="none" stroke="' + T + '" stroke-width="24"/><path d="' + d + '" fill="none" stroke="#f4b83a" stroke-width="7"/>'; }
    function halte(X, Y) { return '<circle cx="' + f(X) + '" cy="' + f(Y) + '" r="8" fill="' + P + '" stroke="#0e2a25" stroke-width="4"/>'; }
    if (varian === 0) { /* kali dan jalan diagonal */
      var a = 40 + r() * 200, b = 60 + r() * 180, k = 'M-10 ' + f(a) + 'C120 ' + f(a + 70) + ' 220 ' + f(b - 90) + ' 490 ' + f(b);
      out += '<path d="' + k + '" fill="none" stroke="' + T + '" stroke-width="40"/><path d="' + k + '" fill="none" stroke="#4c9cb9" stroke-width="24"/>';
      var p1 = 60 + r() * 160, p2 = 260 + r() * 160;
      out += jalan('M' + f(p1) + ' 310L' + f(p2) + ' -10');
      for (i = 1; i < 4; i++) out += halte(p1 + (p2 - p1) * i / 4, 310 - 80 * i);
    } else if (varian === 1) { /* bundaran */
      var X = 190 + r() * 110, Y = 130 + r() * 50, awal = r() * 1.2, d = '', h = '';
      for (i = 0; i < 5; i++) {
        var q = awal + i * 1.2566;
        d += 'M' + f(X) + ' ' + f(Y) + 'L' + f(X + Math.cos(q) * 420) + ' ' + f(Y + Math.sin(q) * 420);
        if (i % 2 === 0) h += halte(X + Math.cos(q) * 112, Y + Math.sin(q) * 112);
      }
      out += jalan(d) + '<circle cx="' + f(X) + '" cy="' + f(Y) + '" r="66" fill="' + T + '"/><circle cx="' + f(X) + '" cy="' + f(Y) + '" r="52" fill="none" stroke="#f4b83a" stroke-width="7"/><circle cx="' + f(X) + '" cy="' + f(Y) + '" r="34" fill="#7dbb6a"/><circle cx="' + f(X) + '" cy="' + f(Y) + '" r="11" fill="#4c9cb9"/>' + h;
    } else { /* taman kota dan jalur transit melengkung */
      var tx = 70 + r() * 150, ty = 50 + r() * 40, tm = '';
      out += '<rect x="' + f(tx - 11) + '" y="' + f(ty - 11) + '" width="212" height="152" rx="26" fill="' + T + '"/><rect x="' + f(tx) + '" y="' + f(ty) + '" width="190" height="130" rx="18" fill="#7dbb6a"/><ellipse cx="' + f(tx + 124) + '" cy="' + f(ty + 74) + '" rx="42" ry="27" fill="#4c9cb9"/>';
      for (i = 0; i < 16; i++) { var u = tx + 16 + r() * 158, v = ty + 16 + r() * 98; if (Math.abs(u - tx - 124) > 54 || Math.abs(v - ty - 74) > 38) tm += '<circle cx="' + f(u) + '" cy="' + f(v) + '" r="' + f(7 + r() * 5) + '" fill="' + T + '"/>'; }
      var yb = ty + 172;
      out += tm + jalan('M-10 ' + f(yb) + 'H' + f(tx + 170) + 'Q' + f(tx + 226) + ' ' + f(yb) + ' ' + f(tx + 226) + ' ' + f(yb - 56) + 'V-10');
      out += halte(tx, yb) + halte(tx + 112, yb) + halte(tx + 226, ty + 60);
    }
    return out;
  }

  /* Data: denah lantai dan rute */
  function data(r) {
    var out = garis('M50 40H430V260H50Z', 5), k = [50, 145, 250, 340, 430], i;
    for (i = 1; i < 4; i++) out += garis('M' + k[i] + ' 40V94M' + k[i] + ' 206V260', 3.5);
    out += garis('M50 120H78M106 120H180M208 120H290M318 120H372M400 120H430M50 180H78M106 180H180M208 180H290M318 180H372M400 180H430', 3.5);
    for (i = 0; i < 4; i++) {
      if (r() < .8) out += '<rect x="' + (k[i] + 16) + '" y="54" width="34" height="18" fill="' + P + '" opacity=".35"/>';
      if (r() < .8) out += '<rect x="' + (k[i] + 34) + '" y="226" width="34" height="18" fill="' + P + '" opacity=".35"/>';
    }
    out += '<path d="M92 232V150H386V84" fill="none" stroke="#f4b83a" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 15"/>';
    out += '<circle cx="92" cy="232" r="10" fill="' + P + '" stroke="#0e2a25" stroke-width="4"/>';
    out += '<path d="M386 86c-26 -30 -20 -56 0 -56s26 26 0 56z" fill="#f4b83a" stroke="#0e2a25" stroke-width="4"/><circle cx="386" cy="50" r="6" fill="#0e2a25"/>';
    return out;
  }

  /* Acara: layar presentasi dan penonton */
  function acara(r) {
    var out = '<rect x="120" y="34" width="240" height="126" fill="' + P + '"/>', i, j;
    var x = 140;
    while (x < 330) { var w = 16 + r() * 16, h = 26 + r() * 62; out += '<rect x="' + f(x) + '" y="' + f(148 - h) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + (r() < .5 ? '#0f4a3c' : '#4e9f5b') + '"/>'; x += w + 5; }
    out += '<path d="M396 172v-34a13 13 0 0 1 26 0v34z" fill="#0e2a25"/><circle cx="409" cy="108" r="12" fill="#0e2a25"/><path d="M384 172h50v-26h-50z" fill="#f4b83a"/>';
    for (j = 0; j < 3; j++) for (i = -1; i < 11; i++) {
      var X = i * 48 + (j % 2) * 24 + 12, Y = 206 + j * 34, c = ['#8f3b26', '#7a3020', '#5f2417'][j];
      out += '<circle cx="' + X + '" cy="' + Y + '" r="12" fill="' + c + '"/><path d="M' + (X - 20) + ' ' + (Y + 50) + 'v-18a20 17 0 0 1 40 0v18z" fill="' + c + '"/>';
    }
    return out;
  }

  /* Publikasi: halaman bertumpuk */
  function pub(r) {
    var out = '', i, j;
    for (i = 0; i < 3; i++) {
      var x = 110 + i * 74, y = 74 - i * 18;
      out += '<rect x="' + x + '" y="' + y + '" width="150" height="200" fill="' + P + '" stroke="#48625c" stroke-width="5"/><rect x="' + (x + 18) + '" y="' + (y + 20) + '" width="114" height="54" fill="' + ['#4e9f5b', '#2b7a9b', '#f4b83a'][i] + '"/>';
      for (j = 0; j < 6; j++) out += '<rect x="' + (x + 18) + '" y="' + (y + 90 + j * 16) + '" width="' + f(70 + r() * 44) + '" height="6" fill="#a9cdbf"/>';
    }
    return out;
  }

  var jenis = { GIS: gis, BIM: bim, Planning: plan, Data: data, Acara: acara, Publikasi: pub };
  return function (kategori, judul) {
    var r = acak(judul);
    for (var i = 0; i < 5; i++) r();
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (jenis[kategori] || plan)(r) + '</svg>';
  };
})();

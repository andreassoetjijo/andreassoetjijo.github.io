(function () {
  var grid = document.getElementById('works-grid');
  var filters = document.getElementById('filters');
  var active = 'Semua';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function warna(k) { return WARNA_KATEGORI[k] || '#48625c'; }

  function render() {
    var list = WORKS.filter(function (w) { return active === 'Semua' || w.category === active; });
    grid.innerHTML = list.map(function (w) {
      var img = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy">'
        : ILUSTRASI(w.category, w.title);
      var impact = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
      var tags = (w.tags || []).map(esc).join(', ');
      var link = w.link
        ? '<a class="card-link" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Lihat karya') + '</a>'
        : '';
      return '<article class="card" style="--k:' + warna(w.category) + '" data-judul="' + esc(w.title) + '">' +
        '<div class="card-media">' + img + '</div>' +
        '<div class="card-meta"><span><i></i>' + esc(w.category) + '</span><span>' + esc(w.year) + '</span></div>' +
        '<h3>' + esc(w.title) + '</h3>' +
        '<p>' + esc(w.summary) + '</p>' +
        (impact ? '<ul class="impact">' + impact + '</ul>' : '') +
        (tags ? '<div class="tags">' + tags + '</div>' : '') + link +
        '</article>';
    }).join('');
  }

  function pilih(kategori) {
    active = kategori;
    filters.querySelectorAll('.chip').forEach(function (x) {
      var on = x.getAttribute('data-cat') === kategori;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', on);
    });
    render();
  }

  var cats = ['Semua'].concat(WORKS.map(function (w) { return w.category; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; }));
  filters.innerHTML = cats.map(function (c) {
    return '<button type="button" class="chip" data-cat="' + esc(c) + '"' + (c === 'Semua' ? '>' : ' style="--k:' + warna(c) + '"><i></i>') + esc(c) + '</button>';
  }).join('');
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) pilih(b.getAttribute('data-cat'));
  });
  pilih('Semua');

  /* Lapisan kota di hero */
  var kota = document.querySelector('.kota');
  var geser = document.querySelector('.kota-geser');
  var teks = document.querySelector('.lapisan-teks span');
  var buka = document.querySelector('.lapisan-teks a');
  var tombol = document.querySelectorAll('.lapisan button');
  var awal = teks.textContent;
  var pusat = { kawasan: .1, bangunan: .4, transit: .43, jalan: .66, air: .8 };
  var tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var karya = '';

  function geserKe(x) {
    geser.scrollTo({ left: x * geser.scrollWidth - geser.clientWidth / 2, behavior: tenang ? 'auto' : 'smooth' });
  }
  tombol.forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var mati = b.getAttribute('aria-pressed') === 'true';
      tombol.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && !mati)); });
      if (mati) {
        kota.removeAttribute('data-aktif'); teks.textContent = awal; buka.hidden = true;
        return;
      }
      var l = b.getAttribute('data-lapis');
      kota.setAttribute('data-aktif', l);
      teks.textContent = b.getAttribute('data-teks');
      karya = b.getAttribute('data-karya');
      buka.hidden = false;
      geserKe(pusat[l]);
    });
  });
  geser.scrollLeft = .42 * geser.scrollWidth - geser.clientWidth / 2;

  buka.addEventListener('click', function (e) {
    pilih('Semua');
    var kartu = Array.prototype.filter.call(grid.children, function (k) {
      return k.getAttribute('data-judul').indexOf(karya) === 0;
    })[0];
    if (!kartu) return;
    e.preventDefault();
    kartu.classList.add('disorot');
    kartu.scrollIntoView({ behavior: tenang ? 'auto' : 'smooth' });
    setTimeout(function () { kartu.classList.remove('disorot'); }, 4000);
  });

  /* Menu di layar kecil */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();

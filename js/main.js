(function () {
  var grid = document.getElementById('works-grid');
  var filters = document.getElementById('filters');
  var active = 'Semua';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function media(w, img) {
    var n = (w.photos || []).length;
    if (n) return '<button type="button" class="card-media" data-buka="' + esc(w.title) + '" aria-label="Buka ' + n + ' gambar: ' + esc(w.title) + '">' + img + '<span class="tag-foto">Lihat ' + n + ' gambar</span></button>';
    var ilustrasi = (w.image || '').indexOf('assets/works/') === 0;
    return '<div class="card-media">' + img + (ilustrasi ? '<span class="tag-foto">Ilustrasi</span>' : '') + '</div>';
  }

  function render() {
    grid.classList.toggle('all', active === 'Semua');
    var list = WORKS.filter(function (w) { return active === 'Semua' || w.category === active; });
    grid.innerHTML = list.map(function (w) {
      var img = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy">'
        : '<div class="placeholder">' + esc(w.category) + '</div>';
      var impact = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
      var tags = (w.tags || []).map(function (t) { return esc(t); }).join(', ');
      var link = w.link
        ? '<a class="card-link" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Lihat karya') + ' →</a>'
        : '';
      return '<article class="card">' +
        media(w, img) +
        '<div class="card-body">' +
          '<div class="card-meta"><span>' + esc(w.category) + '</span><span>' + esc(w.year) + '</span></div>' +
          '<h3>' + esc(w.title) + '</h3>' +
          '<p>' + esc(w.summary) + '</p>' +
          (impact ? '<ul class="impact">' + impact + '</ul>' : '') +
          '<div class="tags">' + tags + '</div>' + link +
        '</div></article>';
    }).join('');
  }

  var cats = ['Semua'].concat(WORKS.map(function (w) { return w.category; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; }));
  filters.innerHTML = cats.map(function (c) {
    return '<button class="chip' + (c === active ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
  }).join('');
  function pick(cat) {
    active = cat;
    filters.querySelectorAll('.chip').forEach(function (x) {
      var on = x.getAttribute('data-cat') === cat;
      x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
    });
    render();
  }
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) pick(b.getAttribute('data-cat'));
  });
  // Tautan di panel model kota membuka karya dengan kategori yang sesuai
  document.querySelectorAll('#kupas .card-link').forEach(function (p) {
    p.addEventListener('click', function () { pick(p.getAttribute('data-cat')); });
  });
  pick(active);

  // Posting LinkedIn: sampul membuka semua slide
  function slide(p, n) { return 'assets/posting/' + esc(p.code) + '-' + n + '.webp'; }
  var posts = document.getElementById('posts-grid');
  if (posts) posts.innerHTML = POSTS.map(function (p, i) {
    return '<article class="post">' +
      '<button type="button" class="post-media" data-post="' + i + '" aria-label="Buka ' + p.slides + ' slide: ' + esc(p.title) + '">' +
        '<img src="' + slide(p, 1) + '" width="1080" height="1080" loading="lazy" alt=""></button>' +
      '<div><p class="post-date"><span>' + esc(p.date) + '</span><span>' + p.slides + ' slide</span></p>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<a class="card-link" href="assets/posting/Linkedin_' + esc(p.code) + '.pdf" target="_blank" rel="noopener" aria-label="Buka PDF: ' + esc(p.title) + '">Buka PDF →</a>' +
      '</div></article>';
  }).join('');

  // Penampil foto: dibuka dari kartu karya, posting LinkedIn, galeri dokumentasi, dan halaman Pengalaman
  (function () {
  var lihat = document.getElementById('lihat'), foto = [], ke = 0;
  if (!lihat) return;
  var gbr = lihat.querySelector('img'), ket = lihat.querySelector('.lihat-ket'), hit = lihat.querySelector('.lihat-hitung');
  var galeri = document.querySelectorAll('#photos [data-foto]');
  function tampil(n) {
    ke = (n + foto.length) % foto.length;
    gbr.src = foto[ke][0]; gbr.alt = ket.textContent = foto[ke][1];
    hit.textContent = (ke + 1) + ' / ' + foto.length;
    lihat.classList.toggle('satu', foto.length < 2);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-buka],[data-foto],[data-post]');
    if (!b) return;
    var n = 0;
    if (b.hasAttribute('data-foto')) {
      foto = Array.prototype.map.call(galeri, function (x) { return [x.querySelector('img').getAttribute('src'), x.getAttribute('data-foto')]; });
      n = Array.prototype.indexOf.call(galeri, b);
    } else if (b.hasAttribute('data-post')) {
      var p = POSTS[+b.getAttribute('data-post')];
      foto = Array.apply(null, Array(p.slides)).map(function (_, i) { return [slide(p, i + 1), p.title + ', slide ' + (i + 1)]; });
    } else {
      var w = WORKS.filter(function (x) { return x.title.indexOf(b.getAttribute('data-buka')) === 0; })[0];
      if (!w || !w.photos) return;
      foto = w.photos; n = +(b.getAttribute('data-ke') || 0);
    }
    tampil(n); lihat.showModal();
  });
  lihat.addEventListener('click', function (e) {
    if (e.target === lihat || e.target.closest('.lihat-tutup')) lihat.close();
    else if (e.target.closest('.lihat-lalu')) tampil(ke - 1);
    else if (e.target.closest('.lihat-lanjut')) tampil(ke + 1);
  });
  lihat.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') tampil(ke - 1);
    if (e.key === 'ArrowRight') tampil(ke + 1);
  });
  })();

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); });

  // Dua halaman dalam satu berkas: #experience membuka halaman Pengalaman, tautan lain membuka halaman depan
  var home = document.getElementById('home'), exp = document.getElementById('experience'), title = document.title;
  function route(first) {
    var id = location.hash.slice(1), isExp = id === 'experience' || (id === 'contact' && !exp.hidden);
    home.hidden = isExp; exp.hidden = !isExp;
    document.title = isExp ? 'Pengalaman – Andreas Calvin Soetjijo' : title;
    links.querySelectorAll('a').forEach(function (a) {
      if (isExp && a.hash === '#experience') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var to = id && document.getElementById(id);
    if (id === 'experience' || id === 'top') window.scrollTo({ top: 0, behavior: 'instant' });
    else if (to) to.scrollIntoView({ behavior: 'instant' });
    else if (!first) window.scrollTo(0, 0);
  }
  addEventListener('hashchange', function () { route(false); });
  route(true);

  document.getElementById('year').textContent = new Date().getFullYear();
})();

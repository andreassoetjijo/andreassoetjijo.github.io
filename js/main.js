(function () {
  var grid = document.getElementById('works-grid');
  var filters = document.getElementById('filters');
  var active = 'Semua';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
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
        '<div class="card-media">' + img + '</div>' +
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
  // Label di model kota membuka karya yang sesuai
  document.querySelectorAll('.pin').forEach(function (p) {
    p.addEventListener('click', function () { pick(p.getAttribute('data-cat')); });
  });
  pick(active);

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

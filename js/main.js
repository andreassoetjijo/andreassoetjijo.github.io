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
    var list = WORKS.filter(function (w) { return active === 'Semua' || w.category === active; });
    grid.innerHTML = list.map(function (w) {
      var img = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy">'
        : '<div class="placeholder">' + esc(w.category) + '</div>';
      var impact = (w.impact || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
      var tags = (w.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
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
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    active = b.getAttribute('data-cat');
    filters.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === b); });
    render();
  });
  render();

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function () { links.classList.remove('open'); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();

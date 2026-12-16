(function () {
  var root = document.documentElement;
  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) { /* storage unavailable: the page still works */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  // Theme toggle (light / dark), remembered between visits.
  var toggle = document.querySelector('[data-theme-toggle]');
  var label = document.querySelector('[data-theme-label]');
  function paintTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (toggle) toggle.setAttribute('aria-pressed', String(dark));
    if (label) label.textContent = dark ? 'Dark' : 'Light';
  }
  if (toggle) toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('theme', next);
    paintTheme();
  });
  paintTheme();

  // Stack switch: show examples for one stack, remembered between pages.
  var buttons = document.querySelectorAll('[data-set-stack]');
  function paint() {
    var current = root.getAttribute('data-stack');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-stack') === current));
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var value = b.getAttribute('data-set-stack');
      root.setAttribute('data-stack', value);
      store('stack', value);
      paint();
    });
  });
  paint();

  // Catalog filter: matches names, plain descriptions and search terms.
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    filter.addEventListener('input', function () {
      var q = filter.value.trim().toLowerCase();
      document.querySelectorAll('.card[data-k]').forEach(function (card) {
        card.hidden = q !== '' && card.getAttribute('data-k').indexOf(q) === -1;
      });
      document.querySelectorAll('[data-filter-group]').forEach(function (group) {
        group.hidden = !group.querySelector('.card:not([hidden])');
      });
    });
  }
})();

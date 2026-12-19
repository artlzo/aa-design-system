// aa-controls icons, drawn as SVG. Optional but recommended: load it once after icons.css
// (<script src=".../icons.js" defer></script>). It swaps every <i class="ph ph-name"> for Phosphor's own SVG,
// which renders crisper than the icon font on every screen, at every size. The markup stays the same, icons added
// later are swapped too, and until a swap lands (or if it can't load) the icon font still shows.
(function () {
  var BASE = 'https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/';
  var WEIGHTS = { bold: 1, regular: 1, light: 1, fill: 1 };
  var cache = {};
  var SKIP = /^(fill|bold|light|thin|duotone|regular)$/;
  function nameOf(el) {
    var cls = el.classList;
    for (var i = 0; i < cls.length; i++) {
      var c = cls[i];
      if (c.indexOf('ph-') === 0 && !SKIP.test(c.slice(3))) return c.slice(3);
    }
    return null;
  }
  function weightOf(el) {
    if (el.classList.contains('ph-fill')) return 'fill';
    var w = el.closest('[data-aa-icon-weight]');
    w = w && w.getAttribute('data-aa-icon-weight');
    return WEIGHTS[w] ? w : 'regular';
  }
  function get(name, weight) {
    var key = weight + '/' + name;
    if (!cache[key]) {
      var file = name + (weight === 'regular' ? '' : '-' + weight) + '.svg';
      cache[key] = fetch(BASE + weight + '/' + file).then(function (r) { return r.ok ? r.text() : null; })
        .then(function (t) { return t && /^<svg[\s>]/.test(t.trim()) ? t.replace('<svg ', '<svg aria-hidden="true" focusable="false" ') : null; })
        .catch(function () { return null; });
    }
    return cache[key];
  }
  function draw(el) {
    var name = nameOf(el); if (!name) return;
    var weight = weightOf(el), key = weight + '/' + name;
    if (el.getAttribute('data-aa-svg') === key) return;
    el.setAttribute('data-aa-svg', 'loading');
    get(name, weight).then(function (svg) {
      if (!svg || nameOf(el) !== name || weightOf(el) !== weight) { el.removeAttribute('data-aa-svg'); return; }
      el.innerHTML = svg;
      el.setAttribute('data-aa-svg', key);
    });
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.matches('.ph, .ph-fill')) draw(root);
    root.querySelectorAll('.ph, .ph-fill').forEach(draw);
  }
  function start() {
    scan(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'attributes') { if (m.target.matches && m.target.matches('.ph, .ph-fill')) draw(m.target); else scan(m.target); }
        else m.addedNodes.forEach(scan);
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-aa-icon-weight'] });
  }
  window.AAIcons = { draw: draw, scan: scan };
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();

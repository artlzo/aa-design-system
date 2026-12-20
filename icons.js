// aa-controls icons: Lucide (lucide.dev, ISC). Load once: <script src=".../icons.js" defer></script>.
// Draws every <i data-icon="name"></i> as Lucide's SVG, including icons added later. aa-controls.css styles them:
// line thickness from --aa-icon-stroke, size from the control or .aa-icon, data-icon-fill for play, pause and "on" states.
(function () {
  var BASE = 'https://cdn.jsdelivr.net/npm/lucide-static@1.94.0/icons/';
  var cache = {};
  function get(name) {
    if (!/^[a-z0-9-]+$/.test(name)) return Promise.resolve(null);
    if (!cache[name]) {
      cache[name] = fetch(BASE + name + '.svg').then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
        if (!t) return null;
        t = t.replace(/<!--[\s\S]*?-->/g, '').trim();
        if (!/^<svg[\s>]/.test(t)) return null;
        // Drop the size and class on the <svg> tag only (rects inside need their width and height).
        return t.replace(/^<svg[^>]*>/, function (tag) { return tag.replace(/\s(class|width|height)="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true" focusable="false"'); });
      }).catch(function () { return null; });
    }
    return cache[name];
  }
  function draw(el) {
    var name = el.getAttribute('data-icon');
    if (!name || el.getAttribute('data-icon-drawn') === name) return;
    get(name).then(function (svg) {
      if (!svg || el.getAttribute('data-icon') !== name) return;
      el.innerHTML = svg;
      el.setAttribute('data-icon-drawn', name);
    });
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.hasAttribute('data-icon')) draw(root);
    root.querySelectorAll('[data-icon]').forEach(draw);
  }
  function start() {
    scan(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) { if (m.type === 'attributes') draw(m.target); else m.addedNodes.forEach(scan); });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-icon'] });
  }
  window.AAIcons = { draw: draw, scan: scan, get: get };
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();

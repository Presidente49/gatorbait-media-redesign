// Shared helpers for the three YouTube art templates. No third-party code.
(function () {
  var W = 'https://static.wixstatic.com/media/';
  var q = new URLSearchParams(location.search);
  var id = q.get('id');
  var piece = (window.PIECES || []).filter(function (p) { return p.id === id; })[0];
  if (!piece) { document.title = 'missing piece ' + id; return; }
  window.PIECE = piece;
  document.documentElement.className = 'k-' + piece.kind + ' p-' + piece.id;

  // Film grain as an inline SVG turbulence tile (made here, no image files).
  window.grainURL = function (freq, alpha) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='" + freq +
      "' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 " + alpha + " 0'/></filter><rect width='300' height='300' filter='url(#n)'/></svg>";
    return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '")';
  };
  window.photoURL = function (pid, w) { return W + pid + '/v1/fit/w_' + (w || 2600) + ',h_' + (w || 2600) + ',q_90/' + pid; };
  window.setPhoto = function (el, ph) {
    el.style.backgroundImage = 'url("' + photoURL(ph.id) + '")';
    el.style.backgroundSize = ph.size || 'cover';
    el.style.backgroundPosition = ph.pos || '50% 50%';
  };
  // Headline lines: each line is an array of spans; class "o" marks the orange accent line.
  window.buildLines = function (el, lines, accentIdx) {
    el.innerHTML = '';
    lines.forEach(function (parts, i) {
      var d = document.createElement('div');
      d.className = 'ln ln' + i + (i === accentIdx ? ' o' : '');
      parts.forEach(function (t, j) { var s = document.createElement('span'); s.className = 'w w' + j; s.textContent = t; d.appendChild(s); });
      el.appendChild(d);
    });
  };
  // Shrink a line's font size until it fits maxW (css px).
  window.fitLine = function (ln, maxW) {
    var fs = parseFloat(getComputedStyle(ln).fontSize), guard = 0;
    while (ln.scrollWidth > maxW && guard++ < 200) { fs -= 1; ln.style.fontSize = fs + 'px'; }
    return fs;
  };
  window.whenReady = function (fn) {
    var imgs = [];
    document.querySelectorAll('[data-bg]').forEach(function () {});
    function loadBg() {
      var urls = [];
      document.querySelectorAll('*').forEach(function (el) {
        var b = getComputedStyle(el).backgroundImage; var m = b && b.match(/url\("(https:[^"]+)"\)/g);
        if (m) m.forEach(function (u) { urls.push(u.slice(5, -2)); });
      });
      document.querySelectorAll('img').forEach(function (im) { if (im.src) urls.push(im.src); });
      return Promise.all(urls.map(function (u) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res({ u: u, ok: true }); }; i.onerror = function () { res({ u: u, ok: false }); }; i.src = u; }); }));
    }
    var fontLoads = ['900 100px "Barlow Condensed"', '800 100px "Barlow Condensed"', '500 40px "Barlow"', '600 40px "Barlow"', '700 40px "Barlow"']
      .map(function (f) { return document.fonts.load(f, 'GATORBAIT 2026 &'); });
    Promise.all(fontLoads).then(function () { return document.fonts.ready; }).then(function () {
      fn();
      return loadBg();
    }).then(function (imgRes) {
      var faces = []; document.fonts.forEach(function (f) { if (f.status === 'loaded') faces.push(f.family.replace(/"/g, '') + ' ' + f.weight); });
      window.__report = {
        imgs: imgRes,
        check: {
          bc900: document.fonts.check('900 100px "Barlow Condensed"'), bc800: document.fonts.check('800 100px "Barlow Condensed"'),
          b500: document.fonts.check('500 40px "Barlow"'), b600: document.fonts.check('600 40px "Barlow"')
        },
        loadedFaces: Array.from(new Set(faces))
      };
      requestAnimationFrame(function () { requestAnimationFrame(function () { window.__ready = true; }); });
    });
  };
})();

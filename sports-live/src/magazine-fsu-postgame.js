  /* ================= FSU postgame, editorial edition (issue.edition === 'editorial') =================
   * Bundled only into sports-live/magazine-fsu-postgame.js, after src/magazine-postgame.js, so these declarations replace the
   * postgame ones of the same name for this edition and nothing else. Same contract: every word and number is in the issue JSON.
   * Order: slim cover and scoreboard strip, Buddy Martin's two columns (the lead), the game story as one medium card, a 2-up of
   * two more pieces, one-line package rows, then the ESPN sections. One link per story. No timers. */
  function fpTip(s) { var t = text(s.tip, 200); return t ? ' title="' + esc(t) + '"' : ''; }
  function fpCard(s, k, eager) {
    var u = safeUrl(s.url), t = text(s.title, 200); if (!u || !t) return '';
    var fig = s.image ? frame(s.image, { eager: eager, main: eager ? 1200 : 800, sizes: '(max-width: 899px) 100vw, 60vw' }) : '', cr = fig ? text(s.image.credit, 120) : '', d = text(s.dek, 400);
    return '<li class="pm-c' + (eager ? ' pm-c0' : '') + (s.video ? ' pm-vid' : '') + '"><a href="' + esc(u) + '"' + fpTip(s) + '>' + (fig ? '<span class="pm-ci">' + fig + (s.video ? '<span class="pm-pl" aria-hidden="true"></span>' : '') + '</span>' : '') +
      '<span class="pm-cb"><span class="pm-kick">' + esc([text(s.rubric, 40), text(s.author, 60)].filter(Boolean).join(' · ')) + '</span><h3>' + esc(t) + '</h3>' + (d ? '<span class="pm-cd">' + esc(d) + '</span>' : '') +
      '<span class="pm-go">' + esc(text(s.cta, 40) || 'Read the story') + ' <span aria-hidden="true">→</span></span>' + (cr ? '<small class="pm-it-cr">' + esc(cr) + '</small>' : '') + '</span></a></li>';
  }
  function fpGroup(D, key, cls, rows) {
    var P = obj(D[key]), items = P ? list(P.items, 12).map(obj).filter(function (s) { return s && safeUrl(s.url) && text(s.title, 200); }) : [];
    if (!items.length) return '';
    return '<section class="pm-seg ' + cls + '" id="pm-' + key + '" aria-labelledby="pm-' + key + '-t"><div class="pm-in">' + pmHead(key, P) + (rows ? '<ul class="pm-rows">' + items.map(function (s) {
      return '<li><a href="' + esc(safeUrl(s.url)) + '"' + fpTip(s) + '><b>' + esc(text(s.rubric, 40)) + '</b><span>' + esc(text(s.title, 200)) + '</span><i aria-hidden="true">→</i></a></li>';
    }).join('') + '</ul>' : '<ul class="pm-cg">' + items.map(function (s, k) { return fpCard(s, k, key === 'columns' && k === 0); }).join('') + '</ul>') + '</div></section>';
  }
  /* The designed cover (cover.art, optional): the finished art shown whole (3:4, no text, gradient or crop over it, since it carries the masthead,
   * headline and credit), one visually hidden h1, then a small wallpaper download row. The scoreboard strip follows it without an h1. */
  function fpFile(id) { var m = /^([0-9a-f]+_[0-9a-f]{32})(?:~mv2\.(jpe?g|png|webp))?$/.exec(text(id, 80)); return m ? m[1] + '~mv2.' + (m[2] || 'jpg') : ''; }
  function fpArt(A) {
    var file = A && fpFile(A.id), W = A && num(A.width), H = A && num(A.height), h1 = A && text(A.title, 120); if (!file || !W || !H || !h1) return '';
    var r = H / W, set = [480, 800, 1120, 1536].filter(function (x) { return x <= W; }).map(function (x) { return cut(file, x, Math.round(x * r)) + ' ' + x + 'w'; }).join(', ');
    var dl = list(A.wallpapers, 4).map(obj).filter(function (w) { return w && fpFile(w.id) && text(w.label, 20); }).map(function (w) {
      var f = /^[a-z0-9-]+\.jpg$/.test(String(w.file || '')) ? w.file : 'gatorbait-wallpaper-' + text(w.label, 20).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg', sz = num(w.width) && num(w.height) ? ', ' + w.width + ' by ' + w.height : '';
      return '<a href="' + esc(MEDIA + fpFile(w.id) + '?dn=' + f) + '" target="_blank" rel="noopener">' + esc(text(w.label, 20)) + '<span class="pm-vh"> wallpaper' + esc(sz) + ' (opens in a new tab)</span></a>';
    });
    return '<section class="pm-cvart" id="pm-cover" aria-labelledby="pm-cvart-t"><h1 class="pm-vh" id="pm-cvart-t">' + esc(h1) + '</h1><div class="pm-ab" style="aspect-ratio:' + W + '/' + H + '"><img src="' + esc(cut(file, 1120, Math.round(1120 * r))) + '" srcset="' + esc(set) +
      '" sizes="(max-width: 599px) 100vw, 560px" alt="' + esc(text(A.alt, 400)) + '" width="' + W + '" height="' + H + '" loading="eager" decoding="async" fetchpriority="high"></div>' +
      (dl.length ? '<p class="pm-cvwp">Download wallpaper: ' + dl.join(' <span aria-hidden="true">·</span> ') + '</p>' : '') + '</section>';
  }
  function pmEntrance(D) {
    var C = obj(D.cover) || {}, I = obj(D.issue) || {}, S = obj(C.score) || {}, F = obj(D.final) || {}, m = list(F.meta, 4).map(function (x) { return text(x, 60); }).filter(Boolean);
    var art = fpArt(obj(C.art)), sb = art ? 'div' : 'h1';
    return art + '<section class="pm-strip"' + (art ? '' : ' id="pm-cover"') + ' aria-label="' + (art ? 'Final score' : 'Magazine cover') + '"><div class="pm-in"><div class="pm-sk-r"><p class="pm-sk">Gator<span>Bait</span> <em>Magazine</em></p><a class="pm-sx" href="/">← GatorBait Media</a></div>' +
      '<' + sb + ' class="pm-sb2"' + (art ? ' role="group"' : '') + ' aria-label="' + esc(text(S.away, 20) + ' ' + text(S.awayScore, 4) + ', ' + text(S.home, 20) + ' ' + text(S.homeScore, 4) + ', ' + text(S.label, 20)) + '"><span>' + esc(text(S.away, 20)) + ' <b>' + esc(text(S.awayScore, 4)) + '</b></span><span>' + esc(text(S.home, 20)) + ' <b>' + esc(text(S.homeScore, 4)) + '</b></span><em>' + esc(text(S.label, 20)) + '</em></' + sb + '>' +
      '<p class="pm-stm">' + esc([text(I.number, 60)].concat(m).filter(Boolean).join(' · ')) + '</p></div></section>';
  }
  function pmCover(D) {
    var C = obj(D.cover); if (!C) return '';
    var hl = text(C.headline, 200), url = safeUrl(C.url); if (!hl || !url) return '';
    var fig = frame(C.image, { main: 1200, sizes: '(max-width: 899px) 100vw, 40vw' }), cr = C.image ? text(C.image.credit, 120) : '';
    return '<section class="pm-seg pm-story" id="pm-story" aria-label="The game story"><div class="pm-in"><a class="pm-sc" href="' + esc(url) + '"' + fpTip(C) + '>' + (fig ? '<span class="pm-ci">' + fig + '</span>' : '') +
      '<span class="pm-cb"><span class="pm-kick">The game story</span><h2>' + esc(hl) + '</h2>' + (text(C.dek, 600) ? '<span class="pm-cd">' + esc(text(C.dek, 600)) + '</span>' : '') + (text(C.byline, 80) ? '<span class="pm-by">' + esc(text(C.byline, 80)) + '</span>' : '') +
      '<span class="pm-go pm-gob">' + esc(text(C.cta, 60) || hl) + ' <span aria-hidden="true">→</span></span>' + (cr ? '<small class="pm-it-cr">' + esc(cr) + '</small>' : '') + '</span></a></div></section>';
  }
  function pmStart(m) {
    var entry = m.querySelector('.pm-cvart') || m.querySelector('.pm-strip');
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-pm-cover]') && entry) { entry.tabIndex = -1; entry.scrollIntoView({ block: 'start', behavior: 'instant' }); entry.focus({ preventScroll: true }); }
      var a = e.target.closest('a[href^="#pm-"]');
      if (a) {
        var menu = m.querySelector('.pm-reader-menu'); if (menu) menu.open = false;
        var target = m.querySelector(a.getAttribute('href'));
        if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
      }
    });
    m.addEventListener('keydown', function (e) {
      var menu = m.querySelector('.pm-reader-menu');
      if (e.key === 'Escape' && menu && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
  }
  function renderPostgame(D) {
    return '<div class="pm-wrap pm-ed">' + pmEntrance(D) + pmReaderBar(D) + fpGroup(D, 'columns', 'pm-lead2') + pmCover(D) + fpGroup(D, 'duo', 'pm-duo') + fpGroup(D, 'coverage', 'pm-rowsec', 1) +
      pmDamage(D) + pmScoring(D) + pmBox(D) + pmFlow(D) + pmQuotes(D) + pmWatch(D) + pmNext(D) + pmDownload(D) + pmFoot(D) + '</div>';
  }

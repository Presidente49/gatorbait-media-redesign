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
  function pmEntrance(D) {
    var C = obj(D.cover) || {}, I = obj(D.issue) || {}, S = obj(C.score) || {}, F = obj(D.final) || {}, m = list(F.meta, 4).map(function (x) { return text(x, 60); }).filter(Boolean);
    return '<section class="pm-strip" id="pm-cover" aria-label="Magazine cover"><div class="pm-in"><div class="pm-sk-r"><p class="pm-sk">Gator<span>Bait</span> <em>Magazine</em></p><a class="pm-sx" href="/">← GatorBait Media</a></div>' +
      '<h1 class="pm-sb2" aria-label="' + esc(text(S.away, 20) + ' ' + text(S.awayScore, 4) + ', ' + text(S.home, 20) + ' ' + text(S.homeScore, 4) + ', ' + text(S.label, 20)) + '"><span>' + esc(text(S.away, 20)) + ' <b>' + esc(text(S.awayScore, 4)) + '</b></span><span>' + esc(text(S.home, 20)) + ' <b>' + esc(text(S.homeScore, 4)) + '</b></span><em>' + esc(text(S.label, 20)) + '</em></h1>' +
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
    var entry = m.querySelector('.pm-strip');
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

  /* ================= FSU postgame, editorial edition (issue.edition === 'editorial') =================
   * Bundled only into sports-live/magazine-fsu-postgame.js, after src/magazine-postgame.js, so these declarations replace the
   * postgame ones of the same name for this edition and nothing else. Same contract: every word and number is in the issue JSON.
   * Page: the cover row (an empty slot the sale embed may fill, the designed art, "In this issue"), the score strip, then the
   * stories on cream paper with the game widgets between them: the game story (wide photo, drop cap), By the numbers, Buddy
   * Martin's two columns as a mirrored spread, Score by score, any further column story (photo right), Game flow, the first two
   * duo stories as a 2-up and the rest photo left, Box score, the package rows with thumbnails, Up next. One link per story.
   * Photos: Wix srcset up to the native width, width/height set, lazy, cropped by fixed CSS ratio boxes (no layout shift). */
  function fpTip(s) { var t = text(s.tip, 200); return t ? ' title="' + esc(t) + '"' : ''; }
  function fpItems(D, key) { var P = obj(D[key]); return P ? list(P.items, 12).map(obj).filter(function (s) { return s && safeUrl(s.url) && text(s.title, 200); }) : []; }
  function fpPic(s, sizes, credited) {
    var I = obj(s.image), file = media(I), W = I && num(I.width), H = I && num(I.height); if (!file || !W || !H) return '';
    var r = H / W, c = credited && text(I.credit, 120), ws = [480, 800, 1200, 1600, 2400].filter(function (x) { return x < W; }).concat(W), m = Math.min(W, 1200);
    return '<span class="fp-fig"><span class="fp-ph"><img src="' + esc(cut(file, m, Math.round(m * r))) + '" srcset="' + esc(ws.map(function (x) { return cut(file, x, Math.round(x * r)) + ' ' + x + 'w'; }).join(', ')) + '" sizes="' + sizes +
      '" alt="' + esc(text(I.alt, 300)) + '" width="' + W + '" height="' + H + '" loading="lazy" decoding="async">' + (s.video ? '<i class="pm-pl" aria-hidden="true"></i>' : '') + '</span>' + (c ? '<small class="fp-cr">' + esc(c) + '</small>' : '') + '</span>';
  }
  function fpStory(s, cls, sizes, h) {
    var u = safeUrl(s.url), t = text(s.title, 200); if (!u || !t) return '';
    var k = text(s.kick, 60) || [text(s.rubric, 40), text(s.author, 60)].filter(Boolean).join(' · '), d = text(s.dek, 600), by = text(s.by, 80);
    return '<article class="fp-st ' + cls + '"><a href="' + esc(u) + '"' + fpTip(s) + '>' + fpPic(s, sizes, 1) + '<span class="fp-tx">' + (k ? '<span class="pm-kick">' + esc(k) + '</span>' : '') + '<' + h + '>' + esc(t) + '</' + h + '>' +
      (d ? '<span class="fp-dk">' + esc(d) + '</span>' : '') + (by ? '<span class="fp-by">' + esc(by) + '</span>' : '') + '<span class="fp-go">' + esc(text(s.cta, 60) || 'Read the story') + ' <span aria-hidden="true">→</span></span></span></a></article>';
  }
  function fpSec(D, key, inner) { return inner ? '<section class="fp-sec" id="pm-' + key + '" aria-labelledby="pm-' + key + '-t"><div class="pm-in">' + pmHead(key, obj(D[key]) || {}) + inner + '</div></section>' : ''; }
  function fpRow(s) { return '<li><a href="' + esc(safeUrl(s.url)) + '"' + fpTip(s) + '>' + fpPic(s, '120px') + '<b>' + esc(text(s.rubric, 40)) + '</b><span>' + esc(text(s.title, 200)) + '</span><i aria-hidden="true">→</i></a></li>'; }
  /* "In this issue", beside the cover: every story in page order (the label is the writer, or the rubric for a staff piece), then
   * in-page links to the game widgets in page order. Built from the issue data; no copy of its own. */
  function fpIn(D) {
    var C = obj(D.cover) || {}, T = obj(D.contents) || {}, all = [{ url: C.url, title: C.headline, rubric: 'Game story', tip: C.tip }].concat(fpItems(D, 'columns'), fpItems(D, 'duo'), fpItems(D, 'coverage')).filter(function (s) { return safeUrl(s.url) && text(s.title, 200); });
    var w = list(T.items, 10).map(obj).filter(function (i) { return i && /^(damage|scoring|box|flow|next)$/.test(i.id) && text(i.label, 40) && obj(D[i.id]); });
    return '<nav class="pm-inx" aria-labelledby="pm-inx-t"><p class="pm-inx-h" id="pm-inx-t">' + esc(text(T.label, 40) || 'In this issue') + '</p><ul class="pm-inl">' + all.map(function (s) {
      var a = text(s.author, 60), l = a && !/Staff$/.test(a) ? a : text(s.rubric, 40);
      return '<li><a href="' + esc(safeUrl(s.url)) + '"' + fpTip(s) + '>' + (l ? '<b>' + esc(l) + '</b>' : '') + esc(text(s.title, 200)) + '</a></li>';
    }).join('') + '</ul>' + (w.length ? '<p class="pm-inx-h" id="pm-inw-t">Game widgets</p><ul class="pm-inw" aria-labelledby="pm-inw-t">' + w.map(function (i) { return '<li><a href="#pm-' + i.id + '">' + esc(text(i.label, 40)) + '</a></li>'; }).join('') + '</ul>' : '') + '</nav>';
  }
  /* The designed cover (cover.art, optional): the finished art shown whole (3:4, no text, gradient or crop over it, since it carries the masthead,
   * headline and credit), one visually hidden h1, then a small wallpaper download row. The scoreboard strip follows it without an h1.
   * #gbm-mag-promo-slot stays empty in the bundle (no promo copy here): the sale embed appends its promo into it, and :empty hides it after. */
  function fpFile(id) { var m = /^([0-9a-f]+_[0-9a-f]{32})(?:~mv2\.(jpe?g|png|webp))?$/.exec(text(id, 80)); return m ? m[1] + '~mv2.' + (m[2] || 'jpg') : ''; }
  function fpArt(A, D) {
    var file = A && fpFile(A.id), W = A && num(A.width), H = A && num(A.height), h1 = A && text(A.title, 120); if (!file || !W || !H || !h1) return '';
    var r = H / W, set = [480, 800, 1120, 1536].filter(function (x) { return x <= W; }).map(function (x) { return cut(file, x, Math.round(x * r)) + ' ' + x + 'w'; }).join(', ');
    var dl = list(A.wallpapers, 4).map(obj).filter(function (w) { return w && fpFile(w.id) && text(w.label, 20); }).map(function (w) {
      var f = /^[a-z0-9-]+\.jpg$/.test(String(w.file || '')) ? w.file : 'gatorbait-wallpaper-' + text(w.label, 20).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg', sz = num(w.width) && num(w.height) ? ', ' + w.width + ' by ' + w.height : '';
      return '<a href="' + esc(MEDIA + fpFile(w.id) + '?dn=' + f) + '" target="_blank" rel="noopener">' + esc(text(w.label, 20)) + '<span class="pm-vh"> wallpaper' + esc(sz) + ' (opens in a new tab)</span></a>';
    });
    return '<section class="pm-cvart" id="pm-cover" aria-labelledby="pm-cvart-t"><h1 class="pm-vh" id="pm-cvart-t">' + esc(h1) + '</h1><div class="pm-cvg"><div id="gbm-mag-promo-slot"></div><div class="pm-cvc"><div class="pm-ab" style="aspect-ratio:' + W + '/' + H + '"><img src="' + esc(cut(file, 1120, Math.round(1120 * r))) + '" srcset="' + esc(set) +
      '" sizes="(max-width: 599px) 100vw, 560px" alt="' + esc(text(A.alt, 400)) + '" width="' + W + '" height="' + H + '" loading="eager" decoding="async" fetchpriority="high"></div>' +
      (dl.length ? '<p class="pm-cvwp">Download wallpaper: ' + dl.join(' <span aria-hidden="true">·</span> ') + '</p>' : '') + '</div>' + fpIn(D) + '</div></section>';
  }
  /* A second, compact instance of the site's email signup (src/capture.js: form "GatorBait Email List", double opt-in, unchanged consent
   * line) right after the cover row. Same component, form id and submission path as the one in Up next, which stays; tagged
   * "magazine-top" so its signups can be told apart, with its own ids (-top) so both forms work on one page. Nothing for a reader who
   * has already signed up (the Up next one thanks them). */
  function fpCapTop() {
    var G = window.GBM_CAPTURE, h = ''; if (!G || typeof G.html !== 'function') return '';
    try { h = String(G.html('home', { extra: 'pm-capt' }) || ''); } catch (_) { return ''; }
    if (h.indexOf('<form class="gbc-f"') < 0) return '';
    return '<div class="pm-capb">' + h.replace('data-gbm-capture="home"', 'data-gbm-capture="magazine-top"').replace(' fp-mod-capture', '').replace(/ (id|for)="(gbc-[\w-]+)"/g, ' $1="$2-top"')
      .replace(/(<p class="gbc-k">)[^<]*/, '$1Free · Every game week').replace(/(<h2 class="gbc-h">)[^<]*/, '$1Get the GatorBait Magazine and game alerts by email')
      .replace(/<p class="gbc-v">[^<]*<\/p>/, '').replace(/(<button class="gbc-b" type="submit">)[^<]*/, '$1Sign me up') + '</div>';
  }
  function pmEntrance(D) {
    var C = obj(D.cover) || {}, I = obj(D.issue) || {}, S = obj(C.score) || {}, F = obj(D.final) || {}, m = list(F.meta, 4).map(function (x) { return text(x, 60); }).filter(Boolean);
    var art = fpArt(obj(C.art), D), sb = art ? 'div' : 'h1';
    return art + (art ? fpCapTop() : '') + '<section class="pm-strip"' + (art ? '' : ' id="pm-cover"') + ' aria-label="' + (art ? 'Final score' : 'Magazine cover') + '"><div class="pm-in"><div class="pm-sk-r"><p class="pm-sk">Gator<span>Bait</span> <em>Magazine</em></p><a class="pm-sx" href="/">← GatorBait Media</a></div>' +
      '<' + sb + ' class="pm-sb2"' + (art ? ' role="group"' : '') + ' aria-label="' + esc(text(S.away, 20) + ' ' + text(S.awayScore, 4) + ', ' + text(S.home, 20) + ' ' + text(S.homeScore, 4) + ', ' + text(S.label, 20)) + '"><span>' + esc(text(S.away, 20)) + ' <b>' + esc(text(S.awayScore, 4)) + '</b></span><span>' + esc(text(S.home, 20)) + ' <b>' + esc(text(S.homeScore, 4)) + '</b></span><em>' + esc(text(S.label, 20)) + '</em></' + sb + '>' +
      '<p class="pm-stm">' + esc([text(I.number, 60)].concat(m).filter(Boolean).join(' · ')) + '</p></div></section>';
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
    // Contents (the reader bar menu and the panel's widget links) follow the page order below.
    var F = 'damage columns scoring flow duo box coverage quotes watch next'.split(' '), T = obj(D.contents), W = '(max-width: 999px) 100vw, ';
    if (T) D = Object.assign({}, D, { contents: Object.assign({}, T, { items: list(T.items, 10).slice().sort(function (a, b) { return F.indexOf(a && a.id) - F.indexOf(b && b.id); }) }) });
    var C = obj(D.cover) || {}, col = fpItems(D, 'columns'), duo = fpItems(D, 'duo'), rows = fpItems(D, 'coverage').map(fpRow).join(''),
      lead = fpStory({ url: C.url, title: C.headline, dek: C.dek, by: C.byline, cta: C.cta, tip: C.tip, image: C.image, kick: 'The game story' }, 'fp-lead', W + '1120px', 'h2');
    return '<div class="pm-wrap pm-ed">' + pmEntrance(D) + pmReaderBar(D) + (lead ? '<section class="fp-sec" id="pm-story" aria-label="The game story"><div class="pm-in">' + lead + '</div></section>' : '') + pmDamage(D) +
      fpSec(D, 'columns', col.length ? '<div class="fp-spread">' + col.slice(0, 2).map(function (s) { return fpStory(s, 'fp-sp', W + '320px', 'h3'); }).join('') + '</div>' : '') + pmScoring(D) +
      col.slice(2).map(function (s) { return '<div class="fp-sec"><div class="pm-in">' + fpStory(s, 'fp-side fp-r', W + '800px', 'h2') + '</div></div>'; }).join('') + pmFlow(D) +
      fpSec(D, 'duo', (duo.length ? '<div class="fp-pair">' + duo.slice(0, 2).map(function (s) { return fpStory(s, 'fp-2', W + '680px', 'h3'); }).join('') + '</div>' : '') + duo.slice(2).map(function (s) { return fpStory(s, 'fp-side fp-l', W + '580px', 'h3'); }).join('')) +
      pmBox(D) + fpSec(D, 'coverage', rows ? '<ul class="fp-rows">' + rows + '</ul>' : '') + pmQuotes(D) + pmWatch(D) + pmNext(D) + pmDownload(D) + pmFoot(D) + '</div>';
  }

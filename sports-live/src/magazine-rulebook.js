  /* ================= Magazine, "night issue" look (Dec. 29, 2026). issue.edition === 'rulebook'. =================
   * The approved near-black site look, set as a magazine: a cover, a numbered contents page, one spread per story with a page number and a
   * running foot, and glass cards for numbers. Same contract as before: the issue JSON holds every word and number, this file lays them out.
   * Built by build-magazine.mjs (MAG_VARIANT=rulebook) on the shared runtime (mount, routing, safeUrl) with its own stylesheet.
   * A story links its post once from the headline and once from the button. Crops use a focal point per photo. No story text beyond the dek. */
  function rbArt(u) { return /^https:\/\/static\.wixstatic\.com\/media\/(?:d3cfa5|16b519)_[0-9a-f]{32}~mv2\.jpg\/v1\/(?:crop\/[a-z0-9_,]+\/)?fill\/[a-z0-9_,]+\/[a-z0-9.-]+\.jpg$/.test(u || '') || /^https:\/\/(?:cdn|fastly)\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/assets\/creative\/[A-Za-z0-9._\/-]+\.(?:jpg|webp|png|avif)$/.test(u || '') ? u : ''; } // a function, not a var: the shared runtime mounts before this file's vars would be set
  function pgStop() {} // shared lifecycle hook: this edition starts no timer
  function rbHref(u) { u = text(u, 400); return u.charAt(0) === '#' ? u : /^https:\/\/www\.youtube\.com\/@TheBuddyMartinShow(?:\/|$)/.test(u) ? u : safeUrl(u); }
  function rbImg(img, ratio, sizes, widths, eager) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, rw = ratio ? ratio[0] : W, rh = ratio ? ratio[1] : H, f = list(img.fp, 2).map(num);
    var max = Math.floor(Math.min(W, H * rw / rh)), at = f.length === 2 ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    function url(w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * rh / rw) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; }
    var ws = (widths || [400, 720, 1080, 1440]).filter(function (w) { return w <= max; }); if (!ws.length) ws = [max];
    return '<img src="' + esc(url(ws[Math.min(1, ws.length - 1)])) + '" srcset="' + esc(ws.map(function (w) { return url(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + esc(sizes) + '" width="' + rw * 100 + '" height="' + rh * 100 + '" alt="' + esc(text(img.alt, 400)) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async">';
  }
  function rbCr(img) { var c = text(img && img.caption, 160), p = text(img && img.credit, 160); return c || p ? '<p class="rb-cr">' + esc([c, p].filter(Boolean).join(' ')) + '</p>' : ''; }
  function rbBtn(u, label, cls) { return '<a class="rb-btn' + (cls ? ' ' + cls : '') + '" href="' + esc(rbHref(u)) + '">' + esc(text(label, 60)) + '</a>'; }
  function rbBy(s) { return '<p class="rb-by">By <b>' + esc(text(s.author, 60)) + '</b>' + (text(s.date, 20) ? ' <span>' + esc(text(s.date, 20)) + '</span>' : '') + '</p>'; }
  function rbHead(s, tag) { return '<p class="rb-k">' + esc(text(s.kicker, 60)) + '</p><' + tag + '><a href="' + esc(rbHref(s.url)) + '">' + esc(text(s.title, 160)) + '</a></' + tag + '>' + rbBy(s) + '<p class="rb-dek">' + esc(text(s.dek, 500)) + '</p>'; }
  function rbStory(s, ratio, sizes, cls) {
    return '<article class="rb-st ' + (cls || '') + '"><div class="rb-ph">' + rbImg(s.image, ratio, sizes) + '</div><div class="rb-cp">' + rbHead(s, 'h3') + rbBtn(s.url, 'Read the story', 'rb-line') + rbCr(s.image) + '</div></article>';
  }
  /* The pages of the issue, in order. One list feeds the contents page, the page numbers and the "next" links, so they cannot disagree. */
  var RB_HERO = '(max-width: 899px) 100vw, 620px';
  function rbPages(D) {
    return [D.game && ['rb-game', D.game.kicker, D.game.nav, D.game.image, [4, 5]], ['rb-buddy', D.buddy.writer, D.buddy.nav, D.buddy.lead.image, [1, 1]], ['rb-franz', D.franz.writer, D.franz.nav, D.franz.lead.image, [4, 5]],
      ['rb-hoops', D.hoops.label, D.hoops.nav, D.hoops.items[0].image, [3, 2]], ['rb-back', D.back.kicker, D.back.nav, D.back.image, [3, 2]], ['rb-bowls', D.bowls.kicker, D.bowls.nav, D.bowls.image, [4, 3]]].filter(Boolean);
  }
  function rbNo(n) { return (n < 10 ? '0' : '') + n; }
  /* Opening photo of a page, and the start of the wrapper (.rb-top) that holds it beside the page's words; each page closes the wrapper. Its file and shape match the contents-page thumbnail, so the thumbnail can grow into it. */
  function rbHero(P, id) { var p = P.filter(function (x) { return x[0] === id; })[0], n = P.indexOf(p) + 1; return '<div class="rb-top"><div class="rb-ph rb-hero">' + rbImg(p[3], p[4], RB_HERO) + '<span class="rb-no" aria-hidden="true">' + rbNo(n) + '</span></div>'; }
  /* Running foot, as on a printed page: the issue name, the page number, and the way on. */
  function rbFoot(D, P, id) {
    var i = P.map(function (x) { return x[0]; }).indexOf(id), nx = P[i + 1];
    return '<nav class="rb-pg" aria-label="Page ' + (i + 1) + ' of ' + P.length + '"><a href="#rb-toc" data-rb-go>Contents</a><span>' + esc(text(D.issue.number, 30)) + ' \u00b7 ' + rbNo(i + 1) + ' / ' + rbNo(P.length) + '</span>' + (nx ? '<a href="#' + nx[0] + '" data-rb-go>Next: ' + esc(text(nx[1], 40)) + '</a>' : '<a href="#rb-join" data-rb-go>Subscribe</a>') + '</nav>';
  }
  function rbCover(D, P) {
    var C = D.cover, U = D.guide, I = C.image, set = list(I.srcset, 4).filter(function (x) { return rbArt(x[0]); }), src = rbArt(I.src), sz = '(max-width: 899px) 100vw, 520px';
    return '<section class="rb-cover" id="rb-cover"><div class="rb-art"><a href="' + esc(rbHref(C.ctaUrl)) + '" data-rb-go aria-label="' + esc(text(C.cta, 60)) + '"><picture>' + (I.avif ? '<source type="image/avif" srcset="' + esc(set.map(function (x) { return x[0].replace(/webp$/, 'avif') + ' ' + x[1] + 'w'; }).join(', ')) + '" sizes="' + sz + '">' : '') + '<img src="' + esc(src) + '" srcset="' + esc(set.map(function (x) { return x[0] + ' ' + x[1] + 'w'; }).join(', ')) + '" sizes="' + sz + '" width="1600" height="2000" alt="' + esc(text(I.alt, 400)) + '" loading="eager" fetchpriority="high" decoding="async"></picture></a>' +
      '<p class="rb-tag"><span>GatorBait <b>Magazine</b></span><span>' + esc(text(D.issue.number, 30)) + '</span></p></div>' +
      '<div class="rb-glass rb-say"><p class="rb-k">' + esc(text(D.issue.date, 60)) + '</p><h1>' + esc(text(C.open, 80)) + '</h1><div class="rb-row"><a class="rb-btn" href="' + esc(rbHref(C.ctaUrl)) + '" data-rb-go>' + esc(text(C.cta, 60)) + '</a><a class="rb-btn rb-line" href="#rb-toc" data-rb-go>' + esc(text(D.contents.label, 40)) + '</a></div>' + (I.credit ? '<p class="rb-cr">' + esc(text(I.credit, 160)) + '</p>' : '') + '</div>' +
      '<nav class="rb-toc" id="rb-toc" aria-labelledby="rb-toc-t"><h2 id="rb-toc-t" tabindex="-1">' + esc(text(D.contents.label, 40)) + '</h2><p class="rb-dek">' + esc(text(C.dek, 400)) + '</p>' + (U ? '<p class="rb-jump">' + [U.howToWatch && ['rb-g-watch', 'How to watch'], U.florida && ['rb-g-uf', 'In and out'], U.portal && ['rb-g-portal', 'Portal'], U.roster && ['rb-g-roster', 'Roster']].filter(Boolean).map(function (x) { return '<a href="#' + x[0] + '" data-rb-go>' + x[1] + '</a>'; }).join('') + '</p>' : '') + '<ol>' + P.map(function (t, i) {
        return '<li><a href="#' + t[0] + '" data-rb-go><i aria-hidden="true">' + rbNo(i + 1) + '</i><span><b>' + esc(text(t[1], 60)) + '</b><span>' + esc(text(t[2], 100)) + '</span></span>' + rbImg(t[3], t[4], '80px').replace(/ alt="[^"]*"/, ' alt=""') + '</a></li>';
      }).join('') + '</ol></nav></section>';
  }
  /* Bowl guide (optional, issue.guide = the content file sports-live/magazine-bowl-guide-*.json, joined in by the build): how to watch, going to
   * the game, who is in and out for both teams, the portal, the bowl roster. Every block is optional and prints only what the file holds.
   * Long lists fold: the reader sees the short answer and opens the rest. "Not confirmed" rows keep that label. No outside links. */
  var RB_WATCH = ['Date', 'Kickoff', 'TV', 'Stream', 'Gators radio', 'Stadium'], RB_SKIP = ['Game', 'Bowl', 'Line'], RB_POS = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'JACK', 'ILB', 'STAR', 'CB', 'S', 'K', 'P', 'LS'];
  function rbSrc(o) { return text(o && o.sourceNote, 200) ? '<p class="rb-cr">' + esc(text(o.sourceNote, 200)) + '</p>' : ''; }
  function rbFold(label, tone, rows, open, cls) { // rows: [name, small label, note]
    rows = list(rows, 60); if (!rows.length) return '';
    return '<details class="rb-fold' + (cls ? ' ' + cls : '') + '"' + (open ? ' open' : '') + '><summary><em class="rb-pill' + (tone ? ' rb-' + tone : '') + '">' + esc(label) + '</em><i>' + rows.length + '</i></summary><ul>' + rows.map(function (r) {
      return '<li><b>' + esc(text(r[0], 70)) + (text(r[1], 12) ? ' <small>' + esc(text(r[1], 12)) + '</small>' : '') + '</b>' + (text(r[2], 200) ? '<span>' + esc(text(r[2], 200)) + '</span>' : '') + '</li>';
    }).join('') + '</ul></details>';
  }
  function rbTeam(T, id) { return T ? '<section class="rb-glass rb-card rb-team" id="' + id + '"><h4>' + esc(text(T.title, 60)) + '</h4>' + rbFold('Out', 'o', T.out, 1) + rbFold('Playing', 'i', T.playing) + rbFold('Bigger role', '', T.expected) + rbFold('Not confirmed', '', T.unconfirmed) + (text(T.portalNote, 160) ? '<p class="rb-note">' + esc(text(T.portalNote, 160)) + '</p>' : '') + rbSrc(T) + '</section>' : ''; }
  function rbFacts(rows) { return '<dl class="rb-facts">' + rows.map(function (r) { return '<div><dt>' + esc(text(r[0], 30)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd></div>'; }).join('') + '</dl>'; }
  function rbGuide(U) {
    if (!U) return '';
    var W = U.howToWatch, G = U.gameDay, T = U.portal, R = U.roster, C = U.staff, out = '<div class="rb-guide" id="rb-guide"><h3 class="rb-lab" tabindex="-1">Gameday guide</h3>' + (text(U.asOfLabel, 60) ? '<p class="rb-asof">' + esc(text(U.asOfLabel, 60)) + '</p>' : '') + '<div class="rb-cards">';
    if (W) {
      var all = list(W.items, 24).filter(function (r) { return RB_SKIP.indexOf(r[0]) < 0; }), top = all.filter(function (r) { return RB_WATCH.indexOf(r[0]) >= 0; }), rest; if (!top.length) top = all.slice(0, 6);
      rest = all.filter(function (r) { return top.indexOf(r) < 0; });
      out += '<section class="rb-glass rb-card rb-watch" id="rb-g-watch"><h4>' + esc(text(W.title, 40)) + '</h4><dl class="rb-tiles">' + top.map(function (r) { return '<div><dt>' + esc(text(r[0], 30)) + '</dt><dd>' + esc(text(r[1], 80)) + '</dd></div>'; }).join('') + '</dl>' +
        (rest.length ? '<details class="rb-fold"><summary><span>More ways to watch and listen</span><i>' + rest.length + '</i></summary>' + rbFacts(rest) + '</details>' : '') + rbSrc(W) + '</section>';
    }
    var gi = G ? list(G.items, 24).filter(function (r) { return !(Date.now() > Date.parse('2026-12-30T18:30:00-05:00') && (r[0] === 'Parade' || r[0] === 'Pep rally')); }) : []; // Wednesday evening events drop off once they are over
    if (G) out += '<section class="rb-glass rb-card"><details class="rb-fold rb-solo"><summary><h4>' + esc(text(G.title, 40)) + '</h4><i>' + gi.length + '</i></summary>' + rbFacts(gi) + rbSrc(G) + '</details></section>';
    out += rbTeam(U.florida, 'rb-g-uf') + rbTeam(U.nebraska, 'rb-g-opp');
    if (T) {
      var nm = function (a) { return list(a, 40).map(function (x) { return Array.isArray(x) ? [x[0], x[1]] : [x.name, x.pos]; }); }, n = obj(T.counts) || {};
      out += '<section class="rb-glass rb-card rb-portal" id="rb-g-portal"><h4>' + esc(text(T.title, 60)) + '</h4><p class="rb-note">' + esc(text(T.windowLabel, 60)) + '</p><dl class="rb-count"><div><dd>' + esc(text(n.leaving, 4)) + '</dd><dt>Leaving</dt></div><div><dd>' + esc(text(n.staying, 4)) + '</dd><dt>Staying</dt></div><div><dd>' + esc(text(n.committed, 4)) + '</dd><dt>Coming in</dt></div></dl>' +
        rbFold('Leaving', 'o', nm(T.leaving), 0, 'rb-names2') + rbFold('Staying', 'i', nm(T.staying), 0, 'rb-names2') + rbFold('Undecided', '', nm(T.undecided), 0, 'rb-names2') +
        (list(T.datesToKnow, 8).length ? '<details class="rb-fold"><summary><span>Dates to know</span><i>' + list(T.datesToKnow, 8).length + '</i></summary>' + rbFacts(list(T.datesToKnow, 8)) + '</details>' : '') + (text(T.leavingNote, 200) ? '<p class="rb-note">' + esc(text(T.leavingNote, 200)) + '</p>' : '') + rbSrc(T) + '</section>';
    }
    if (R) {
      var by = {}, order = RB_POS.slice(), key = obj(R.statusKey) || {};
      list(R.players, 160).forEach(function (p) { var k = text(p[2], 8); if (!by[k]) { by[k] = []; if (order.indexOf(k) < 0) order.push(k); } by[k].push(p); });
      out += '<section class="rb-glass rb-card rb-roster" id="rb-g-roster"><h4>' + esc(text(R.title, 40)) + ' <small>' + esc(text(R.count, 4)) + '</small></h4>' + order.filter(function (k) { return by[k]; }).map(function (k) {
        return '<details class="rb-fold"><summary><span>' + esc(k) + '</span><i>' + by[k].length + '</i></summary><ul>' + by[k].map(function (p) {
          var st = text(p[7], 16); return '<li><b><i>' + esc(text(p[0], 3)) + '</i>' + esc(text(p[1], 40)) + (st ? ' <em class="rb-pill' + (st === 'Unconfirmed' ? '' : ' rb-o') + '">' + esc(st === 'Unconfirmed' ? 'Not confirmed' : st) + '</em>' : '') + '</b><span>' + esc([text(p[3], 8), text(p[4], 8), text(p[5], 5), text(p[6], 40)].filter(Boolean).join(' \u00b7 ')) + '</span></li>';
        }).join('') + '</ul></details>';
      }).join('') + '<p class="rb-note">' + esc(['Out: ' + text(key.Out, 80), 'Portal: ' + text(key.Portal, 80), 'Not confirmed: ' + text(key.Unconfirmed, 80)].join('. ') + '. ' + text(R.note, 160)) + '</p>' + rbSrc(R) + '</section>';
    }
    if (C) out += '<section class="rb-glass rb-card rb-team"><h4>' + esc(text(C.title, 40)) + '</h4><ul class="rb-plain">' + list(C.items, 6).map(function (r) { return '<li><b>' + esc(text(r[0], 50)) + '</b><span>' + esc(text(r[1], 200)) + '</span></li>'; }).join('') + '</ul>' + rbSrc(C) + '</section>';
    return out + '</div></div>';
  }
  function rbGame(G, D, P) { // bowl issue: matchup table, who is out, links to the preview and the roster story
    return '<section class="rb-sp rb-game" id="rb-game">' + rbHero(P, 'rb-game') + '<div class="rb-cp">' + rbHead(G, 'h2') + rbBtn(G.url, G.cta) +
      '<div class="rb-glass rb-card"><table class="rb-mu"><caption>' + esc(text(G.tableTitle, 60)) + '</caption><thead><tr><th scope="col">' + esc(text(G.teams[0], 20)) + '</th><td></td><th scope="col">' + esc(text(G.teams[1], 20)) + '</th></tr></thead><tbody>' + list(G.rows, 8).map(function (r) { return '<tr><td>' + esc(text(r[1], 14)) + '</td><th scope="row">' + esc(text(r[0], 40)) + '</th><td>' + esc(text(r[2], 14)) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="rb-glass rb-card rb-outs"><h3>' + esc(text(G.outs.title, 60)) + '</h3><ul>' + list(G.outs.items, 6).map(function (o) { return '<li><b>' + esc(text(o[0], 40)) + '</b><span>' + esc(text(o[1], 160)) + '</span></li>'; }).join('') + '</ul>' + rbBtn(G.outs.url, G.outs.cta, 'rb-line') + '</div><p class="rb-cr">' + esc(text(G.note, 160)) + ' ' + esc(text(G.image.credit, 120)) + '</p></div></div>' + rbGuide(D.guide) + rbFoot(D, P, 'rb-game') + '</section>';
  }
  function rbBuddy(S, D, P) {
    var L = S.lead;
    return '<section class="rb-sp rb-buddy" id="rb-buddy">' + rbHero(P, 'rb-buddy') + '<div class="rb-cp"><p class="rb-sig">' + esc(text(S.writer, 40)) + '</p>' + rbHead(L, 'h2') + '<blockquote><p>\u201c' + esc(text(L.quote, 240)) + '\u201d</p><cite>' + esc(text(L.who, 80)) + '</cite></blockquote>' + rbBtn(L.url, 'Read the story') + rbCr(L.image) + '</div></div>' +
      '<div class="rb-two">' + rbStory(S.items[0], [3, 2], '(max-width: 899px) calc(100vw - 32px), 560px') + rbStory(S.items[1], [3, 2], '(max-width: 899px) calc(100vw - 32px), 560px') + '</div>' + rbFoot(D, P, 'rb-buddy') + '</section>';
  }
  function rbFranz(S, D, P) {
    var L = S.lead;
    return '<section class="rb-sp rb-franz" id="rb-franz">' + rbHero(P, 'rb-franz') + '<div class="rb-cp"><p class="rb-sig">' + esc(text(S.writer, 40)) + '</p>' + rbHead(L, 'h2') + '<dl class="rb-stats rb-glass rb-card">' + list(L.stats, 3).map(function (s) { return '<div><dd>' + esc(s[0]) + '</dd><dt>' + esc(s[1]) + '</dt></div>'; }).join('') + '</dl>' + rbBtn(L.url, 'Read the column') + rbCr(L.image) + '</div></div>' +
      '<div class="rb-two rb-one">' + rbStory(S.items[0], [16, 10], '(max-width: 899px) calc(100vw - 32px), 640px') + '</div>' + rbFoot(D, P, 'rb-franz') + '</section>';
  }
  function rbHoops(S, D, P) {
    var a = S.items[0], b = S.items[1];
    return '<section class="rb-sp rb-hoops" id="rb-hoops">' + rbHero(P, 'rb-hoops') + '<div class="rb-cp"><h2 class="rb-lab">' + esc(text(S.label, 40)) + '</h2>' + rbHead(a, 'h3') + rbBtn(a.url, 'Read the story', 'rb-line') + rbCr(a.image) + '</div></div>' +
      '<div class="rb-two rb-one">' + rbStory(b, [4, 5], '(max-width: 899px) calc(100vw - 32px), 420px', 'rb-tall') + '</div>' + rbFoot(D, P, 'rb-hoops') + '</section>';
  }
  function rbBack(S, D, P) {
    return '<section class="rb-sp rb-back" id="rb-back">' + rbHero(P, 'rb-back') + '<div class="rb-cp">' + rbHead(S, 'h2') + '<div class="rb-glass rb-card"><dl class="rb-names">' + list(S.groups, 12).map(function (g) { return '<div><dt>' + esc(g[0]) + '</dt>' + g[1].map(function (n) { return '<dd>' + esc(n) + '</dd>'; }).join('') + '</div>'; }).join('') + '</dl></div>' + rbBtn(S.url, S.cta) + '<p class="rb-cr">' + esc(text(S.note, 120)) + ' ' + esc(text(S.image.caption, 120)) + ' ' + esc(text(S.image.credit, 120)) + '</p></div></div>' + rbFoot(D, P, 'rb-back') + '</section>';
  }
  function rbBowls(S, D, P) {
    return '<section class="rb-sp rb-bowls" id="rb-bowls">' + rbHero(P, 'rb-bowls') + '<div class="rb-cp">' + rbHead(S, 'h2') + rbBtn(S.url, S.cta) + rbCr(S.image) + '<div class="rb-days">' + list(S.days, 8).map(function (d) {
      return '<section><h3>' + esc(d[0]) + '</h3><ul>' + d[1].map(function (g) { return '<li' + (g[4] ? ' class="rb-uf"' : '') + '><time>' + esc(g[0]) + '</time><p><b>' + esc(g[1]) + '</b><span>' + esc(g[2]) + '. ' + esc(g[3]) + '</span></p></li>'; }).join('') + '</ul></section>';
    }).join('') + '<p class="rb-cr">' + esc(text(S.note, 120)) + '</p></div></div></div>' + rbFoot(D, P, 'rb-bowls') + '</section>';
  }
  function renderRulebook(D) {
    var J = D.join, F = D.foot, P = rbPages(D); // class gbn: the site-wide night layer leaves .gbn blocks alone, so its reset cannot strip this page's cards and buttons
    return '<div class="rb gbn">' + rbCover(D, P) + (D.game ? rbGame(D.game, D, P) : '') + rbBuddy(D.buddy, D, P) + rbFranz(D.franz, D, P) + rbHoops(D.hoops, D, P) + rbBack(D.back, D, P) + rbBowls(D.bowls, D, P) +
      '<section class="rb-join" id="rb-join"><div class="rb-glass"><h2 tabindex="-1">' + esc(text(J.title, 60)) + '</h2><p>' + esc(text(J.offer, 200)) + '</p>' + rbBtn(J.url, J.cta) + '</div></section>' +
      '<footer class="rb-foot"><nav aria-label="' + esc(text(F.label, 40)) + '">' + list(F.links, 6).map(function (l) { return '<a href="' + esc(rbHref(l[1])) + '">' + esc(text(l[0], 40)) + '</a>'; }).join('') + '</nav><p>' + esc(text(F.staff, 300)) + '</p></footer></div>';
  }
  /* Turning to a page. A tap on a contents row grows its thumbnail into the page's opening photo; "Next" and "Contents" dip and rise.
   * Transform and opacity only. With reduced motion, or anything missing, the link is a plain in-page link. One listener on the document:
   * this edition has no start hook, and the page can be mounted again after a Wix hydration. */
  function rbGo(e) {
    var a = e.target && e.target.closest ? e.target.closest('#gbm-magazine-page .rb a[data-rb-go]') : null;
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var rb = a.closest('.rb'), id = (a.getAttribute('href') || '').slice(1), to = id && document.getElementById(id);
    if (!to || !rb.contains(to) || rb.rbBusy || !rb.animate || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    e.preventDefault(); rb.rbBusy = 1;
    var th = a.querySelector('li img'), hero = to.querySelector('.rb-hero img'), r0 = th && hero ? th.getBoundingClientRect() : null, fly, pic, ease = 'cubic-bezier(.2,.7,.2,1)';
    if (hero) hero.loading = 'eager';
    if (r0 && r0.width) {
      fly = document.createElement('div'); fly.className = 'rb-fly'; pic = new Image(); pic.src = th.currentSrc || th.src; pic.alt = ''; fly.appendChild(pic);
      fly.style.cssText = 'left:' + r0.left + 'px;top:' + r0.top + 'px;width:' + r0.width + 'px;height:' + r0.height + 'px'; rb.parentNode.appendChild(fly);
    }
    function done() { rb.rbBusy = 0; var h = to.querySelector('h2') || to; try { h.focus({ preventScroll: true }); } catch (_) {} }
    function land() {
      to.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (location.hash !== '#' + id) location.hash = id; // the same history step a plain in-page link makes, so Back returns to where the reader was
      to.classList.remove('rb-in'); void to.offsetWidth; to.classList.add('rb-in');
      rb.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }).onfinish = function () { rb.style.opacity = ''; };
      if (!fly) { done(); return; }
      var r1 = hero.parentNode.getBoundingClientRect(), k0 = Math.max(r0.width / r1.width, r0.height / r1.height), sx = r0.width / r1.width, sy = r0.height / r1.height;
      hero.style.visibility = 'hidden';
      fly.style.cssText = 'left:' + r1.left + 'px;top:' + r1.top + 'px;width:' + r1.width + 'px;height:' + r1.height + 'px';
      // The box goes from the thumbnail's frame to the photo's; the picture inside is counter-scaled so it never stretches. Same easing on both, so the pair stays exact at every frame only at the ends; sampled keyframes keep it exact in between.
      var kb = [], kp = [], n = 12, i, t, x, y, w, h, k, bx, by;
      for (i = 0; i <= n; i++) {
        t = i / n; x = r0.left + (r1.left - r0.left) * t; y = r0.top + (r1.top - r0.top) * t; w = r0.width + (r1.width - r0.width) * t; h = r0.height + (r1.height - r0.height) * t;
        bx = w / r1.width; by = h / r1.height; k = Math.max(bx, by);
        kb.push({ transform: 'translate(' + (x - r1.left) + 'px,' + (y - r1.top) + 'px) scale(' + bx + ',' + by + ')' });
        kp.push({ transform: 'translate(' + ((w - k * r1.width) / 2 / bx) + 'px,' + ((h - k * r1.height) / 2 / by) + 'px) scale(' + (k / bx) + ',' + (k / by) + ')' });
      }
      pic.animate(kp, { duration: 520, easing: ease, fill: 'both' });
      fly.animate(kb, { duration: 520, easing: ease, fill: 'both' }).onfinish = function () {
        var out = function () { hero.style.visibility = ''; if (fly.parentNode) fly.parentNode.removeChild(fly); done(); };
        if (hero.complete && hero.naturalWidth) out(); else { hero.addEventListener('load', out, { once: true }); setTimeout(out, 1500); }
      };
    }
    var dip = rb.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-in' });
    rb.style.opacity = '0';
    dip.onfinish = land;
  }
  if (!window.__GBM_RB_GO__) { window.__GBM_RB_GO__ = 1; document.addEventListener('click', rbGo); }

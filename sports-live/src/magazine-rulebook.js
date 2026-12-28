  /* ================= Magazine edition of Dec. 23, 2026, "New Rules. Same Swamp." issue.edition === 'rulebook'. =================
   * Same contract as the other layouts: the issue JSON holds every word and number, this file lays them out. Built only for this edition
   * (build-magazine.mjs, MAG_VARIANT=rulebook) on the shared runtime (mount, routing, safeUrl) with its own stylesheet, so it carries none
   * of the football pregame code. A story links its post once from the headline and once from the button. Crops use a focal point per photo. */
  function rbArt(u) { return /^https:\/\/static\.wixstatic\.com\/media\/(?:d3cfa5|16b519)_[0-9a-f]{32}~mv2\.jpg\/v1\/(?:crop\/[a-z0-9_,]+\/)?fill\/[a-z0-9_,]+\/[a-z0-9.-]+\.jpg$/.test(u || '') || /^https:\/\/(?:cdn|fastly)\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/assets\/creative\/[A-Za-z0-9._\/-]+\.(?:jpg|webp|png|avif)$/.test(u || '') ? u : ''; } // a function, not a var: the shared runtime mounts before this file's vars would be set
  function pgStop() {} // shared lifecycle hook: this edition starts no timer
  function rbHref(u) { u = text(u, 400); return u.charAt(0) === '#' ? u : /^https:\/\/www\.youtube\.com\/@TheBuddyMartinShow(?:\/|$)/.test(u) ? u : safeUrl(u); }
  function rbImg(img, ratio, sizes, widths) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, rw = ratio ? ratio[0] : W, rh = ratio ? ratio[1] : H, f = list(img.fp, 2).map(num);
    var max = Math.floor(Math.min(W, H * rw / rh)), at = f.length === 2 ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    function url(w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * rh / rw) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; }
    var ws = (widths || [400, 720, 1080, 1440]).filter(function (w) { return w <= max; }); if (!ws.length) ws = [max];
    return '<img src="' + esc(url(ws[Math.min(1, ws.length - 1)])) + '" srcset="' + esc(ws.map(function (w) { return url(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + esc(sizes) + '" width="' + rw * 100 + '" height="' + rh * 100 + '" alt="' + esc(text(img.alt, 400)) + '" loading="lazy" decoding="async">';
  }
  function rbCr(img) { var c = text(img && img.caption, 160), p = text(img && img.credit, 160); return c || p ? '<p class="rb-cr">' + esc([c, p].filter(Boolean).join(' ')) + '</p>' : ''; }
  function rbBtn(u, label, cls) { return '<a class="rb-btn' + (cls ? ' ' + cls : '') + '" href="' + esc(rbHref(u)) + '">' + esc(text(label, 60)) + '</a>'; }
  function rbBy(s) { return '<p class="rb-by">By <b>' + esc(text(s.author, 60)) + '</b>' + (text(s.date, 20) ? ' <span>' + esc(text(s.date, 20)) + '</span>' : '') + '</p>'; }
  function rbHead(s, tag) { return '<p class="rb-k">' + esc(text(s.kicker, 60)) + '</p><' + tag + '><a href="' + esc(rbHref(s.url)) + '">' + esc(text(s.title, 160)) + '</a></' + tag + '>' + rbBy(s) + '<p class="rb-dek">' + esc(text(s.dek, 500)) + '</p>'; }
  function rbStory(s, ratio, sizes, cls) {
    return '<article class="rb-st ' + (cls || '') + '"><div class="rb-ph">' + rbImg(s.image, ratio, sizes) + '</div><div class="rb-cp">' + rbHead(s, 'h3') + rbBtn(s.url, 'Read the story', 'rb-line') + rbCr(s.image) + '</div></article>';
  }
  function rbCover(D) {
    var C = D.cover, I = C.image, set = list(I.srcset, 4).filter(function (x) { return rbArt(x[0]); }), src = rbArt(I.src);
    var toc = [D.poem && ['rb-poem', D.poem.kicker, D.poem.nav], D.game && ['rb-game', D.game.kicker, D.game.nav], ['rb-buddy', D.buddy.writer, D.buddy.nav], D.bill && ['rb-bill', D.bill.kicker, D.bill.nav], ['rb-franz', D.franz.writer, D.franz.nav], ['rb-hoops', D.hoops.label, D.hoops.nav], ['rb-back', D.back.kicker, D.back.nav], ['rb-bowls', D.bowls.kicker, D.bowls.nav]].filter(Boolean);
    return '<section class="rb-cover" id="rb-cover"><a class="rb-art" href="' + esc(rbHref(C.ctaUrl)) + '"><picture>' + (I.avif ? '<source type="image/avif" srcset="' + esc(set.map(function (x) { return x[0].replace(/webp$/, 'avif') + ' ' + x[1] + 'w'; }).join(', ')) + '" sizes="(max-width: 899px) min(100vw, 620px), 520px">' : '') + '<img src="' + esc(src) + '" srcset="' + esc(set.map(function (x) { return x[0] + ' ' + x[1] + 'w'; }).join(', ')) + '" sizes="(max-width: 899px) min(100vw, 620px), 520px" width="1600" height="2000" alt="' + esc(text(I.alt, 400)) + '" loading="eager" fetchpriority="high" decoding="async"></picture></a>' +
      '<div class="rb-open"><div class="rb-glass rb-say"><p class="rb-k">' + esc(text(C.kicker, 40)) + '</p><h1>' + esc(text(C.open, 80)) + '</h1><p class="rb-dek">' + esc(text(C.dek, 400)) + '</p>' + rbBtn(C.ctaUrl, C.cta) + (I.credit ? '<p class="rb-cr">' + esc(text(I.credit, 160)) + '</p>' : '') + '</div>' +
      '<nav class="rb-toc" aria-labelledby="rb-toc-t"><h2 id="rb-toc-t">' + esc(text(D.contents.label, 40)) + '</h2><ul>' + toc.map(function (t) { return '<li><a href="#' + t[0] + '"><b>' + esc(text(t[1], 60)) + '</b><span>' + esc(text(t[2], 100)) + '</span></a></li>'; }).join('') + '</ul></nav></div></section>';
  }
  function rbPoem(P) {
    return '<section class="rb-poem" id="rb-poem"><div class="rb-ph">' + rbImg(P.image, [2, 1], '100vw', [480, 800, 1200, 1600]) + '</div><div class="rb-cp"><p class="rb-k">' + esc(text(P.kicker, 40)) + '</p><h2>' + esc(text(P.title, 80)) + '</h2>' + rbBy(P) +
      '<div class="rb-verse">' + list(P.stanzas, 14).map(function (s) { return '<p>' + list(s, 8).map(function (l) { return '<span>' + esc(text(l, 90)) + '</span>'; }).join(' ') + '</p>'; }).join('') + '</div><p class="rb-cr">' + esc(text(P.note, 120)) + ' ' + esc(text(P.image.credit, 120)) + '</p></div></section>';
  }
  function rbGame(G) { // bowl issue: matchup table, who is out, links to the preview and the roster story
    return '<section class="rb-game rb-pale" id="rb-game"><div class="rb-ph">' + rbImg(G.image, [16, 10], '(max-width: 899px) 100vw, 620px', [480, 800, 1200]) + '</div><div class="rb-cp">' + rbHead(G, 'h2') + rbBy(G) + '<p class="rb-dek">' + esc(text(G.dek, 400)) + '</p>' + rbBtn(G.url, G.cta) +
      '<table class="rb-mu"><caption>' + esc(text(G.tableTitle, 60)) + '</caption><thead><tr><th scope="col">' + esc(text(G.teams[0], 20)) + '</th><td></td><th scope="col">' + esc(text(G.teams[1], 20)) + '</th></tr></thead><tbody>' + list(G.rows, 8).map(function (r) { return '<tr><td>' + esc(text(r[1], 14)) + '</td><th scope="row">' + esc(text(r[0], 40)) + '</th><td>' + esc(text(r[2], 14)) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="rb-outs"><h3>' + esc(text(G.outs.title, 60)) + '</h3><ul>' + list(G.outs.items, 6).map(function (o) { return '<li><b>' + esc(text(o[0], 40)) + '</b><span>' + esc(text(o[1], 160)) + '</span></li>'; }).join('') + '</ul>' + rbBtn(G.outs.url, G.outs.cta, 'rb-line') + '</div><p class="rb-cr">' + esc(text(G.note, 160)) + ' ' + esc(text(G.image.credit, 120)) + '</p></div></section>';
  }
  function rbBill(B) {
    return '<section class="rb-bill rb-pale" id="rb-bill"><header><div><p class="rb-k">' + esc(text(B.kicker, 40)) + '</p><h2>' + esc(text(B.title, 120)) + '</h2>' + rbBy(B) + '</div><dl class="rb-vote">' + list(B.vote, 2).map(function (v) { return '<div class="rb-glass"><dt>' + esc(v[1]) + '</dt><dd>' + esc(v[0]) + '</dd></div>'; }).join('') + '</dl></header>' +
      '<div class="rb-intro">' + list(B.intro, 4).map(function (p) { return '<p>' + esc(text(p, 900)) + '</p>'; }).join('') + '</div>' +
      '<ol class="rb-plates">' + list(B.plates, 8).map(function (p) { return '<li><figure>' + rbImg(p.image, null, '(max-width: 619px) calc(100vw - 32px), (max-width: 1239px) 46vw, 560px', [480, 760, 1080]) + '</figure><div><h3>' + esc(text(p.title, 80)) + '</h3><p>' + esc(text(p.text, 700)) + '</p></div></li>'; }).join('') + '</ol>' +
      '<div class="rb-end"><p>' + esc(text(B.close, 300)) + '</p>' + rbBtn(B.url, B.cta) + '<p class="rb-cr">' + esc(text(B.credit, 160)) + '</p></div></section>';
  }
  function rbBuddy(S) {
    var L = S.lead;
    return '<section class="rb-buddy" id="rb-buddy"><p class="rb-name" aria-hidden="true">' + esc(text(S.writer, 40)) + '</p><article class="rb-wide"><div class="rb-ph">' + rbImg(L.image, [2, 1], '(max-width: 899px) 100vw, 860px') + '</div><div class="rb-glass rb-cp">' + rbHead(L, 'h2') + '' + rbBtn(L.url, 'Read the story') + rbCr(L.image) + '</div><blockquote><p>\u201c' + esc(text(L.quote, 240)) + '\u201d</p><cite>' + esc(text(L.who, 80)) + '</cite></blockquote></article>' +
      '<div class="rb-two">' + rbStory(S.items[0], [4, 3], '(max-width: 899px) calc(100vw - 32px), 560px') + rbStory(S.items[1], [4, 3], '(max-width: 899px) calc(100vw - 32px), 560px') + '</div></section>';
  }
  function rbFranz(S) {
    var L = S.lead;
    return '<section class="rb-franz" id="rb-franz"><article class="rb-roar"><div class="rb-ph">' + rbImg(L.image, [16, 11], '100vw', [480, 800, 1200, 1600]) + '</div><div class="rb-cp"><p class="rb-sig">' + esc(text(S.writer, 40)) + '</p>' + rbHead(L, 'h2') + '<dl class="rb-stats">' + list(L.stats, 3).map(function (s) { return '<div class="rb-glass"><dd>' + esc(s[0]) + '</dd><dt>' + esc(s[1]) + '</dt></div>'; }).join('') + '</dl>' + rbBtn(L.url, 'Read the column') + rbCr(L.image) + '</div></article>' +
      rbStory(S.items[0], [16, 10], '(max-width: 899px) calc(100vw - 32px), 640px', 'rb-side') + '</section>';
  }
  function rbHoops(S) {
    return '<section class="rb-hoops rb-pale" id="rb-hoops"><h2>' + esc(text(S.label, 40)) + '</h2><div>' + list(S.items, 2).map(function (s, i) { return rbStory(s, i ? [10, 13] : [5, 4], i ? '(max-width: 899px) calc(100vw - 32px), 420px' : '(max-width: 899px) calc(100vw - 32px), 700px'); }).join('') + '</div></section>';
  }
  function rbBack(S) {
    return '<section class="rb-back" id="rb-back"><div class="rb-ph">' + rbImg(S.image, [3, 2], '(max-width: 1239px) 100vw, 1240px', [480, 800, 1200, 1600]) + '</div><div class="rb-glass rb-cp"><div class="rb-btop">' + rbHead(S, 'h2') + '</div><dl class="rb-names">' + list(S.groups, 12).map(function (g) { return '<div><dt>' + esc(g[0]) + '</dt>' + g[1].map(function (n) { return '<dd>' + esc(n) + '</dd>'; }).join('') + '</div>'; }).join('') + '</dl>' + rbBtn(S.url, S.cta) + '<p class="rb-cr">' + esc(text(S.note, 120)) + ' ' + esc(text(S.image.caption, 120)) + ' ' + esc(text(S.image.credit, 120)) + '</p></div></section>';
  }
  function rbBowls(S) {
    return '<section class="rb-bowls" id="rb-bowls"><div class="rb-bhead"><div class="rb-ph">' + rbImg(S.image, [16, 11], '(max-width: 899px) 100vw, 600px') + '</div><div class="rb-cp">' + rbHead(S, 'h2') + rbBtn(S.url, S.cta) + rbCr(S.image) + '</div></div><div class="rb-days">' + list(S.days, 8).map(function (d) {
      return '<section><h3>' + esc(d[0]) + '</h3><ul>' + d[1].map(function (g) { return '<li' + (g[4] ? ' class="rb-uf"' : '') + '><time>' + esc(g[0]) + '</time><p><b>' + esc(g[1]) + '</b><span>' + esc(g[2]) + '. ' + esc(g[3]) + '</span></p></li>'; }).join('') + '</ul></section>';
    }).join('') + '<p class="rb-cr">' + esc(text(S.note, 120)) + '</p></div></section>';
  }
  function renderRulebook(D) {
    var J = D.join, F = D.foot;
    return '<div class="rb"><header class="rb-mast"><a href="/">GatorBait <b>Magazine</b></a><p>' + esc(text(D.issue.date, 60)) + '</p></header>' + rbCover(D) + (D.poem ? rbPoem(D.poem) : '') + (D.game ? rbGame(D.game) : '') + rbBuddy(D.buddy) + (D.bill ? rbBill(D.bill) : '') + rbFranz(D.franz) + rbHoops(D.hoops) + rbBack(D.back) + rbBowls(D.bowls) +
      '<section class="rb-join" id="rb-join"><div class="rb-glass"><h2>' + esc(text(J.title, 60)) + '</h2><p>' + esc(text(J.offer, 200)) + '</p>' + rbBtn(J.url, J.cta) + '</div></section>' +
      '<footer class="rb-foot"><nav aria-label="' + esc(text(F.label, 40)) + '">' + list(F.links, 6).map(function (l) { return '<a href="' + esc(rbHref(l[1])) + '">' + esc(text(l[0], 40)) + '</a>'; }).join('') + '</nav><p>' + esc(text(F.staff, 300)) + '</p></footer></div>';
  }

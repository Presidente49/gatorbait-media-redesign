  /* ================= Gators Basketball season issue (Dec. 17, 2026). issue.edition === 'basketball'. =================
   * Same contract as the other layouts: the issue JSON holds every word and number, this file lays them out. Built only for the basketball edition
   * (build-magazine.mjs, MAG_VARIANT=basketball), on the Duke edition's shell: its ticker, masthead, cover block and dark skin, plus the pregame standards roster table.
   * Link-first issue (owner direction, Dec. 17): no article text lives here. Stories are cards (display headline, dek, writer, date, thumbnail, button to the real post).
   * Data sections: scoreboard, next up, results, leaders, recruiting and transfer portal trackers, SEC standings, schedule, roster, photos, women's snapshot, offers and sign-up.
   * Photos are exact crops chosen here (Wix fill with a focal point), so no face is cut. The cover art may also be a commit-pinned repo file (jsDelivr), allow-listed below.
   * This edition carries none of the ids and classes the Duke Game Center embed mounts on (build-magazine.mjs refuses them here). */
  var BK_REPO_IMG = /^https:\/\/(?:cdn|fastly)\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/assets\/creative\/[A-Za-z0-9._\/-]+\.(?:jpg|webp|png)$/;
  function bkExt(u) { u = text(u, 400); return /^https:\/\/(?:www\.)?(?:espn\.com|floridagators\.com|youtube\.com|gatorbait2026\.itemorder\.com|247sports\.com|ncaa\.org)\//.test(u) ? u : ''; }
  function bkHref(u) { return safeUrl(u) || bkExt(u); }
  function bkFill(img, ratio, widths, main, sizes, eager) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, rw = ratio[0], rh = ratio[1], f = list(img.fp, 2).map(num);
    var at = f.length === 2 && f.every(function (n) { return n !== null && n >= 0 && n <= 1; }) ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    var top = Math.min(W, Math.round(H * rw / rh)), ws = widths.filter(function (x) { return x <= Math.max(top, widths[0]); }), m = Math.min(main, Math.max(top, widths[0]));
    var cutw = function (w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * rh / rw) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; };
    return '<span class="mz-frame" style="aspect-ratio:' + rw + '/' + rh + '"><img src="' + esc(cutw(m)) + '" srcset="' + esc(ws.map(function (w) { return cutw(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + esc(sizes) + '" alt="' + esc(text(img.alt, 200)) + '" width="' + widths[0] + '" height="' + Math.round(widths[0] * rh / rw) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></span>';
  }
  function bkWide(img, sizes) { return bkFill(img, [16, 9], [320, 480, 800, 1200], 480, sizes || '(max-width: 699px) 100vw, 400px'); }
  function bkThumb(img) { return bkFill(img, [16, 9], [240, 360, 480], 360, '(max-width: 699px) 132px, 220px'); }
  function bkSq(img) { return bkFill(img, [1, 1], [160, 240, 320], 240, '(max-width: 699px) 104px, 140px'); }
  function bkSrc(v) { v = text(v, 700); return v ? '<p class="pg-src">' + esc(v) + '</p>' : ''; }
  function bkCr(img) { return img && text(img.credit, 160) ? '<small class="pg-cr">' + esc(text(img.credit, 160)) + '</small>' : ''; }
  function bkCoverPic(img) {
    var o = obj(img); if (!o) return '';
    var src = text(o.src, 400), W = num(o.width) || 1024, H = num(o.height) || 1536;
    if (!src) return picture(img, { eager: true, main: 1000, w: 2000, h: 3000, sizes: '(max-width: 560px) 100vw, 520px' });
    if (!BK_REPO_IMG.test(src)) return '';
    var set = list(o.srcset, 4).filter(Array.isArray).filter(function (s) { return BK_REPO_IMG.test(text(s[0], 400)) && num(s[1]); });
    return '<img src="' + esc(src) + '"' + (set.length ? ' srcset="' + esc(set.map(function (s) { return text(s[0], 400) + ' ' + s[1] + 'w'; }).join(', ')) + '" sizes="(max-width: 560px) 100vw, 520px"' : '') + ' alt="' + esc(text(o.alt, 240)) + '" width="' + W + '" height="' + H + '" loading="eager" decoding="async" fetchpriority="high">';
  }
  function bkBtn(u, label, cls) { var h = bkHref(u); return h && text(label, 60) ? '<a class="' + (cls || 'pg-btn') + '" href="' + esc(h) + '"' + (/^https?:/.test(h) ? ' rel="noopener"' : '') + '>' + esc(text(label, 60)) + '</a>' : ''; }
  function bkTop(D) {
    var I = obj(D.issue) || {}, chips = list((obj(D.cover) || {}).chips, 4).filter(Array.isArray), rec = chips[0] ? text(chips[0][1], 12) : '';
    return '<div class="pg-ticker"><span class="pg-live"><i aria-hidden="true"></i>' + esc(text(I.number, 60)) + '</span><span>' + esc(text(I.name, 60)) + '</span>' + (rec ? '<span class="pg-ticker-c">Florida ' + esc(rec) + '</span>' : '') + '</div>';
  }
  function bkCover(D) {
    var C = obj(D.cover); if (!C || !text(C.h1, 120)) return '';
    var pic = bkCoverPic(C.image), a = text(C.ctaUrl, 40), b = text(C.cta2Url, 40);
    return '<section class="dk-cover bk-cover" id="bk-cover" aria-labelledby="bk-h1">' + (pic ? '<div class="dk-art">' + pic + '</div>' : '') +
      '<div class="dk-line"><div class="dk-lt"><span class="pg-kick">' + esc(text(C.kicker, 60)) + ' · ' + esc(text(C.date, 30)) + '</span><h1 id="bk-h1" class="' + (pic ? 'bk-h1-art' : '') + '"><span class="dk-h1a">' + esc(text(C.line, 40)) + '</span><span class="dk-h1b"> ' + esc(text(C.h1, 60)) + '</span></h1><p class="dk-dek">' + esc(text(C.dek, 300)) + '</p>' +
      '<div class="dk-go">' + (/^#[a-z-]+$/.test(a) ? '<a class="pg-btn" href="' + esc(a) + '">' + esc(text(C.cta, 50)) + '</a>' : '') + (/^#[a-z-]+$/.test(b) ? '<a class="dk-b2" href="' + esc(b) + '">' + esc(text(C.cta2, 50)) + '</a>' : '') + '</div></div></div></section>';
  }
  function bkBoard(D) {
    var C = obj(D.cover) || {}, chips = list(C.chips, 4).filter(Array.isArray); if (!chips.length) return '';
    return '<dl class="bk-board" aria-label="Scoreboard">' + chips.map(function (r, i) { return '<div class="' + (i === 3 ? 'bk-bd-next' : '') + '"><dt>' + esc(text(r[0], 24)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd>' + (text(r[2], 80) ? '<dd class="bk-bd-s">' + esc(text(r[2], 80)) + '</dd>' : '') + '</div>'; }).join('') + '</dl>';
  }
  function bkNav() {
    var L = [['bk-next', 'Next up'], ['bk-record', 'Season'], ['bk-leaders', 'Leaders'], ['bk-stories', 'Columns'], ['bk-recruiting', 'Recruiting'], ['bk-portal', 'Portal'], ['bk-standings', 'SEC'], ['bk-ahead', 'Schedule'], ['pg-team-rosters', 'Roster'], ['bk-gallery', 'Photos'], ['bk-women', 'Women'], ['bk-join', 'Join']];
    return '<nav class="pg-jump dk-jump" aria-label="In this issue"><b>In this issue</b>' + L.map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function bkOffer(O, cls) {
    O = obj(O); if (!O || !bkHref(O.url)) return '';
    return '<aside class="bk-offer ' + (cls || '') + '" aria-label="' + esc(text(O.kicker, 40)) + '"><span class="pg-kick">' + esc(text(O.kicker, 40)) + '</span><h2>' + esc(text(O.title, 80)) + '</h2><p>' + esc(text(O.text, 240)) + '</p><div class="bk-offer-a">' + bkBtn(O.url, O.cta, 'pg-btn') + bkBtn(O.url2, O.cta2, 'dk-b2') + '</div>' + (text(O.fine, 200) ? '<small>' + esc(text(O.fine, 200)) + '</small>' : '') + '</aside>';
  }
  function bkNext(D) {
    var N = obj(D.next); if (!N) return '';
    var then = list(N.then, 4).filter(Array.isArray);
    return '<section class="bk-sec bk-next" id="bk-next" aria-labelledby="bk-next-t">' + pgHeadSec('bk-next', text(N.label, 40), '') +
      '<article class="bk-nx"><p class="bk-nx-when">' + esc(text(N.when, 80)) + '</p><h3><small>' + esc(text(N.site, 6)) + '</small> ' + esc(text(N.opp, 60)) + '</h3><p class="bk-nx-tv"><b>' + esc(text(N.time, 20)) + '</b><span>' + esc(text(N.tv, 40)) + '</span></p>' +
      '<p class="bk-nx-w">' + esc(text(N.where, 160)) + '</p>' + (text(N.opp_line, 200) ? '<p class="bk-nx-o">' + esc(text(N.opp_line, 200)) + '</p>' : '') + '<div class="bk-nx-a">' + bkBtn(N.url, N.cta, 'pg-btn') + '</div></article>' +
      (then.length ? '<ul class="bk-then" aria-label="After that">' + then.map(function (t) { return '<li><span>' + esc(text(t[0], 20)) + '</span><b>' + esc(text(t[1], 60)) + '</b><i>' + esc(text(t[2], 60)) + '</i></li>'; }).join('') + '</ul>' : '') + bkSrc(N.source) + '</section>';
  }
  function bkRecord(D) {
    var R = obj(D.record); if (!R) return '';
    var tiles = list(R.tiles, 8).filter(Array.isArray), lines = list(R.lines, 4).map(function (x) { return text(x, 240); }).filter(Boolean);
    return '<section class="bk-sec bk-record" id="bk-record" aria-labelledby="bk-record-t">' + pgHeadSec('bk-record', text(R.label, 40), text(R.note, 160)) + '<ul class="bk-tiles">' + tiles.map(function (t, i) {
      return '<li' + (i === 0 ? ' class="bk-big"' : '') + '><b>' + esc(text(t[0], 12)) + '</b><span>' + esc(text(t[1], 40)) + '</span></li>';
    }).join('') + '</ul>' + (lines.length ? '<ul class="bk-lines">' + lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + bkSrc(R.source) + '</section>';
  }
  function bkResults(D) {
    var R = obj(D.results), rows = R ? list(R.rows, 40).filter(Array.isArray) : []; if (!rows.length) return '';
    return '<section class="bk-sec bk-results" id="bk-results" aria-labelledby="bk-results-t">' + pgHeadSec('bk-results', text(R.label, 40), text(R.note, 160)) + '<ol class="bk-res" aria-label="Florida results in date order">' + rows.map(function (r) {
      var w = text(r[3], 1) === 'W', box = pgReferenceUrl(r[9]), where = [text(r[7], 60), text(r[8], 40)].filter(Boolean).join(' · ');
      return '<li class="bk-r' + (w ? ' bk-w' : ' bk-l') + '"><span class="bk-d">' + esc(text(r[0], 12)) + '</span><b class="bk-o">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + '</b>' +
        '<span class="bk-s"><i>' + (w ? 'W' : 'L') + '</i><span class="sr-only">' + (w ? 'Win' : 'Loss') + '</span> ' + esc(text(r[4], 10)) + '</span>' +
        '<span class="bk-x">' + (text(r[5], 60) ? 'High scorer: ' + esc(text(r[5], 60)) : '') + (text(r[6], 20) ? ' · ' + esc(text(r[6], 20)) : '') + (where ? '<em>' + esc(where) + '</em>' : '') + (box ? ' <a href="' + esc(box) + '">Box score</a>' : '') + '</span></li>';
    }).join('') + '</ol>' + bkSrc(R.source) + '</section>';
  }
  function bkLeaders(D) {
    var L = obj(D.leaders), cards = L ? list(L.cards, 3).map(obj).filter(Boolean) : []; if (!cards.length) return '';
    var more = list(L.more, 4).filter(Array.isArray);
    return '<section class="bk-sec bk-leaders" id="bk-leaders" aria-labelledby="bk-leaders-t">' + pgHeadSec('bk-leaders', text(L.label, 40), text(L.note, 160)) + '<div class="bk-lg">' + cards.map(function (c) {
      return '<article class="bk-lc"><div class="bk-lp">' + bkSq(c.image) + '</div><div class="bk-lb"><span class="pg-kick">' + esc(text(c.k, 30)) + '</span><p class="bk-lv"><b>' + esc(text(c.value, 8)) + '</b><span>' + esc(text(c.unit, 20)) + '</span></p><h3>' + esc(text(c.name, 40)) + '</h3><p class="bk-lm">' + esc(text(c.meta, 80)) + '</p><p class="bk-ll">' + esc(text(c.line, 240)) + '</p>' +
        (text(c.note, 240) ? '<p class="bk-ln">' + esc(text(c.note, 240)) + '</p>' : '') + '</div></article>';
    }).join('') + '</div>' + (more.length ? '<ul class="bk-lm2">' + more.map(function (m) { return '<li><span>' + esc(text(m[0], 30)) + '</span><b>' + esc(text(m[1], 40)) + '</b><i>' + esc(text(m[2], 8)) + ' ' + esc(text(m[3], 20)) + '</i></li>'; }).join('') + '</ul>' : '') + bkSrc(L.source) + '</section>';
  }
  function bkStories(D) {
    var X = obj(D.stories), items = X ? list(X.items, 8).map(obj).filter(function (s) { return s && text(s.title, 200) && safeUrl(s.url); }) : []; if (!items.length) return '';
    var more = obj(D.more), mi = more ? list(more.items, 12).map(obj).filter(function (m) { return m && safeUrl(m.url) && text(m.title, 200); }) : [];
    return '<section class="bk-sec bk-stories" id="bk-stories" aria-labelledby="bk-stories-t">' + pgHeadSec('bk-stories', text(X.label, 40), text(X.note, 160)) + '<div class="bk-cards">' + items.map(function (s, i) {
      var u = esc(safeUrl(s.url));
      return '<article class="bk-cd' + (i === 0 ? ' bk-cd-lead' : '') + '"><a class="bk-cd-img" href="' + u + '" tabindex="-1" aria-hidden="true">' + (i === 0 ? bkWide(s.image, '(max-width: 699px) 100vw, 640px') : bkThumb(s.image)) + '</a><div class="bk-cd-h"><span class="pg-kick">' + esc(text(s.kicker, 60)) + '</span><h3><a href="' + u + '">' + esc(text(s.title, 160)) + '</a></h3></div>' +
        '<div class="bk-cd-b"><p class="bk-cd-d">' + esc(text(s.dek, 260)) + '</p><p class="pg-by">By ' + esc(text(s.author, 60)) + ' · ' + esc(text(s.date, 30)) + '</p>' + (text(s.note, 200) ? '<p class="bk-note">' + esc(text(s.note, 200)) + '</p>' : '') + '<a class="pg-btn bk-cd-btn" href="' + u + '">' + esc(text(s.cta, 40) || 'Read the column') + '</a></div></article>';
    }).join('') + '</div>' + (mi.length ? '<h3 class="bk-gh">' + esc(text(more.label, 60)) + '</h3><ul class="bk-ml">' + mi.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.url)) + '"><small>' + esc(text(m.author, 40)) + ' · ' + esc(text(m.date, 12)) + '</small><b>' + esc(text(m.title, 200)) + '</b></a></li>';
    }).join('') + '</ul>' : '') + '<p class="bk-all"><a class="dk-b2" href="/gatorbait-media-blogs">All current stories</a></p></section>';
  }
  function bkRecruiting(D) {
    var R = obj(D.recruiting); if (!R) return '';
    var teams = list(R.teams, 2).map(obj).filter(Boolean);
    return '<section class="bk-sec bk-recruiting" id="bk-recruiting" aria-labelledby="bk-recruiting-t">' + pgHeadSec('bk-recruiting', text(R.label, 40), text(R.note, 200)) + teams.map(function (t) {
      var ranks = list(t.ranks, 4).filter(Array.isArray), rows = list(t.rows, 8).map(obj).filter(Boolean);
      return '<div class="bk-rt"><h3 class="bk-gh">' + esc(text(t.name, 60)) + '</h3>' + (ranks.length ? '<ul class="bk-rk">' + ranks.map(function (r) { return '<li><span>' + esc(text(r[0], 40)) + '</span><b>' + esc(text(r[1], 12)) + '</b></li>'; }).join('') + '</ul>' : '') +
        '<ul class="bk-rc">' + rows.map(function (p) {
          return '<li><div class="bk-rn"><b>' + esc(text(p.name, 50)) + '</b><span>' + esc(text(p.line, 120)) + '</span></div><div class="bk-rs"><i class="bk-chip">' + esc(text(p.status, 30)) + '</i>' + (text(p.date, 40) ? '<span>' + esc(text(p.date, 40)) + '</span>' : '') + '</div>' +
            (list(p.ratings, 4).length ? '<ul class="bk-rr">' + list(p.ratings, 4).filter(Array.isArray).map(function (r) { return '<li><span>' + esc(text(r[0], 30)) + '</span><b>' + esc(text(r[1], 60)) + '</b></li>'; }).join('') + '</ul>' : '') + (text(p.note, 220) ? '<p class="bk-rnote">' + esc(text(p.note, 220)) + '</p>' : '') + '</li>';
        }).join('') + '</ul>' + (text(t.note, 240) ? '<p class="bk-note">' + esc(text(t.note, 240)) + '</p>' : '') + '</div>';
    }).join('') + (text(R.targets, 300) ? '<p class="bk-lines-p">' + esc(text(R.targets, 300)) + '</p>' : '') + '<div class="bk-sec-a">' + bkBtn(R.url, R.cta, 'pg-btn') + '</div>' + bkSrc(R.source) + '</section>';
  }
  function bkPortal(D) {
    var P = obj(D.portal); if (!P) return '';
    var rows = list(P.rows, 4).map(obj).filter(Boolean);
    return '<section class="bk-sec bk-portal" id="bk-portal" aria-labelledby="bk-portal-t">' + pgHeadSec('bk-portal', text(P.label, 40), text(P.note, 200)) + '<div class="bk-pg">' + rows.map(function (r) {
      return '<article class="bk-pt"><span class="pg-kick">' + esc(text(r.team, 40)) + '</span><dl><div><dt>Window opens</dt><dd>' + esc(text(r.open, 30)) + '</dd></div><div><dt>Window closes</dt><dd>' + esc(text(r.close, 30)) + '</dd></div></dl>' +
        '<p class="bk-pt-s"><b>' + esc(text(r.leaving, 20)) + '</b> ' + esc(text(r.leavingText, 200)) + '</p><p class="bk-pt-s"><b>' + esc(text(r.coming, 20)) + '</b> ' + esc(text(r.comingText, 200)) + '</p></article>';
    }).join('') + '</div><div class="bk-sec-a">' + bkBtn(P.url, P.cta, 'pg-btn') + '</div>' + bkSrc(P.source) + '</section>';
  }
  function bkStandings(D) {
    var S = obj(D.standings), rows = S ? list(S.rows, 20).filter(Array.isArray) : []; if (!rows.length) return '';
    return '<section class="bk-sec bk-standings" id="bk-standings" aria-labelledby="bk-standings-t">' + pgHeadSec('bk-standings', text(S.label, 40), text(S.note, 240)) + '<ol class="bk-st" aria-label="SEC teams, overall record"><li class="bk-st-h" aria-hidden="true"><span>Team</span><span>Overall</span><span>SEC</span><span>AP</span></li>' + rows.map(function (r) {
      return '<li class="' + (text(r[0], 30) === 'Florida' ? 'bk-st-fl' : '') + '"><b>' + esc(text(r[0], 30)) + '</b><span>' + esc(text(r[1], 8)) + '</span><span>' + esc(text(r[2], 8)) + '</span><span>' + esc(text(r[3], 8) || '-') + '</span></li>';
    }).join('') + '</ol>' + bkSrc(S.source) + '</section>';
  }
  function bkAhead(D) {
    var A = obj(D.ahead), gs = A ? list(A.groups, 3).map(obj).filter(function (g) { return g && list(g.rows, 30).length; }) : []; if (!gs.length) return '';
    return '<section class="bk-sec bk-ahead" id="bk-ahead" aria-labelledby="bk-ahead-t">' + pgHeadSec('bk-ahead', text(A.label, 40), text(A.note, 160)) + gs.map(function (g) {
      return '<h3 class="bk-gh">' + esc(text(g.name, 40)) + '</h3><ol class="bk-al">' + list(g.rows, 30).filter(Array.isArray).map(function (r) {
        var where = [text(r[5], 80), text(r[7], 60)].filter(Boolean).join(' · ');
        return '<li><span class="bk-ad">' + esc(text(r[0], 20)) + '</span><b class="bk-ao">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + (where ? '<em>' + esc(where) + '</em>' : '') + '</b><span class="bk-at">' + esc(text(r[3], 30)) + '</span><span class="bk-av">' + esc(text(r[4], 30)) + '</span></li>';
      }).join('') + '</ol>';
    }).join('') + bkSrc(A.source) + '</section>';
  }
  function bkGallery(D) {
    var G = obj(D.gallery), items = G ? list(G.items, 4).map(obj).filter(function (p) { return p && media(p); }) : []; if (!items.length) return '';
    return '<section class="bk-sec bk-gallery" id="bk-gallery" aria-labelledby="bk-gallery-t">' + pgHeadSec('bk-gallery', text(G.label, 40), text(G.note, 160)) + '<ul class="bk-gl">' + items.map(function (p) { return '<li><figure>' + bkSq(p) + '<figcaption>' + esc(text(p.caption, 160)) + '</figcaption></figure></li>'; }).join('') + '</ul><p class="bk-cr">' + esc(text(G.credit, 120)) + '</p></section>';
  }
  function bkWomen(D) {
    var W = obj(D.women); if (!W) return '';
    var nxt = list(W.next, 3).filter(Array.isArray), u = bkHref(W.url);
    return '<section class="bk-sec bk-women" id="bk-women" aria-labelledby="bk-women-t">' + pgHeadSec('bk-women', text(W.label, 40), text(W.note, 200)) + '<article class="bk-wm"><p class="bk-wm-r"><b>' + esc(text(W.record, 8)) + '</b><span>Overall</span></p><div class="bk-wm-b"><p class="bk-wm-l"><i class="bk-chip bk-chip-w">' + esc(text(W.lastResult, 2)) + '</i> ' + esc(text(W.last, 120)) + '</p>' +
      '<ul class="bk-then">' + nxt.map(function (t) { return '<li><span>' + esc(text(t[0], 20)) + '</span><b>' + esc(text(t[1], 60)) + '</b><i>' + esc(text(t[2], 60)) + '</i></li>'; }).join('') + '</ul>' + (u ? '<a class="dk-b2" href="' + esc(u) + '">' + esc(text(W.cta, 50)) + '</a>' : '') + '</div></article>' + bkSrc(W.source) + '</section>';
  }
  function bkSignup() {
    // The site's existing signup (src/capture.js, form "GatorBait Email List", double opt-in), the same call the postgame Magazine makes. Tagged "magazine".
    var C = window.GBM_CAPTURE; if (!C || typeof C.html !== 'function') return '';
    var h = ''; try { h = String(C.html('home', { short: true, extra: 'bk-cap' }) || ''); } catch (_) { return ''; }
    return h.replace('data-gbm-capture="home"', 'data-gbm-capture="magazine"').replace(' fp-mod-capture', '');
  }
  function bkJoin(D) {
    var J = obj(D.join) || {}, cards = list(J.cards, 8).map(obj).filter(function (c) { return c && text(c.title, 80) && bkHref(c.url); });
    return '<section class="bk-sec bk-join" id="bk-join" aria-label="Join GatorBait"><div id="bk-signup">' + bkSignup() + '</div>' + bkOffer(J.gift, 'bk-offer-gift') + '<ul class="bk-jc">' + cards.map(function (c) {
      return '<li><a href="' + esc(bkHref(c.url)) + '"' + (/^https?:/.test(bkHref(c.url)) ? ' rel="noopener"' : '') + '><span class="pg-kick">' + esc(text(c.kicker, 30)) + '</span><b>' + esc(text(c.title, 80)) + '</b><span>' + esc(text(c.text, 160)) + '</span><i>' + esc(text(c.cta, 40)) + '</i></a></li>';
    }).join('') + '</ul></section>';
  }
  function bkStrip() {
    return '<aside class="bk-strip" aria-label="Email sign-up"><div><b>Get GatorBait in your inbox</b><span>The free Magazine email: Buddy Martin, game-week packages, Chris Spears photos.</span></div><a class="pg-btn" href="#bk-signup">Sign up free</a></aside>';
  }
  function renderBasketball(D) {
    var P = obj(D.promo) || {};
    return '<i id="pg-cover"></i><div class="pg-wrap dk bk">' + bkTop(D) + pgMast(D) + bkCover(D) + bkBoard(D) + bkNav() + bkOffer(P.top, 'bk-offer-top') + bkNext(D) + bkRecord(D) + bkResults(D) + bkLeaders(D) + bkStories(D) + bkStrip() + bkRecruiting(D) + bkPortal(D) + bkStandings(D) + bkAhead(D) + pgTeamRosters(D) + bkGallery(D) + bkWomen(D) + bkOffer(P.bottom, 'bk-offer-bottom') + bkJoin(D) + pgFoot(D) + '</div>';
  }

  /* PDF email gate (Brenden, Dec. 17): the Download / Print PDF link asks for an email first, with the same consent box and the same
   * Wix form as every other GatorBait signup (src/capture.js, tagged "magazine-pdf"). A reader who already signed up goes straight to the file.
   * Soft gate on purpose: no capture module or no JavaScript means the plain link works. */
  (function bkPdfGate() {
    if (window.__GBM_BK_PDFGATE__) return; window.__GBM_BK_PDFGATE__ = 1;
    var JOINED = 'gbm-capture-joined', panel = null, back = null, fileUrl = '';
    function joinedNow() { try { return !!window.localStorage.getItem(JOINED); } catch (_) { return false; } }
    function pdfLink(t) { var a = t && t.closest ? t.closest('a.pg-pdf') : null; return a && a.closest('#gbm-magazine-page[data-issue$="gators-basketball"]') ? a : null; }
    function build(root) {
      var C = window.GBM_CAPTURE; if (!C || typeof C.html !== 'function') return null;
      var h = ''; try { h = String(C.html('home', { short: true, extra: 'bk-cap bk-gate-cap' }) || ''); } catch (_) { return null; }
      if (h.indexOf('<form') < 0) return null;
      h = h.replace('data-gbm-capture="home"', 'data-gbm-capture="magazine-pdf"').replace(' fp-mod-capture', '');
      var d = document.createElement('div'); d.className = 'bk-gate'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'bk-gate-t');
      d.innerHTML = '<div class="bk-gate-box"><button type="button" class="bk-gate-x" aria-label="Close">×</button><p class="bk-gate-k">Free PDF</p><h2 id="bk-gate-t">Get the PDF. Join the list.</h2><p class="bk-gate-v">Enter your email and say yes to the free GatorBait Magazine email. The download opens right here.</p>' + h + '<p class="bk-gate-done" hidden><b>You are in.</b><a class="pg-btn" href="' + esc(fileUrl) + '" target="_blank" rel="noopener">Download the PDF</a></p></div>';
      d.addEventListener('click', function (e) { if (e.target === d || (e.target.closest && e.target.closest('.bk-gate-x'))) close(); });
      root.appendChild(d); return d;
    }
    function close() { if (!panel) return; panel.hidden = true; document.documentElement.classList.remove('bk-gate-on'); if (back && back.focus) { try { back.focus(); } catch (_) {} } }
    function open(a) {
      var root = a.closest('#gbm-magazine-page'); fileUrl = a.getAttribute('href') || '';
      if (!panel || !panel.isConnected) panel = build(root);
      if (!panel) return false;
      var dl = panel.querySelector('.bk-gate-done a'); if (dl) dl.setAttribute('href', fileUrl);
      back = a; panel.hidden = false; document.documentElement.classList.add('bk-gate-on');
      var inp = panel.querySelector('input[type=email]'); if (inp) { try { inp.focus(); } catch (_) {} }
      return true;
    }
    document.addEventListener('click', function (e) {
      var a = pdfLink(e.target); if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (joinedNow()) return;
      if (open(a)) e.preventDefault();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && !panel.hidden) close(); });
    document.addEventListener('gbm:capture', function (e) {
      var d = e && e.detail; if (!d || d.source !== 'magazine-pdf' || d.outcome !== 'submitted' || !panel) return;
      var done = panel.querySelector('.bk-gate-done'); if (done) { done.hidden = false; var l = done.querySelector('a'); if (l && l.focus) { try { l.focus(); } catch (_) {} } }
    });
  })();

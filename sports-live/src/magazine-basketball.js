  /* ================= Gators Basketball season issue (Dec. 13, 2026). issue.edition === 'basketball'. =================
   * Same contract as the other layouts: the issue JSON holds every word and number, this file lays them out. Built only for the basketball edition
   * (build-magazine.mjs, MAG_VARIANT=basketball), on the Duke edition's shell: its ticker, masthead, cover block and dark skin, plus the pregame standards roster table.
   * Sections: cover, season record, every result, the writers' full columns, more columns (links), team leaders, schedule ahead, roster, promo cards, footer.
   * Photos are exact crops chosen here (Wix fill with a focal point), so no face is cut. This edition carries none of the ids and classes the Duke Game Center embed
   * mounts on (the Game Center cover ids); build-magazine.mjs refuses them here. */
  function bkFill(img, ratio, widths, main, sizes, eager) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, rw = ratio[0], rh = ratio[1], f = list(img.fp, 2).map(num);
    var at = f.length === 2 && f.every(function (n) { return n !== null && n >= 0 && n <= 1; }) ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    var top = Math.min(W, Math.round(H * rw / rh)), ws = widths.filter(function (x) { return x <= Math.max(top, widths[0]); }), m = Math.min(main, Math.max(top, widths[0]));
    var cutw = function (w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * rh / rw) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; };
    return '<span class="mz-frame" style="aspect-ratio:' + rw + '/' + rh + '"><img src="' + esc(cutw(m)) + '" srcset="' + esc(ws.map(function (w) { return cutw(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + esc(sizes) + '" alt="' + esc(text(img.alt, 200)) + '" width="' + widths[0] + '" height="' + Math.round(widths[0] * rh / rw) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></span>';
  }
  function bkWide(img, big) { return bkFill(img, [16, 9], [480, 800, 1200, 1600], big ? 1200 : 800, big ? '(max-width: 899px) 100vw, 780px' : '(max-width: 699px) 100vw, 50vw'); }
  function bkTall(img) { return bkFill(img, [4, 5], [320, 480, 640, 800], 640, '(max-width: 699px) 100vw, 33vw'); }
  function bkCr(img) { return img && text(img.credit, 160) ? '<small class="pg-cr">' + esc(text(img.credit, 160)) + '</small>' : ''; }
  function bkTop(D) {
    var I = obj(D.issue) || {}, chips = list((obj(D.cover) || {}).chips, 4).filter(Array.isArray), rec = chips[0] ? text(chips[0][1], 12) : '';
    return '<div class="pg-ticker"><span class="pg-live"><i aria-hidden="true"></i>' + esc(text(I.number, 60)) + '</span><span>' + esc(text(I.name, 60)) + '</span>' + (rec ? '<span class="pg-ticker-c">Florida ' + esc(rec) + '</span>' : '') + '</div>';
  }
  function bkCover(D) {
    var C = obj(D.cover); if (!C || !text(C.h1, 120)) return '';
    var pic = picture(C.image, { eager: true, main: 1000, w: 2000, h: 3000, sizes: '(max-width: 560px) 100vw, 520px' }), chips = list(C.chips, 4).filter(Array.isArray), a = text(C.ctaUrl, 40), b = text(C.cta2Url, 40);
    return '<section class="dk-cover bk-cover" id="bk-cover" aria-labelledby="bk-h1">' + (pic ? '<div class="dk-art">' + pic + '</div>' : '') +
      '<div class="dk-line"><div class="dk-lt"><span class="pg-kick">' + esc(text(C.kicker, 60)) + ' · ' + esc(text(C.date, 30)) + '</span><h1 id="bk-h1"><span class="dk-h1a">' + esc(text(C.line, 40)) + '</span><span class="dk-h1b"> ' + esc(text(C.h1, 60)) + '</span></h1><p class="dk-dek">' + esc(text(C.dek, 300)) + '</p>' +
      '<div class="dk-go">' + (/^#[a-z-]+$/.test(a) ? '<a class="pg-btn" href="' + esc(a) + '">' + esc(text(C.cta, 50)) + '</a>' : '') + (/^#[a-z-]+$/.test(b) ? '<a class="dk-b2" href="' + esc(b) + '">' + esc(text(C.cta2, 50)) + '</a>' : '') + '</div></div>' +
      (chips.length ? '<dl class="dk-cf">' + chips.map(function (r) { return '<div><dt>' + esc(text(r[0], 24)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div></section>';
  }
  function bkNav(D) {
    var L = [['bk-record', 'Season'], ['bk-results', 'Results'], ['bk-stories', 'Columns'], ['bk-leaders', 'Leaders'], ['bk-ahead', 'Schedule'], ['pg-team-rosters', 'Roster'], ['bk-promo', 'GatorBait']];
    return '<nav class="pg-jump dk-jump" aria-label="In this issue"><b>In this issue</b>' + L.map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function bkRecord(D) {
    var R = obj(D.record); if (!R) return '';
    var tiles = list(R.tiles, 8).filter(Array.isArray), lines = list(R.lines, 4).map(function (x) { return text(x, 240); }).filter(Boolean);
    return '<section class="bk-sec bk-record" id="bk-record" aria-labelledby="bk-record-t">' + pgHeadSec('bk-record', text(R.label, 40), text(R.note, 160)) + '<ul class="bk-tiles">' + tiles.map(function (t, i) {
      return '<li' + (i === 0 ? ' class="bk-big"' : '') + '><b>' + esc(text(t[0], 12)) + '</b><span>' + esc(text(t[1], 40)) + '</span></li>';
    }).join('') + '</ul>' + (lines.length ? '<ul class="bk-lines">' + lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + pgStdSrc(R.source) + '</section>';
  }
  function bkResults(D) {
    var R = obj(D.results), rows = R ? list(R.rows, 40).filter(Array.isArray) : []; if (!rows.length) return '';
    var ph = obj(R.photo) ? '<figure class="bk-fig">' + bkWide(R.photo, 1) + '<figcaption>' + esc(text(R.photo.alt, 200)) + ' <span>' + esc(text(R.photo.credit, 160)) + '</span></figcaption></figure>' : '';
    return '<section class="bk-sec bk-results" id="bk-results" aria-labelledby="bk-results-t">' + pgHeadSec('bk-results', text(R.label, 40), text(R.note, 160)) + ph + '<ol class="bk-res" aria-label="Florida results in date order">' + rows.map(function (r) {
      var w = text(r[3], 1) === 'W', box = pgReferenceUrl(r[9]), where = [text(r[7], 60), text(r[8], 40)].filter(Boolean).join(' · ');
      return '<li class="bk-r' + (w ? ' bk-w' : ' bk-l') + '"><span class="bk-d">' + esc(text(r[0], 12)) + '</span><b class="bk-o">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + '</b>' +
        '<span class="bk-s"><i>' + (w ? 'W' : 'L') + '</i><span class="sr-only">' + (w ? 'Win' : 'Loss') + '</span> ' + esc(text(r[4], 10)) + '</span>' +
        '<span class="bk-x">' + (text(r[5], 60) ? 'High scorer: ' + esc(text(r[5], 60)) : '') + (text(r[6], 20) ? ' · ' + esc(text(r[6], 20)) : '') + (where ? '<em>' + esc(where) + '</em>' : '') + (box ? ' <a href="' + esc(box) + '">Box score</a>' : '') + '</span></li>';
    }).join('') + '</ol>' + pgStdSrc(R.source) + '</section>';
  }
  function bkStories(D) {
    var X = obj(D.stories), items = X ? list(X.items, 8).map(obj).filter(function (s) { return s && text(s.title, 200) && text(s.html, 20000); }) : []; if (!items.length) return '';
    return '<section class="pg-excl bk-stories" id="bk-stories" aria-labelledby="bk-stories-t">' + pgHeadSec('bk-stories', text(X.label, 40), text(X.note, 160)) + items.map(function (s, i) {
      var id = 'bk-story-' + (i + 1), fig = bkWide(s.image, 1), u = safeUrl(s.url);
      var clean = String(s.html).replace(/<(?!\/?(?:p|a|strong|em|blockquote|h3)\b)[^>]*>/gi, '').replace(/<a\b(?![^>]*href="\/)[^>]*>/gi, '<a>');
      return '<article class="pg-lead pg-feature bk-story" id="' + id + '" aria-labelledby="' + id + '-h"><header><span class="pg-kick">' + esc(text(s.kicker, 80)) + '</span><h2 id="' + id + '-h">' + esc(text(s.title, 200)) + '</h2>' +
        (text(s.dek, 400) ? '<p class="pg-dek">' + esc(text(s.dek, 400)) + '</p>' : '') + '<p class="pg-by">By ' + esc(text(s.author, 60)) + (text(s.date, 40) ? ' · ' + esc(text(s.date, 40)) : '') + '</p></header>' +
        (fig ? '<figure class="pg-fig">' + fig + '<figcaption>' + esc(text(s.caption, 200)) + (s.image && text(s.image.credit, 160) ? ' <span>' + esc(text(s.image.credit, 160)) + '</span>' : '') + '</figcaption></figure>' : '') +
        (text(s.note, 200) ? '<p class="bk-note">' + esc(text(s.note, 200)) + '</p>' : '') + '<div class="pg-prose">' + clean + '</div>' + (u ? '<p class="bk-orig"><a class="pg-more" href="' + esc(u) + '">' + esc(text(s['continue'], 40) || 'Read the original article') + '</a></p>' : '') + '</article>';
    }).join('') + '</section>';
  }
  function bkMore(D) {
    var X = obj(D.more), items = X ? list(X.items, 16).map(obj).filter(function (m) { return m && safeUrl(m.url) && text(m.title, 200); }) : []; if (!items.length) return '';
    return '<section class="bk-sec bk-more" id="bk-more" aria-labelledby="bk-more-t">' + pgHeadSec('bk-more', text(X.label, 60), text(X.note, 160)) + '<ul class="bk-ml">' + items.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.url)) + '"><small>' + esc(text(m.author, 40)) + ' · ' + esc(text(m.date, 12)) + '</small><b>' + esc(text(m.title, 200)) + '</b><span>' + esc(text(m.excerpt, 420)) + '</span></a></li>';
    }).join('') + '</ul></section>';
  }
  function bkLeaders(D) {
    var L = obj(D.leaders), cards = L ? list(L.cards, 3).map(obj).filter(Boolean) : []; if (!cards.length) return '';
    var more = list(L.more, 4).filter(Array.isArray);
    return '<section class="bk-sec bk-leaders" id="bk-leaders" aria-labelledby="bk-leaders-t">' + pgHeadSec('bk-leaders', text(L.label, 40), text(L.note, 160)) + '<div class="bk-lg">' + cards.map(function (c) {
      return '<article class="bk-lc">' + bkTall(c.image) + '<div class="bk-lb"><span class="pg-kick">' + esc(text(c.k, 30)) + '</span><p class="bk-lv"><b>' + esc(text(c.value, 8)) + '</b><span>' + esc(text(c.unit, 20)) + '</span></p><h3>' + esc(text(c.name, 40)) + '</h3><p class="bk-lm">' + esc(text(c.meta, 80)) + '</p><p class="bk-ll">' + esc(text(c.line, 240)) + '</p>' +
        (text(c.note, 240) ? '<p class="bk-ln">' + esc(text(c.note, 240)) + '</p>' : '') + bkCr(c.image) + '</div></article>';
    }).join('') + '</div>' + (more.length ? '<ul class="bk-lm2">' + more.map(function (m) { return '<li><span>' + esc(text(m[0], 30)) + '</span><b>' + esc(text(m[1], 40)) + '</b><i>' + esc(text(m[2], 8)) + ' ' + esc(text(m[3], 20)) + '</i></li>'; }).join('') + '</ul>' : '') + pgStdSrc(L.source) + '</section>';
  }
  function bkAhead(D) {
    var A = obj(D.ahead), gs = A ? list(A.groups, 3).map(obj).filter(function (g) { return g && list(g.rows, 30).length; }) : []; if (!gs.length) return '';
    return '<section class="bk-sec bk-ahead" id="bk-ahead" aria-labelledby="bk-ahead-t">' + pgHeadSec('bk-ahead', text(A.label, 40), text(A.note, 160)) + gs.map(function (g) {
      return '<h3 class="bk-gh">' + esc(text(g.name, 40)) + '</h3><ol class="bk-al">' + list(g.rows, 30).filter(Array.isArray).map(function (r) {
        var where = [text(r[5], 80), text(r[7], 60)].filter(Boolean).join(' · ');
        return '<li><span class="bk-ad">' + esc(text(r[0], 20)) + '</span><b class="bk-ao">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + (where ? '<em>' + esc(where) + '</em>' : '') + '</b><span class="bk-at">' + esc(text(r[3], 30)) + '</span><span class="bk-av">' + esc(text(r[4], 30)) + '</span></li>';
      }).join('') + '</ol>';
    }).join('') + pgStdSrc(A.source) + '</section>';
  }
  function bkPromo(D) {
    var P = obj(D.promo), cards = P ? list(P.cards, 2).map(obj).filter(function (c) { return c && text(c.title, 80) && safeUrl(c.url); }) : []; if (!cards.length) return '';
    return '<section class="bk-sec bk-promo" id="bk-promo" aria-label="' + esc(text(P.label, 40) || 'From GatorBait') + '">' + cards.map(function (c) {
      return '<article class="bk-pc bk-pc-' + esc(text(c.id, 12).replace(/[^a-z]/g, '')) + '"><span class="pg-kick">' + esc(text(c.kicker, 40)) + '</span><h2>' + esc(text(c.title, 80)) + '</h2><p>' + esc(text(c.text, 240)) + '</p><a class="pg-btn" href="' + esc(safeUrl(c.url)) + '">' + esc(text(c.cta, 40)) + '</a>' + (text(c.fine, 120) ? '<small>' + esc(text(c.fine, 120)) + '</small>' : '') + '</article>';
    }).join('') + '</section>';
  }
  function renderBasketball(D) {
    return '<i id="pg-cover"></i><div class="pg-wrap dk bk">' + bkTop(D) + pgMast(D) + bkCover(D) + bkNav(D) + bkRecord(D) + bkResults(D) + bkStories(D) + bkMore(D) + bkLeaders(D) + bkAhead(D) + pgTeamRosters(D) + bkPromo(D) + pgFoot(D) + '</div>';
  }

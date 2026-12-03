  /* ================= National Signing Day edition (Dec. 2, 2026). issue.edition === 'signing'. =================
   * Same contract as the other layouts: the issue JSON holds every word, this file lays them out. Built only for the signing edition
   * (build-magazine.mjs, MAG_VARIANT=signing), on the Duke edition's shell: its ticker, masthead, story card (dkCard) and skin.
   * Every story is its post's real cover photo (no type plates): the photo's frame, dkFrame below, takes a crop focal point so no face is cut.
   * The lists and the count are data: issue.data is recruiting/recruits.json cut down at build time (the fallback), and the page reads the
   * same file the Recruiting tracker reads (GitHub Pages) once on load and at most every five minutes after, so a new signing shows with no repin.
   * "Signed" is said only of rows whose status is Signed in that file. Nothing above the two lists changes size when the data changes: the
   * count is swapped as text in fixed boxes. This edition carries none of the ids and classes the Duke Game Center embed mounts on (build-magazine.mjs refuses them here). */
  var SD_FEED = 'https://presidente49.github.io/gatorbait-media-redesign/recruiting/recruits.json';
  var SD_EVERY = 300000; /* five minutes: the Pages cache-bust key changes no faster, and the page never asks more often */
  var sdSeen = { at: 0, model: null }; /* the last answer from the feed, kept across a remount so a remount neither asks again nor steps back to the built-in list */
  var SD_BAN = /gator\s*country|gatorcountry/i;
  var SD_MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var SD_ST = { AL: 'Ala.', AK: 'Alaska', AZ: 'Ariz.', AR: 'Ark.', CA: 'Calif.', CO: 'Colo.', CT: 'Conn.', DE: 'Del.', DC: 'D.C.', FL: 'Fla.', GA: 'Ga.', HI: 'Hawaii', ID: 'Idaho', IL: 'Ill.', IN: 'Ind.', IA: 'Iowa', KS: 'Kan.', KY: 'Ky.', LA: 'La.', ME: 'Maine', MD: 'Md.', MA: 'Mass.', MI: 'Mich.', MN: 'Minn.', MS: 'Miss.', MO: 'Mo.', MT: 'Mont.', NE: 'Neb.', NV: 'Nev.', NH: 'N.H.', NJ: 'N.J.', NM: 'N.M.', NY: 'N.Y.', NC: 'N.C.', ND: 'N.D.', OH: 'Ohio', OK: 'Okla.', OR: 'Ore.', PA: 'Pa.', RI: 'R.I.', SC: 'S.C.', SD: 'S.D.', TN: 'Tenn.', TX: 'Texas', UT: 'Utah', VT: 'Vt.', VA: 'Va.', WA: 'Wash.', WV: 'W.Va.', WI: 'Wis.', WY: 'Wyo.' };
  /* The Recruiting tracker's position groups, so both pages count the class the same way. */
  var SD_GROUPS = [['Quarterback', ['QB']], ['Running back', ['RB']], ['Wide receiver', ['WR']], ['Tight end', ['TE']], ['Offensive line', ['OT', 'IOL', 'OL', 'OG', 'C']], ['Defensive line', ['DL', 'DT', 'DE']], ['Edge', ['Edge', 'EDGE']], ['Linebacker', ['LB', 'ILB', 'OLB']], ['Cornerback', ['CB']], ['Safety', ['S', 'DB']], ['Athlete', ['ATH']], ['Specialists', ['K', 'P', 'LS']]];
  function sdDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m && SD_MON[+m[2] - 1] ? SD_MON[+m[2] - 1] + ' ' + (+m[3]) : ''; }
  function sdTown(r) { var s = text(r.state, 4), c = text(r.city, 40); s = SD_ST[s] || s; return c ? c + (s ? ', ' + s : '') : s; }
  function sdRate(r) { return list(r.ratings, 8).map(obj).filter(function (a) { return a && a.service === '247Sports' && num(a.rating) !== null; })[0] || null; }
  /* The class as the page shows it: the year's Signed and Committed rows, best 247Sports rating first, then by name. Returns null for data that cannot be this file.
   * notes (issue.rankNotes) are dated class ranks the desk read elsewhere: one replaces the file's rank for the same service only when its date is later (a tie goes to the file). */
  function sdModel(raw, year, notes) {
    var R = obj(raw), M = R && obj(R.meta), rows = R ? list(R.recruits, 400).map(obj).filter(function (r) {
      return r && r.classYear === year && (r.status === 'Signed' || r.status === 'Committed') && text(r.name, 60) && !SD_BAN.test(text(r.name, 60) + ' ' + text(r.highSchool, 60));
    }) : [];
    if (!M || !rows.length) return null;
    rows = rows.map(function (r) { var a = sdRate(r); return { name: text(r.name, 60), pos: text(r.position, 6), school: text(r.highSchool, 60), town: sdTown(r), rating: a ? a.rating : null, read: a ? sdDate(a.readDate) : '', signed: r.status === 'Signed' }; });
    rows.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
    var ranks = list(M.classRanks, 8).map(obj).filter(function (x) { return x && num(x.rank) !== null && x.classYear === year && text(x.service, 40) && sdDate(x.readDate) && !SD_BAN.test(x.service) && (!x.secondhand || (obj(x.secondhand) && text(x.secondhand.by, 30) && sdDate(x.secondhand.date))); })
      .map(function (x) { return { service: text(x.service, 40), rank: x.rank, at: text(x.readDate, 10), line: x.secondhand ? 'Reported by ' + text(x.secondhand.by, 30) + ', ' + sdDate(x.secondhand.date) : 'Read ' + sdDate(x.readDate) }; });
    list(notes, 4).map(obj).forEach(function (x) {
      var s = x && text(x.service, 40), at = x && text(x.readDate, 10), line = x && text(x.line, 80), j = -1;
      if (!s || num(x.rank) === null || !sdDate(at) || !line || SD_BAN.test(s + line)) return;
      ranks.forEach(function (r, i) { if (r.service === s) j = i; });
      if (j < 0) ranks.push({ service: s, rank: x.rank, at: at, line: line }); else if (at > ranks[j].at) ranks[j] = { service: s, rank: x.rank, at: at, line: line };
    });
    var signed = rows.filter(function (r) { return r.signed; }), m = { asOf: text(M.asOf, 10), rows: rows, signed: signed, pending: rows.filter(function (r) { return !r.signed; }), ranks: ranks, n: signed.length, total: rows.length };
    var k = m.asOf + '|' + rows.map(function (r) { return (r.signed ? '+' : '-') + r.name + '/' + r.pos + '/' + r.school + '/' + r.town + '/' + r.rating + '/' + r.read; }).join('|') + '|' + ranks.map(function (x) { return x.service + x.rank + x.line; }).join('|'), h = 5381;
    for (var i = 0; i < k.length; i++) h = ((h << 5) + h + k.charCodeAt(i)) >>> 0;
    m.key = m.total + '-' + m.n + '-' + h.toString(36);
    return m;
  }
  function sdCountText(m) { return m.n + ' of ' + m.total + ' signed'; }
  function sdTop(D, m) {
    var I = obj(D.issue) || {};
    return '<div class="pg-ticker"><span class="pg-live"><i aria-hidden="true"></i>' + esc(text(I.number, 60)) + '</span><span>' + esc(text(I.name, 60)) + '</span><span class="pg-ticker-c sd-tc" data-sd="count">' + esc(sdCountText(m)) + '</span></div>';
  }
  /* Masthead: the wordmark (GATOR in brushed silver, BAIT in orange), and on the right the date and the week line. The edition name lives in the ticker and the cover kicker only. */
  function sdMast(D) {
    var I = obj(D.issue) || {};
    return '<header class="pg-mast sd-mast"><div class="sd-mw"><a class="sd-home" href="/">' + esc(text(I.tagline, 120) || 'GatorBait Media') + '</a><span class="pg-wm sd-wm" role="img" aria-label="GatorBait"><span class="sd-wg">Gator</span><em class="sd-wb">Bait</em></span><span class="pg-plate-mz">Magazine</span></div>' +
      '<p class="sd-mi"><b>' + esc(text(I.date, 60)) + '</b><span>' + esc(text(I.week, 120)) + '</span></p></header>';
  }
  function sdMeter(m) { var s = ''; for (var i = 0; i < m.total; i++) s += '<i' + (i < m.n ? ' class="sd-on"' : '') + '></i>'; return s; }
  function sdCover(D, m) {
    var C = obj(D.cover); if (!C || !text(C.h1, 120)) return '';
    var a = safeUrl(C.ctaUrl), b = safeUrl(C.cta2Url);
    return '<section class="sd-cover" id="sd-cover" aria-labelledby="sd-h1"><div class="sd-ct"><p class="sd-kick"><b>' + esc(text(C.kicker, 60)) + '</b><span>' + esc(text(C.date, 40)) + '</span></p><h1 id="sd-h1">' + esc(text(C.h1, 120)) + '</h1></div>' +
      '<div class="sd-count" role="group" aria-label="' + esc(text(C.countLabel, 60)) + '"><span class="sd-year" aria-hidden="true">' + esc(text(C.year, 4)) + '</span><p class="sd-cl">' + esc(text(C.countLabel, 60)) + '</p>' +
      '<p class="sd-big"><b data-sd="n">' + m.n + '</b><span>of <i data-sd="total">' + m.total + '</i><em>signed</em></span></p><div class="sd-meter" data-sd="meter" aria-hidden="true">' + sdMeter(m) + '</div>' +
      '<p class="sd-left"><span data-sd="left">' + m.pending.length + '</span> still to sign</p><p class="sd-csrc">' + esc(text(C.countSource, 160)) + '</p></div>' +
      '<div class="sd-cb"><p class="sd-dek">' + esc(text(C.dek, 240)) + '</p><div class="dk-go sd-go">' + (a ? '<a class="pg-btn" href="' + esc(a) + '">' + esc(text(C.cta, 50)) + '</a>' : '') + (b ? '<a class="dk-b2" href="' + esc(b) + '">' + esc(text(C.cta2, 50)) + '</a>' : '') + '</div></div></section>';
  }
  function sdRows(rows, none) {
    if (!rows.length) return '<p class="sd-none">' + esc(none) + '</p>';
    return '<div class="sd-tb" role="rowgroup" style="--r:' + Math.ceil(rows.length / 2) + '">' + rows.map(function (r) {
      return '<div class="sd-tr" role="row"><b class="sd-nm" role="cell">' + esc(r.name) + '</b><span class="sd-ps" role="cell">' + esc(r.pos) + '</span><span class="sd-hs" role="cell">' + esc(r.school) + '</span><span class="sd-tw" role="cell">' + esc(r.town) + '</span>' +
        '<span class="sd-rt" role="cell">' + (r.rating !== null ? '<b>' + esc(r.rating) + '</b><small><i>247Sports </i>read ' + esc(r.read) + '</small>' : '<small>Not rated</small>') + '</span></div>';
    }).join('') + '</div>';
  }
  function sdTable(D, m, which) {
    var T = obj(D.tables) || {}, X = obj(T[which]) || {}, rows = which === 'signed' ? m.signed : m.pending, cols = list(T.cols, 5), id = 'sd-' + which;
    return '<section class="sd-list sd-sheet sd-' + which + '" id="' + id + '" aria-labelledby="' + id + '-t">' + pgHeadSec(id, text(X.label, 40), text(X.note, 200)) +
      '<div class="sd-t" role="table" aria-labelledby="' + id + '-t"><div class="sd-th" role="rowgroup"><div class="sd-tr" role="row">' + cols.map(function (c) { return '<span role="columnheader">' + esc(text(c, 30)) + '</span>'; }).join('') + '</div><div class="sd-tr sd-tr2" aria-hidden="true">' + cols.map(function (c) { return '<span>' + esc(text(c, 30)) + '</span>'; }).join('') + '</div></div>' +
      '<div data-sd="' + which + '">' + sdRows(rows, text(X.none, 120)) + '</div></div>' + (which === 'pending' ? pgSrc(T.source) : '') + '</section>';
  }
  function sdGroups(m) {
    return SD_GROUPS.map(function (g) {
      var rs = m.rows.filter(function (r) { return g[1].indexOf(r.pos) >= 0; }), s = rs.filter(function (r) { return r.signed; }).length;
      return rs.length ? '<li><b>' + rs.length + '</b> <span>' + esc(g[0]) + '</span> <small>' + s + ' signed</small></li>' : '';
    }).join('');
  }
  function sdRanks(m) { return m.ranks.map(function (x) { return '<li><b><small>No.</small> ' + esc(x.rank) + '</b> <span>' + esc(x.service) + '</span> <small>' + esc(x.line) + '</small></li>'; }).join(''); }
  function sdSnap(D, m) {
    var S = obj(D.snapshot) || {};
    return '<section class="sd-snap sd-sheet" id="sd-snap" aria-labelledby="sd-snap-t">' + pgHeadSec('sd-snap', text(S.label, 40), text(S.note, 200)) + '<h3>' + esc(text(S.groups, 60)) + '</h3><ul class="sd-tiles" data-sd="groups">' + sdGroups(m) + '</ul>' +
      '<h3>' + esc(text(S.ranks, 60)) + '</h3><ul class="sd-tiles sd-ranks" data-sd="ranks">' + sdRanks(m) + '</ul>' + pgSrc(S.source) + '</section>';
  }
  /* A story's photo is an exact 16:9 box, filled edge to edge. Wix cuts the 16:9 itself (fill), so the crop is chosen here and not left to CSS: image.fp = [x, y] (0 to 1) is the
   * focal point the cut keeps in frame, picked by looking at the photo so that no face is cut; without one the cut is centred. Wix reads al_ only as c, t, b, l, r, tl, tr, bl or br
   * (any other letter, such as n or s, is ignored and the cut is centred), so alignment letters are not used. */
  function dkFrame(img, big) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, top = Math.min(W, Math.round(H * 16 / 9)), f = list(img.fp, 2).map(num);
    var at = f.length === 2 && f.every(function (n) { return n !== null && n >= 0 && n <= 1; }) ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    var ws = [480, 800, 1200, 1600].filter(function (x) { return x <= Math.max(top, 480); }), mid = big ? 1200 : 800, main = Math.min(mid, Math.max(top, 480));
    var cutw = function (w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * 9 / 16) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; };
    return '<span class="mz-frame" style="aspect-ratio:16/9"><img src="' + esc(cutw(main)) + '" srcset="' + esc(ws.map(function (w) { return cutw(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + (big ? '(max-width: 999px) 100vw, 55vw' : '(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 33vw') + '" alt="' + esc(text(img.alt, 200)) + '" width="1600" height="900" loading="lazy" decoding="async"></span>';
  }
  function sdCards(X, id, at) {
    X = obj(X); var items = X ? list(X.items, 6).map(obj).filter(Boolean) : []; if (!items.length) return '';
    return '<section class="pg-cards dk-cards sd-cards sd-sheet sd-n' + items.length + '" id="' + id + '" aria-labelledby="' + id + '-t">' + pgHeadSec(id, text(X.label, 40)) + '<div class="pg-cgrid">' + items.map(function (c, i) { return dkCard(c, 0).replace(/^<a /, '<a id="sd-s' + (at + i) + '" '); }).join('') + '</div></section>';
  }
  function sdLead(D) {
    var L = obj(D.lead); if (!L) return '';
    return '<section class="dk-leadsec sd-stories sd-sheet" id="sd-stories" aria-labelledby="sd-stories-t">' + pgHeadSec('sd-stories', text(L.label, 40)) + dkCard(L, 1) + '</section>';
  }
  /* Departments: the closing band. Each item a small kicker, a bold headline (a link when it has a site URL) and one line. */
  function sdNext(D) {
    var N = obj(D.next), items = N ? list(N.items, 4).map(obj).filter(function (x) { return x && text(x.v, 300); }) : []; if (!items.length) return '';
    return '<section class="sd-next sd-sheet" id="sd-next" aria-labelledby="sd-next-t">' + pgHeadSec('sd-next', text(N.label, 40)) + '<ul>' + items.map(function (x) { var u = x.url ? pgReferenceUrl(x.url) : '';
      return '<li>' + (text(x.kick, 30) ? '<i>' + esc(text(x.kick, 30)) + '</i>' : '') + '<b>' + (u ? '<a href="' + esc(u) + '">' + esc(text(x.k, 30)) + '</a>' : esc(text(x.k, 30))) + '</b><p>' + esc(text(x.v, 300)) + '</p></li>'; }).join('') + '</ul>' + pgSrc(N.source) + '</section>';
  }
  /* The right page of the spread: every story in the issue, numbered, each a jump to its card below (the card keeps the one link to the post). */
  function sdStories(D) { return [obj(D.lead)].concat(list((obj(D.cards) || {}).items, 6), list((obj(D.more) || {}).items, 6)).map(obj).filter(function (c) { return c && safeUrl(c.url) && text(c.title, 200); }); }
  function sdIndex(D) {
    var X = obj(D.index) || {}, all = sdStories(D); if (!all.length) return '';
    return '<nav class="sd-idx" id="sd-idx" aria-labelledby="sd-idx-t"><div class="pg-sh sd-ih"><h2 id="sd-idx-t">' + esc(text(X.label, 40) || 'In this issue') + '</h2>' + (text(X.note, 80) ? '<p>' + esc(text(X.note, 80)) + '</p>' : '') + '</div><ol>' +
      all.map(function (c, i) { return '<li><a href="#' + (i ? 'sd-s' + i : 'dk-lead') + '"><b>' + (i < 9 ? '0' : '') + (i + 1) + '</b><span>' + esc(text(c.title, 200)) + '</span><small>' + esc(text(c.kicker, 80)) + '</small></a></li>'; }).join('') + '</ol></nav>';
  }
  function sdYear(D) { return num((obj(D.feed) || {}).year) || 2027; }
  function renderSigning(D) {
    var m = sdModel(D.data, sdYear(D), D.rankNotes); if (!m) throw new Error('signing edition: no class data');
    if (sdSeen.model && sdSeen.model.asOf >= m.asOf) m = sdSeen.model;
    return '<i id="pg-cover"></i><div class="pg-wrap dk sd" data-sd-key="' + esc(m.key) + '">' + sdTop(D, m) + sdMast(D) + '<div class="sd-spread">' + sdCover(D, m) + sdIndex(D) + '</div>' + sdTable(D, m, 'signed') + sdTable(D, m, 'pending') + sdSnap(D, m) + sdLead(D) + sdCards(D.cards, 'sd-more1', 1) + sdCards(D.more, 'sd-more2', 1 + list((obj(D.cards) || {}).items, 6).map(obj).filter(Boolean).length) + sdNext(D) + pgFoot(D) + '</div>';
  }
  /* Put fresher data on the page. Text nodes and list bodies only: no box above the lists is rebuilt, and nothing is touched when the data is the same. */
  function sdApply(root, D, m) {
    var wrap = root.querySelector('.sd'); if (!wrap || wrap.getAttribute('data-sd-key') === m.key) return false;
    function each(k, fn) { root.querySelectorAll('[data-sd="' + k + '"]').forEach(fn); }
    function put(k, v) { each(k, function (el) { if (el.textContent !== String(v)) el.textContent = v; }); }
    function html(k, v) { each(k, function (el) { if (el.innerHTML !== v) el.innerHTML = v; }); }
    var T = obj(D.tables) || {};
    put('count', sdCountText(m)); put('n', m.n); put('total', m.total); put('left', m.pending.length);
    html('meter', sdMeter(m)); html('signed', sdRows(m.signed, text((obj(T.signed) || {}).none, 120))); html('pending', sdRows(m.pending, text((obj(T.pending) || {}).none, 120)));
    html('groups', sdGroups(m)); html('ranks', sdRanks(m));
    wrap.setAttribute('data-sd-key', m.key); root.setAttribute('data-sd-live', m.asOf);
    return true;
  }
  function sdStart(root) {
    if (root.__sd || typeof fetch !== 'function') return;
    var D = issue(), F = obj(D.feed) || {}, base = sdModel(D.data, sdYear(D), D.rankNotes), S = root.__sd = { busy: false, timer: 0 };
    if (!base || F.live === false) return;
    function stop() { clearInterval(S.timer); document.removeEventListener('visibilitychange', S.vis); }
    function cycle() {
      if (!root.isConnected) { stop(); return; }
      if (document.hidden || S.busy || Date.now() - sdSeen.at < SD_EVERY - 5000) return;
      S.busy = true; sdSeen.at = Date.now();
      var p = window.__GBM_SIGNING_FEED__ || fetch((text(F.url, 200) || SD_FEED) + '?b=' + Math.floor(Date.now() / SD_EVERY), { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; });
      window.__GBM_SIGNING_FEED__ = null;
      Promise.resolve(p).then(function (raw) {
        var m = sdModel(raw, sdYear(D), D.rankNotes);
        /* Pages can trail the bundle by a deploy: data older than the built-in list is ignored. */
        if (m && m.asOf >= base.asOf) { sdSeen.model = m; if (root.isConnected) sdApply(root, D, m); }
        if (!root.hasAttribute('data-sd-live')) root.setAttribute('data-sd-live', m && m.asOf >= base.asOf ? m.asOf : 'baked');
      }).catch(function () { if (!root.hasAttribute('data-sd-live')) root.setAttribute('data-sd-live', 'baked'); }).then(function () { S.busy = false; });
    }
    S.vis = function () { if (!document.hidden) cycle(); };
    document.addEventListener('visibilitychange', S.vis);
    S.timer = setInterval(cycle, SD_EVERY);
    cycle();
  }

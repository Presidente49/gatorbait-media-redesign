/* GatorBait Florida game page module. Source: sports-live/src/game.js. BUILT by tools/games/build-games.mjs into sports-live/game-widget.js.
   Data: sports-live/game-data/index.json and sports-live/game-data/<sport>/<espn game id>.json (tools/games/refresh-games.mjs, from ESPN's JSON summary API).
   One page serves every game: /florida-game?g=<espn game id>. Owner order Dec. 17, 2026: no link leaves GatorBait. Links here go only to our own /post/ stories,
   /florida-game pages and /pricing-plans. ESPN is credited as plain text. */
(function () {
  'use strict';
  var MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var DOW = { Sun: 'Sun.', Mon: 'Mon.', Tue: 'Tue.', Wed: 'Wed.', Thu: 'Thu.', Fri: 'Fri.', Sat: 'Sat.' };
  var SPORTS = { football: 'Football', 'mens-basketball': 'Men\u2019s basketball', 'womens-basketball': 'Women\u2019s basketball' };
  var KICK = { football: 'Gator football', 'mens-basketball': 'Gator men\u2019s basketball', 'womens-basketball': 'Gator women\u2019s basketball' };
  var PROMO_END = Date.UTC(2027, 0, 1, 4, 59, 59);

  function et(iso) {
    var d = new Date(iso), p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'numeric', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return { dow: DOW[p.weekday] || p.weekday, mon: +p.month, day: +p.day, year: +p.year, h: +p.hour % 24, m: +p.minute };
  }
  function apDate(iso) { var t = et(iso); return MON[t.mon - 1] + ' ' + t.day; }
  function longDate(iso) { var t = et(iso); return t.dow + ' ' + MON[t.mon - 1] + ' ' + t.day + ', ' + t.year; }
  function apTime(iso) {
    var t = et(iso); if (t.h === 12 && t.m === 0) return 'noon ET'; if (t.h === 0 && t.m === 0) return 'midnight ET';
    var h = t.h % 12 || 12, suf = t.h >= 12 ? 'p.m.' : 'a.m.';
    return h + (t.m ? ':' + (t.m < 10 ? '0' : '') + t.m : '') + ' ' + suf + ' ET';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safePost(u) { return /^\/post\/[a-z0-9-]+$/.test(u || '') ? u : ''; }
  function safeId(s) { return /^[0-9]{6,12}$/.test(s || '') ? s : ''; }
  function num(v) { var n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : NaN; }
  function ord(i) { return ['1st', '2nd', '3rd', '4th'][i] || (i + 1) + 'th'; }
  function rk(t) { return t.rk ? 'No. ' + t.rk + ' ' : ''; }
  function comma(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function col(labels, name) { return labels.indexOf(name); }
  function headline(g) {
    if (g.st === 'pre') return 'Florida ' + (g.loc === 'A' ? 'at' : 'vs.') + ' ' + g.op.nm;
    var fw = g.fl.s > g.op.s, a = fw ? g.fl : g.op, b = fw ? g.op : g.fl;
    return a.nm + ' ' + a.s + ', ' + b.nm + ' ' + b.s;
  }
  function statusLine(g) {
    var bits = [];
    if (g.st === 'post') bits.push('Final' + (g.tag ? '/' + g.tag : '')); else if (g.st === 'in') bits.push('In progress'); else bits.push((g.sp === 'football' ? 'Kickoff ' : 'Tip-off ') + apTime(g.d));
    bits.push(longDate(g.d)); return bits;
  }
  var T = { esc: esc, apDate: apDate, apTime: apTime, safePost: safePost, safeId: safeId, headline: headline, num: num, comma: comma };
  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = T; return; }
  if (window.__GBM_GAME__ && window.__GBM_GAME__.ready) { window.__GBM_GAME__.sync(); return; }

  var CSS = '__CSS__';
  var CFG = window.__GBM_GAME_CFG__ || {};
  var state = { id: '', sport: '', idx: null, data: {}, team: 'fl', list: '' };
  var API = window.__GBM_GAME__ = window.__GBM_GAME__ || { ready: false };

  function params() {
    var q = new URLSearchParams(location.search || ''), h = String(location.hash || '').replace(/^#\/?/, '');
    var hp = new URLSearchParams(h.indexOf('=') > -1 ? h : 'g=' + h);
    return { g: safeId(q.get(CFG.previewParam || 'gbmgame') || q.get('g') || hp.get('g') || ''), preview: !!q.get(CFG.previewParam || 'gbmgame') };
  }
  function onRoute() {
    var p = (location.pathname || '').replace(/\/+$/, '') || '/', r = CFG.route || '/florida-game'; var pr = params();
    return window.__GBM_GAME_FORCE__ != null || p === r || (pr.preview);
  }
  function hrefFor(id) {
    var pr = params(); if (pr.preview) { var q = new URLSearchParams(location.search); q.set(CFG.previewParam || 'gbmgame', id); return location.pathname + '?' + q.toString(); }
    return (CFG.route || '/florida-game') + '?g=' + id;
  }
  function styles() { if (document.getElementById('gbm-game-css')) return; var s = document.createElement('style'); s.id = 'gbm-game-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fonts() { if (document.getElementById('gbm-game-fonts')) return; var l = document.createElement('link'); l.id = 'gbm-game-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&display=swap'; document.head.appendChild(l); }

  function fetchJson(path, sri) {
    var hosts = CFG.hosts || [''], i = 0;
    return new Promise(function (ok, bad) {
      (function next() {
        if (i >= hosts.length) { bad(new Error('data')); return; }
        var url = (CFG.base != null ? CFG.base : hosts[i++] + (CFG.sha || '') + '/') + path; if (CFG.base != null) i = hosts.length;
        var o = { credentials: 'omit' }; if (sri) { o.integrity = sri; o.mode = 'cors'; }
        fetch(url, o).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { if (!j || !j.v) throw new Error('shape'); ok(j); }).catch(next);
      })();
    });
  }
  function loadIndex() { if (state.idx) return Promise.resolve(state.idx); return fetchJson('sports-live/game-data/index.json', (CFG.int || {}).index).then(function (j) { state.idx = j; return j; }); }
  function loadGame(id) {
    if (state.data[id]) return Promise.resolve(state.data[id]);
    return loadIndex().then(function (ix) {
      var row = null; ix.games.forEach(function (r) { if (r.id === id) row = r; }); if (!row) throw new Error('unknown');
      return fetchJson('sports-live/game-data/' + row.sp + '/' + id + '.json', row.int).then(function (j) { state.data[id] = j; return j; });
    });
  }

  /* ---------- pieces ---------- */
  function promo(now) {
    if (now > PROMO_END) return '';
    return '<div class="g-promo"><span>All Access Annual is $49 with code <b>MEMBER49</b> at GatorBaitMedia.com through Dec. 31.</span> <a href="/pricing-plans">Get All Access</a></div>';
  }
  function teamName(t) { return esc(rk(t) + t.nm); }
  function lineScore(g) {
    var n = Math.max(g.fl.ls.length, g.op.ls.length); if (!n) return '';
    var order = g.loc === 'H' ? [g.op, g.fl] : [g.fl, g.op];
    var h = '<table class="g-line"><caption class="g-sr">Score by ' + (g.sp === 'mens-basketball' ? 'half' : 'period') + '</caption><thead><tr><th scope="col" class="g-tn"><span class="g-sr">Team</span></th>';
    for (var i = 0; i < n; i++) h += '<th scope="col">' + esc(g.pl[i] || '') + '</th>';
    h += '<th scope="col" class="g-t">T</th></tr></thead><tbody>';
    order.forEach(function (t) {
      h += '<tr class="' + (t.w ? 'g-w' : '') + (t === g.fl ? ' g-fl' : '') + '"><th scope="row" class="g-tn"><b>' + teamName(t) + '</b><small>' + esc(t.rec || '') + '</small></th>';
      for (var j = 0; j < n; j++) h += '<td>' + esc(t.ls[j] != null ? t.ls[j] : '') + '</td>';
      h += '<td class="g-t">' + esc(t.s) + '</td></tr>';
    });
    return h + '</tbody></table>';
  }
  function facts(g) {
    var rows = [['Date', longDate(g.d) + (g.st === 'pre' ? ', ' + apTime(g.d) : '')]]; if (g.site) rows.push(['Venue', g.site]); if (g.att) rows.push(['Attendance', comma(g.att)]); if (g.tv) rows.push(['TV', g.tv]);
    if (g.note) rows.push(['Event', g.note]); if (g.conf) rows.push(['Game type', 'SEC game']);
    return '<dl class="g-facts">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function recapBtn(g) {
    var u = safePost(g.recap); if (!u) return '';
    return '<a class="g-recap" href="' + u + '">Read the GatorBait recap<span aria-hidden="true"> \u203a</span></a>';
  }
  function leaderRow(label, rows, labels, pick, fmt) {
    var best = null, bv = -1; rows.forEach(function (r) { var v = num(pick(r)); if (isFinite(v) && v > bv) { bv = v; best = r; } });
    if (!best || bv <= 0) return '<span class="g-none">\u2014</span>';
    return '<b>' + esc(best[0]) + '</b> <span>' + esc(fmt(best)) + '</span>';
  }
  function leaders(g) {
    var items = [];
    if (g.sp === 'football') {
      var gr = {}; (g.grp || []).forEach(function (x) { gr[x.k] = x; });
      var spec = [['passing', 'Passing', 'YDS', function (r, l) { return r[2 + col(l, 'C/ATT')] + ', ' + r[2 + col(l, 'YDS')] + ' yds, ' + r[2 + col(l, 'TD')] + ' TD'; }],
        ['rushing', 'Rushing', 'YDS', function (r, l) { return r[2 + col(l, 'CAR')] + ' for ' + r[2 + col(l, 'YDS')] + ' yds, ' + r[2 + col(l, 'TD')] + ' TD'; }],
        ['receiving', 'Receiving', 'YDS', function (r, l) { return r[2 + col(l, 'REC')] + ' for ' + r[2 + col(l, 'YDS')] + ' yds, ' + r[2 + col(l, 'TD')] + ' TD'; }],
        ['defensive', 'Tackles', 'TOT', function (r, l) { return r[2 + col(l, 'TOT')] + ' tackles, ' + r[2 + col(l, 'SACKS')] + ' sacks'; }]];
      spec.forEach(function (s) {
        var G = gr[s[0]]; if (!G) return; var ci = 2 + col(G.l, s[2]);
        items.push([s[1], leaderRow(s[1], G.fl.filter(function (r) { return r[0] !== 'Team'; }), G.l, function (r) { return r[ci]; }, function (r) { return s[3](r, G.l); }), leaderRow(s[1], G.op.filter(function (r) { return r[0] !== 'Team'; }), G.l, function (r) { return r[ci]; }, function (r) { return s[3](r, G.l); })]);
      });
    } else if (g.box) {
      var L = g.box.l, ip = col(L, 'PTS'), ir = col(L, 'REB'), ia = col(L, 'AST'), play = function (rows) { return rows.filter(function (r) { return r[4].length; }); };
      [['Points', ip, function (r) { return r[4][ip] + ' pts, ' + r[4][ir] + ' reb'; }], ['Rebounds', ir, function (r) { return r[4][ir] + ' reb, ' + r[4][ip] + ' pts'; }], ['Assists', ia, function (r) { return r[4][ia] + ' ast, ' + r[4][ip] + ' pts'; }]].forEach(function (s) {
        items.push([s[0], leaderRow(s[0], play(g.box.fl), L, function (r) { return r[4][s[1]]; }, s[2]), leaderRow(s[0], play(g.box.op), L, function (r) { return r[4][s[1]]; }, s[2])]);
      });
    }
    if (!items.length) return '';
    var h = '<section class="g-sec" aria-labelledby="g-h-lead"><h2 id="g-h-lead">Leaders</h2><div class="g-lead"><div class="g-lh"><span></span><b>Florida</b><b>' + esc(g.op.nm) + '</b></div>';
    items.forEach(function (it) { h += '<div class="g-lr"><span class="g-lk">' + esc(it[0]) + '</span><div>' + it[1] + '</div><div>' + it[2] + '</div></div>'; });
    return h + '</div></section>';
  }
  function scoring(g) {
    if (!g.sc || !g.sc.length) return '';
    var h = '<section class="g-sec" aria-labelledby="g-h-sc"><h2 id="g-h-sc">Scoring summary</h2><ol class="g-sc">', last = 0, nreg = g.pl.filter(function (x) { return !/OT/.test(x); }).length || 4;
    g.sc.forEach(function (p) {
      if (p.p !== last) { last = p.p; h += '<li class="g-sp" aria-hidden="true">' + (p.p > nreg ? (p.p - nreg > 1 ? p.p - nreg : '') + 'OT' : ord(p.p - 1) + ' quarter') + '</li>'; }
      var mine = p.t === g.fl.ab;
      h += '<li class="g-srow' + (mine ? ' g-mine' : '') + '"><span class="g-ck">' + esc(p.c) + '</span><span class="g-tm">' + esc(p.t) + '</span><span class="g-tx"><b>' + esc(p.ty) + '</b> ' + esc(p.x) + '</span><span class="g-sco">' + esc(g.fl.ab) + ' ' + esc(p.f) + ', ' + esc(g.op.ab) + ' ' + esc(p.o) + '</span></li>';
    });
    return h + '</ol></section>';
  }
  function teamStats(g) {
    if (!g.ts || !g.ts.length) return '';
    var h = '<section class="g-sec" aria-labelledby="g-h-ts"><h2 id="g-h-ts">Team stats</h2><div class="g-ts"><div class="g-th"><span></span><b>Florida</b><b>' + esc(g.op.nm) + '</b></div>';
    g.ts.forEach(function (r) {
      var a = num(r[1]), b = num(r[2]), bar = '';
      if (isFinite(a) && isFinite(b) && a + b > 0 && !/[-:\/]/.test(r[1].replace(/^-/, '') + r[2].replace(/^-/, ''))) { var pa = Math.round(a / (a + b) * 100); bar = '<span class="g-bar" aria-hidden="true"><i style="width:' + pa + '%"></i></span>'; }
      h += '<div class="g-tr"><span class="g-tk">' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b><b>' + esc(r[2]) + '</b>' + bar + '</div>';
    });
    return h + '</div></section>';
  }
  function tbl(title, labels, rows, tot, withPos, boldCol) {
    var h = '<div class="g-pt">' + (title ? '<h3>' + esc(title) + '</h3>' : '') + '<div class="g-scroll" role="region" tabindex="0" aria-label="' + esc(title || 'Box score') + ' table, scrolls sideways"><table class="g-tbl"><thead><tr><th scope="col" class="g-pn">Player</th>';
    labels.forEach(function (l) { h += '<th scope="col">' + esc(l) + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) { if (r.sep) { h += '<tr class="g-sepr"><th colspan="' + (labels.length + 1) + '" scope="colgroup">' + esc(r.sep) + '</th></tr>'; return; } var nm = r.n === 'Team' && !r.j ? 'Team plays' : r.n; h += '<tr><th scope="row" class="g-pn"><b>' + esc(nm) + '</b>' + (r.j ? '<small>#' + esc(r.j) + (r.p ? ' ' + esc(r.p) : '') + '</small>' : (r.p ? '<small>' + esc(r.p) + '</small>' : '')) + '</th>' + r.s.map(function (v, i) { return '<td' + (i === boldCol ? ' class="g-bd"' : '') + '>' + esc(v) + '</td>'; }).join('') + '</tr>'; });
    if (tot && tot.length) h += '<tr class="g-tot"><th scope="row" class="g-pn"><b>Totals</b></th>' + labels.map(function (l, i) { return '<td' + (i === boldCol ? ' class="g-bd"' : '') + '>' + esc(tot[i] != null ? tot[i] : '') + '</td>'; }).join('') + '</tr>';
    return h + '</tbody></table></div></div>';
  }
  function players(g) {
    var side = state.team === 'op' ? 'op' : 'fl', name = side === 'fl' ? 'Florida' : g.op.nm;
    var sw = '<div class="g-sw" role="tablist" aria-label="Choose a team">' + [['fl', 'Florida'], ['op', g.op.nm]].map(function (x) { return '<button type="button" role="tab" data-team="' + x[0] + '" aria-selected="' + (side === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    var body = '';
    if (g.sp === 'football') {
      (g.grp || []).forEach(function (G) {
        var rows = G[side].map(function (r) { return { n: r[0], j: r[1], p: '', s: r.slice(2) }; }); if (!rows.length) return;
        var bold = G.k === 'defensive' ? 0 : col(G.l, 'YDS');
        body += tbl(G.t, G.l, rows, G[side === 'fl' ? 'ft' : 'ot'], false, bold);
      });
    } else if (g.box) {
      var B = g.box, R = B[side], pi = col(B.l, 'PTS');
      var played = R.filter(function (r) { return r[4].length; }), dnp = R.filter(function (r) { return !r[4].length; });
      var st = played.filter(function (r) { return r[3]; }), be = played.filter(function (r) { return !r[3]; });
      var map = function (r) { return { n: r[0], j: r[1], p: r[2], s: r[4] }; };
      body += tbl('', B.l, [{ sep: 'Starters' }].concat(st.map(map), be.length ? [{ sep: 'Bench' }] : [], be.map(map)), B[side === 'fl' ? 'ft' : 'ot'], true, pi);
      if (dnp.length) body += '<p class="g-dnp"><b>Did not play:</b> ' + dnp.map(function (r) { return esc(r[0]); }).join(', ') + '.</p>';
    }
    return '<section class="g-sec" aria-labelledby="g-h-pl"><h2 id="g-h-pl">' + (g.sp === 'football' ? 'Player stats' : 'Box score') + '</h2>' + sw + '<div class="g-pbody" aria-live="polite" aria-label="' + esc(name) + ' player stats">' + body + '</div></section>';
  }
  function moreGames(g) {
    var ix = state.idx; if (!ix) return '';
    var sports = {}; ix.games.forEach(function (r) { sports[r.sp] = 1; });
    var sp = state.list || g.sp, tabs = '';
    var keys = Object.keys(SPORTS).filter(function (k) { return sports[k]; });
    if (keys.length > 1) tabs = '<div class="g-sw g-sw3" role="tablist" aria-label="Choose a team">' + keys.map(function (k) { return '<button type="button" role="tab" data-list="' + k + '" aria-selected="' + (sp === k) + '">' + esc(SPORTS[k]) + '</button>'; }).join('') + '</div>';
    var rows = ix.games.filter(function (r) { return r.sp === sp; }).sort(function (a, b) { return a.d.localeCompare(b.d); });
    var h = '<section class="g-sec g-more" aria-labelledby="g-h-more"><h2 id="g-h-more">More Florida game pages</h2>' + tabs + '<ol class="g-gl">';
    rows.forEach(function (r) {
      var res = r.st === 'pre' ? '<span class="g-up">' + esc(apDate(r.d)) + '</span>' : '<span class="g-wl g-' + r.wl + '">' + r.wl + '</span><span class="g-gs">' + r.fs + '-' + r.os + (r.tag ? ' <i>' + esc(r.tag) + '</i>' : '') + '</span>';
      h += '<li><a href="' + hrefFor(r.id) + '" data-gid="' + r.id + '"' + (r.id === g.id ? ' aria-current="page"' : '') + '><span class="g-gd">' + esc(apDate(r.d)) + '</span><span class="g-go">' + (r.loc === 'A' ? 'at' : 'vs.') + ' ' + (r.rk ? 'No. ' + r.rk + ' ' : '') + esc(r.opp) + '</span><span class="g-gr">' + res + '</span></a></li>';
    });
    return h + '</ol></section>';
  }
  function ld(g) {
    var e = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: 'Florida Gators ' + (g.loc === 'A' ? 'at' : 'vs.') + ' ' + g.op.full, startDate: g.d, sport: SPORTS[g.sp],
      homeTeam: { '@type': 'SportsTeam', name: g.loc === 'A' ? g.op.full : 'Florida Gators' }, awayTeam: { '@type': 'SportsTeam', name: g.loc === 'A' ? 'Florida Gators' : g.op.full } };
    if (g.site) e.location = { '@type': 'Place', name: g.site };
    return '<script type="application/ld+json">' + JSON.stringify(e).replace(/</g, '\\u003c') + '</script>';
  }
  function source(g) {
    var u = new Date(g.asOf), when = isNaN(u) ? '' : apDate(g.asOf) + ', ' + u.getUTCFullYear();
    return '<p class="g-src">' + (g.st === 'pre' ? 'Schedule and TV' : 'Box score') + ': ESPN' + (when ? ', updated ' + esc(when) : '') + '. Times are Eastern. Stats are ESPN\u2019s box score as posted; the school\u2019s own final stats can differ slightly.</p>';
  }

  function gameHtml(g) {
    var now = Date.now(), sb = statusLine(g);
    var hero = '<div class="g-hero"><div class="g-kick">' + esc(KICK[g.sp] || 'Gator sports') + (g.note ? ' \u00b7 ' + esc(g.note) : '') + '</div><h1>' + esc(headline(g)) + '</h1><p class="g-sub">' + sb.map(esc).join(' \u00b7 ') + '</p>' + promo(now) + '</div>';
    var body;
    if (g.st === 'pre') {
      body = '<section class="g-sec g-pre" aria-labelledby="g-h-pre"><h2 id="g-h-pre">Game preview</h2><p class="g-big">' + esc(rk(g.fl) + 'Florida') + (g.fl.rec ? ' (' + esc(g.fl.rec) + ')' : '') + ' ' + (g.loc === 'A' ? 'at' : 'vs.') + ' ' + esc(rk(g.op) + g.op.nm) + (g.op.rec ? ' (' + esc(g.op.rec) + ')' : '') + '</p>' + facts(g) + '<p class="g-note">The box score, scoring summary and player stats post on this page after the game.</p>' + recapBtn(g) + '</section>';
    } else {
      body = '<section class="g-sec g-score" aria-label="Final score">' + lineScore(g) + facts(g) + recapBtn(g) + (g.st === 'in' ? '<p class="g-note">This box score is a snapshot taken while the game was in progress.</p>' : '') + '</section>' + leaders(g) + scoring(g) + teamStats(g) + players(g);
    }
    return '<div class="g-wrap">' + hero + body + moreGames(g) + source(g) + '</div>' + ld(g);
  }
  function landing() {
    var ix = state.idx; state.list = state.list || 'football';
    var fake = { sp: state.list, id: '' };
    return '<div class="g-wrap"><div class="g-hero"><div class="g-kick">Gator game pages</div><h1>Florida box scores</h1><p class="g-sub">Score by period, team stats, player stats and scoring for every Florida game.</p>' + promo(Date.now()) + '</div>' + moreGames(fake) + '<p class="g-src">Box scores: ESPN. Times are Eastern.</p></div>';
  }
  function mount(html, title) {
    var m = document.getElementById('gbm-gamepage'), first = !m;
    if (!m) { m = document.createElement('main'); m.id = 'gbm-gamepage'; m.setAttribute('aria-label', 'Florida game box score'); }
    m.innerHTML = html;
    if (first) { var anchor = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header'); if (anchor && anchor.parentNode === document.body) document.body.insertBefore(m, anchor.nextSibling); else document.body.insertBefore(m, document.body.firstChild); }
    hints(m); if (title) document.title = title; API.ready = true;
  }
  function hints(m) {
    var go = function () { [].forEach.call(m.querySelectorAll('.g-scroll'), function (w) { var nx = w.nextElementSibling, need = w.scrollWidth > w.clientWidth + 2, has = nx && nx.className === 'g-hint'; if (need && !has) { var p = document.createElement('p'); p.className = 'g-hint'; p.textContent = 'Swipe sideways to see every column.'; w.parentNode.insertBefore(p, w.nextSibling); } else if (!need && has) nx.remove(); }); };
    go(); setTimeout(go, 400); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  }
  function error(msg) { mount('<div class="g-wrap"><div class="g-hero"><div class="g-kick">Gator game pages</div><h1>Game not found</h1></div><p class="g-empty">' + esc(msg) + '</p></div>', 'Florida game | GatorBait Media'); }
  function render() {
    var id = state.id;
    if (!id) { loadIndex().then(function () { mount(landing(), 'Florida game box scores | GatorBait Media'); }).catch(function () { error('The game list did not load. Reload in a minute.'); }); return; }
    loadGame(id).then(function (g) {
      state.sport = g.sp; if (!state.list) state.list = g.sp;
      mount(gameHtml(g), headline(g) + ' | Florida ' + (SPORTS[g.sp] || '').toLowerCase() + ' box score | GatorBait Media');
    }).catch(function (e) { error(e && e.message === 'unknown' ? 'We do not have a game page for that game.' : 'The box score did not load. Reload in a minute.'); });
  }
  function go(id) {
    var url = hrefFor(id); try { history.pushState({ gbmgame: id }, '', url); } catch (e) { location.href = url; return; }
    state.id = id; state.team = 'fl'; state.list = ''; render(); try { window.scrollTo(0, 0); } catch (e2) { }
  }
  function wire() {
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return; var root = t.closest('#gbm-gamepage'); if (!root) return;
      var a = t.closest('a[data-gid]'); if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); go(a.getAttribute('data-gid')); return; }
      var b = t.closest('button'); if (!b) return;
      if (b.getAttribute('data-team')) { state.team = b.getAttribute('data-team'); render(); return; }
      if (b.getAttribute('data-list')) { state.list = b.getAttribute('data-list'); render(); }
    });
    window.addEventListener('popstate', function () { API.sync(); });
  }
  var wired = false;
  API.sync = function () {
    if (!onRoute()) { var m = document.getElementById('gbm-gamepage'); if (m) m.remove(); API.ready = false; return; }
    styles(); fonts(); if (!wired) { wired = true; wire(); }
    var id = window.__GBM_GAME_FORCE__ != null ? safeId(String(window.__GBM_GAME_FORCE__)) : params().g;
    if (document.getElementById('gbm-gamepage') && id === state.id && API.ready) return;
    if (id !== state.id) { state.team = 'fl'; state.list = ''; } state.id = id; render();
  };
  API.t = T; API.sync();
})();

  /* ================= Florida vs. Duke basketball pregame (Dec. 1, 2026). issue.edition === 'duke'. =================
   * Same contract as the other layouts: the issue JSON holds every word and number, this file lays them out. Built only for the duke edition
   * (build-magazine.mjs, MAG_VARIANT=duke). The cover keeps #pm-cover and .pm-wrap because the Game Center embed mounts there. */
  function dkIn(h) { var m = /^(\d+)-(\d+)$/.exec(String(h || '')); return m ? m[1] * 12 + +m[2] : 0; }
  function dkFt(n) { var f = Math.floor(n / 12), i = Math.round(n - f * 12); if (i === 12) { f++; i = 0; } return f + '-' + i; }
  function dkCount(iso) {
    var t = Date.parse(iso || ''); if (!t) return '';
    var m = Math.floor((t - Date.now()) / 60000);
    if (m <= 0) return 'Tip-off was 9:30 p.m. ET';
    return 'Tip in ' + (m >= 1440 ? Math.floor(m / 1440) + 'd ' : '') + Math.floor(m % 1440 / 60) + 'h ' + ('0' + m % 60).slice(-2) + 'm';
  }
  function dkTop(D) {
    var I = obj(D.issue) || {}, T = obj(D.tip) || {};
    return '<div class="pg-ticker"><span class="pg-live"><i aria-hidden="true"></i>' + esc(text(I.number, 60)) + '</span><span>' + esc(text(I.name, 60)) + '</span><span class="pg-ticker-c" data-dk-count data-iso="' + esc(text(T.iso, 30)) + '">' + esc(dkCount(T.iso)) + '</span></div>';
  }
  function dkCover(D) {
    var C = obj(D.cover); if (!C || !text(C.h1, 120)) return '';
    // Brenden's finished cover (a complete designed portrait): shown whole, never cropped. The headline, jump button and Game Center button sit under it.
    var pic = picture(C.image, { eager: true, main: 1086, w: 1086, h: 1448, sizes: '(max-width: 560px) 100vw, 520px' });
    var rows = obj(D.info) ? list(obj(D.info).items, 12).filter(Array.isArray) : [], want = ['Tip-off', 'TV', 'Venue', 'AP poll', 'Records'], facts = want.map(function (k) { return rows.filter(function (r) { return r[0] === k; })[0]; }).filter(Boolean);
    return '<section class="dk-cover" id="pm-cover" aria-labelledby="dk-h1">' + (pic ? '<div class="dk-art">' + pic + '</div>' : '') +
      '<div class="dk-line"><div class="dk-lt"><span class="pg-kick">' + esc(text(C.kicker, 60)) + '</span><h1 id="dk-h1"><span class="dk-h1a">' + esc(text(C.line, 60)) + '</span><span class="dk-h1b"> ' + esc(text(C.h1, 120)) + '</span></h1><p class="dk-dek">' + esc(text(C.dek, 300)) + '</p><div class="dk-go"><a class="pg-btn" href="#dk-lead">' + esc(text(C.cta, 50)) + '</a><a class="dk-b2" href="#dk-gc">' + esc(text(C.gcCta, 40)) + '</a></div></div>' +
      (facts.length ? '<dl class="dk-cf">' + facts.map(function (r) { return '<div><dt>' + esc(text(r[0], 24)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div></section>';
  }
  function dkGc(D) {
    var G = obj(D.gc); if (!G) return '';
    var board = safeUrl(G.board);
    return '<section class="dk-gc" id="dk-gc" aria-labelledby="dk-gc-t"><div class="dk-gc-x"><span class="pg-kick">' + esc(text(G.label, 30)) + '</span><h2 id="dk-gc-t">' + esc(text(G.title, 60)) + '</h2><p>' + esc(text(G.text, 300)) + '</p></div>' +
      '<div class="dk-gc-a"><a class="pg-btn" href="#gbgc" data-dk-gc>' + esc(text(G.cta, 40)) + '</a>' + (board ? '<a class="dk-b2" href="' + esc(board) + '">' + esc(text(G.boardLabel, 60)) + '</a>' : '') + '<p class="dk-wait" role="status" hidden>' + esc(text(G.wait, 100)) + '</p></div></section>';
  }
  function dkNav(D) {
    var L = [['dk-info', 'Game info'], ['pg-injuries', 'Injuries'], ['dk-lead', 'Stories'], ['dk-starters', 'Starters'], ['dk-size', 'Size'], ['dk-polls', 'Polls'], ['dk-slate', 'SEC-ACC slate'], ['pg-team-rosters', 'Rosters'], ['pg-team-schedules', 'Schedules']];
    return '<nav class="pg-jump dk-jump" aria-label="In this issue"><b>In this issue</b>' + L.map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function dkInfo(D) {
    var I = obj(D.info), S = obj(D.stakes), rows = I ? list(I.items, 12).filter(Array.isArray) : [], st = S ? list(S.items, 6).map(obj).filter(function (x) { return x && text(x.v, 400); }) : [];
    if (!rows.length) return '';
    return '<section class="dk-info" id="dk-info" aria-labelledby="dk-info-t">' + pgHeadSec('dk-info', text(I.label, 40), text(I.note, 80)) + '<div class="dk-two"><dl class="dk-dl">' + rows.map(function (r) { return '<div><dt>' + esc(text(r[0], 24)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd></div>'; }).join('') + '</dl>' +
      (st.length ? '<div class="dk-stakes"><h3>' + esc(text(S.label, 40)) + '</h3><ul>' + st.map(function (x) { return '<li><b>' + esc(text(x.k, 30)) + '</b><p>' + esc(text(x.v, 400)) + '</p><small>' + esc(text(x.by, 100)) + '</small></li>'; }).join('') + '</ul></div>' : '') + '</div>' + pgStdSrc(I.source) + '</section>';
  }
  function dkInj(D) {
    var J = obj(D.injuries), teams = J ? list(J.teams, 2).map(obj).filter(function (t) { return t && text(t.name, 30); }) : []; if (!teams.length) return '';
    return '<section class="pg-inj dk-inj" id="pg-injuries" aria-labelledby="pg-inj-t">' + pgHeadSec('pg-inj', text(J.label, 50), text(J.asOf, 200)) + '<div class="pg-inj-grid">' + teams.map(function (t) {
      var ps = list(t.items, 12).map(obj).filter(function (p) { return p && text(p.name, 60); });
      return '<div><h3>' + esc(text(t.name, 30)) + '</h3>' + (ps.length ? '<ul>' + ps.map(function (p) { var st = text(p.status, 24);
        return '<li><i>' + esc(text(p.pos, 8)) + '</i><b>' + esc(text(p.name, 60)) + ' <em>' + esc(text(p.cls, 6)) + '</em></b>' + (st ? '<span class="pg-st dk-st">' + esc(st) + '</span>' : '') + '<small>' + esc(text(p.detail, 220)) + '</small></li>'; }).join('') + '</ul>' : '') +
        (text(t.none, 120) ? '<p class="dk-none">' + esc(text(t.none, 120)) + '</p>' : '') + '</div>';
    }).join('') + '</div><p class="dk-check">' + esc(text(J.check, 140)) + '</p>' + pgStdSrc(J.source) + '</section>';
  }
  /* Card photos are exact 16:9 boxes, filled edge to edge. Wix cuts the 16:9 itself (fill, aligned by image.al: n = top, c = centre), so the crop is chosen, not left to CSS. */
  function dkFrame(img, big) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, al = /^(c|n|s|e|w|ne|nw|se|sw)$/.test(text(img.al, 2)) ? img.al : 'c', top = Math.min(W, Math.round(H * 16 / 9));
    var ws = [480, 800, 1200, 1600].filter(function (x) { return x <= Math.max(top, 480); }), mid = big ? 1200 : 800, main = Math.min(mid, Math.max(top, 480));
    var cutw = function (w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * 9 / 16) + ',al_' + al + ',q_80,enc_auto/gatorbait.jpg'; };
    return '<span class="mz-frame" style="aspect-ratio:16/9"><img src="' + esc(cutw(main)) + '" srcset="' + esc(ws.map(function (w) { return cutw(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + (big ? '(max-width: 899px) 100vw, 720px' : '(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 33vw') + '" alt="' + esc(text(img.alt, 200)) + '" width="1600" height="900" loading="lazy" decoding="async"></span>';
  }
  function dkCard(c, big) {
    var u = safeUrl(c.url); if (!u || !text(c.title, 200)) return '';
    var h = big ? 'h2' : 'h3';
    var rt = c.image ? (Number(c.image.width) || 16) / (Number(c.image.height) || 9) : 0;
    return '<a class="pg-card' + (big ? ' dk-lead' : '') + (rt && rt < 1.6 ? ' dk-ct' : '') + '" ' + (big ? 'id="dk-lead" ' : '') + 'href="' + esc(u) + '"' + (text(c.tip, 200) ? ' title="' + esc('Original post: ' + text(c.tip, 200)) + '"' : '') + '>' + dkFrame(c.image, big) +
      '<span class="dk-cb"><span class="pg-kick">' + esc(text(c.kicker, 80)) + (text(c.date, 20) ? ' · ' + esc(text(c.date, 20)) : '') + '</span><' + h + '>' + esc(text(c.title, 200)) + '</' + h + '><span class="dk-ex">' + esc(text(c.excerpt || c.dek, 340)) + '</span>' +
      (c.image && text(c.image.credit, 160) ? '<small class="pg-cr">' + esc(text(c.image.credit, 160)) + '</small>' : '') + (text(c.tip, 200) ? '<small class="dk-orig">Original post: ' + esc(text(c.tip, 200)) + '</small>' : '') + '<span class="pg-more">' + esc(text(c.cta, 40) || 'Read') + '</span></span></a>';
  }
  function dkCards(X, id) {
    X = obj(X); var items = X ? list(X.items, 6).map(obj).filter(Boolean) : []; if (!items.length) return '';
    return '<section class="pg-cards dk-cards" id="' + id + '" aria-labelledby="' + id + '-t">' + pgHeadSec(id, text(X.label, 40)) + '<div class="pg-cgrid">' + items.map(function (c) { return dkCard(c, 0); }).join('') + '</div></section>';
  }
  function dkLead(D) {
    var L = obj(D.lead); if (!L) return '';
    return '<section class="dk-leadsec" aria-label="Lead story">' + dkCard(L, 1) + '</section>';
  }
  function dkStarters(D) {
    var S = obj(D.starters), teams = S ? list(S.teams, 2).map(obj).filter(function (t) { return t && list(t.players, 5).length; }) : []; if (!teams.length) return '';
    return '<section class="dk-start" id="dk-starters" aria-labelledby="dk-starters-t">' + pgHeadSec('dk-starters', text(S.label, 40), text(S.note, 220)) + '<div class="dk-sg">' + teams.map(function (t, k) {
      return '<div class="dk-sgt dk-' + (k ? 'd' : 'f') + '"><h3>' + esc(text(t.name, 20)) + ' <small>' + esc(text(t.rec, 10)) + (text(t.avg, 6) ? ' · avg. ' + esc(text(t.avg, 6)) : '') + '</small></h3><ol>' + list(t.players, 5).filter(Array.isArray).map(function (p) {
        return '<li><span class="dk-n">' + esc(text(p[0], 3)) + '</span><b>' + esc(text(p[1], 40)) + '</b><i>' + esc(text(p[2], 4)) + ' · ' + esc(text(p[3], 6)) + ' · ' + esc(text(p[4], 4)) + '</i>' + (text(p[5], 40) ? '<em class="dk-chip">' + esc(text(p[5], 40)) + '</em>' : '') + '</li>';
      }).join('') + '</ol></div>';
    }).join('') + '</div>' + pgStdSrc(S.source) + '</section>';
  }
  // Size and experience: computed here from the roster tables the issue carries, so the panel cannot drift from the rosters.
  function dkTeamStats(t) {
    var rows = [], cl = { 'Fr.': 0, 'So.': 0, 'Jr.': 0, 'Sr.': 0 }, tall = 0, names = [], sum = 0, n = 0, seven = 0;
    list(t.groups, 6).forEach(function (g) { if (Array.isArray(g)) list(g[1], 40).forEach(function (r) { if (Array.isArray(r)) rows.push(r); }); });
    rows.forEach(function (r) { var h = dkIn(r[4]); if (h) { sum += h; n++; if (h >= 84) seven++; if (h > tall) { tall = h; names = []; } if (h === tall) names.push(text(r[1], 40)); } if (cl[r[3]] != null) cl[r[3]]++; });
    return { n: rows.length, avg: n ? sum / n : 0, tall: tall, names: names, seven: seven, cl: cl };
  }
  function dkSize(D) {
    var Z = obj(D.size), R = obj(D.teamRosters), teams = R ? list(R.teams, 2).map(obj).filter(function (t) { return t && text(t.name, 20); }) : []; if (!Z || teams.length < 2) return '';
    var a = dkTeamStats(teams[0]), b = dkTeamStats(teams[1]); if (!a.n || !b.n) return '';
    var duel = [['7-footers', a.seven, b.seven, a.seven > b.seven ? 'd' : a.seven < b.seven ? 'f' : ''], ['Tallest', dkFt(a.tall), dkFt(b.tall), ''], ['Average height', dkFt(a.avg), dkFt(b.avg), ''], ['Seniors', a.cl['Sr.'], b.cl['Sr.'], ''], ['Freshmen', a.cl['Fr.'], b.cl['Fr.'], '']];
    function bar(t, s, k) {
      var cs = [['Fr.', 'Freshmen'], ['So.', 'Sophomores'], ['Jr.', 'Juniors'], ['Sr.', 'Seniors']];
      return '<li class="dk-' + k + '"><b>' + esc(text(t.name, 20)) + '</b><div class="dk-cl" role="img" aria-label="' + esc(text(t.name, 20) + ': ' + cs.map(function (c) { return s.cl[c[0]] + ' ' + c[1].toLowerCase(); }).join(', ')) + '">' + cs.map(function (c, i) { return s.cl[c[0]] ? '<span class="dk-c' + i + '" style="flex:' + s.cl[c[0]] + '">' + s.cl[c[0]] + '</span>' : ''; }).join('') + '</div></li>';
    }
    return '<section class="dk-size" id="dk-size" aria-labelledby="dk-size-t">' + pgHeadSec('dk-size', text(Z.label, 40), text(Z.note, 120)) + '<div class="dk-two"><div class="dk-duel"><p class="dk-lg2"><b class="dk-f">' + esc(text(teams[0].name, 20)) + '</b><b class="dk-d">' + esc(text(teams[1].name, 20)) + '</b></p>' +
      duel.map(function (r) { return '<div class="dk-dr"><b class="dk-dv' + (r[3] === 'f' ? ' dk-hi' : '') + '">' + esc(r[1]) + '</b><span>' + esc(r[0]) + '</span><b class="dk-dv' + (r[3] === 'd' ? ' dk-hi' : '') + '">' + esc(r[2]) + '</b></div>'; }).join('') +
      '<p class="dk-nt">Tallest: ' + esc(a.names.join(', ')) + ' (' + esc(text(teams[0].name, 20)) + '), ' + esc(b.names.join(', ')) + ' (' + esc(text(teams[1].name, 20)) + ').</p></div>' +
      '<div class="dk-mix"><h3>Class makeup</h3><ul>' + bar(teams[0], a, 'f') + bar(teams[1], b, 'd') + '</ul><p class="dk-lg3"><i class="dk-c0"></i>Freshmen<i class="dk-c1"></i>Sophomores<i class="dk-c2"></i>Juniors<i class="dk-c3"></i>Seniors</p></div></div>' + pgStdSrc(Z.source) + '</section>';
  }
  function dkTape(D) {
    var T = obj(D.tape), rows = T ? list(T.rows, 12).filter(Array.isArray) : []; if (!rows.length) return '';
    return '<section class="pg-tape dk-tape" id="dk-tape" aria-labelledby="dk-tape-t">' + pgHeadSec('dk-tape', text(T.label, 40), text(T.note, 120)) + '<p class="pg-legend"><b class="pg-lf">Florida</b><b class="pg-lm">Duke</b><small>Brighter bar = edge. Lower is better for turnovers and fouls.</small></p><ul class="pg-rows">' + rows.map(function (r) {
      var f = num(r[1]), d = num(r[2]); if (f === null || d === null) return '';
      var mx = Math.max(f, d) || 1, fw = Math.round(f / mx * 1000) / 10, dw = Math.round(d / mx * 1000) / 10, lo = r[3], fWin = lo ? f < d : f > d, dWin = lo ? d < f : d > f;
      return '<li class="pg-row"><b class="pg-row-l">' + esc(text(r[0], 30)) + '</b><div class="pg-rbars"><span class="pg-v' + (fWin ? ' pg-win' : '') + '">' + fx(f) + '</span><div class="pg-half pg-hf"><i class="' + (fWin ? 'pg-win' : '') + '" style="width:' + fw + '%"></i></div><div class="pg-half pg-hm"><i class="' + (dWin ? 'pg-win' : '') + '" style="width:' + dw + '%"></i></div><span class="pg-v' + (dWin ? ' pg-win' : '') + '">' + fx(d) + '</span></div></li>';
    }).join('') + '</ul>' + pgStdSrc(T.source) + '</section>';
  }
  function dkPolls(D) {
    var P = obj(D.polls), ls = P ? list(P.lists, 2).map(obj).filter(function (l) { return l && list(l.rows, 30).length; }) : []; if (ls.length < 2) return '';
    var by = ls.map(function (l) { var m = {}; list(l.rows, 30).filter(Array.isArray).forEach(function (r) { (m[r[0]] = m[r[0]] || []).push(r); }); return m; });
    function cell(rs) { return rs ? rs.map(function (r) { var us = r[1] === 'Florida' || r[1] === 'Duke'; return '<span class="dk-pt' + (us ? ' dk-us' : '') + '">' + esc(text(r[1], 24)) + ' <small>' + esc(text(r[2], 8)) + '</small></span>'; }).join('') : ''; }
    var body = '';
    for (var k = 1; k <= 25; k++) body += '<tr><th scope="row">' + k + '</th><td>' + cell(by[0][k]) + '</td><td>' + cell(by[1][k]) + '</td></tr>';
    return '<section class="dk-polls" id="dk-polls" aria-labelledby="dk-polls-t">' + pgHeadSec('dk-polls', text(P.label, 40), text(P.note, 120)) + '<div class="dk-tw" tabindex="0" role="region" aria-label="AP and Coaches top 25"><table class="dk-pt-t"><thead><tr><th scope="col">No.</th>' + ls.map(function (l) { return '<th scope="col">' + esc(text(l.name, 24)) + '</th>'; }).join('') + '</tr></thead><tbody>' + body + '</tbody></table></div>' + pgStdSrc(P.source) + '</section>';
  }
  function dkSlate(D) {
    var S = obj(D.challenge), days = S ? list(S.days, 3).map(obj).filter(function (d) { return d && list(d.games, 14).length; }) : []; if (!days.length) return '';
    function side(s) { return '<li><span class="pg-rk">' + (num(s[0]) || '') + '</span><b>' + esc(text(s[1], 30)) + '</b><span class="pg-rc">' + esc(text(s[2], 8)) + '</span></li>'; }
    return '<section class="pg-slate dk-slate" id="dk-slate" aria-labelledby="dk-slate-t">' + pgHeadSec('dk-slate', text(S.label, 40), text(S.note, 120)) + days.map(function (d) {
      return '<h3 class="dk-day">' + esc(text(d.d, 30)) + '</h3><div class="pg-games">' + list(d.games, 14).filter(Array.isArray).map(function (g) {
        return '<article class="pg-g' + (g[5] ? ' pg-hero' : '') + '"><p class="pg-gt"><b>' + esc(text(g[1], 12)) + '</b><span>' + esc(text(g[2], 16)) + '</span></p><ul>' + side(g[3]) + side(g[4]) + '</ul></article>';
      }).join('') + '</div>';
    }).join('') + pgStdSrc(S.source) + '</section>';
  }
  function renderDuke(D) {
    return '<i id="pg-cover"></i><div class="pg-wrap pm-wrap dk">' + dkTop(D) + pgMast(D) + dkCover(D) + dkGc(D) + dkNav(D) + dkInfo(D) + dkInj(D) + dkLead(D) + dkCards(D.cards, 'dk-more1') + dkStarters(D) + dkSize(D) + dkTape(D) + dkPolls(D) + dkSlate(D) + dkCards(D.more, 'dk-more2') + pgTeamRosters(D) + pgTeamSchedules(D) + pgFoot(D) + '</div>';
  }
  function dkStart(root) {
    if (root.__dk) return; root.__dk = 1;
    function tick() { root.querySelectorAll('[data-dk-count]').forEach(function (el) { var t = dkCount(el.getAttribute('data-iso')); if (el.textContent !== t) el.textContent = t; }); }
    var timer = setInterval(function () { if (!root.isConnected) { clearInterval(timer); return; } tick(); }, 30000);
    // The Game Center embed mounts #gbgc above this box from 5 p.m. ET on game day; before that the button says when it opens.
    root.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('[data-dk-gc]') : null; if (!a) return;
      e.preventDefault(); var g = document.getElementById('gbgc'), w = root.querySelector('.dk-wait');
      if (g) { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (w) w.hidden = true; } else if (w) w.hidden = false;
    });
  }

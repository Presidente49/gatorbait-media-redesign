/* GatorBait Game Center: Florida vs. Duke, Tue. Dec. 1, 2026 (ESPN event 401906775).
   Time-boxed module for the Magazine page. The reader's browser pulls live numbers from ESPN; nothing is republished during the game.
   Kill switch: disable the loader embed. Self-removes after SHOW_UNTIL. Barlow only. */
(function () {
  'use strict';
  if (window.__GBGC__) return; window.__GBGC__ = 1;
  var EV = '401906775', API = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/summary?event=' + EV;
  var SHOW_FROM = Date.UTC(2026, 11, 1, 22, 0), SHOW_UNTIL = Date.UTC(2026, 11, 2, 16, 0);
  var ROSTERS = {"FLA":{"coach":"Todd Golden","players":[["0","Boogie Fland","G","6-3","Jr.","Bronx, N.Y."],["1","Denzel Aberdeen","G","6-5","Sr.","Orlando, Fla."],["3","AJ Brown","G","6-4","Sr.","Orlando, Fla."],["4","Alex Lloyd","G","6-3","So.","Miami, Fla."],["7","Urban Klavzar","G","6-1","Sr.","Domzale, Slovenia"],["8","Alex Kovatchev","G","6-5","Sr.","Perth, Australia"],["9","Rueben Chinyelu","C","6-10","Sr.","Enugwu-Agidi, Nigeria"],["10","Thomas Haugh","F","6-9","Sr.","New Oxford, Pa."],["11","CJ Ingram","G","6-6","So.","Hawthorne, Fla."],["12","Viktor Mikic","C","6-11","Jr.","Beograd, Serbia"],["13","Jones Lay","C","6-11","Fr.","Tabor City, N.C."],["19","Domen Petrovic","F","6-9","Jr.","Ajdovscina, Slovenia"],["20","Isaiah Brown","G","6-4","Jr.","Orlando, Fla."],["21","Alex Condon","F","6-11","Sr.","Perth, Australia"],["25","Arturas Butajevas","F","6-10","Fr.","Klaipeda, Lithuania"]]},"DUKE":{"coach":"Jon Scheyer","players":[["1","Caleb Foster","G","6-5","Sr.","Harrisburg, N.C."],["2","Cayden Boozer","G","6-4","So.","Miami, Fla."],["3","Deron Rippey Jr.","G","6-3","Fr.","Brooklyn, N.Y."],["5","Sebastian Wilkins","F","6-8","So.","Boston, Mass."],["7","Dame Sarr","F","6-8","So.","Oderzo, Italy"],["8","Drew Scharnowski","F","6-10","Sr.","Burlington, Ill."],["12","Bryson Howard","G","6-4","Fr.","Dallas, Texas"],["13","John Blackwell","G","6-5","Sr.","Bloomfield Hills, Mich."],["14","Cameron Williams","F","7-0","Fr.","Phoenix, Ariz."],["15","Maxime Meyer","C","7-1","Fr.","Toronto, Canada"],["21","Patrick Ngongba II","C","6-11","Jr.","Manassas, Va."],["26","Jacob Theodosiou","G","6-4","Sr.","Waterloo, Canada"],["30","Joaquim Boumtje Boumtje","C","7-2","Fr.","Oviedo, Fla."],["50","Brock Davis","G","6-5","Sr.","Washington"],["55","Nick Arnold","G","5-11","Fr.","Mooresville, N.C."]]}};
  var TEAMS = { away: { n: 'Duke', rank: 13, rec: '5-2', k: 'DUKE' }, home: { n: 'Florida', rank: 3, rec: '7-1', k: 'FLA' } };
  var now = function () { return typeof window.__GBGC_NOW === 'number' ? window.__GBGC_NOW : Date.now(); };
  var onMag = function () { return /^\/magazine\/?$/.test(location.pathname); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var D = null, timer = 0, tick = 0, root = null, bar = null;

  var css = '#gbgc,#gbgc-bar{font-family:Barlow,Arial,sans-serif;box-sizing:border-box}#gbgc *,#gbgc-bar *{box-sizing:border-box;font-family:inherit}' +
    '#gbgc-bar{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 14px;background:#08143A;color:#fff;border-left:4px solid #FA4616;text-decoration:none;font-size:15px;font-weight:700;line-height:1.2}' +
    '#gbgc-bar .gb-live{background:#FA4616;color:#fff;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:3px 6px 2px;flex:none}#gbgc-bar .gb-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gbgc-bar .gb-go{flex:none;color:#FFB39A;font-size:13px;text-transform:uppercase;letter-spacing:.06em}' +
    '#gbgc{margin:0;padding:22px 16px 28px;background:#08143A;color:#fff;scroll-margin-top:70px}#gbgc h2{margin:0;font:800 30px/1 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.01em;text-transform:uppercase}' +
    '#gbgc .gb-k{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#FFB39A;margin:0 0 6px}#gbgc .gb-sub{margin:6px 0 0;font-size:14px;line-height:1.35;color:#D5DAEA}' +
    '#gbgc .gb-sb{margin:18px 0 6px;border-top:1px solid #23346A}#gbgc .gb-row{display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #23346A}#gbgc .gb-rk{flex:none;width:34px;font-size:13px;font-weight:700;color:#FFB39A}' +
    '#gbgc .gb-nm{flex:1 1 auto;min-width:0;font:800 26px/1.05 "Barlow Condensed",Barlow,sans-serif;text-transform:uppercase}#gbgc .gb-nm small{display:block;font:600 13px/1.2 Barlow,sans-serif;color:#C3CDFF;text-transform:none;margin-top:2px}' +
    '#gbgc .gb-sc{flex:none;font:800 44px/1 "Barlow Condensed",Barlow,sans-serif;min-width:56px;text-align:right;font-variant-numeric:tabular-nums}#gbgc .gb-row.lead .gb-sc{color:#FA4616}#gbgc .gb-st{margin:10px 0 14px;font-size:16px;font-weight:700}' +
    '#gbgc h3{margin:26px 0 8px;font:800 20px/1.1 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#FFB39A}#gbgc table{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}' +
    '#gbgc th{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#C3CDFF;text-align:right;font-weight:700;padding:6px 6px;border-bottom:1px solid #23346A}#gbgc td{padding:8px 6px;border-bottom:1px solid #1A2A5E;text-align:right}#gbgc th:first-child,#gbgc td:first-child{text-align:left;padding-left:0}' +
    '#gbgc .gb-cmp td:nth-child(2){text-align:center;color:#C3CDFF;font-size:12px;letter-spacing:.08em;text-transform:uppercase}#gbgc .gb-cmp td:first-child{text-align:left;font-weight:700}#gbgc .gb-cmp td:last-child{text-align:right;font-weight:700}' +
    '#gbgc .gb-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}#gbgc .gb-wrap table{min-width:0}#gbgc .gb-bx table{min-width:430px}#gbgc .gb-cmp{table-layout:fixed}#gbgc .gb-cmp th:first-child,#gbgc .gb-cmp td:first-child{width:36%;padding-left:0}#gbgc .gb-cmp th:last-child,#gbgc .gb-cmp td:last-child{width:36%}#gbgc .gb-cmp td{font-size:15px}#gbgc .gb-ros td:nth-child(2),#gbgc .gb-ros th:nth-child(2){text-align:left}#gbgc .gb-ros table{min-width:0}#gbgc .gb-ros td small{display:block;font-size:12px;color:#9FB0E8;margin-top:1px}#gbgc .gb-hm{display:none}@media(min-width:600px){#gbgc .gb-hm{display:table-cell}}' +
    '#gbgc .gb-pbp p{margin:0;padding:8px 0;border-bottom:1px solid #1A2A5E;font-size:14px;line-height:1.35}#gbgc .gb-pbp b{display:inline-block;min-width:74px;color:#FFB39A;font-weight:800;font-variant-numeric:tabular-nums}#gbgc .gb-pbp i{font-style:normal;color:#C3CDFF}#gbgc a.gb-btn{display:flex;align-items:center;justify-content:center;min-height:48px;margin:6px 0 4px;padding:12px 16px;line-height:1.2;text-align:center;background:#FA4616;color:#08143A;font-weight:800;font-size:16px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none}#gbgc details{margin:10px 0;border:1px solid #23346A}#gbgc summary{cursor:pointer;list-style:none;padding:12px 12px;font-weight:800;font-size:15px;letter-spacing:.04em;text-transform:uppercase}#gbgc summary::-webkit-details-marker{display:none}#gbgc summary::after{content:"+";float:right;color:#FA4616;font-size:20px;line-height:1}#gbgc details[open] summary::after{content:"\\2212"}' +
    '#gbgc details .gb-wrap{padding:0 12px 10px}#gbgc .gb-top{display:grid;grid-template-columns:1fr;gap:6px}#gbgc .gb-top p{margin:0;font-size:15px;line-height:1.35}#gbgc .gb-top b{font-weight:800}#gbgc .gb-src{margin:18px 0 0;font-size:12px;color:#9FB0E8}#gbgc a.gb-l{color:#fff;font-weight:700;text-decoration:underline;text-decoration-color:#FA4616;text-underline-offset:3px}' +
    '@media(min-width:768px){#gbgc{padding:30px 32px 34px}#gbgc .gb-top{grid-template-columns:1fr 1fr;gap:6px 24px}#gbgc .gb-sc{font-size:56px}#gbgc .gb-nm{font-size:32px}}';

  function parse(j) {
    var c = j.header.competitions[0], ty = (c.status && c.status.type) || {};
    var t = { away: null, home: null };
    c.competitors.forEach(function (x) { t[x.homeAway] = x; });
    return { c: c, ty: ty, st: c.status, t: t, j: j };
  }
  function nm(x, side) { return (x.team.location || x.team.shortDisplayName || TEAMS[side].n); }
  function stat(team, name) { var s = (team.statistics || []).filter(function (z) { return z.name === name; })[0]; return s ? s.displayValue : ''; }
  function stateOf(p) { return p.ty.state === 'pre' ? 'pre' : (p.ty.completed || p.ty.state === 'post') ? 'post' : 'in'; }
  function lead(a, h) { return h >= a ? 'home' : 'away'; }
  function scoreStr(p) { var a = +p.t.away.score || 0, h = +p.t.home.score || 0; return h >= a ? nm(p.t.home, 'home') + ' ' + h + ', ' + nm(p.t.away, 'away') + ' ' + a : nm(p.t.away, 'away') + ' ' + a + ', ' + nm(p.t.home, 'home') + ' ' + h; }
  function etTime(ms) { return new Date(ms).toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).replace(' AM', ' a.m.').replace(' PM', ' p.m.') + ' ET'; }
  function statusLine(p) {
    var s = stateOf(p);
    if (s === 'pre') return 'Tipoff is at 9:30 p.m. ET on ESPN, at the O’Connell Center in Gainesville.';
    if (s === 'post') return 'Final' + (p.st.period > 2 ? ' (OT)' : '') + ': ' + scoreStr(p) + '.';
    if (p.ty.name === 'STATUS_HALFTIME') return 'Halftime: ' + scoreStr(p) + '.';
    var per = p.st.period > 2 ? (p.st.period === 3 ? 'Overtime' : (p.st.period - 2) + 'OT') : (p.st.period === 1 ? 'First half' : 'Second half');
    return per + ', ' + (p.st.displayClock || '') + ' left: ' + scoreStr(p) + '.';
  }
  function barText(p) {
    var s = p ? stateOf(p) : 'pre';
    if (s === 'pre') return ['Tonight', 'No. 3 Florida vs. No. 13 Duke, 9:30 p.m. ET, ESPN', 'Game Center'];
    if (s === 'post') return ['Final', scoreStr(p), 'Box score'];
    if (p.ty.name === 'STATUS_HALFTIME') return ['Live', 'Halftime: ' + scoreStr(p), 'Game Center'];
    return ['Live', scoreStr(p) + ' · ' + (p.st.period > 2 ? 'OT' : (p.st.period === 1 ? '1st' : '2nd')) + ' ' + (p.st.displayClock || ''), 'Game Center'];
  }
  function rowHtml(p, side) {
    var x = p.t[side], T = TEAMS[side], sc = stateOf(p) === 'pre' ? '' : (x.score || '0');
    var a = +p.t.away.score || 0, h = +p.t.home.score || 0, cls = stateOf(p) !== 'pre' && lead(a, h) === side ? ' lead' : '';
    var rank = (x.curatedRank && x.curatedRank.current && x.curatedRank.current < 26) ? x.curatedRank.current : T.rank;
    var rec = (x.records && x.records[0] && x.records[0].summary) || T.rec;
    return '<div class="gb-row' + cls + '"><span class="gb-rk">No. ' + rank + '</span><span class="gb-nm">' + esc(nm(x, side)) + '<small>' + esc(rec) + '</small></span><span class="gb-sc">' + esc(sc) + '</span></div>';
  }
  function halves(p) {
    var la = (p.t.away.linescores || []), lh = (p.t.home.linescores || []);
    if (!la.length) return '';
    var n = Math.max(la.length, lh.length), head = '<tr><th></th>', ra = '<tr><td>' + esc(nm(p.t.away, 'away')) + '</td>', rh = '<tr><td>' + esc(nm(p.t.home, 'home')) + '</td>';
    for (var i = 0; i < n; i++) { head += '<th>' + (i < 2 ? (i + 1) + 'H' : (i === 2 ? 'OT' : (i - 1) + 'OT')) + '</th>'; ra += '<td>' + esc((la[i] || {}).displayValue || '-') + '</td>'; rh += '<td>' + esc((lh[i] || {}).displayValue || '-') + '</td>'; }
    return '<h3>By the half</h3><table>' + head + '<th>T</th></tr>' + ra + '<td><b>' + esc(p.t.away.score) + '</b></td></tr>' + rh + '<td><b>' + esc(p.t.home.score) + '</b></td></tr></table>';
  }
  function numbers(p) {
    var bt = (p.j.boxscore && p.j.boxscore.teams) || [];
    if (!bt.length) return '';
    var byId = {}; bt.forEach(function (t) { byId[t.team.id] = t; });
    var A = byId[p.t.away.team.id], H = byId[p.t.home.team.id]; if (!A || !H) return '';
    var rows = [['Field goals', function (t) { var m = stat(t, 'fieldGoalsMade-fieldGoalsAttempted'), pc = stat(t, 'fieldGoalPct'); return m ? m + (pc ? ' (' + pc + '%)' : '') : ''; }],
      ['3-pointers', function (t) { var m = stat(t, 'threePointFieldGoalsMade-threePointFieldGoalsAttempted'), pc = stat(t, 'threePointFieldGoalPct'); return m ? m + (pc ? ' (' + pc + '%)' : '') : ''; }],
      ['Free throws', function (t) { return stat(t, 'freeThrowsMade-freeThrowsAttempted'); }],
      ['Rebounds', function (t) { return stat(t, 'totalRebounds'); }], ['Assists', function (t) { return stat(t, 'assists'); }],
      ['Turnovers', function (t) { return stat(t, 'totalTurnovers') || stat(t, 'turnovers'); }], ['Steals', function (t) { return stat(t, 'steals'); }], ['Blocks', function (t) { return stat(t, 'blocks'); }],
      ['Points in the paint', function (t) { return stat(t, 'pointsInPaint'); }], ['Fast-break points', function (t) { return stat(t, 'fastBreakPoints'); }], ['Points off turnovers', function (t) { return stat(t, 'turnoverPoints'); }]];
    var out = '';
    rows.forEach(function (r) { var a = r[1](A), h = r[1](H); if (a || h) out += '<tr><td>' + esc(a || '-') + '</td><td>' + esc(r[0]) + '</td><td>' + esc(h || '-') + '</td></tr>'; });
    if (!out) return '';
    var ll = stat(H, 'leadChanges');
    return '<h3>Team numbers</h3><div class="gb-wrap"><table class="gb-cmp"><tr><th>' + esc(nm(p.t.away, 'away')) + '</th><th style="text-align:center">&nbsp;</th><th>' + esc(nm(p.t.home, 'home')) + '</th></tr>' + out + '</table></div>' + (ll ? '<p class="gb-sub">Lead changes: ' + esc(ll) + '.</p>' : '');
  }
  function players(p) {
    var ps = (p.j.boxscore && p.j.boxscore.players) || [], res = {};
    ps.forEach(function (t) {
      var blk = (t.statistics || [])[0]; if (!blk) return; var lab = blk.labels || [];
      var ix = function (k) { return lab.indexOf(k); };
      res[t.team.id] = (blk.athletes || []).filter(function (a) { return a.stats && a.stats.length && (a.stats[ix('MIN')] !== '0' || a.stats[ix('PTS')] !== '0'); }).map(function (a) {
        var g = function (k) { var i = ix(k); return i < 0 ? '' : a.stats[i]; };
        return { n: a.athlete.displayName, j: a.athlete.jersey || '', min: g('MIN'), pts: +g('PTS') || 0, reb: g('REB'), ast: g('AST'), fg: g('FG'), tp: g('3PT'), ft: g('FT'), to: g('TO'), stl: g('STL'), blk: g('BLK'), pf: g('PF') };
      });
    });
    return res;
  }
  function topPerf(p, pl) {
    var out = '';
    ['away', 'home'].forEach(function (side) {
      var arr = (pl[p.t[side].team.id] || []).slice().sort(function (a, b) { return b.pts - a.pts; }).slice(0, 3);
      if (!arr.length) return;
      out += '<div><h3 style="margin-top:14px">' + esc(nm(p.t[side], side)) + '</h3><div class="gb-top">' + arr.map(function (a) { return '<p><b>' + esc(a.n) + '</b>: ' + a.pts + ' points, ' + esc(a.reb || '0') + ' rebounds, ' + esc(a.ast || '0') + ' assists (' + esc(a.fg || '0-0') + ' FG)</p>'; }).join('') + '</div></div>';
    });
    return out ? '<h3>Top performers</h3>' + out : '';
  }
  function pbp(p) {
    var pl = (p.j.plays || []); if (!pl.length) return '';
    var last = pl.slice(-10).reverse(), a = p.t.away, h = p.t.home;
    return '<h3>Play by play</h3><div class="gb-pbp">' + last.map(function (x) {
      var per = x.period && x.period.number ? (x.period.number > 2 ? 'OT' : 'H' + x.period.number) : '', clk = (x.clock && x.clock.displayValue) || '', tx = x.text || '';
      return '<p><b>' + esc(per + ' ' + clk) + '</b>' + esc(tx) + (x.scoringPlay ? ' <i>(' + esc(nm(a, 'away') + ' ' + x.awayScore + ', ' + nm(h, 'home') + ' ' + x.homeScore) + ')</i>' : '') + '</p>';
    }).join('') + '</div>';
  }
  function boxes(p, pl) {
    var out = '';
    ['away', 'home'].forEach(function (side) {
      var arr = (pl[p.t[side].team.id] || []); if (!arr.length) return;
      out += '<details><summary>' + esc(nm(p.t[side], side)) + ' box score</summary><div class="gb-wrap gb-bx"><table><tr><th>Player</th><th>Min</th><th>Pts</th><th>Reb</th><th>Ast</th><th>FG</th><th>3PT</th><th class="gb-hm">FT</th><th class="gb-hm">TO</th></tr>' +
        arr.map(function (a) { return '<tr><td>' + esc(a.n) + '</td><td>' + esc(a.min) + '</td><td><b>' + a.pts + '</b></td><td>' + esc(a.reb) + '</td><td>' + esc(a.ast) + '</td><td>' + esc(a.fg) + '</td><td>' + esc(a.tp) + '</td><td class="gb-hm">' + esc(a.ft) + '</td><td class="gb-hm">' + esc(a.to) + '</td></tr>'; }).join('') + '</table></div></details>';
    });
    return out ? '<h3>Full box score</h3>' + out : '';
  }
  function rosters() {
    var out = '<h3>Rosters</h3>';
    [['home', 'FLA', 'Florida', 'No. 3'], ['away', 'DUKE', 'Duke', 'No. 13']].forEach(function (k) {
      var R = ROSTERS[k[1]]; if (!R) return;
      out += '<details' + (k[1] === 'FLA' ? ' open' : '') + '><summary>' + k[3] + ' ' + k[2] + ' · Coach ' + esc(R.coach) + '</summary><div class="gb-wrap gb-ros"><table><tr><th>No.</th><th>Player</th><th>Pos.</th><th>Ht.</th><th>Yr.</th></tr>' +
        R.players.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '<small>' + esc(r[5]) + '</small></td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td><td>' + esc(r[4]) + '</td></tr>'; }).join('') + '</table></div></details>';
    });
    return out;
  }
  function render() {
    if (!root) return;
    var p = D ? parse(D) : null, s = p ? stateOf(p) : 'pre';
    var open = {}; [].forEach.call(root.querySelectorAll('details'), function (d, i) { open[i] = d.open; });
    var html = '<p class="gb-k">Game Center · SEC-ACC Challenge</p><h2>No. 3 Florida vs. No. 13 Duke</h2><p class="gb-sub">Tuesday, Dec. 1 · 9:30 p.m. ET · ESPN · O’Connell Center, Gainesville</p>';
    if (p) html += '<div class="gb-sb">' + rowHtml(p, 'away') + rowHtml(p, 'home') + '</div><p class="gb-st">' + esc(statusLine(p)) + '</p>';
    else html += '<div class="gb-sb">' + rowHtml({ t: { away: { team: {}, score: '', curatedRank: null }, home: { team: {}, score: '' } }, ty: { state: 'pre' } }, 'away').replace(/<span class="gb-nm">[^<]*/, '<span class="gb-nm">Duke') + rowHtml({ t: { away: { team: {} }, home: { team: {}, score: '' } }, ty: { state: 'pre' } }, 'home').replace(/<span class="gb-nm">[^<]*/, '<span class="gb-nm">Florida') + '</div><p class="gb-st">Tipoff is at 9:30 p.m. ET on ESPN, at the O’Connell Center in Gainesville.</p>';
    html += '<a class="gb-btn" href="/group/the-gatorbait-board/discussion">Talk about the game on the GatorBait Board</a>';
    if (p && s === 'in') html += pbp(p);
    if (p && s !== 'pre') { var pl = players(p); html += halves(p) + numbers(p) + topPerf(p, pl) + boxes(p, pl); }
    html += rosters();
    html += '<p class="gb-src">Live numbers: ESPN' + (p && s === 'in' ? ', refreshed every 20 seconds' : '') + '. ' + (s === 'post' ? 'The GatorBait game story follows after the game.' : 'Franz Beard’s preview: ') + (s === 'post' ? '' : '<a class="gb-l" href="/post/the-big-question-for-florida-duke-where-is-the-defense">Where is the defense?</a>') + '</p>';
    root.innerHTML = html;
    [].forEach.call(root.querySelectorAll('details'), function (d, i) { if (i in open) d.open = open[i]; });
    if (bar) { var b = barText(p); bar.innerHTML = '<span class="gb-live">' + esc(b[0]) + '</span><span class="gb-t">' + esc(b[1]) + '</span><span class="gb-go">' + esc(b[2]) + ' &rarr;</span>'; }
  }
  function load() {
    return fetch(API + '&_=' + Math.floor(Date.now() / 5000), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.header) { D = j; render(); } }).catch(function () {});
  }
  function schedule() {
    clearTimeout(timer);
    if (!root || !document.body.contains(root)) return;
    var s = D ? stateOf(parse(D)) : 'pre';
    if (now() > SHOW_UNTIL) { teardown(); return; }
    if (s === 'post') return;
    var wait = s === 'in' ? 20000 : (SHOW_FROM + 3.5 * 3600e3 > now() && (Date.UTC(2026, 11, 2, 2, 30) - now()) < 3600e3 ? 30000 : 120000);
    timer = setTimeout(function () { if (document.hidden) { schedule(); return; } load().then(schedule); }, wait);
  }
  function teardown() { clearTimeout(timer); if (root && root.parentNode) root.parentNode.removeChild(root); if (bar && bar.parentNode) bar.parentNode.removeChild(bar); root = bar = null; var s = document.getElementById('gbgc-css'); if (s) s.remove(); }
  function mount() {
    if (!onMag()) { teardown(); return; }
    if (now() < SHOW_FROM || now() > SHOW_UNTIL) return;
    if (root && document.body.contains(root)) return;
    var page = document.getElementById('gbm-magazine-page'); if (!page) return;
    var cap = page.querySelector('.pm-capb') || page.querySelector('#pm-cover'); var wrap = page.querySelector('.pm-wrap'); if (!cap || !wrap) return;
    if (!document.getElementById('gbgc-css')) { var st = document.createElement('style'); st.id = 'gbgc-css'; st.textContent = css; document.head.appendChild(st); }
    root = document.createElement('section'); root.id = 'gbgc'; root.setAttribute('aria-label', 'Game Center: Florida vs. Duke');
    bar = document.createElement('a'); bar.id = 'gbgc-bar'; bar.href = '#gbgc';
    bar.addEventListener('click', function (e) { e.preventDefault(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    cap.parentNode.insertBefore(root, cap.nextSibling); wrap.parentNode.insertBefore(bar, wrap);
    render(); load().then(schedule);
  }
  var mo = null, t0 = 0;
  function watch() { mount(); if (!window.MutationObserver) return; if (mo) mo.disconnect(); mo = new MutationObserver(function () { if (t0) return; t0 = setTimeout(function () { t0 = 0; mount(); }, 150); }); mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { if (mo) { mo.disconnect(); mo = null; } }, 30000); }
  window.addEventListener('popstate', function () { setTimeout(watch, 50); }); window.addEventListener('gbmroutechange', function () { setTimeout(watch, 50); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && root) { load().then(schedule); } });
  watch();
})();

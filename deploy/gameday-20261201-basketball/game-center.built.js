/* GatorBait Game Center: Florida vs. Duke, Tue. Dec. 1, 2026 (ESPN event 401906775).
   Time-boxed module for the Magazine page. The reader's browser pulls live numbers from ESPN; nothing is republished during the game.
   Tabbed score card (Plays, Box score, Team stats, Rosters). Kill switch: disable the loader embed. Self-removes after SHOW_UNTIL. Barlow only. */
(function () {
  'use strict';
  if (window.__GBGC__) return; window.__GBGC__ = 1;
  var EV = '401906775', API = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/summary?event=' + EV;
  var SHOW_FROM = Date.UTC(2026, 11, 1, 22, 0), SHOW_UNTIL = Date.UTC(2026, 11, 2, 16, 0), TIP = Date.UTC(2026, 11, 2, 2, 30);
  var ROSTERS = {"FLA":{"coach":"Todd Golden","players":[["0","Boogie Fland","G","6-3","Jr.","Bronx, N.Y."],["1","Denzel Aberdeen","G","6-5","Sr.","Orlando, Fla."],["3","AJ Brown","G","6-4","Sr.","Orlando, Fla."],["4","Alex Lloyd","G","6-3","So.","Miami, Fla."],["7","Urban Klavzar","G","6-1","Sr.","Domzale, Slovenia"],["8","Alex Kovatchev","G","6-5","Sr.","Perth, Australia"],["9","Rueben Chinyelu","C","6-10","Sr.","Enugwu-Agidi, Nigeria"],["10","Thomas Haugh","F","6-9","Sr.","New Oxford, Pa."],["11","CJ Ingram","G","6-6","So.","Hawthorne, Fla."],["12","Viktor Mikic","C","6-11","Jr.","Beograd, Serbia"],["13","Jones Lay","C","6-11","Fr.","Tabor City, N.C."],["19","Domen Petrovic","F","6-9","Jr.","Ajdovscina, Slovenia"],["20","Isaiah Brown","G","6-4","Jr.","Orlando, Fla."],["21","Alex Condon","F","6-11","Sr.","Perth, Australia"],["25","Arturas Butajevas","F","6-10","Fr.","Klaipeda, Lithuania"]]},"DUKE":{"coach":"Jon Scheyer","players":[["1","Caleb Foster","G","6-5","Sr.","Harrisburg, N.C."],["2","Cayden Boozer","G","6-4","So.","Miami, Fla."],["3","Deron Rippey Jr.","G","6-3","Fr.","Brooklyn, N.Y."],["5","Sebastian Wilkins","F","6-8","So.","Boston, Mass."],["7","Dame Sarr","F","6-8","So.","Oderzo, Italy"],["8","Drew Scharnowski","F","6-10","Sr.","Burlington, Ill."],["12","Bryson Howard","G","6-4","Fr.","Dallas, Texas"],["13","John Blackwell","G","6-5","Sr.","Bloomfield Hills, Mich."],["14","Cameron Williams","F","7-0","Fr.","Phoenix, Ariz."],["15","Maxime Meyer","C","7-1","Fr.","Toronto, Canada"],["21","Patrick Ngongba II","C","6-11","Jr.","Manassas, Va."],["26","Jacob Theodosiou","G","6-4","Sr.","Waterloo, Canada"],["30","Joaquim Boumtje Boumtje","C","7-2","Fr.","Oviedo, Fla."],["50","Brock Davis","G","6-5","Sr.","Washington"],["55","Nick Arnold","G","5-11","Fr.","Mooresville, N.C."]]}};
  var TEAMS = {
    away: { n: 'Duke', rank: 13, rec: '5-2', k: 'DUKE', r: 'DUKE', logo: 'https://a.espncdn.com/i/teamlogos/ncaa/500/150.png' },
    home: { n: 'Florida', rank: 3, rec: '7-1', k: 'FLA', r: 'FLA', logo: 'https://a.espncdn.com/i/teamlogos/ncaa/500/57.png' }
  };
  var TABS = [['plays', 'Plays'], ['box', 'Box score'], ['stats', 'Team stats'], ['ros', 'Rosters']];
  var now = function () { return typeof window.__GBGC_NOW === 'number' ? window.__GBGC_NOW : Date.now(); };
  var onMag = function () { return /^\/magazine\/?$/.test(location.pathname); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var D = null, timer = 0, tick = 0, root = null, bar = null;
  var tab = 'ros', userTab = false, sel = 'home', more = false, last = {};

  var css = '#gbgc,#gbgc-bar{font-family:Barlow,sans-serif;box-sizing:border-box}#gbgc *,#gbgc-bar *{box-sizing:border-box;font-family:inherit}' +
    '#gbgc-bar{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 14px;background:#08143A;color:#fff;border-left:4px solid #FA4616;text-decoration:none;font-size:15px;font-weight:700;line-height:1.2}' +
    '#gbgc-bar .gb-live{background:#FA4616;color:#fff;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:3px 6px 2px;flex:none}#gbgc-bar .gb-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gbgc-bar .gb-go{flex:none;color:#FFB39A;font-size:13px;text-transform:uppercase;letter-spacing:.06em}' +
    '#gbgc{display:block;margin:0;padding:20px 16px 28px;background:#08143A;color:#fff;scroll-margin-top:70px;overflow:hidden;-webkit-text-size-adjust:100%}#gbgc .gb-in{max-width:820px;margin:0 auto}' +
    '#gbgc .gb-k{margin:0 0 10px;font:800 13px/1 Barlow,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#FFB39A}' +
    '#gbgc .gb-card{background:#0D1B4C;border:1px solid #23346A;border-radius:16px;overflow:hidden}' +
    '#gbgc .gb-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:12px 12px 0}#gbgc .gb-chip{display:inline-flex;align-items:center;gap:6px;min-height:26px;padding:3px 10px;border-radius:13px;background:#162866;color:#D5DAEA;font-size:13px;font-weight:600;line-height:1.1}' +
    '#gbgc .gb-chip.on{background:#1B2F78;color:#fff;font-weight:700}#gbgc .gb-chip.lv{background:#162866;box-shadow:inset 0 0 0 1px #FA4616;color:#fff;font-weight:800;letter-spacing:.08em;text-transform:uppercase}#gbgc .gb-dot{width:8px;height:8px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 0 0 rgba(255,59,59,.7);animation:gbgcp 1.4s ease-out infinite}' +
    '@keyframes gbgcp{0%{box-shadow:0 0 0 0 rgba(255,59,59,.7)}70%{box-shadow:0 0 0 7px rgba(255,59,59,0)}100%{box-shadow:0 0 0 0 rgba(255,59,59,0)}}@media(prefers-reduced-motion:reduce){#gbgc .gb-dot{animation:none}}' +
    '#gbgc .gb-sbd{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:4px;padding:16px 8px 14px}' +
    '#gbgc .gb-tm{display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0}#gbgc .gb-lg{width:52px;height:52px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}#gbgc .gb-lg img{width:40px;height:40px;object-fit:contain;display:block}' +
    '#gbgc .gb-tn{margin:8px 0 0;font:800 20px/1.05 "Barlow Condensed",Barlow,sans-serif;text-transform:uppercase;letter-spacing:.01em;overflow-wrap:normal;word-break:normal}#gbgc .gb-tr{margin:3px 0 0;font-size:13px;line-height:1.25;color:#D5DAEA}' +
    '#gbgc .gb-ct{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 4px}#gbgc .gb-scs{display:flex;align-items:center;justify-content:center;gap:8px;font:800 46px/1 "Barlow Condensed",Barlow,sans-serif;font-variant-numeric:tabular-nums}' +
    '#gbgc .gb-scs span{color:#9FB0E8}#gbgc .gb-scs span.w{color:#fff}#gbgc .gb-scs i{font-style:normal;color:#5E70B5;font-size:34px}#gbgc .gb-stt{margin:6px 0 0;font-size:16px;font-weight:700;color:#fff;line-height:1.2}#gbgc .gb-tip{margin:0;font:800 26px/1.05 "Barlow Condensed",Barlow,sans-serif;color:#fff}' +
    '#gbgc .gb-cd{display:block;margin-top:6px;font-size:14px;font-weight:700;color:#FFB39A;font-variant-numeric:tabular-nums}#gbgc .gb-mt{margin:0;padding:0 12px 14px;text-align:center;font-size:13px;color:#9FB0E8}' +
    '#gbgc .gb-wp{padding:0 14px 12px}#gbgc .gb-wpl{display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:700;color:#D5DAEA;margin-bottom:5px}#gbgc .gb-wpl em{font-style:normal;letter-spacing:.1em;text-transform:uppercase;color:#9FB0E8}' +
    '#gbgc .gb-wpb{display:flex;height:8px;border-radius:4px;overflow:hidden;background:#23346A}#gbgc .gb-wpb b{display:block;height:100%}#gbgc .gb-wpb .a{background:#9FB0E8}#gbgc .gb-wpb .h{background:#FA4616}' +
    '#gbgc .gb-ld{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-top:1px solid #23346A;font-size:14px;line-height:1.25;color:#D5DAEA}#gbgc .gb-ld span{flex:1 1 0;min-width:0}#gbgc .gb-ld span:last-child{text-align:right}#gbgc .gb-ld i{font-style:normal;font-weight:800;color:#FFB39A;margin-right:4px;font-size:12px;letter-spacing:.06em}#gbgc .gb-ld b{color:#fff;font-weight:800}' +
    '#gbgc .gb-tabs{display:flex;border-top:1px solid #23346A;border-bottom:1px solid #23346A;background:#0A1640}#gbgc .gb-tb{flex:1 1 0;min-width:0;min-height:44px;margin:0;padding:0 2px!important;border:0!important;border-bottom:3px solid transparent!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;color:#9FB0E8;font:800 17px/1 "Barlow Condensed",Barlow,sans-serif!important;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;cursor:pointer;-webkit-appearance:none;appearance:none}' +
    '#gbgc .gb-tb[aria-selected="true"]{color:#fff;border-bottom-color:#FA4616!important;background:#0D1B4C!important}#gbgc .gb-tb:focus-visible,#gbgc .gb-sg button:focus-visible,#gbgc .gb-more:focus-visible,#gbgc a:focus-visible{outline:3px solid #FFB39A;outline-offset:-3px}' +
    '#gbgc .gb-pn{padding:12px 12px 14px;min-height:140px}#gbgc .gb-em{margin:18px 0;text-align:center;font-size:15px;color:#D5DAEA}' +
    '#gbgc .gb-sg{display:flex;gap:0;margin:0 0 12px;border:1px solid #2C4086;border-radius:22px;overflow:hidden}#gbgc .gb-sg button{flex:1 1 0;min-height:44px;margin:0;padding:0 10px;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;color:#D5DAEA;font:700 16px/1 Barlow,sans-serif;cursor:pointer;-webkit-appearance:none;appearance:none}#gbgc .gb-sg button[aria-pressed="true"]{background:#FA4616!important;color:#08143A;font-weight:800}' +
    '#gbgc .gb-pl{margin:0;padding:0;list-style:none}#gbgc .gb-dv{margin:12px 0 4px;padding:0 0 4px;border-bottom:1px solid #2C4086;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#FFB39A}#gbgc .gb-dv:first-child{margin-top:0}' +
    '#gbgc .gb-p{display:flex;gap:10px;align-items:flex-start;padding:9px 6px 9px 8px;border-bottom:1px solid #1A2A5E;border-left:3px solid transparent;font-size:15px;line-height:1.3}#gbgc .gb-p time{flex:none;width:44px;font-weight:700;color:#9FB0E8;font-variant-numeric:tabular-nums}#gbgc .gb-p div{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}' +
    '#gbgc .gb-p.sc{background:#14286C;border-left-color:#FA4616;color:#fff;font-weight:600}#gbgc .gb-ch{display:inline-block;margin-top:5px;padding:2px 8px;border-radius:10px;background:#FA4616;color:#08143A;font-size:12px;font-weight:800;letter-spacing:.04em;font-variant-numeric:tabular-nums}' +
    '#gbgc .gb-more{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin:10px 0 0;padding:0 12px;border:1px solid #2C4086;border-radius:22px;background:transparent!important;box-shadow:none!important;color:#fff;font:700 15px/1 Barlow,sans-serif;cursor:pointer;-webkit-appearance:none;appearance:none}' +
    '#gbgc .gb-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #23346A;border-radius:10px}#gbgc table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;font-variant-numeric:tabular-nums}' +
    '#gbgc th{padding:8px 6px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#9FB0E8;text-align:right;background:#0A1640;white-space:nowrap}#gbgc td{padding:8px 5px;border-top:1px solid #1A2A5E;text-align:right;white-space:nowrap;background:#0D1B4C}' +
    '#gbgc th:first-child,#gbgc td:first-child{position:sticky;left:0;z-index:1;text-align:left;padding-left:8px;white-space:nowrap;min-width:122px;max-width:150px;box-shadow:2px 0 0 #23346A}#gbgc td b{color:#fff;font-weight:800}#gbgc td.n{font-weight:700;color:#fff;line-height:1.15}#gbgc td.n em{font-style:normal;display:inline-block;min-width:20px;margin-right:4px;color:#FFB39A;font-weight:800}' +
    '#gbgc tr.tt td{font-weight:800;color:#fff;background:#14286C}#gbgc .gb-x{display:none}@media(min-width:600px){#gbgc .gb-x{display:table-cell}}' +
    '#gbgc .gb-cmp{margin:0;padding:0;list-style:none}#gbgc .gb-cmp li{padding:10px 2px 12px}#gbgc .gb-cr{display:flex;align-items:baseline;justify-content:space-between;gap:8px}#gbgc .gb-cr b{flex:none;min-width:48px;font:800 22px/1 "Barlow Condensed",Barlow,sans-serif;color:#9FB0E8;font-variant-numeric:tabular-nums}#gbgc .gb-cr b.w{color:#fff}#gbgc .gb-cr b:last-child{text-align:right}#gbgc .gb-cr span{flex:1 1 auto;text-align:center;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#D5DAEA}' +
    '#gbgc .gb-bar{display:flex;gap:3px;height:8px;margin-top:6px}#gbgc .gb-bar i{display:block;height:100%;min-width:3px;border-radius:4px}#gbgc .gb-bar .a{background:#9FB0E8}#gbgc .gb-bar .h{background:#FA4616}#gbgc .gb-bar .l{opacity:.45}' +
    '#gbgc .gb-cl{margin:0 0 4px;display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#9FB0E8}' +
    '#gbgc .gb-ro{margin:0;padding:0;list-style:none}#gbgc .gb-ro li{display:flex;align-items:center;gap:12px;padding:9px 2px;border-bottom:1px solid #1A2A5E}#gbgc .gb-jb{flex:none;display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#1B2F78;color:#fff;font:800 18px/1 "Barlow Condensed",Barlow,sans-serif}#gbgc .gb-ro div{min-width:0;flex:1 1 auto}#gbgc .gb-ro strong{display:block;font-size:17px;font-weight:700;line-height:1.15;color:#fff}#gbgc .gb-ro small{display:block;margin-top:2px;font-size:13px;line-height:1.25;color:#9FB0E8}#gbgc .gb-co{margin:10px 0 0;font-size:14px;color:#D5DAEA}' +
    '#gbgc a.gb-btn{display:flex;align-items:center;justify-content:center;min-height:52px;margin:14px 0 0;padding:12px 16px;line-height:1.2;text-align:center;border-radius:12px;background:#FA4616;color:#08143A;font-weight:800;font-size:17px;letter-spacing:.05em;text-transform:uppercase;text-decoration:none}' +
    '#gbgc a.gb-l{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:4px;padding:8px 6px;text-align:center;color:#fff;font-weight:700;font-size:15px;line-height:1.25;text-decoration:underline;text-decoration-color:#FA4616;text-underline-offset:3px}#gbgc .gb-src{margin:8px 0 0;text-align:center;font-size:12px;line-height:1.35;color:#9FB0E8}' +
    '@media(min-width:768px){#gbgc{padding:30px 32px 36px}#gbgc .gb-scs{font-size:72px;gap:14px}#gbgc .gb-tn{font-size:30px}#gbgc .gb-lg{width:72px;height:72px}#gbgc .gb-lg img{width:56px;height:56px}#gbgc .gb-tip{font-size:44px}#gbgc .gb-cd{font-size:17px}#gbgc .gb-pn{padding:16px 18px 18px}#gbgc .gb-tb{font-size:19px}#gbgc .gb-chips{padding:14px 16px 0}#gbgc .gb-sbd{padding:22px 24px 18px}#gbgc .gb-wp,#gbgc .gb-ld{padding-left:20px;padding-right:20px}#gbgc td,#gbgc th{padding:9px 10px}#gbgc td:first-child,#gbgc th:first-child{max-width:190px;min-width:170px}}';

  function parse(j) {
    var c = j.header.competitions[0], ty = (c.status && c.status.type) || {};
    var t = { away: null, home: null };
    c.competitors.forEach(function (x) { t[x.homeAway] = x; });
    return { c: c, ty: ty, st: c.status || {}, t: t, j: j };
  }
  function nm(x, side) { return (x && x.team && (x.team.location || x.team.shortDisplayName)) || TEAMS[side].n; }
  function stat(team, name) { var s = (team.statistics || []).filter(function (z) { return z.name === name; })[0]; return s ? String(s.displayValue == null ? '' : s.displayValue) : ''; }
  function stateOf(p) { return p.ty.state === 'pre' ? 'pre' : (p.ty.completed || p.ty.state === 'post') ? 'post' : 'in'; }
  function lead(a, h) { return h >= a ? 'home' : 'away'; }
  function scoreStr(p) { var a = +p.t.away.score || 0, h = +p.t.home.score || 0; return h >= a ? nm(p.t.home, 'home') + ' ' + h + ', ' + nm(p.t.away, 'away') + ' ' + a : nm(p.t.away, 'away') + ' ' + a + ', ' + nm(p.t.home, 'home') + ' ' + h; }
  function perLbl(n) { return n === 1 ? '1st half' : n === 2 ? '2nd half' : n === 3 ? 'Overtime' : (n - 2) + 'OT'; }
  function periods(p) {
    var n = +p.st.period || 0;
    if (!n) n = Math.max((p.t.away.linescores || []).length, (p.t.home.linescores || []).length);
    if (!n) { var pl = p.j.plays || []; n = pl.length && pl[pl.length - 1].period ? +pl[pl.length - 1].period.number || 0 : 0; }
    return n;
  }
  function otTag(n) { return n > 2 ? ' (' + (n === 3 ? 'OT' : (n - 2) + 'OT') + ')' : ''; }
  function barText(p) {
    var s = p ? stateOf(p) : 'pre';
    if (s === 'pre') return ['Tonight', 'No. 3 Florida vs. No. 13 Duke, 9:30 p.m. ET, ESPN', 'Game Center'];
    if (s === 'post') return ['Final', scoreStr(p), 'Box score'];
    if (p.ty.name === 'STATUS_HALFTIME') return ['Live', 'Halftime: ' + scoreStr(p), 'Game Center'];
    var n = periods(p);
    return ['Live', scoreStr(p) + ' · ' + (n > 2 ? 'OT' : (n === 1 ? '1st' : '2nd')) + ' ' + (p.st.displayClock || ''), 'Game Center'];
  }
  function cdText() {
    var ms = TIP - now(); if (ms <= 0) return 'Starting soon';
    var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return 'Tipoff in ' + h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  function info(p, side) {
    var T = TEAMS[side], x = p ? p.t[side] : null, tm = (x && x.team) || {};
    var rank, rec, logo = '';
    if (!p) { rank = T.rank; rec = T.rec; }
    else {
      var r = (x.curatedRank && +x.curatedRank.current) || +x.rank || 0; rank = r >= 1 && r <= 25 ? r : 0;
      var rc = x.records || x.record; rec = (rc && rc[0] && (rc[0].summary || rc[0].displayValue)) || '';
    }
    logo = (tm.logos && tm.logos[0] && tm.logos[0].href) || tm.logo || T.logo;
    if (!/^https:\/\//.test(logo)) logo = T.logo;
    return { n: nm(x, side), rank: rank, rec: rec, logo: logo, abbr: tm.abbreviation || T.k, score: x ? (x.score == null ? '' : String(x.score)) : '' };
  }
  function teamHtml(p, side) {
    var i = info(p, side), meta = (i.rank ? 'No. ' + i.rank : '') + (i.rank && i.rec ? ' · ' : '') + i.rec;
    return '<div class="gb-tm"><span class="gb-lg"><img src="' + esc(i.logo) + '" alt="" width="40" height="40" loading="lazy"></span><p class="gb-tn">' + esc(i.n) + '</p>' + (meta ? '<p class="gb-tr">' + esc(meta) + '</p>' : '') + '</div>';
  }
  function headHtml(p, s) {
    var chips = '<div class="gb-chips"><span class="gb-chip">SEC-ACC Challenge</span><span class="gb-chip">Tue., Dec. 1, 2026</span>' +
      (s === 'in' ? '<span class="gb-chip lv"><span class="gb-dot" aria-hidden="true"></span>Live</span>' : s === 'post' ? '<span class="gb-chip on">Final</span>' : '<span class="gb-chip on">Tonight</span>') + '</div>';
    var mid;
    if (!p || s === 'pre') mid = '<p class="gb-tip">9:30 p.m. ET</p><span class="gb-cd">' + esc(cdText()) + '</span>';
    else {
      var a = +p.t.away.score || 0, h = +p.t.home.score || 0, ld = a === h ? '' : lead(a, h), st;
      if (s === 'post') st = 'Final' + otTag(periods(p));
      else if (p.ty.name === 'STATUS_HALFTIME') st = 'Halftime';
      else st = perLbl(periods(p) || 1) + (p.st.displayClock ? ' · ' + p.st.displayClock : '');
      mid = '<div class="gb-scs" aria-label="' + esc(scoreStr(p)) + '"><span class="' + (ld !== 'home' ? 'w' : '') + '">' + esc(p.t.away.score || '0') + '</span><i aria-hidden="true">–</i><span class="' + (ld !== 'away' ? 'w' : '') + '">' + esc(p.t.home.score || '0') + '</span></div><p class="gb-stt">' + esc(st) + '</p>';
    }
    return chips + '<div class="gb-sbd">' + teamHtml(p, 'away') + '<div class="gb-ct">' + mid + '</div>' + teamHtml(p, 'home') + '</div>' + (!p || s === 'pre' ? '<p class="gb-mt">ESPN · O’Connell Center, Gainesville</p>' : '');
  }
  function wpHtml(p, s) {
    var w = (p && s === 'in' && p.j.winprobability) || [], v = w.length ? w[w.length - 1].homeWinPercentage : null;
    if (typeof v !== 'number' || isNaN(v)) return '';
    var h = Math.round((v > 1 ? v : v * 100)); h = Math.max(0, Math.min(100, h));
    return '<div class="gb-wp"><div class="gb-wpl"><span>' + esc(nm(p.t.away, 'away')) + ' ' + (100 - h) + '%</span><em>Win probability</em><span>' + esc(nm(p.t.home, 'home')) + ' ' + h + '%</span></div><div class="gb-wpb" role="img" aria-label="Win probability: ' + esc(nm(p.t.home, 'home')) + ' ' + h + ' percent"><b class="a" style="width:' + (100 - h) + '%"></b><b class="h" style="width:' + h + '%"></b></div></div>';
  }
  function players(p) {
    var ps = (p.j.boxscore && p.j.boxscore.players) || [], res = {};
    ps.forEach(function (t) {
      var blk = (t.statistics || [])[0]; if (!blk) return; var lab = blk.labels || [];
      var ix = function (k) { return lab.indexOf(k); };
      var row = function (st) { return function (k) { var i = ix(k); return i < 0 || !st ? '' : (st[i] == null ? '' : String(st[i])); }; };
      var list = (blk.athletes || []).filter(function (a) { var g = row(a.stats); return a.stats && a.stats.length && (g('MIN') !== '0' || g('PTS') !== '0'); }).map(function (a) {
        var g = row(a.stats), at = a.athlete || {};
        return { n: at.shortName || at.displayName || '', j: at.jersey || '', min: g('MIN'), pts: +g('PTS') || 0, reb: g('REB'), ast: g('AST'), fg: g('FG'), tp: g('3PT'), to: g('TO'), stl: g('STL'), blk: g('BLK'), pf: g('PF') };
      });
      var tg = row(blk.totals && blk.totals.length ? blk.totals : null);
      res[t.team.id] = { list: list, tot: blk.totals && blk.totals.length ? { min: '', pts: tg('PTS'), reb: tg('REB'), ast: tg('AST'), fg: tg('FG'), tp: tg('3PT'), to: tg('TO'), stl: tg('STL'), blk: tg('BLK'), pf: tg('PF') } : null };
    });
    return res;
  }
  function leadersHtml(p, s, pl) {
    if (s === 'pre') return '';
    var out = [];
    ['away', 'home'].forEach(function (side) {
      var e = pl[p.t[side].team.id], arr = e ? e.list.slice().sort(function (a, b) { return b.pts - a.pts; }) : [];
      if (arr.length && arr[0].pts > 0) out.push('<span><i>' + esc(info(p, side).abbr) + '</i><b>' + esc(arr[0].n) + '</b> ' + arr[0].pts + ' pts</span>'); else out.push('<span></span>');
    });
    return out[0] === '<span></span>' && out[1] === '<span></span>' ? '' : '<div class="gb-ld">' + out.join('') + '</div>';
  }
  function playsHtml(p, s) {
    var pl = p ? (p.j.plays || []) : []; if (!pl.length) return '<p class="gb-em">Play-by-play appears once the game tips off.</p>';
    var arr = pl.slice(-40).reverse(), shown = more ? arr : arr.slice(0, 12), lastP = null, out = '<ol class="gb-pl">';
    shown.forEach(function (x) {
      var n = x.period && +x.period.number || 0;
      if (n && n !== lastP) { out += '<li class="gb-dv">' + esc(perLbl(n)) + '</li>'; lastP = n; }
      var clk = (x.clock && x.clock.displayValue) || '', sc = x.scoringPlay;
      out += '<li class="gb-p' + (sc ? ' sc' : '') + '"><time>' + esc(clk) + '</time><div>' + esc(x.text || '') + (sc ? '<br><span class="gb-ch">' + esc(info(p, 'away').abbr + ' ' + x.awayScore + ' · ' + info(p, 'home').abbr + ' ' + x.homeScore) + '</span>' : '') + '</div></li>';
    });
    out += '</ol>';
    if (arr.length > 12) out += '<button type="button" class="gb-more" data-more="1" aria-expanded="' + (more ? 'true' : 'false') + '">' + (more ? 'Show fewer plays' : 'Show all ' + arr.length + ' recent plays') + '</button>';
    return out;
  }
  function toggle(p) {
    var h = p ? nm(p.t.home, 'home') : TEAMS.home.n, a = p ? nm(p.t.away, 'away') : TEAMS.away.n;
    return '<div class="gb-sg" role="group" aria-label="Choose a team"><button type="button" data-side="home" aria-pressed="' + (sel === 'home') + '">' + esc(h) + '</button><button type="button" data-side="away" aria-pressed="' + (sel === 'away') + '">' + esc(a) + '</button></div>';
  }
  function boxHtml(p, s, pl) {
    var e = p && s !== 'pre' ? pl[p.t[sel].team.id] : null;
    if (!e || !e.list.length) return (p ? toggle(p) : '') + '<p class="gb-em">The box score appears once the game tips off.</p>';
    var cell = function (a) { return '<td>' + esc(a.min) + '</td><td><b>' + a.pts + '</b></td><td>' + esc(a.reb) + '</td><td>' + esc(a.ast) + '</td><td>' + esc(a.fg) + '</td><td>' + esc(a.tp) + '</td><td class="gb-x">' + esc(a.stl) + '</td><td class="gb-x">' + esc(a.blk) + '</td><td class="gb-x">' + esc(a.to) + '</td><td class="gb-x">' + esc(a.pf) + '</td>'; };
    var out = toggle(p) + '<div class="gb-wrap"><table><thead><tr><th>Player</th><th>Min</th><th>Pts</th><th>Reb</th><th>Ast</th><th>FG</th><th>3PT</th><th class="gb-x">Stl</th><th class="gb-x">Blk</th><th class="gb-x">TO</th><th class="gb-x">PF</th></tr></thead><tbody>';
    e.list.forEach(function (a) { out += '<tr><td class="n">' + (a.j ? '<em>' + esc(a.j) + '</em>' : '') + esc(a.n) + '</td>' + cell(a) + '</tr>'; });
    if (e.tot) { var t = e.tot; out += '<tr class="tt"><td>Team</td><td></td><td>' + esc(t.pts) + '</td><td>' + esc(t.reb) + '</td><td>' + esc(t.ast) + '</td><td>' + esc(t.fg) + '</td><td>' + esc(t.tp) + '</td><td class="gb-x">' + esc(t.stl) + '</td><td class="gb-x">' + esc(t.blk) + '</td><td class="gb-x">' + esc(t.to) + '</td><td class="gb-x">' + esc(t.pf) + '</td></tr>'; }
    return out + '</tbody></table></div>';
  }
  function statsHtml(p, s) {
    var bt = p && s !== 'pre' ? ((p.j.boxscore && p.j.boxscore.teams) || []) : [], empty = '<p class="gb-em">Team stats appear once the game tips off.</p>';
    if (!bt.length) return empty;
    var byId = {}; bt.forEach(function (t) { byId[t.team.id] = t; });
    var A = byId[p.t.away.team.id], H = byId[p.t.home.team.id]; if (!A || !H) return empty;
    var P = function (k) { return function (t) { var v = stat(t, k); return v ? v + '%' : ''; }; }, N = function (k) { return function (t) { return stat(t, k); }; };
    var rows = [['FG%', P('fieldGoalPct')], ['3P%', P('threePointFieldGoalPct')], ['FT%', P('freeThrowPct')], ['Rebounds', N('totalRebounds')], ['Assists', N('assists')],
      ['Turnovers', function (t) { return stat(t, 'totalTurnovers') || stat(t, 'turnovers'); }], ['Steals', N('steals')], ['Blocks', N('blocks')], ['Points in the paint', N('pointsInPaint')], ['Fast-break points', N('fastBreakPoints')], ['Points off turnovers', N('turnoverPoints')]];
    var out = '';
    rows.forEach(function (r) {
      var a = r[1](A), h = r[1](H); if (!a && !h) return;
      var an = parseFloat(a) || 0, hn = parseFloat(h) || 0, tot = an + hn, ap = tot ? Math.round(an / tot * 100) : 50;
      out += '<li><div class="gb-cr"><b class="' + (an > hn ? 'w' : '') + '">' + esc(a || '-') + '</b><span>' + esc(r[0]) + '</span><b class="' + (hn > an ? 'w' : '') + '">' + esc(h || '-') + '</b></div><div class="gb-bar" aria-hidden="true"><i class="a' + (hn > an ? ' l' : '') + '" style="width:' + ap + '%"></i><i class="h' + (an > hn ? ' l' : '') + '" style="width:' + (100 - ap) + '%"></i></div></li>';
    });
    if (!out) return empty;
    return '<div class="gb-cl"><span>' + esc(nm(p.t.away, 'away')) + '</span><span>' + esc(nm(p.t.home, 'home')) + '</span></div><ul class="gb-cmp">' + out + '</ul>';
  }
  function rosHtml(p) {
    var k = sel === 'home' ? 'FLA' : 'DUKE', R = ROSTERS[k], out = toggle(p);
    if (!R) return out + '<p class="gb-em">Roster not available.</p>';
    out += '<ul class="gb-ro">' + R.players.map(function (r) {
      return '<li><span class="gb-jb">' + esc(r[0]) + '</span><div><strong>' + esc(r[1]) + '</strong><small>' + esc([r[2], r[3], r[4], r[5]].filter(Boolean).join(' · ')) + '</small></div></li>';
    }).join('') + '</ul>';
    return out + (R.coach ? '<p class="gb-co">Coach ' + esc(R.coach) + '</p>' : '');
  }
  function panelHtml(p, s) {
    if (tab === 'plays') return playsHtml(p, s);
    if (tab === 'box') return boxHtml(p, s, p && s !== 'pre' ? players(p) : {});
    if (tab === 'stats') return statsHtml(p, s);
    return rosHtml(p);
  }
  function skeleton() {
    root.innerHTML = '<div class="gb-in"><p class="gb-k">Game Center</p><div class="gb-card"><div id="gbgc-hd"></div><div id="gbgc-wp"></div><div id="gbgc-ld"></div>' +
      '<div class="gb-tabs" role="tablist" aria-label="Game Center sections" id="gbgc-tabs">' + TABS.map(function (t) { return '<button type="button" role="tab" class="gb-tb" id="gbgc-t-' + t[0] + '" data-tab="' + t[0] + '" aria-controls="gbgc-pn">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="gb-pn" id="gbgc-pn" role="tabpanel"></div></div>' +
      '<a class="gb-btn" href="/group/the-gatorbait-board/discussion">Talk about the game on the GatorBait Board</a>' +
      '<a class="gb-l" href="/post/the-big-question-for-florida-duke-where-is-the-defense">Read Franz Beard’s preview: Where is the defense?</a><p class="gb-src" id="gbgc-ft"></p></div>';
    last = {};
  }
  function put(id, html) { if (last[id] === html) return false; last[id] = html; var el = root.querySelector('#' + id); if (el) el.innerHTML = html; return true; }
  function setTabs() {
    [].forEach.call(root.querySelectorAll('.gb-tb'), function (b) { var on = b.getAttribute('data-tab') === tab; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var pn = root.querySelector('#gbgc-pn'); if (pn) pn.setAttribute('aria-labelledby', 'gbgc-t-' + tab);
  }
  function defTab(s) { return s === 'pre' ? 'ros' : s === 'in' ? 'plays' : 'box'; }
  function render() {
    if (!root) return;
    var p = D ? parse(D) : null, s = p ? stateOf(p) : 'pre';
    if (!userTab) tab = defTab(s);
    if (!root.querySelector('#gbgc-hd')) skeleton();
    var pl = p && s !== 'pre' ? players(p) : {};
    put('gbgc-hd', headHtml(p, s)); put('gbgc-wp', wpHtml(p, s)); put('gbgc-ld', p ? leadersHtml(p, s, pl) : '');
    setTabs();
    var pn = root.querySelector('#gbgc-pn'), sx = [], html = panelHtml(p, s);
    if (last.pn !== html) {
      [].forEach.call(pn.querySelectorAll('.gb-wrap'), function (w) { sx.push(w.scrollLeft); });
      last.pn = html; pn.innerHTML = html;
      [].forEach.call(pn.querySelectorAll('.gb-wrap'), function (w, i) { if (sx[i]) w.scrollLeft = sx[i]; });
    }
    var ft = 'Live numbers: ESPN' + (s === 'in' ? '. Refreshes every 20 seconds.' : s === 'post' ? '. Final numbers. The GatorBait game story follows after the game.' : '. Numbers update here once the game tips off.');
    put('gbgc-ft', esc(ft));
    if (bar) { var b = barText(p); bar.innerHTML = '<span class="gb-live">' + esc(b[0]) + '</span><span class="gb-t">' + esc(b[1]) + '</span><span class="gb-go">' + esc(b[2]) + ' &rarr;</span>'; }
  }
  function onClick(e) {
    var t = e.target.closest ? e.target.closest('[data-tab],[data-side],[data-more]') : null; if (!t || !root.contains(t)) return;
    if (t.hasAttribute('data-tab')) { tab = t.getAttribute('data-tab'); userTab = true; render(); return; }
    var key = t.hasAttribute('data-side') ? 'side=' + t.getAttribute('data-side') : 'more=1';
    if (t.hasAttribute('data-side')) sel = t.getAttribute('data-side'); else more = !more;
    render();
    var again = root.querySelector('[data-' + (key === 'more=1' ? 'more' : 'side="' + sel + '"') + ']'); if (again && again.focus) again.focus();
  }
  function onKey(e) {
    var t = e.target; if (!t || !t.getAttribute || t.getAttribute('role') !== 'tab') return;
    var ids = TABS.map(function (x) { return x[0]; }), i = ids.indexOf(t.getAttribute('data-tab')), n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % ids.length; else if (e.key === 'ArrowLeft') n = (i + ids.length - 1) % ids.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = ids.length - 1;
    if (n < 0) return; e.preventDefault(); tab = ids[n]; userTab = true; render(); var b = root.querySelector('#gbgc-t-' + tab); if (b) b.focus();
  }
  function onImgErr(e) { var i = e.target; if (i && i.tagName === 'IMG') i.style.display = 'none'; }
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
  function teardown() { clearTimeout(timer); clearInterval(tick); tick = 0; if (root && root.parentNode) root.parentNode.removeChild(root); if (bar && bar.parentNode) bar.parentNode.removeChild(bar); root = bar = null; last = {}; var s = document.getElementById('gbgc-css'); if (s) s.remove(); }
  function tickCd() {
    if (!root) return; var el = root.querySelector('.gb-cd'); if (!el) return;
    var tx = cdText(); if (el.textContent !== tx) el.textContent = tx;
  }
  function mount() {
    if (!onMag()) { teardown(); return; }
    if (now() < SHOW_FROM || now() > SHOW_UNTIL) return;
    if (root && document.body.contains(root)) return;
    var page = document.getElementById('gbm-magazine-page'); if (!page) return;
    var cap = page.querySelector('.pm-capb') || page.querySelector('#pm-cover'); var wrap = page.querySelector('.pm-wrap'); if (!cap || !wrap) return;
    if (!document.getElementById('gbgc-css')) { var st = document.createElement('style'); st.id = 'gbgc-css'; st.textContent = css; document.head.appendChild(st); }
    root = document.createElement('section'); root.id = 'gbgc'; root.setAttribute('aria-label', 'Game Center: Florida vs. Duke');
    root.addEventListener('click', onClick); root.addEventListener('keydown', onKey); root.addEventListener('error', onImgErr, true);
    bar = document.createElement('a'); bar.id = 'gbgc-bar'; bar.href = '#gbgc';
    bar.addEventListener('click', function (e) { e.preventDefault(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    cap.parentNode.insertBefore(root, cap.nextSibling); wrap.parentNode.insertBefore(bar, wrap);
    clearInterval(tick); tick = setInterval(tickCd, 1000);
    render(); load().then(schedule);
  }
  var mo = null, t0 = 0;
  function watch() { mount(); if (!window.MutationObserver) return; if (mo) mo.disconnect(); mo = new MutationObserver(function () { if (t0) return; t0 = setTimeout(function () { t0 = 0; mount(); }, 150); }); mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { if (mo) { mo.disconnect(); mo = null; } }, 30000); }
  window.addEventListener('popstate', function () { setTimeout(watch, 50); }); window.addEventListener('gbmroutechange', function () { setTimeout(watch, 50); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && root) { load().then(schedule); } });
  watch();
})();

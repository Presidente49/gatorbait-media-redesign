/* GatorBait Game Center: Florida vs. Duke, Tue. Dec. 1, 2026 (ESPN event 401906775).
   Time-boxed module for the Magazine page. The reader's browser pulls live numbers from ESPN; nothing is republished during the game.
   Tabbed score card (Plays, Box score, Team stats, Rosters) plus an Around the league scoreboard (ESPN, all other D-I games). Kill switch: disable the loader embed. Self-removes after SHOW_UNTIL. Barlow only. */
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
  /* Stable layout (Dec. 1): a refresh must never move what sits below the card. Heights only grow (hold), the logos are reused, and nothing above the reader's screen re-renders until the card is back near it (dirty). */
  var hold = {}, dirty = false, fl = 0;
  function grow(el, k) { if (!el) return; var h = el.offsetHeight; if (h > (hold[k] || 0)) { hold[k] = h; el.style.minHeight = h + 'px'; } }
  function free(k, el) { hold[k] = 0; if (el) el.style.minHeight = ''; }
  function away() { if (!root) return false; var r = root.getBoundingClientRect(); return r.bottom < 160; }
  function setHtml(el, html) {
    var old = {}; [].forEach.call(el.querySelectorAll('img'), function (i) { (old[i.getAttribute('src')] = old[i.getAttribute('src')] || []).push(i); });
    el.innerHTML = html;
    [].forEach.call(el.querySelectorAll('img'), function (i) { var o = old[i.getAttribute('src')]; if (o && o.length) { var n = o.shift(); if (n !== i) i.parentNode.replaceChild(n, i); } });
  }
  function onScroll() { if (!dirty || fl) return; fl = requestAnimationFrame(function () { fl = 0; if (dirty && root && !away()) { dirty = false; render(); } }); }

  var css = [
    '#gbgc,#gbgc-bar{font-family:Barlow,Arial,sans-serif;box-sizing:border-box}#gbgc *,#gbgc-bar *{box-sizing:border-box;font-family:inherit}',
    '#gbgc-bar{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 14px;background:#060B1C;color:#fff;border-left:4px solid #FA4616;text-decoration:none;font-size:15px;font-weight:700;line-height:1.2}',
    '#gbgc-bar .gb-live{background:#FA4616;color:#fff;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:3px 6px 2px;flex:none}#gbgc-bar .gb-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gbgc-bar .gb-go{flex:none;color:#FF9A75;font-size:13px;text-transform:uppercase;letter-spacing:.06em}',
    /* panel: same width as the Magazine column, calm near-black navy */
    '#gbgc{display:block;width:100%;margin:0;padding:18px 14px 22px;background:#060B1C;color:#fff;border:1px solid #1A1F2E;border-radius:16px;scroll-margin-top:70px;overflow:hidden;-webkit-text-size-adjust:100%}#gbgc .gb-in{width:100%;max-width:none;margin:0}',
    '#gbgc .gb-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:22px;align-items:start}#gbgc .gb-main,#gbgc .gb-lgs{min-width:0;margin:0!important;padding:0}',
    '#gbgc .gb-k{margin:0 0 10px;font:800 13px/1 Barlow,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#FF9A75}',
    '#gbgc .gb-card{background:#0D1222;border:1px solid #2A2F3E;border-radius:14px;overflow:hidden}',
    '#gbgc .gb-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:12px 12px 0}#gbgc .gb-chip{display:inline-flex;align-items:center;gap:6px;min-height:26px;padding:3px 10px;border-radius:13px;background:#141929;color:#D3D6E0;font-size:13px;font-weight:600;line-height:1.1}',
    '#gbgc .gb-chip.on{background:#141929;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px #444A5C}#gbgc .gb-chip.lv{box-shadow:inset 0 0 0 1px #FA4616;color:#fff;font-weight:800;letter-spacing:.08em;text-transform:uppercase}#gbgc .gb-dot{width:8px;height:8px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 0 0 rgba(255,59,59,.7);animation:gbgcp 1.4s ease-out infinite}',
    '@keyframes gbgcp{0%{box-shadow:0 0 0 0 rgba(255,59,59,.7)}70%{box-shadow:0 0 0 7px rgba(255,59,59,0)}100%{box-shadow:0 0 0 0 rgba(255,59,59,0)}}@media(prefers-reduced-motion:reduce){#gbgc .gb-dot{animation:none}}',
    '#gbgc .gb-sbd{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px;padding:16px 8px 14px}',
    '#gbgc .gb-tm{display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0}#gbgc .gb-lg{width:56px;height:56px;aspect-ratio:1/1;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none;padding:6px}#gbgc .gb-lg img{display:block;width:100%;height:100%;max-width:none;object-fit:contain;object-position:center}',
    '#gbgc .gb-tn{margin:8px 0 0;max-width:100%;font:800 clamp(14px,4.4vw,19px)/1.1 Barlow,Arial,sans-serif;text-transform:uppercase;letter-spacing:0;overflow-wrap:normal;word-break:normal}#gbgc .gb-tr{margin:3px 0 0;font-size:13px;line-height:1.25;color:#D3D6E0}',
    '#gbgc .gb-ct{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 2px;min-width:0}#gbgc .gb-scs{display:flex;align-items:center;justify-content:center;gap:6px;font:800 clamp(30px,10vw,42px)/1 Barlow,Arial,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.01em}',
    '#gbgc .gb-scs span{color:#A3A8B8}#gbgc .gb-scs span.w{color:#fff}#gbgc .gb-scs i{font-style:normal;color:#5A6072;font-size:.75em}#gbgc .gb-stt{margin:6px 0 0;font-size:15px;font-weight:700;color:#fff;line-height:1.2}#gbgc .gb-tip{margin:0;font:800 clamp(22px,7vw,28px)/1.05 Barlow,Arial,sans-serif;color:#fff;white-space:nowrap}',
    '#gbgc .gb-cd{display:block;margin-top:6px;font-size:14px;font-weight:700;color:#FF9A75;font-variant-numeric:tabular-nums}#gbgc .gb-mt{margin:0;padding:0 12px 14px;text-align:center;font-size:13px;color:#A3A8B8}',
    '#gbgc .gb-wp{padding:0 14px 12px}#gbgc .gb-wpl{display:flex;justify-content:space-between;align-items:baseline;gap:6px;white-space:nowrap;font-size:12px;font-weight:700;color:#D3D6E0;margin-bottom:5px}#gbgc .gb-wpl em{font-style:normal;white-space:nowrap;letter-spacing:.08em;font-size:11px;text-transform:uppercase;color:#A3A8B8}',
    '#gbgc .gb-wpb{display:flex;height:8px;border-radius:4px;overflow:hidden;background:#2A2F3E}#gbgc .gb-wpb b{display:block;height:100%}#gbgc .gb-wpb .a{background:#A3A8B8}#gbgc .gb-wpb .h{background:#FA4616}',
    '#gbgc .gb-ld{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-top:1px solid #2A2F3E;font-size:14px;line-height:1.25;color:#D3D6E0}#gbgc .gb-ld span{flex:1 1 0;min-width:0}#gbgc .gb-ld span:last-child{text-align:right}#gbgc .gb-ld i{font-style:normal;font-weight:800;color:#FF9A75;margin-right:4px;font-size:12px;letter-spacing:.06em}#gbgc .gb-ld b{color:#fff;font-weight:800}',
    '#gbgc .gb-tabs{display:flex;border-top:1px solid #2A2F3E;border-bottom:1px solid #2A2F3E;background:#0A0F1F}#gbgc .gb-tb{flex:1 1 auto;min-width:0;min-height:44px;margin:0;padding:0 clamp(4px,2vw,14px)!important;border:0!important;border-bottom:3px solid transparent!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;color:#A3A8B8;font:800 clamp(11.5px,3.5vw,15px)/1 Barlow,Arial,sans-serif!important;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;cursor:pointer;-webkit-appearance:none;appearance:none}',
    '#gbgc .gb-tb[aria-selected="true"]{color:#fff;border-bottom-color:#FA4616!important;background:#0D1222!important}#gbgc .gb-tb:focus-visible,#gbgc .gb-sg button:focus-visible,#gbgc .gb-more:focus-visible,#gbgc a:focus-visible{outline:3px solid #FF9A75;outline-offset:-3px}',
    '#gbgc .gb-pn{padding:12px 12px 14px;min-height:140px}#gbgc .gb-em{margin:18px 0;text-align:center;font-size:15px;color:#D3D6E0}',
    '#gbgc .gb-sg{display:flex;gap:0;margin:0 0 12px;border:1px solid #333848;border-radius:22px;overflow:hidden}#gbgc .gb-sg button{flex:1 1 0;min-height:44px;margin:0;padding:0 10px;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;color:#D3D6E0;font:700 16px/1 Barlow,Arial,sans-serif;cursor:pointer;-webkit-appearance:none;appearance:none}#gbgc .gb-sg button[aria-pressed="true"]{background:#FA4616!important;color:#060B1C;font-weight:800}',
    '#gbgc .gb-pl{margin:0;padding:0;list-style:none}#gbgc .gb-dv{margin:12px 0 4px;padding:0 0 4px;border-bottom:1px solid #333848;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#FF9A75}#gbgc .gb-dv:first-child{margin-top:0}',
    '#gbgc .gb-p{display:flex;gap:10px;align-items:flex-start;padding:9px 6px 9px 8px;border-bottom:1px solid #141929;border-left:3px solid transparent;font-size:15px;line-height:1.3}#gbgc .gb-p time{flex:none;width:44px;font-weight:700;color:#A3A8B8;font-variant-numeric:tabular-nums}#gbgc .gb-p div{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}',
    '#gbgc .gb-p.sc{background:#10151F;border-left-color:#FA4616;color:#fff;font-weight:600}#gbgc .gb-ch{display:inline-block;margin-top:5px;padding:2px 8px;border-radius:10px;background:#FA4616;color:#060B1C;font-size:12px;font-weight:800;letter-spacing:.04em;font-variant-numeric:tabular-nums}',
    '#gbgc .gb-more{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin:10px 0 0;padding:0 12px;border:1px solid #333848!important;border-radius:22px;background:transparent!important;box-shadow:none!important;color:#fff;font:700 15px/1 Barlow,Arial,sans-serif;cursor:pointer;-webkit-appearance:none;appearance:none}',
    '#gbgc .gb-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #2A2F3E;border-radius:10px}#gbgc table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;font-variant-numeric:tabular-nums}',
    '#gbgc th{padding:8px 6px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#A3A8B8;text-align:right;background:#0A0F1F;white-space:nowrap}#gbgc td{padding:8px 5px;border-top:1px solid #141929;text-align:right;white-space:nowrap;background:#0D1222}',
    '#gbgc th:first-child,#gbgc td:first-child{position:sticky;left:0;z-index:1;text-align:left;padding-left:8px;white-space:nowrap;min-width:122px;max-width:150px;box-shadow:2px 0 0 #2A2F3E}#gbgc td b{color:#fff;font-weight:800}#gbgc td.n{font-weight:700;color:#fff;line-height:1.15}#gbgc td.n em{font-style:normal;display:inline-block;min-width:20px;margin-right:4px;color:#FF9A75;font-weight:800}',
    '#gbgc tr.tt td{font-weight:800;color:#fff;background:#10151F}#gbgc .gb-x{display:none}@media(min-width:600px){#gbgc .gb-x{display:table-cell}}',
    '#gbgc .gb-cmp{margin:0;padding:0;list-style:none}#gbgc .gb-cmp li{padding:10px 2px 12px}#gbgc .gb-cr{display:flex;align-items:baseline;justify-content:space-between;gap:8px}#gbgc .gb-cr b{flex:none;min-width:48px;font:800 21px/1 Barlow,Arial,sans-serif;color:#A3A8B8;font-variant-numeric:tabular-nums}#gbgc .gb-cr b.w{color:#fff}#gbgc .gb-cr b:last-child{text-align:right}#gbgc .gb-cr span{flex:1 1 auto;text-align:center;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#D3D6E0}',
    '#gbgc .gb-bar{display:flex;gap:3px;height:8px;margin-top:6px}#gbgc .gb-bar i{display:block;height:100%;min-width:3px;border-radius:4px}#gbgc .gb-bar .a{background:#A3A8B8}#gbgc .gb-bar .h{background:#FA4616}#gbgc .gb-bar .l{opacity:.45}',
    '#gbgc .gb-cl{margin:0 0 4px;display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#A3A8B8}',
    '#gbgc .gb-ro{margin:0;padding:0;list-style:none}#gbgc .gb-ro li{display:flex;align-items:center;gap:12px;padding:9px 2px;border-bottom:1px solid #141929}#gbgc .gb-jb{flex:none;display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#141929;box-shadow:inset 0 0 0 1px #444A5C;color:#fff;font:800 16px/1 Barlow,Arial,sans-serif}#gbgc .gb-ro div{min-width:0;flex:1 1 auto}#gbgc .gb-ro strong{display:block;font-size:17px;font-weight:700;line-height:1.15;color:#fff}#gbgc .gb-ro small{display:block;margin-top:2px;font-size:13px;line-height:1.25;color:#A3A8B8}#gbgc .gb-co{margin:10px 0 0;font-size:14px;color:#D3D6E0}',
    '#gbgc a.gb-btn{display:flex;align-items:center;justify-content:center;min-height:52px;margin:14px 0 0;padding:12px 16px;line-height:1.2;text-align:center;border-radius:12px;background:#FA4616;color:#060B1C;font-weight:800;font-size:17px;letter-spacing:.05em;text-transform:uppercase;text-decoration:none}',
    '#gbgc a.gb-l{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:4px;padding:8px 6px;text-align:center;color:#fff;font-weight:700;font-size:15px;line-height:1.25;text-decoration:underline;text-decoration-color:#FA4616;text-underline-offset:3px}#gbgc .gb-src{margin:8px 0 0;text-align:center;font-size:12px;line-height:1.35;color:#A3A8B8}',
    '#gbgc .gb-lgh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 10px}#gbgc .gb-lgh .gb-k{margin:0}#gbgc .gb-lu{font-size:13px;font-weight:700;color:#A3A8B8;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '#gbgc .gb-lgn{margin:0;padding:10px 14px;font-size:14px;line-height:1.3;color:#D3D6E0;border-bottom:1px solid #2A2F3E}#gbgc .gb-lgn.bad{color:#FF9A75;font-weight:700}',
    '#gbgc .gb-lgl{margin:0;padding:0;list-style:none}#gbgc .gb-lt{display:flex;align-items:center;gap:8px;margin:0;padding:9px 12px 6px;background:#0A0F1F;border-top:1px solid #2A2F3E;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#FF9A75}#gbgc .gb-lt:first-child{border-top:0}#gbgc .gb-lt .gb-dot{flex:none}',
    '#gbgc .gb-g{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0;padding:9px 12px;border-top:1px solid #141929}#gbgc .gb-lt+.gb-g{border-top:0}#gbgc .gb-gm{flex:1 1 auto;min-width:0}',
    '#gbgc .gb-gt{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:16px;line-height:1.35;color:#A3A8B8;font-weight:600}#gbgc .gb-gt.w{color:#fff;font-weight:700}#gbgc .gb-gn{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gbgc .gb-gr{margin-right:2px;font-size:12px;font-weight:700;color:#A3A8B8}#gbgc .gb-gp{flex:none;font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}',
    '#gbgc .gb-gc{display:inline-block;margin-top:4px;padding:1px 8px;border-radius:10px;background:#141929;color:#D3D6E0;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}',
    '#gbgc .gb-gs{flex:none;width:76px;text-align:right;font-size:14px;line-height:1.25;font-weight:700;color:#D3D6E0;font-variant-numeric:tabular-nums}#gbgc .gb-gs b{display:block;font-weight:800}#gbgc .gb-gs small{display:block;font-size:12px;font-weight:600;color:#A3A8B8}#gbgc .gb-g.lv .gb-gs b{color:#FF9A75}',
    '#gbgc .gb-lgs .gb-more{margin:12px 0 0}',
    '@media(min-width:768px){#gbgc{padding:24px 24px 26px}#gbgc .gb-lg{width:72px;height:72px;padding:8px}#gbgc .gb-tn{font-size:24px}#gbgc .gb-scs{font-size:60px;gap:12px}#gbgc .gb-tip{font-size:40px}#gbgc .gb-cd{font-size:16px}#gbgc .gb-pn{padding:16px 18px 18px}#gbgc .gb-chips{padding:14px 16px 0}#gbgc .gb-sbd{padding:22px 20px 18px}#gbgc .gb-wp,#gbgc .gb-ld{padding-left:20px;padding-right:20px}#gbgc td,#gbgc th{padding:9px 10px}#gbgc td:first-child,#gbgc th:first-child{max-width:190px;min-width:170px}#gbgc .gb-g{padding:10px 16px}#gbgc .gb-gs{width:96px}}',
    '@media(min-width:1000px){#gbgc .gb-grid{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px}#gbgc .gb-lgl{max-height:760px;overflow-y:auto}}'
  ].join('');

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
    return '<div class="gb-tm"><span class="gb-lg"><img src="' + esc(i.logo) + '" alt="" width="72" height="72" decoding="async"></span><p class="gb-tn">' + esc(i.n) + '</p>' + (meta ? '<p class="gb-tr">' + esc(meta) + '</p>' : '') + '</div>';
  }
  /* Venue comes straight from ESPN's feed on every refresh (gameInfo.venue, else the competition's venue). Nothing is hard-coded. */
  function venueOf(p) {
    var v = p && ((p.j.gameInfo && p.j.gameInfo.venue) || (p.c && p.c.venue)); if (!v || !v.fullName) return '';
    var city = v.address && v.address.city; return v.fullName + (city ? ', ' + city : '');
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
    return chips + '<div class="gb-sbd">' + teamHtml(p, 'away') + '<div class="gb-ct">' + mid + '</div>' + teamHtml(p, 'home') + '</div>' + (venueOf(p) ? '<p class="gb-mt">ESPN · ' + esc(venueOf(p)) + '</p>' : '');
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
    root.innerHTML = '<div class="gb-in"><div class="gb-grid"><div class="gb-main"><p class="gb-k">Game Center</p><div class="gb-card"><div id="gbgc-hd"></div><div id="gbgc-wp"></div><div id="gbgc-ld"></div>' +
      '<div class="gb-tabs" role="tablist" aria-label="Game Center sections" id="gbgc-tabs">' + TABS.map(function (t) { return '<button type="button" role="tab" class="gb-tb" id="gbgc-t-' + t[0] + '" data-tab="' + t[0] + '" aria-controls="gbgc-pn">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="gb-pn" id="gbgc-pn" role="tabpanel"></div></div>' +
      '<a class="gb-btn" href="/group/the-gatorbait-board/discussion">Talk about the game on the GatorBait Board</a>' +
      '<a class="gb-l" href="/post/the-big-question-for-florida-duke-where-is-the-defense">Read Franz Beard’s preview: Where is the defense?</a></div><section class="gb-lgs" id="gbgc-lg" aria-label="Around the league"></section></div><p class="gb-src" id="gbgc-ft"></p></div>';
    last = {};
  }
  function put(id, html) { if (last[id] === html) return false; last[id] = html; var el = root.querySelector('#' + id); if (el) setHtml(el, html); return true; }
  function setTabs() {
    [].forEach.call(root.querySelectorAll('.gb-tb'), function (b) { var on = b.getAttribute('data-tab') === tab; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var pn = root.querySelector('#gbgc-pn'); if (pn) pn.setAttribute('aria-labelledby', 'gbgc-t-' + tab);
  }
  function defTab(s) { return s === 'pre' ? 'ros' : s === 'in' ? 'plays' : 'box'; }
  function render() {
    if (!root) return;
    var p = D ? parse(D) : null, s = p ? stateOf(p) : 'pre';
    if (bar) { var b = barText(p); bar.innerHTML = '<span class="gb-live">' + esc(b[0]) + '</span><span class="gb-t">' + esc(b[1]) + '</span><span class="gb-go">' + esc(b[2]) + ' &rarr;</span>'; }
    if (root.querySelector('#gbgc-hd') && away()) { dirty = true; return; }
    dirty = false;
    if (!userTab) tab = defTab(s);
    if (!root.querySelector('#gbgc-hd')) skeleton();
    var pl = p && s !== 'pre' ? players(p) : {};
    put('gbgc-hd', headHtml(p, s)); put('gbgc-wp', wpHtml(p, s)); put('gbgc-ld', p ? leadersHtml(p, s, pl) : '');
    setTabs();
    var pn = root.querySelector('#gbgc-pn'), sx = [], html = panelHtml(p, s);
    if (pn.getAttribute('data-t') !== tab) { free('pn', pn); pn.setAttribute('data-t', tab); }
    if (last.pn !== html) {
      [].forEach.call(pn.querySelectorAll('.gb-wrap'), function (w) { sx.push(w.scrollLeft); });
      last.pn = html; setHtml(pn, html);
      [].forEach.call(pn.querySelectorAll('.gb-wrap'), function (w, i) { if (sx[i]) w.scrollLeft = sx[i]; });
    }
    grow(pn, 'pn'); grow(root.querySelector('#gbgc-ld'), 'ld');
    var ft = 'Live numbers: ESPN' + (s === 'in' ? '. Refreshes every 20 seconds.' : s === 'post' ? '. Final numbers. The GatorBait game story follows after the game.' : '. Numbers update here once the game tips off.');
    put('gbgc-ft', esc(ft));
    lgDraw();
  }
  /* Around the league: every other Division I men's game tonight, straight from ESPN's public scoreboard (same feed, read in the reader's browser). */
  var LG_EVERY = 30000, LG_RETRY = 15000, LG_CAP = { in: 8, pre: 6, post: 4 }, LG_SEC_ACC = { '23': 1, '2': 1 };
  var lg = { rows: null, at: 0, err: false, all: false, timer: 0, busy: 0, key: '' };
  function etp(ms) {
    var o = { ymd: '', H: 0, M: 0 };
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
      o.ymd = p.year + p.month + p.day; o.H = (+p.hour) % 24; o.M = +p.minute; return o;
    } catch (e) {
      var d = new Date(ms - 5 * 3600e3), z = function (n) { return (n < 10 ? '0' : '') + n; };
      o.ymd = d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()); o.H = d.getUTCHours(); o.M = d.getUTCMinutes(); return o;
    }
  }
  function apTime(ms) { if (!(ms > 0)) return 'TBD'; var t = etp(ms), h = t.H % 12 || 12; if (t.M === 0 && (t.H === 12 || t.H === 0)) return t.H === 12 ? 'noon' : 'midnight'; return h + (t.M ? ':' + (t.M < 10 ? '0' : '') + t.M : '') + ' ' + (t.H < 12 ? 'a.m.' : 'p.m.'); }
  function hm(ms) { var t = etp(ms); return (t.H % 12 || 12) + ':' + (t.M < 10 ? '0' : '') + t.M; }
  var LG_BASE = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?groups=50&limit=300';
  /* ESPN's own default slate first (no dates param, so it can never point at "tomorrow" after 8 p.m. ET); the Eastern calendar date is the fallback. */
  function lgUrl(ymd) { return ymd ? LG_BASE + '&dates=' + ymd : LG_BASE; }
  function lgFetch(url) {
    var ac = window.AbortController ? new AbortController() : null, to = ac ? setTimeout(function () { ac.abort(); }, 15000) : 0;
    return fetch(url, { cache: 'no-store', credentials: 'omit', signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(to); if (!r.ok) throw new Error('http'); return r.json(); }, function (e) { clearTimeout(to); throw e; });
  }
  function lgSide(x) {
    var tm = (x && x.team) || {}, r = (x && x.curatedRank && +x.curatedRank.current) || 0;
    return { n: tm.shortDisplayName || tm.location || tm.abbreviation || 'TBD', full: tm.displayName || '', rank: r >= 1 && r <= 25 ? r : 0, conf: String(tm.conferenceId || ''), score: x && x.score != null ? String(x.score) : '' };
  }
  function lgPer(n) { return n === 1 ? '1st half' : n === 2 ? '2nd half' : n === 3 ? 'OT' : (n - 2) + 'OT'; }
  function lgRows(ev) {
    var out = [];
    ev.forEach(function (e) { try {
      if (!e || String(e.id) === EV) return;
      var c = e.competitions && e.competitions[0]; if (!c || !c.status || !c.status.type || !c.competitors) return;
      var xa = null, xh = null; c.competitors.forEach(function (x) { if (x.homeAway === 'away') xa = x; else if (x.homeAway === 'home') xh = x; });
      if (!xa || !xh) return;
      var ty = c.status.type, st = ty.state === 'pre' ? 'pre' : ty.state === 'in' ? 'in' : 'post', n = +c.status.period || 0, main = '', sub = '';
      if (st === 'pre') main = apTime(Date.parse(e.date));
      else if (st === 'in') { if (ty.name === 'STATUS_HALFTIME') main = 'Halftime'; else if (ty.name === 'STATUS_IN_PROGRESS' && n) { main = c.status.displayClock || ''; sub = lgPer(n); } else main = ty.shortDetail || ty.description || 'Live'; }
      else if (ty.completed) { main = 'Final'; sub = n > 2 ? lgPer(n) : ''; }
      else main = ty.description || 'Not played';
      var a = lgSide(xa), h = lgSide(xh), ch = (c.notes || []).some(function (z) { return /SEC\s*[\/-]\s*ACC/i.test(z && z.headline || ''); });
      var br = Math.min(a.rank || 99, h.rank || 99), sa = LG_SEC_ACC[a.conf] || LG_SEC_ACC[h.conf];
      out.push({ id: String(e.id), st: st, done: st === 'post' && !!ty.completed, t: Date.parse(e.date) || 0, a: a, h: h, main: main, sub: sub, ch: ch, br: br, pr: br < 99 ? 0 : sa ? 1 : 2 });
    } catch (x) { /* one malformed game never blanks the list */ } });
    out.sort(function (x, y) {
      if (x.st !== y.st) return x.st === 'in' ? -1 : y.st === 'in' ? 1 : x.st === 'pre' ? -1 : 1;
      if (x.st === 'post' && x.done !== y.done) return x.done ? -1 : 1;
      if (x.st === 'pre') { if (x.t !== y.t) return x.t - y.t; }
      return (x.pr - y.pr) || (x.br - y.br) || (x.t - y.t) || (x.id < y.id ? -1 : 1);
    });
    return out;
  }
  function lgLoad() {
    if (!root || (lg.busy && Date.now() - lg.busy < 20000)) return Promise.resolve();
    lg.busy = Date.now();
    var t = etp(now()), get = function (u) { return lgFetch(u).then(function (j) { if (!j || !Array.isArray(j.events)) throw new Error('shape'); return j.events; }); };
    var main = get(lgUrl('')).catch(function () { return get(lgUrl(t.ymd)); });
    var prev = t.H < 4 ? get(lgUrl(etp(now() - 864e5).ymd)).catch(function () { return []; }) : Promise.resolve([]);
    return Promise.all([main, prev]).then(function (res) {
      var seen = {}, ev = []; res.forEach(function (a) { a.forEach(function (e) { if (e && e.id != null && !seen[e.id]) { seen[e.id] = 1; ev.push(e); } }); });
      var rows = lgRows(ev); if (!rows.length && ev.length) throw new Error('parse'); lg.rows = rows; lg.at = now(); lg.err = false;
    }).catch(function () { lg.err = true; }).then(function () { lg.busy = 0; lgDraw(); lgSchedule(); });
  }
  function lgSchedule() {
    clearTimeout(lg.timer); lg.timer = 0;
    if (!root || !document.body.contains(root)) return;
    if (now() > SHOW_UNTIL) { teardown(); return; }
    if (document.hidden) return;
    lg.timer = setTimeout(function () { lg.timer = 0; if (!document.hidden) lgLoad(); }, lg.err ? LG_RETRY : LG_EVERY);
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function lgTeam(x, scored, win) {
    var d = el('div', 'gb-gt' + (win ? ' w' : '')), nm2 = el('span', 'gb-gn');
    if (x.rank) { nm2.appendChild(el('span', 'gb-gr', 'No. ' + x.rank)); nm2.appendChild(document.createTextNode(' ')); }
    nm2.appendChild(document.createTextNode(x.n)); if (x.full) nm2.title = x.full;
    d.appendChild(nm2); if (scored) d.appendChild(el('b', 'gb-gp', x.score || '0')); return d;
  }
  function lgRow(r) {
    var scored = r.st === 'in' || r.done, sa = +r.a.score || 0, sh = +r.h.score || 0, li = el('li', 'gb-g' + (r.st === 'in' ? ' lv' : '')), m = el('div', 'gb-gm'), s = el('div', 'gb-gs');
    m.appendChild(lgTeam(r.a, scored, scored && sa >= sh)); m.appendChild(lgTeam(r.h, scored, scored && sh >= sa));
    if (r.ch) m.appendChild(el('span', 'gb-gc', 'SEC-ACC Challenge'));
    s.appendChild(el('b', '', r.main)); if (r.sub) s.appendChild(el('small', '', r.sub));
    li.appendChild(m); li.appendChild(s); return li;
  }
  function lgList() {
    var host = root && root.querySelector('#gbgc-lgl'); if (!host) return;
    var rows = lg.rows || [], sec = [['in', 'Live'], ['pre', 'Upcoming'], ['post', 'Final']], total = rows.length, over = false;
    var key = (lg.all ? 'A' : 'C') + '|' + rows.map(function (r) { return [r.id, r.st, r.a.score, r.h.score, r.main, r.sub, r.a.rank, r.h.rank].join(','); }).join(';');
    if (key === lg.key && host.firstChild) return; lg.key = key;
    var frag = document.createDocumentFragment();
    sec.forEach(function (S) {
      var all = rows.filter(function (r) { return r.st === S[0]; }); if (!all.length) return;
      var shown = lg.all ? all : all.slice(0, LG_CAP[S[0]]); if (shown.length < all.length) over = true;
      var h = el('li', 'gb-lt'); if (S[0] === 'in') { var dt = el('span', 'gb-dot'); dt.setAttribute('aria-hidden', 'true'); h.appendChild(dt); }
      h.appendChild(document.createTextNode(S[1] + ' (' + all.length + ')')); frag.appendChild(h);
      shown.forEach(function (r) { frag.appendChild(lgRow(r)); });
    });
    while (host.firstChild) host.removeChild(host.firstChild);
    host.appendChild(frag);
    grow(host, 'lgl');
    var mb = root.querySelector('#gbgc-lgm'); if (mb) { mb.textContent = ''; if (total && (over || lg.all)) { var b = el('button', 'gb-more', lg.all ? 'Show fewer games' : 'Show all ' + total + ' games'); b.type = 'button'; b.setAttribute('data-lg', '1'); b.setAttribute('aria-expanded', lg.all ? 'true' : 'false'); mb.appendChild(b); } }
  }
  function lgDraw() {
    var box = root && root.querySelector('#gbgc-lg'); if (!box) return;
    if (box.firstChild && away()) { dirty = true; return; }
    if (!box.firstChild) {
      var hd = el('div', 'gb-lgh'); hd.appendChild(el('p', 'gb-k', 'Around the league')); var u = el('span', 'gb-lu'); u.id = 'gbgc-lgu'; hd.appendChild(u);
      var card = el('div', 'gb-card'), nt = el('p', 'gb-lgn', 'Loading scores'); nt.id = 'gbgc-lgs'; nt.setAttribute('role', 'status');
      var ul = el('ul', 'gb-lgl'); ul.id = 'gbgc-lgl'; var mb = el('div'); mb.id = 'gbgc-lgm'; var ft = el('p', 'gb-src', 'Other games: ESPN. All times Eastern. Refreshes every 30 seconds while this tab is open.');
      card.appendChild(nt); card.appendChild(ul); box.appendChild(hd); box.appendChild(card); box.appendChild(mb); box.appendChild(ft); lg.key = '';
    }
    var u2 = box.querySelector('#gbgc-lgu'), nt2 = box.querySelector('#gbgc-lgs'), tx, bad = false;
    u2.textContent = lg.at ? 'updated ' + hm(lg.at) + ' ET' : '';
    if (lg.err && !(lg.rows && lg.rows.length)) { tx = 'Scores unavailable, retrying.'; bad = true; } else if (!lg.rows) tx = 'Loading scores'; else if (!lg.rows.length) tx = 'No other games right now.'; else tx = '';
    nt2.textContent = tx; nt2.className = 'gb-lgn' + (bad ? ' bad' : ''); nt2.style.display = tx ? '' : 'none';
    lgList();
  }
  function onClick(e) {
    var lb = e.target.closest ? e.target.closest('[data-lg]') : null;
    if (lb && root.contains(lb)) { lg.all = !lg.all; free('lgl', root.querySelector('#gbgc-lgl')); lgList(); var nb = root.querySelector('[data-lg]'); if (nb && nb.focus) nb.focus(); return; }
    var t = e.target.closest ? e.target.closest('[data-tab],[data-side],[data-more]') : null; if (!t || !root.contains(t)) return;
    if (t.hasAttribute('data-tab')) { tab = t.getAttribute('data-tab'); userTab = true; free('pn', root.querySelector('#gbgc-pn')); render(); return; }
    var key = t.hasAttribute('data-side') ? 'side=' + t.getAttribute('data-side') : 'more=1';
    if (t.hasAttribute('data-side')) sel = t.getAttribute('data-side'); else more = !more;
    free('pn', root.querySelector('#gbgc-pn')); render();
    var again = root.querySelector('[data-' + (key === 'more=1' ? 'more' : 'side="' + sel + '"') + ']'); if (again && again.focus) again.focus();
  }
  function onKey(e) {
    var t = e.target; if (!t || !t.getAttribute || t.getAttribute('role') !== 'tab') return;
    var ids = TABS.map(function (x) { return x[0]; }), i = ids.indexOf(t.getAttribute('data-tab')), n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % ids.length; else if (e.key === 'ArrowLeft') n = (i + ids.length - 1) % ids.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = ids.length - 1;
    if (n < 0) return; e.preventDefault(); tab = ids[n]; userTab = true; free('pn', root.querySelector('#gbgc-pn')); render(); var b = root.querySelector('#gbgc-t-' + tab); if (b) b.focus();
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
  function teardown() { clearTimeout(timer); clearTimeout(lg.timer); lg = { rows: null, at: 0, err: false, all: false, timer: 0, busy: 0, key: '' }; clearInterval(tick); tick = 0; window.removeEventListener('scroll', onScroll); hold = {}; dirty = false; if (root && root.parentNode) root.parentNode.removeChild(root); if (bar && bar.parentNode) bar.parentNode.removeChild(bar); root = bar = null; last = {}; var s = document.getElementById('gbgc-css'); if (s) s.remove(); }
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
    clearInterval(tick); tick = setInterval(tickCd, 1000); window.removeEventListener('scroll', onScroll); window.addEventListener('scroll', onScroll, { passive: true });
    render(); load().then(schedule); lgLoad();
  }
  var mo = null, t0 = 0;
  function watch() { mount(); if (!window.MutationObserver) return; if (mo) mo.disconnect(); mo = new MutationObserver(function () { if (t0) return; t0 = setTimeout(function () { t0 = 0; mount(); }, 150); }); mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { if (mo) { mo.disconnect(); mo = null; } }, 30000); }
  window.addEventListener('popstate', function () { setTimeout(watch, 50); }); window.addEventListener('gbmroutechange', function () { setTimeout(watch, 50); });
  document.addEventListener('visibilitychange', function () { if (!root) return; if (document.hidden) { clearTimeout(lg.timer); lg.timer = 0; return; } load().then(schedule); lgLoad(); });
  watch();
})();

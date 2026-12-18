/* GatorBait section module: roster + season stats for one Florida sport, on its own page. One shared renderer, one JSON file per sport
   (sports-live/section-data/<sport>.json, written by tools/sections/refresh.mjs). Loaded by the small Wix loader embed (deploy/sections-20261218/),
   pinned to a commit with SRI on the bundle and the data, jsDelivr hosts cdn -> gcore -> fastly.
   No outbound links: sources are credited as plain text, every link is on gatorbaitmedia.com. Mobile first: cards under 760 px, grid rows above. */
(function () {
  'use strict';
  var BUILD = '__BUILD__';
  var CFG = window.__GBM_SEC_CFG__ || {};
  var PREVIEW = window.__GBM_SEC_PREVIEW__ || null; // { sport, dataUrl, imgBase } for local QA only
  var PROMO = 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.';
  var PROMO_END = Date.UTC(2027, 0, 1, 5, 0, 0); // Dec. 31, 2026 11:59 p.m. ET
  var CLASS_ORDER = ['Fr.', 'R-Fr.', 'So.', 'R-So.', 'Jr.', 'R-Jr.', '3rd', '4th', 'Sr.', 'R-Sr.', '5th', 'Gr.', 'Grad.'];
  var G = window.__GBM_SEC__ = window.__GBM_SEC__ || {};
  if (G.build === BUILD && G.sync) { G.sync(); return; }

  var state = { sport: '', data: null, base: '', tab: 'roster', q: '', pos: 'All', cls: 'All', sort: 'no', dir: 1, ssort: 'ppg', sdir: -1 };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safePath(h) { return /^\/[A-Za-z0-9\-_\/]*$/.test(h || '') ? h : ''; } // our own site only: a path, never a host
  function initials(n) { return String(n || '').split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2).toUpperCase(); }
  function lastName(n) { var t = String(n || '').replace(/\s+(Jr\.?|Sr\.?|II|III|IV)$/i, '').split(/\s+/); return t[t.length - 1] || ''; }
  function htIn(h) { var m = /^(\d+)\D+(\d+)/.exec(h || ''); return m ? (+m[1]) * 12 + (+m[2]) : 0; }
  function numNo(n) { var v = parseInt(n, 10); return isNaN(v) ? 9999 : v; }
  function clsRank(c) { var i = CLASS_ORDER.indexOf(c); return i < 0 ? 99 : i; }
  function f1(v) { return v == null ? '\u2014' : v.toFixed(1); }
  function pc(v) { return v == null ? '\u2014' : v.toFixed(1); }

  var CSS = '' +
    'html:has(#gbm-secpage) #SITE_PAGES{display:none!important}' +
    'html:has(#gbm-secpage) #SITE_CONTAINER,html:has(#gbm-secpage) #masterPage,html:has(#gbm-secpage) #PAGES_CONTAINER,html:has(#gbm-secpage) #SITE_PAGES_TRANSITION_GROUP{height:auto!important;min-height:0!important;padding-bottom:0!important;margin-bottom:0!important}' +
    '#gbm-secpage{--navy:#10264b;--or:#fa4616;--or-ink:#b93a0e;--line:#e3e7ee;--soft:#f6f7fa;--mute:#4b5a73;position:relative;z-index:3;display:block;width:100%;background:#fff;color:var(--navy);font:400 16px/1.5 Barlow,sans-serif;overflow-x:clip}' +
    '#gbm-secpage *{box-sizing:border-box;font-family:Barlow,sans-serif}#gbm-secpage .s-cond,#gbm-secpage h1,#gbm-secpage h2,#gbm-secpage .s-tab,#gbm-secpage .s-chip,#gbm-secpage .s-kick,#gbm-secpage .s-th,#gbm-secpage .s-tile b{font-family:"Barlow Condensed",Barlow,sans-serif}' +
    '#gbm-secpage a{color:var(--navy);text-decoration-thickness:1px;text-underline-offset:2px}#gbm-secpage a:focus-visible,#gbm-secpage button:focus-visible,#gbm-secpage input:focus-visible,#gbm-secpage select:focus-visible,#gbm-secpage summary:focus-visible{outline:3px solid var(--or);outline-offset:2px}' +
    '#gbm-secpage .s-wrap{max-width:1240px;margin:0 auto;padding:0 16px}' +
    '#gbm-secpage .s-hero{border-top:6px solid var(--or);padding:20px 0 12px}' +
    '#gbm-secpage .s-kick{font:700 13px/1.3 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--or-ink);margin:0}' +
    '#gbm-secpage h1{margin:4px 0 6px;font:800 clamp(36px,9vw,64px)/.95 "Barlow Condensed",Barlow,sans-serif;text-transform:uppercase;letter-spacing:-.01em;color:var(--navy)}' +
    '#gbm-secpage .s-meta{margin:0;font:500 15px/1.5 Barlow,sans-serif;color:var(--mute)}#gbm-secpage .s-meta b{color:var(--navy)}' +
    '#gbm-secpage .s-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr));gap:8px;margin:14px 0 0;padding:0;list-style:none}' +
    '#gbm-secpage .s-tile{border:1px solid var(--line);border-top:3px solid var(--or);background:var(--soft);padding:8px 10px;min-width:0}' +
    '#gbm-secpage .s-tile b{display:block;font:800 26px/1.05 "Barlow Condensed",Barlow,sans-serif;color:var(--navy)}#gbm-secpage .s-tile span{display:block;font:600 12px/1.3 Barlow,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}' +
    '#gbm-secpage .s-promo{margin:14px 0 0;padding:10px 12px;border:1px solid #f5b48a;border-left:5px solid var(--or);background:#fff3ec;color:var(--navy);font:600 15px/1.4 Barlow,sans-serif}' +
    '#gbm-secpage .s-tabs{display:flex;gap:8px;margin:16px 0 0}' +
    '#gbm-secpage .s-tab{flex:1 1 0;min-height:44px;padding:0 14px;border:1px solid #c7cfdb;background:#fff;color:var(--navy);font:700 17px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}' +
    '#gbm-secpage .s-tab[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}' +
    '#gbm-secpage .s-ctl{margin:12px 0 0;padding:10px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}' +
    '#gbm-secpage .s-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '#gbm-secpage .s-search{flex:1 1 100%;min-width:0;height:44px;padding:0 12px;border:1px solid #c7cfdb;border-radius:0;font:500 16px Barlow,sans-serif;color:var(--navy);background:#fff}' +
    '#gbm-secpage .s-sel{flex:1 1 calc(50% - 4px);min-width:0;height:44px;padding:0 8px;border:1px solid #c7cfdb;border-radius:0;font:600 16px Barlow,sans-serif;color:var(--navy);background:#fff}' +
    '#gbm-secpage .s-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '#gbm-secpage .s-chip{min-height:44px;padding:0 12px;border:1px solid #c7cfdb;background:#fff;color:var(--navy);font:700 15px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}#gbm-secpage .s-chip[aria-pressed=true]{background:var(--or);border-color:var(--or);color:var(--navy)}' +
    '#gbm-secpage .s-count{margin:10px 0 6px;font:600 14px/1.4 Barlow,sans-serif;color:var(--mute)}' +
    '#gbm-secpage .s-list{margin:0;padding:0;list-style:none}' +
    '#gbm-secpage .s-th{display:none}' +
    /* phone card: photo | details */
    '#gbm-secpage .s-p{display:grid;grid-template-columns:64px minmax(0,1fr);gap:4px 12px;align-items:start;padding:12px 0;border-bottom:1px solid var(--line)}' +
    '#gbm-secpage .s-ph,#gbm-secpage .s-ini{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:50% 12%;background:#e9edf4;display:block;grid-row:1/span 3}' +
    '#gbm-secpage .s-ini{display:flex;align-items:center;justify-content:center;font:800 22px "Barlow Condensed",Barlow,sans-serif;color:var(--navy)}' +
    '#gbm-secpage .s-nm{font:700 18px/1.2 Barlow,sans-serif;color:var(--navy);margin:0;overflow-wrap:anywhere}#gbm-secpage .s-nm i{font-style:normal;font:800 18px "Barlow Condensed",Barlow,sans-serif;color:var(--or-ink);margin-right:6px}' +
    '#gbm-secpage .s-sub{margin:0;font:500 15px/1.4 Barlow,sans-serif;color:var(--mute);overflow-wrap:anywhere}' +
    '#gbm-secpage .s-more{margin:2px 0 0;font:500 14px/1.4 Barlow,sans-serif;overflow-wrap:anywhere}' +
    '#gbm-secpage .s-hm,#gbm-secpage .s-ht,#gbm-secpage .s-cl,#gbm-secpage .s-ps,#gbm-secpage .s-no{display:none}#gbm-secpage .s-p>*:not(.s-ph):not(.s-ini){grid-column:2}' +
    /* stats card: name line then a 4-column grid of labelled stats */
    '#gbm-secpage .s-sp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 4px;padding:12px 0;border-bottom:1px solid var(--line)}' +
    '#gbm-secpage .s-sp .s-nm{grid-column:1/-1}#gbm-secpage .s-sp .s-n{grid-column:1/-1}' +
    '#gbm-secpage .s-st{text-align:center;background:var(--soft);padding:4px 2px}#gbm-secpage .s-st b{display:block;font:800 20px/1.1 "Barlow Condensed",Barlow,sans-serif;color:var(--navy)}#gbm-secpage .s-st span{display:block;font:600 11px/1.2 Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}' +
    '#gbm-secpage .s-st.x{display:none}' +
    '#gbm-secpage .s-empty{padding:22px 0;font:500 16px/1.5 Barlow,sans-serif;color:var(--mute)}' +
    '#gbm-secpage .s-former{margin:18px 0 0;border:1px solid var(--line);background:var(--soft);padding:0 12px}#gbm-secpage .s-former summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font:700 17px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.05em;text-transform:uppercase}' +
    '#gbm-secpage .s-former p{margin:0 0 8px;font:500 14px/1.45 Barlow,sans-serif;color:var(--mute)}' +
    '#gbm-secpage .s-foot{margin:22px 0 0;padding:14px 0 36px;border-top:1px solid var(--line);font:400 13px/1.6 Barlow,sans-serif;color:var(--mute)}#gbm-secpage .s-foot p{margin:0 0 6px}' +
    '#gbm-secpage .s-err{padding:28px 0;font:500 17px/1.5 Barlow,sans-serif}' +
    /* desktop: grid rows with a sticky-looking header row */
    '@media (min-width:760px){' +
    '#gbm-secpage .s-wrap{padding:0 24px}#gbm-secpage .s-search{flex:1 1 280px}#gbm-secpage .s-sel{flex:0 1 200px}#gbm-secpage .s-tabs{max-width:420px}' +
    '#gbm-secpage .s-chips{margin-top:0;margin-left:auto}' +
    '#gbm-secpage .s-th{display:grid;gap:8px;align-items:center;padding:6px 0;border-bottom:2px solid var(--navy);margin:0;list-style:none}' +
    '#gbm-secpage .s-th button{min-height:44px;border:0;background:none;color:var(--navy);text-align:left;font:800 15px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;padding:0 4px}#gbm-secpage .s-th button[aria-sort]{color:var(--or-ink)}' +
    '#gbm-secpage .s-th .r{text-align:right}' +
    '#gbm-secpage .gr-roster{grid-template-columns:56px 56px minmax(0,1.5fr) 70px 70px 70px minmax(0,1.4fr)}' +
    '#gbm-secpage .gr-stats{grid-template-columns:minmax(0,1.6fr) repeat(11,minmax(0,.55fr))}' +
    '#gbm-secpage .s-p{grid-template-columns:56px 56px minmax(0,1.5fr) 70px 70px 70px minmax(0,1.4fr);gap:8px;align-items:center;padding:8px 0}' +
    '#gbm-secpage .s-ph,#gbm-secpage .s-ini{width:48px;height:48px;grid-row:auto;grid-column:1}' +
    '#gbm-secpage .s-ini{font-size:17px}' +
    '#gbm-secpage .s-p>*{grid-row:1}#gbm-secpage .s-ph,#gbm-secpage .s-ini{grid-column:1}' +
    '#gbm-secpage .s-no{display:block;grid-column:2;margin:0;font:800 22px "Barlow Condensed",Barlow,sans-serif;color:var(--or-ink)}' +
    '#gbm-secpage .s-p .s-nm{grid-column:3}#gbm-secpage .s-p .s-nm i{display:none}' +
    '#gbm-secpage .s-p .s-mt,#gbm-secpage .s-p .s-hs{display:none}' +
    '#gbm-secpage .s-ps,#gbm-secpage .s-cl,#gbm-secpage .s-ht,#gbm-secpage .s-hm{display:block;margin:0;font:500 16px/1.35 Barlow,sans-serif;color:var(--navy);overflow-wrap:anywhere}' +
    '#gbm-secpage .s-ps{grid-column:4}#gbm-secpage .s-cl{grid-column:5}#gbm-secpage .s-ht{grid-column:6}#gbm-secpage .s-hm{grid-column:7}' +
    '#gbm-secpage .s-p .s-more{grid-column:3/-1;grid-row:2;margin:0}' +
    '#gbm-secpage .s-sp{grid-template-columns:minmax(0,1.6fr) repeat(11,minmax(0,.55fr));gap:8px;align-items:center;padding:8px 0}' +
    '#gbm-secpage .s-sp .s-nm{grid-column:auto}#gbm-secpage .s-sp .s-n{grid-column:1/-1;grid-row:2}' +
    '#gbm-secpage .s-st{background:none;text-align:right;padding:0}#gbm-secpage .s-st b{font:600 17px/1.2 Barlow,sans-serif}#gbm-secpage .s-st span{display:none}#gbm-secpage .s-st.x{display:block}' +
    '}';

  function ensureStyles() {
    if (!document.getElementById('gbm-sec-css')) { var s = document.createElement('style'); s.id = 'gbm-sec-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!document.getElementById('gbm-sec-fonts')) { var l = document.createElement('link'); l.id = 'gbm-sec-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l); }
  }

  function photo(p, base) {
    if (!p.img) return '<div class="s-ini" aria-hidden="true">' + esc(initials(p.name)) + '</div>';
    return '<img class="s-ph" loading="lazy" decoding="async" width="64" height="64" src="' + esc(base + p.img) + '" alt="' + esc(p.name) + ', Florida ' + esc(state.data.title.replace(/^Florida\s+/, '')) + '" onerror="this.outerHTML=\'<div class=&quot;s-ini&quot; aria-hidden=&quot;true&quot;>' + esc(initials(p.name)) + '</div>\'">';
  }
  function storyLinks(p) {
    var out = (p.stories || []).map(function (s) { var h = safePath(s.href); return h ? '<a href="' + esc(h) + '">' + esc(s.text) + '</a>' : ''; }).filter(Boolean);
    return out.length ? '<p class="s-more">Our latest story on ' + esc(p.name.split(' ')[0]) + ': ' + out.join(' &middot; ') + '</p>' : '';
  }
  function posLabel(D, pos) { return (D.posNames && D.posNames[pos]) || pos; }

  function rosterRow(p, D) {
    var meta = [posLabel(D, p.pos), p.cls, p.ht].filter(Boolean).join(' \u00b7 ');
    return '<li class="s-p">' + photo(p, state.base) +
      '<p class="s-no" aria-hidden="true">' + esc(p.no) + '</p>' +
      '<p class="s-nm">' + (p.no ? '<i>#' + esc(p.no) + '</i>' : '') + esc(p.name) + '</p>' +
      '<p class="s-sub s-mt">' + esc(meta) + '</p>' +
      '<p class="s-ps">' + esc(posLabel(D, p.pos)) + '</p><p class="s-cl">' + esc(p.cls) + '</p><p class="s-ht">' + esc(p.ht) + '</p>' +
      '<p class="s-hm">' + esc(p.home) + '</p><p class="s-sub s-hs">' + esc(p.home) + '</p>' +
      storyLinks(p) + '</li>';
  }

  var STAT_COLS = [['gp', 'GP', 0, 0], ['mpg', 'MPG', 1, 0], ['ppg', 'PPG', 1, 0], ['rpg', 'RPG', 1, 0], ['apg', 'APG', 1, 0], ['fgp', 'FG%', 2, 0], ['tpp', '3P%', 2, 0], ['ftp', 'FT%', 2, 0], ['spg', 'STL', 1, 1], ['bpg', 'BLK', 1, 1], ['topg', 'TO', 1, 1]];
  function sv(s, k, kind) { var v = s[k]; return kind === 0 ? String(v) : (kind === 1 ? f1(v) : pc(v)); }
  function statRow(p, D) {
    var s = p.stats; var cells = STAT_COLS.map(function (c) { return '<div class="s-st' + (c[3] ? ' x' : '') + '"><b>' + esc(sv(s, c[0], c[2])) + '</b><span>' + c[1] + '</span></div>'; }).join('');
    var sub = [posLabel(D, p.pos), p.cls].filter(Boolean).join(' \u00b7 ');
    return '<li class="s-sp"><p class="s-nm">' + (p.no ? '<i>#' + esc(p.no) + '</i>' : '') + esc(p.name) + '</p>' + cells + '<p class="s-sub s-n">' + esc(sub) + (s.gs != null ? ' \u00b7 ' + s.gs + ' start' + (s.gs === 1 ? '' : 's') : '') + '</p></li>';
  }

  function sortRoster(list) {
    var k = state.sort, d = state.dir;
    return list.slice().sort(function (a, b) {
      var x, y;
      if (k === 'name') { x = lastName(a.name).toLowerCase(); y = lastName(b.name).toLowerCase(); }
      else if (k === 'pos') { x = String(a.pos); y = String(b.pos); }
      else if (k === 'cls') { x = clsRank(a.cls); y = clsRank(b.cls); }
      else if (k === 'ht') { x = htIn(a.ht); y = htIn(b.ht); }
      else if (k === 'home') { x = String(a.home).toLowerCase(); y = String(b.home).toLowerCase(); }
      else { x = numNo(a.no); y = numNo(b.no); }
      if (x < y) return -1 * d; if (x > y) return 1 * d;
      return lastName(a.name).localeCompare(lastName(b.name));
    });
  }
  function sortStats(list) {
    var k = state.ssort, d = state.sdir;
    return list.slice().sort(function (a, b) {
      if (k === 'name') { var xa = lastName(a.name).toLowerCase(), xb = lastName(b.name).toLowerCase(); return (xa < xb ? -1 : xa > xb ? 1 : 0) * -d; }
      var x = a.stats[k], y = b.stats[k]; // a dash (no attempts) always sorts last
      if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1;
      if (x === y) return b.stats.ppg - a.stats.ppg;
      return (x < y ? -1 : 1) * d;
    });
  }
  function matches(p) {
    if (state.pos !== 'All' && p.pos !== state.pos) return false;
    if (state.cls !== 'All' && p.cls !== state.cls) return false;
    if (!state.q) return true;
    var hay = [p.name, p.no, p.pos, posLabel(state.data, p.pos), p.cls, p.home, p.school, p.prev].join(' ').toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function (t) { return hay.indexOf(t) > -1; });
  }

  function thead(kind) {
    var btn = function (k, label, cls, cur, dir) { var on = k === cur; return '<button type="button" data-sort="' + k + '" class="' + (cls || '') + '"' + (on ? ' aria-sort="' + (dir === 1 ? 'ascending' : 'descending') + '"' : '') + '>' + label + (on ? (dir === 1 ? ' \u25b2' : ' \u25bc') : '') + '</button>'; };
    if (kind === 'roster') {
      return '<li class="s-th gr-roster" role="presentation"><span></span>' + btn('no', 'No.', '', state.sort, state.dir) + btn('name', 'Player', '', state.sort, state.dir) + btn('pos', 'Pos.', '', state.sort, state.dir) + btn('cls', 'Class', '', state.sort, state.dir) + btn('ht', 'Ht.', '', state.sort, state.dir) + btn('home', 'Hometown', '', state.sort, state.dir) + '</li>';
    }
    return '<li class="s-th gr-stats" role="presentation">' + btn('name', 'Player', '', state.ssort, state.sdir * -1) + STAT_COLS.map(function (c) { return btn(c[0], c[1], 'r', state.ssort, state.sdir); }).join('') + '</li>';
  }

  function renderList(root) {
    var D = state.data, list = root.querySelector('.s-list'), cnt = root.querySelector('.s-count'), html, n;
    if (state.tab === 'stats') {
      var rows = sortStats(D.players.filter(function (p) { return p.stats && matches(p); })); n = rows.length;
      html = thead('stats') + rows.map(function (p) { return statRow(p, D); }).join('');
      var none = D.players.filter(function (p) { return !p.stats; }).length;
      cnt.textContent = n + ' player' + (n === 1 ? '' : 's') + ' with game stats' + (none ? ' (' + none + ' not yet in a game)' : '') + '. Per-game averages through ' + D.stats.through_label + '.';
    } else {
      var rr = sortRoster(D.players.filter(matches)); n = rr.length;
      html = thead('roster') + rr.map(function (p) { return rosterRow(p, D); }).join('');
      cnt.textContent = n + ' of ' + D.players.length + ' player' + (D.players.length === 1 ? '' : 's') + '.';
    }
    list.innerHTML = n ? html : '<li class="s-empty">No players match. Clear the search or filters.</li>';
  }

  function chipsHtml(D) {
    var seen = {}, out = ['<button type="button" class="s-chip" data-pos="All" aria-pressed="' + (state.pos === 'All') + '">All</button>'];
    D.players.forEach(function (p) { if (p.pos && !seen[p.pos]) { seen[p.pos] = 1; out.push('<button type="button" class="s-chip" data-pos="' + esc(p.pos) + '" aria-pressed="' + (state.pos === p.pos) + '">' + esc(p.pos) + '</button>'); } });
    return out.length > 2 ? out.join('') : '';
  }
  function classOptions(D) {
    var seen = {}, c = []; D.players.forEach(function (p) { if (p.cls && !seen[p.cls]) { seen[p.cls] = 1; c.push(p.cls); } });
    c.sort(function (a, b) { return clsRank(a) - clsRank(b); });
    return '<option value="All">All classes</option>' + c.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + '</option>'; }).join('');
  }

  function tiles(D) {
    var t = D.team || {}, out = [];
    if (t.record) out.push(['Record', t.record]);
    if (t.standing) out.push(['Standing', t.standing.replace(/\s+in\s+/, ' in ')]);
    if (t.apRank) out.push(['AP poll', 'No. ' + t.apRank]);
    if (t.ppg != null && t.oppg != null) out.push(['Points for / against', t.ppg.toFixed(1) + ' / ' + t.oppg.toFixed(1)]);
    return out.length ? '<ul class="s-tiles" aria-label="Season snapshot">' + out.map(function (x) { return '<li class="s-tile"><b>' + esc(x[1]) + '</b><span>' + esc(x[0]) + '</span></li>'; }).join('') + '</ul>' : '';
  }

  function formerBlock(D) {
    if (!D.former || !D.former.length) return '';
    var rows = D.former.map(function (p) {
      var s = p.stats, line = (p.no ? '#' + p.no + ' ' : '') + p.name + ' (' + [p.pos, p.cls].filter(Boolean).join(', ') + '): ' + s.gp + ' games, ' + f1(s.ppg) + ' ppg, ' + f1(s.rpg) + ' rpg, ' + f1(s.apg) + ' apg';
      var st = (p.stories || [])[0], h = st && safePath(st.href);
      return '<p>' + esc(line) + (h ? ' &middot; <a href="' + esc(h) + '">Our story</a>' : '') + '</p>';
    }).join('');
    return '<details class="s-former"><summary>Played earlier this season, no longer on the roster (' + D.former.length + ')</summary>' + rows + '<p>Their games count in the team totals above. They are not on ESPN\u2019s current roster.</p></details>';
  }

  function footer(D) {
    var src = D.sources || {}, s = D.stats, bits = [];
    bits.push('Roster: ' + esc(src.roster || 'FloridaGators.com') + '.');
    if (s) bits.push('Season stats: ' + esc(src.stats || 'ESPN') + ' of final games through ' + esc(s.through_label) + ' (' + s.games + ' games), figures worked out by GatorBait. Record, standing and AP rank: ESPN.');
    bits.push('Photo: Florida Athletics.');
    var cat = safePath(D.category);
    return '<footer class="s-foot"><p>' + bits.join(' ') + '</p><p>Updated ' + esc(D.updatedLabel) + '. Class, height and hometown are as published; a dash means no attempts.</p>' + (cat ? '<p><a href="' + esc(cat) + '">More Florida ' + esc(D.title.replace(/^Florida\s+/, '').toLowerCase()) + ' coverage from GatorBait</a></p>' : '') + '</footer>';
  }

  function render(D) {
    var hasStats = !!(D.hasStats && D.stats), promo = Date.now() < PROMO_END;
    var year = D.season;
    var meta = [(D.team && D.team.coach) ? '<b>Head coach ' + esc(D.team.coach) + '.</b>' : '', D.players.length + ' players.', 'Updated ' + esc(D.updatedLabel) + '.'].filter(Boolean).join(' ');
    return '<div class="s-wrap"><header class="s-hero"><p class="s-kick">' + esc(D.title) + '</p><h1>' + esc(year) + ' roster' + (hasStats ? ' and stats' : '') + '</h1><p class="s-meta">' + meta + '</p>' + tiles(D) +
      (promo ? '<p class="s-promo">' + esc(PROMO) + '</p>' : '') + '</header>' +
      (hasStats ? '<div class="s-tabs" role="group" aria-label="Section"><button type="button" class="s-tab" data-tab="roster" aria-pressed="true">Roster</button><button type="button" class="s-tab" data-tab="stats" aria-pressed="false">Season stats</button></div>' : '') +
      '<div class="s-ctl"><div class="s-row"><input class="s-search" type="search" placeholder="Search name, number, position, hometown" aria-label="Search players" autocomplete="off">' +
      '<select class="s-sel s-sortsel" aria-label="Sort players"></select><select class="s-sel s-clssel" aria-label="Filter by class">' + classOptions(D) + '</select><div class="s-chips" role="group" aria-label="Filter by position">' + chipsHtml(D) + '</div></div></div>' +
      '<p class="s-count" aria-live="polite"></p><ul class="s-list"></ul>' + formerBlock(D) + footer(D) + '</div>';
  }

  var SORTS = { roster: [['no', 'Sort: number'], ['name', 'Sort: last name'], ['pos', 'Sort: position'], ['cls', 'Sort: class'], ['ht', 'Sort: height'], ['home', 'Sort: hometown']],
    stats: [['ppg', 'Sort: points'], ['rpg', 'Sort: rebounds'], ['apg', 'Sort: assists'], ['mpg', 'Sort: minutes'], ['fgp', 'Sort: FG%'], ['tpp', 'Sort: 3P%'], ['ftp', 'Sort: FT%'], ['spg', 'Sort: steals'], ['bpg', 'Sort: blocks'], ['gp', 'Sort: games'], ['name', 'Sort: last name']] };
  function fillSort(root) {
    var sel = root.querySelector('.s-sortsel'), cur = state.tab === 'stats' ? state.ssort : state.sort;
    sel.innerHTML = SORTS[state.tab].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join(''); sel.value = cur;
  }

  function wire(root) {
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
      if (t.dataset.tab) { state.tab = t.dataset.tab; root.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === state.tab)); }); fillSort(root); renderList(root); }
      else if (t.dataset.pos) { state.pos = t.dataset.pos; root.querySelectorAll('[data-pos]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pos === state.pos)); }); renderList(root); }
      else if (t.dataset.sort) {
        if (state.tab === 'stats') { if (state.ssort === t.dataset.sort) state.sdir *= -1; else { state.ssort = t.dataset.sort; state.sdir = t.dataset.sort === 'name' ? -1 : -1; } }
        else { if (state.sort === t.dataset.sort) state.dir *= -1; else { state.sort = t.dataset.sort; state.dir = 1; } }
        fillSort(root); renderList(root);
      }
    });
    root.querySelector('.s-search').addEventListener('input', function (e) { state.q = e.target.value.trim(); renderList(root); });
    root.querySelector('.s-clssel').addEventListener('change', function (e) { state.cls = e.target.value; renderList(root); });
    root.querySelector('.s-sortsel').addEventListener('change', function (e) {
      if (state.tab === 'stats') { state.ssort = e.target.value; state.sdir = -1; } else { state.sort = e.target.value; state.dir = 1; }
      renderList(root);
    });
  }

  function mount(D, base) {
    var old = document.getElementById('gbm-secpage'); if (old) old.remove();
    state.data = D; state.base = base; state.tab = 'roster'; state.q = ''; state.pos = 'All'; state.cls = 'All'; state.sort = 'no'; state.dir = 1; state.ssort = 'ppg'; state.sdir = -1;
    if (D.stats && D.stats.through) { var d = new Date(D.stats.through + 'T12:00:00Z'); D.stats.through_label = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); }
    ensureStyles();
    var m = document.createElement('main'); m.id = 'gbm-secpage'; m.setAttribute('data-build', BUILD); m.setAttribute('data-sport', D.sport); m.setAttribute('aria-label', D.title + ' roster' + (D.hasStats ? ' and stats' : ''));
    m.innerHTML = render(D);
    var anchor = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
    if (anchor && anchor.parentNode === document.body) document.body.insertBefore(m, anchor.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    fillSort(m); wire(m); renderList(m);
    document.title = D.title + ' Roster' + (D.hasStats ? ' and Stats' : '') + ' ' + D.season + ' | GatorBait Media';
    G.ready = true; document.documentElement.classList.remove('gbm-secpre');
  }

  function fail(msg) {
    if (document.getElementById('gbm-secpage')) return;
    ensureStyles();
    var m = document.createElement('main'); m.id = 'gbm-secpage'; m.innerHTML = '<div class="s-wrap"><p class="s-err">' + esc(msg) + '</p></div>';
    document.body.insertBefore(m, document.body.firstChild); document.documentElement.classList.remove('gbm-secpre');
  }

  function sportForRoute() {
    var path = location.pathname || '';
    if (PREVIEW) return PREVIEW.sport;
    for (var k in CFG) if (CFG.hasOwnProperty(k) && CFG[k].route && path.replace(/\/$/, '') === CFG[k].route) return k;
    return '';
  }

  function fetchData(sport) {
    if (PREVIEW) return fetch(PREVIEW.dataUrl, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (D) { return { D: D, base: PREVIEW.imgBase }; });
    var c = CFG[sport], i = 0;
    function attempt() {
      if (i >= c.hosts.length) return Promise.reject(new Error('no host'));
      var base = 'https://' + c.hosts[i] + '.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@' + c.sha + '/sports-live/section-data/';
      return fetch(base + sport + '.json', { integrity: c.dataSri, cache: 'force-cache' }).then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); }).then(function (D) { return { D: D, base: base }; })
        .catch(function () { i++; return attempt(); });
    }
    return attempt();
  }

  var busy = '';
  function sync() {
    var sport = sportForRoute(), cur = document.getElementById('gbm-secpage');
    if (!sport) { if (cur) { cur.remove(); document.documentElement.classList.remove('gbm-secpre'); } return; }
    if (cur && cur.getAttribute('data-sport') === sport) return;
    if (busy === sport) return; busy = sport;
    fetchData(sport).then(function (x) {
      if (sportForRoute() !== sport) return;
      if (!x.D || !Array.isArray(x.D.players) || !x.D.players.length) throw new Error('empty');
      mount(x.D, x.base);
    }).catch(function () { fail('This page did not load. Please reload, or go to the GatorBait home page.'); }).then(function () { busy = ''; });
  }
  G.build = BUILD; G.sync = sync; G.ready = false;
  sync();
})();

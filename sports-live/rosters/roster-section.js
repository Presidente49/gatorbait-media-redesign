/* GatorBait roster section module, magazine look (prototype of Dec. 24, 2026; candidate to replace sports-live/rosters/roster-section.js).
   Same contract as the live module: one loader embed + one JSON file per sport (sports-live/rosters/<sport>.json).
   Reads window.__GBM_ROSTERS__ = { sha, sri:{sport:'sha384-...'}, routes:[{re:'^/florida-football-roster/?$', sport:'football'}], hosts:[...], promoUntil }
   Draws a program-style roster: masthead, search by name or number, unit and position chips, sort, one card per player
   (jersey number large, headshot when the data carries one). It links to nothing outside gatorbaitmedia.com.
   Credits are plain text. Barlow and Barlow Condensed only. ASCII only.
   Fixtures may pass CFG.base (folder that holds <sport>.json and img/) and CFG.data ({sport: parsed JSON}) to run without a network. */
(function () {
  'use strict';
  var CFG = window.__GBM_ROSTERS__ || {};
  var API = window.__GBM_RS__ = window.__GBM_RS__ || {};
  if (API.booted) { API.sync && API.sync(); return; }
  API.booted = true;
  var HOSTS = CFG.hosts && CFG.hosts.length ? CFG.hosts : ['fastly.jsdelivr.net', 'gcore.jsdelivr.net', 'cdn.jsdelivr.net'];
  var NAV = CFG.nav || [['football', 'Football', '/florida-football-roster']];
  var GLABEL = { ST: 'K/P/LS', G: 'Guards', F: 'Forwards', C: 'Centers' };
  var GLONG = { QB: 'Quarterbacks', RB: 'Running backs', WR: 'Wide receivers', TE: 'Tight ends', OL: 'Offensive line', DL: 'Defensive line', LB: 'Linebackers', DB: 'Defensive backs', ST: 'Specialists', G: 'Guards', F: 'Forwards', C: 'Centers' };
  var UNITS = [['Offense', ['QB', 'RB', 'WR', 'TE', 'OL']], ['Defense', ['DL', 'LB', 'DB']], ['Special teams', ['ST']]];
  var PROMO = 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.';
  var DEF_SORT = 'pos';
  var S = { sport: '', q: '', u: 'All', g: 'All', sort: DEF_SORT, data: null, host: 0 };
  var datas = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function routeSport() {
    var r = CFG.routes || [], pv = CFG.previewParam && new RegExp('[?&]' + CFG.previewParam + '=([a-z-]+)(&|$)').exec(location.search || '');
    if (pv && /^(football|mens-basketball|womens-basketball)$/.test(pv[1])) return pv[1];
    var p = (location.pathname || '').replace(/\/+$/, '') || '/';
    for (var i = 0; i < r.length; i++) { try { if (new RegExp(r[i].re).test(p)) return r[i].sport; } catch (e) { } }
    return '';
  }
  function num(n) { var v = parseInt(n, 10); return isNaN(v) ? 999 : v; }
  function htIn(h) { var m = /^(\d+)'\s*(\d+)/.exec(h || ''); return m ? (+m[1]) * 12 + (+m[2]) : 0; }
  function last(n) { var w = String(n || '').replace(/\s+(Jr\.|Sr\.|II|III|IV)$/, '').split(/\s+/); return w[w.length - 1]; }
  function dlabel(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); if (!m) return ''; return ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][+m[2] - 1] + ' ' + (+m[3]); }
  function storyOk(u) { return /^\/post\/[a-z0-9-]+$/.test(u || '') ? u : ''; }
  function units(d) { return d.groups.indexOf('QB') > -1 ? UNITS : []; }
  function unitGroups(d) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i][0] === S.u) return UNITS[i][1]; return d.groups; }

  var R = '#gbm-rs ';
  var CSS = '' +
    'html:has(#gbm-rs) #SITE_PAGES{display:none!important}' +
    'html:has(#gbm-rs) #SITE_CONTAINER,html:has(#gbm-rs) #masterPage,html:has(#gbm-rs) #PAGES_CONTAINER,html:has(#gbm-rs) #SITE_PAGES_TRANSITION_GROUP{height:auto!important;min-height:0!important;padding-bottom:0!important;margin-bottom:0!important}' +
    '#gbm-rs{--ink:#10264b;--night:#07122e;--or:#fa4616;--bl:#0021a5;--rule:#d3dbe9;--mute:#42506a;--cond:"Barlow Condensed",Barlow,Arial,sans-serif;--sans:Barlow,Arial,sans-serif;position:relative;z-index:3;background:#fff;color:var(--ink);font:400 16px/1.5 var(--sans);-webkit-text-size-adjust:100%;overflow-wrap:anywhere}' +
    R + '*{box-sizing:border-box}' + R + 'h1,' + R + 'h2,' + R + 'h3,' + R + 'p,' + R + 'ul{margin:0;padding:0}' + R + 'ul{list-style:none}' +
    R + 'a{color:var(--bl)}' + R + 'a:focus-visible,' + R + 'button:focus-visible,' + R + 'input:focus-visible,' + R + 'select:focus-visible{outline:3px solid var(--or);outline-offset:2px}' +
    R + '.w{max-width:1240px;margin:0 auto;padding:0 16px}' +
    R + '.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    R + '.promo{background:var(--bl);color:#fff;text-align:center;font:700 14px/1.35 var(--sans);padding:7px 12px}' +
    /* masthead: the Magazine's Swamp Night band, issue line and orange diamonds */
    R + '.mast{background:var(--night);color:#f7f9ff;border-top:6px solid var(--or);padding:14px 0 18px}' +
    R + '.top{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid #354563;font:700 11px/1.3 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:#c5cee1}' +
    R + '.nav{display:flex;flex-wrap:wrap;gap:0 18px;margin-top:8px}' + R + '.nav a{display:inline-flex;align-items:center;min-height:44px;font:700 15px var(--cond);letter-spacing:.1em;text-transform:uppercase;text-decoration:none;color:#c5cee1;border-bottom:3px solid transparent}' + R + '.nav a[aria-current=page]{color:#fff;border-bottom-color:var(--or)}' +
    R + '.kick{margin-top:16px;font:700 14px/1.2 var(--cond);letter-spacing:.14em;text-transform:uppercase;color:#ffb08f}' +
    R + 'h1{margin-top:4px;font:800 clamp(44px,13vw,96px)/.88 var(--cond);letter-spacing:-.01em;text-transform:uppercase;color:#fff}' +
    R + '.issue{display:flex;flex-wrap:wrap;gap:4px 0;margin-top:14px;padding-top:10px;border-top:2px solid #f7f9ff;font:700 13px/1.4 var(--cond);letter-spacing:.1em;text-transform:uppercase;color:#f7f9ff}' +
    R + '.issue span{white-space:nowrap}' + R + '.issue span:not(:last-child)::after{content:"";display:inline-block;width:6px;height:6px;margin:0 10px 1px;background:var(--or);transform:rotate(45deg)}' +
    /* controls */
    R + '.ctl{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--rule);padding:10px 0}' +
    R + '.row{display:flex;gap:8px;align-items:center}' +
    R + '.q{flex:1 1 0;min-width:0;width:100%;height:44px;padding:0 12px;border:2px solid var(--ink);border-radius:0;font:500 16px var(--sans);color:var(--ink);background:#fff;-webkit-appearance:none;appearance:none}' + R + '.q::placeholder{color:var(--mute);opacity:1}' +
    R + 'select{flex:0 0 auto;height:44px;max-width:46%;padding:0 8px;border:1px solid #9aa7bd;border-radius:0;font:600 16px var(--sans);color:var(--ink);background:#fff}' +
    R + '.un{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:16px}' +
    R + '.un button{min-height:44px;padding:4px 8px;border:1px solid var(--ink);background:#fff;color:var(--ink);font:700 16px/1.1 var(--cond);letter-spacing:.06em;text-transform:uppercase;cursor:pointer}' + R + '.un button b{font-weight:600;color:var(--mute);margin-left:4px}' +
    R + '.un button[aria-pressed=true]{background:var(--ink);color:#fff}' + R + '.un button[aria-pressed=true] b{color:#c5cee1}' +
    R + '.ps{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    R + '.ps button{min-width:44px;min-height:44px;padding:0 10px;border:1px solid #9aa7bd;background:#fff;color:var(--ink);font:700 15px/1 var(--cond);letter-spacing:.06em;text-transform:uppercase;cursor:pointer}' + R + '.ps button[aria-pressed=true]{background:var(--bl);border-color:var(--bl);color:#fff}' +
    R + '.cnt{scroll-margin-top:48px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;margin:14px 0 0;min-height:24px;font:600 14px/1.3 var(--sans);color:var(--mute)}' +
    R + '.clr{min-height:44px;padding:0 4px;border:0;background:none;color:var(--bl);font:700 14px var(--sans);text-decoration:underline;cursor:pointer}' +
    /* cards */
    R + '.grid{display:grid;grid-template-columns:minmax(0,1fr);column-gap:28px;margin-top:8px;border-top:3px solid var(--ink)}' + R + '.grid.sec{border-top:0}' +
    R + '.sh{grid-column:1/-1;display:flex;align-items:baseline;gap:10px;margin-top:26px;padding-top:10px;border-top:3px solid var(--ink);border-bottom:1px solid var(--ink);padding-bottom:6px}' + R + '.sh:first-child{margin-top:14px}' +
    R + '.sh h2{font:800 clamp(26px,7vw,38px)/1 var(--cond);letter-spacing:-.01em;text-transform:uppercase;color:var(--ink)}' + R + '.sh small{font:600 13px/1.3 var(--sans);color:var(--mute)}' +
    R + '.pc{display:flex;align-items:flex-start;gap:12px;min-width:0;padding:14px 0;border-bottom:1px solid var(--rule)}' +
    R + '.ph{flex:0 0 auto;width:64px;height:64px;object-fit:cover;object-position:50% 10%;background:#e9edf4;display:block}' +
    R + '.bd{flex:1 1 0;min-width:0}' +
    R + '.k{font:700 13px/1.2 var(--cond);letter-spacing:.12em;text-transform:uppercase;color:var(--bl)}' + R + '.k i{font-style:normal;color:var(--mute)}' + R + '.k i::before{content:"";display:inline-block;width:5px;height:5px;margin:0 7px 2px;background:var(--or);transform:rotate(45deg)}' +
    R + '.nm{margin-top:2px;font:700 22px/1.05 var(--cond);letter-spacing:.01em;text-transform:uppercase;color:var(--ink)}' + R + '.nm a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--or);text-decoration-thickness:2px;text-underline-offset:3px;display:inline-block;padding:11px 0;margin:-11px 0}' +
    R + '.l{margin-top:3px;font:500 15px/1.35 var(--sans);color:var(--ink)}' + R + '.l.m{color:var(--mute);font-weight:400}' +
    R + '.no{flex:0 0 auto;min-width:44px;text-align:right;font:800 46px/.86 var(--cond);letter-spacing:-.02em;color:var(--or)}' +
    R + '.chip{display:inline-block;margin:6px 6px 0 0;padding:3px 8px;font:700 12px/1.25 var(--cond);letter-spacing:.08em;text-transform:uppercase}' + R + '.chip.r{background:#e8f5ec;color:#17603a;border:1px solid #a9d7b8}' + R + '.chip.p{background:#fff0e5;color:#8f3210;border:1px solid #f5b48a}' +
    R + '.empty,' + R + '.err{grid-column:1/-1;padding:28px 0;font:500 16px var(--sans);color:var(--mute)}' +
    R + '.foot{margin:28px 0 0;padding:12px 0 32px;border-top:3px solid var(--ink);font:400 13px/1.55 var(--sans);color:var(--mute)}' +
    '@media(min-width:420px){' + R + '.ph{width:72px;height:72px}' + R + '.no{font-size:52px;min-width:52px}}' +
    '@media(min-width:600px){' + R + '.un{grid-template-columns:repeat(4,minmax(0,1fr))}' + R + '.grid{grid-template-columns:repeat(2,minmax(0,1fr))}' + R + '.top{font-size:12px}}' +
    '@media(min-width:900px){' + R + '.w{padding:0 24px}' + R + '.mast{padding:18px 0 26px}' + R + '.issue{font-size:15px}' + R + '.un{max-width:760px}' + R + '.q{max-width:520px}}' +
    '@media(min-width:1040px){' + R + '.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '@media(prefers-reduced-motion:no-preference){' + R + '.un button,' + R + '.ps button{transition:background-color .12s,color .12s}}';

  function styles() {
    if (!document.getElementById('gbm-rs-css')) { var s = document.createElement('style'); s.id = 'gbm-rs-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!document.querySelector('link[href*="family=Barlow"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l); }
  }

  function url(host, path) { if (CFG.base) return CFG.base + path; return 'https://' + host + '/gh/Presidente49/gatorbait-media-redesign@' + CFG.sha + '/sports-live/rosters/' + path; }
  function load(sport, i) {
    if (!datas[sport] && CFG.data && CFG.data[sport]) datas[sport] = CFG.data[sport];
    if (datas[sport]) return Promise.resolve(datas[sport]);
    i = i || 0;
    if (i >= HOSTS.length) return Promise.reject(new Error('all hosts failed'));
    var init = { cache: 'force-cache' }; if (CFG.sri && CFG.sri[sport]) init.integrity = CFG.sri[sport];
    return fetch(url(HOSTS[i], sport + '.json'), init).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function (d) {
      if (!d || !d.players || d.players.length < 5) throw new Error('bad data'); datas[sport] = d; S.host = i; return d;
    }).catch(function () { return load(sport, i + 1); });
  }

  function rows() {
    var d = S.data, q = S.q.trim().toLowerCase(), nq = /^#?\d{1,2}$/.test(q) ? q.replace('#', '') : '', ug = unitGroups(d);
    var out = d.players.filter(function (p) {
      if (ug.indexOf(p.g) < 0) return false;
      if (S.g !== 'All' && p.g !== S.g) return false;
      if (nq) return String(p.no) === nq;
      if (q && (p.name + ' ' + p.pos + ' ' + (GLONG[p.g] || '') + ' ' + p.home + ' ' + p.hs + ' ' + p.prev + ' ' + p.cls).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var yrs = ['Fr.', 'R-Fr.', 'So.', 'R-So.', 'Jr.', 'R-Jr.', 'Sr.', 'R-Sr.', '5th', 'Gr.', '6th', '7th'];
    out.sort(function (a, b) {
      var r = 0, k = S.sort;
      if (k === 'name') r = last(a.name).localeCompare(last(b.name)) || a.name.localeCompare(b.name);
      else if (k === 'pos') r = d.groups.indexOf(a.g) - d.groups.indexOf(b.g);
      else if (k === 'cls') r = yrs.indexOf(a.cls) - yrs.indexOf(b.cls);
      else if (k === 'ht') r = htIn(b.ht) - htIn(a.ht);
      else if (k === 'wt') r = (parseInt(b.wt, 10) || 0) - (parseInt(a.wt, 10) || 0);
      return r || num(a.no) - num(b.no) || a.name.localeCompare(b.name);
    });
    return out;
  }
  function photo(p) {
    if (!p.img) return '';
    return '<img class="ph" loading="lazy" decoding="async" width="72" height="72" src="' + esc(url(HOSTS[S.host], 'img/' + S.data.sport + '/' + p.img)) + '" alt="' + esc(p.name) + ', Florida ' + esc(p.pos) + '" onerror="this.remove()">';
  }
  function chip(p) { if (!p.st) return ''; var t = p.st.label + (p.st.date ? ' (reported ' + dlabel(p.st.date) + ')' : ''); return '<span class="chip ' + (p.st.k === 'return' ? 'r' : 'p') + '">' + esc(t) + '</span>'; }
  function card(p) {
    var u = storyOk(p.story), size = [p.ht, p.wt ? p.wt + ' lbs' : ''].filter(Boolean).join(' \u00b7 '), bg = [];
    if (p.hs) bg.push(p.hs); if (p.prev) bg.push('Previously ' + p.prev);
    return '<li class="pc">' + photo(p) + '<div class="bd"><p class="k">' + esc(p.pos) + (p.cls ? '<i>' + esc(p.cls) + '</i>' : '') + '</p>' +
      '<h3 class="nm">' + (u ? '<a href="' + esc(u) + '" aria-label="' + esc(p.name) + ', read the GatorBait story">' + esc(p.name) + '</a>' : esc(p.name)) + '</h3>' +
      (size ? '<p class="l">' + esc(size) + '</p>' : '') + (p.home ? '<p class="l">' + esc(p.home) + '</p>' : '') + (bg.length ? '<p class="l m">' + esc(bg.join('. ')) + '</p>' : '') + chip(p) +
      '</div><div class="no"><span class="vh">Number </span>' + esc(p.no) + '</div></li>';
  }

  function chips() {
    var root = document.getElementById('gbm-rs'), d = S.data, un = root.querySelector('.un'), ps = root.querySelector('.ps'), ug = unitGroups(d);
    function n(gs) { return d.players.filter(function (p) { return gs.indexOf(p.g) > -1; }).length; }
    if (un) un.innerHTML = [['All', d.groups]].concat(units(d)).map(function (x) { return '<button type="button" data-u="' + esc(x[0]) + '" aria-pressed="' + (x[0] === S.u) + '">' + esc(x[0]) + '<b>' + n(x[1]) + '</b></button>'; }).join('');
    ps.innerHTML = (ug.length > 1 ? ['All'] : []).concat(ug).map(function (g) { return '<button type="button" data-g="' + esc(g) + '" aria-pressed="' + (g === S.g || (ug.length === 1 && S.g === 'All')) + '"' + (GLONG[g] ? ' aria-label="' + esc(GLONG[g]) + '"' : '') + '>' + esc(g === 'All' ? 'All positions' : GLABEL[g] || g) + '</button>'; }).join('');
  }
  function draw() {
    var root = document.getElementById('gbm-rs'); if (!root || !S.data) return;
    var list = rows(), d = S.data, grid = root.querySelector('.grid'), filtered = S.q.trim() || S.u !== 'All' || S.g !== 'All';
    root.querySelector('.cnt').innerHTML = '<span>' + (list.length !== d.players.length ? list.length + ' of ' + d.players.length + ' players' : d.players.length + ' players') + '</span>' + (filtered ? '<button type="button" class="clr" data-clear="1">Show all</button>' : '');
    if (!list.length) { grid.className = 'grid'; grid.innerHTML = '<li class="empty">No players match. Check the spelling or the number, or tap Show all.</li>'; return; }
    var bySec = S.sort === 'pos', html = '', cur = '';
    list.forEach(function (p) {
      if (bySec && p.g !== cur) { cur = p.g; var c = list.filter(function (x) { return x.g === cur; }).length; html += '<li class="sh"><h2>' + esc(GLONG[cur] || cur) + '</h2><small>' + c + (c === 1 ? ' player' : ' players') + '</small></li>'; }
      html += card(p);
    });
    grid.className = 'grid' + (bySec ? ' sec' : ''); grid.innerHTML = html;
  }

  function render() {
    var d = S.data, nav = NAV.map(function (n) { return '<li><a href="' + n[2] + '"' + (n[0] === d.sport ? ' aria-current="page"' : '') + '>' + n[1] + '</a></li>'; }).join('');
    var opts = [['pos', 'Position'], ['no', 'Number'], ['name', 'Last name'], ['cls', 'Class'], ['ht', 'Height'], ['wt', 'Weight']].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('');
    var promo = (!CFG.promoUntil || Date.now() < Date.parse(CFG.promoUntil)) ? '<div class="promo">' + esc(PROMO) + '</div>' : '';
    var issue = ['<span>' + d.players.length + ' players</span>'].concat(units(d).map(function (x) { return '<span>' + esc(x[0]) + ' ' + d.players.filter(function (p) { return x[1].indexOf(p.g) > -1; }).length + '</span>'; }));
    if (d.updatedLabel) issue.push('<span>Updated ' + esc(d.updatedLabel) + '</span>');
    return promo + '<header class="mast"><div class="w"><div class="top"><span>GatorBait Media</span><span>The Roster</span></div>' + (NAV.length > 1 ? '<ul class="nav" aria-label="Rosters">' + nav + '</ul>' : '') +
      '<p class="kick">' + esc(d.label) + '</p><h1>' + esc(d.season) + '</h1><p class="issue">' + issue.join('') + '</p></div></header>' +
      '<div class="ctl"><div class="w"><div class="row"><input class="q" type="search" inputmode="search" enterkeyhint="search" placeholder="Name or number" aria-label="Search the roster by name or number" autocomplete="off"><select class="srt" aria-label="Sort by">' + opts + '</select></div></div></div>' +
      '<div class="w">' + (units(d).length ? '<div class="un" role="group" aria-label="Filter by unit"></div>' : '') + '<div class="ps" role="group" aria-label="Filter by position"></div>' +
      '<p class="cnt" aria-live="polite"></p><h2 class="vh">Players</h2><ul class="grid"></ul>' +
      '<footer class="foot">' + esc(d.credit) + '. Class, height, weight and hometown as listed by the school. ' + esc(d.photoCredit) + '. Status notes come from player announcements and two named outlets, and show the date reported. GatorBait Media is independent.</footer></div>';
  }

  function wire(root) {
    var q = root.querySelector('.q'), srt = root.querySelector('.srt');
    srt.value = S.sort;
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
      if (t.getAttribute('data-u')) { S.u = t.getAttribute('data-u'); S.g = 'All'; chips(); draw(); }
      else if (t.getAttribute('data-g')) { var g = t.getAttribute('data-g'); S.g = (g === S.g) ? 'All' : g; chips(); draw(); }
      else if (t.getAttribute('data-clear')) { S.q = ''; S.u = 'All'; S.g = 'All'; q.value = ''; chips(); draw(); }
    });
    q.addEventListener('input', function (e) { S.q = e.target.value; draw(); var c = root.querySelector('.cnt'); if (S.q && c.getBoundingClientRect().top > window.innerHeight * 0.55) c.scrollIntoView({ block: 'start' }); });
    srt.addEventListener('change', function (e) { S.sort = e.target.value; draw(); });
  }

  function mount(d) {
    var old = document.getElementById('gbm-rs'); if (old) old.remove();
    styles(); S.data = d; S.u = 'All'; S.g = 'All'; S.q = ''; S.sort = DEF_SORT; S.sport = d.sport;
    var m = document.createElement('main'); m.id = 'gbm-rs'; m.setAttribute('aria-label', d.label + ' roster'); m.innerHTML = render();
    var a = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
    if (a && a.parentNode === document.body) document.body.insertBefore(m, a.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    wire(m); chips(); draw(); document.title = d.label + ': ' + d.season + ' | GatorBait Media'; API.ready = true; document.documentElement.classList.remove('gbm-rspre');
  }
  function unmount() { var o = document.getElementById('gbm-rs'); if (o) o.remove(); S.sport = ''; API.ready = false; document.documentElement.classList.remove('gbm-rspre'); }

  API.sync = function () {
    var sp = routeSport();
    if (!sp) { if (document.getElementById('gbm-rs')) unmount(); return; }
    if (S.sport === sp && document.getElementById('gbm-rs')) return;
    S.sport = sp;
    load(sp).then(function (d) { if (routeSport() === sp) mount(d); }).catch(function () {
      if (routeSport() !== sp || document.getElementById('gbm-rs')) return; styles();
      var m = document.createElement('main'); m.id = 'gbm-rs'; m.innerHTML = '<div class="w"><p class="err">The roster is taking a moment to load. Refresh in a minute.</p></div>'; document.body.insertBefore(m, document.body.firstChild); document.documentElement.classList.remove('gbm-rspre'); S.sport = '';
    });
  };
  var lastPath = location.pathname + location.search;
  setInterval(function () { var c = location.pathname + location.search; if (c !== lastPath) { lastPath = c; API.sync(); } }, 400);
  window.addEventListener('popstate', API.sync);
  API.sync();
})();

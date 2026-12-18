/* GatorBait roster section module. One loader embed + one JSON file per sport (sports-live/rosters/<sport>.json).
   Reads window.__GBM_ROSTERS__ = { sha, sri:{sport:'sha384-...'}, routes:[{re:'^/florida-football-roster/?$', sport:'football'}], hosts:[...], promoUntil }
   Draws a full roster section (search, position tabs, sort, table on desktop, cards on phones). It links to nothing outside gatorbaitmedia.com.
   Credits are plain text. Barlow and Barlow Condensed only. ASCII only. */
(function () {
  'use strict';
  var CFG = window.__GBM_ROSTERS__ || {};
  var API = window.__GBM_RS__ = window.__GBM_RS__ || {};
  if (API.booted) { API.sync && API.sync(); return; }
  API.booted = true;
  var HOSTS = CFG.hosts && CFG.hosts.length ? CFG.hosts : ['fastly.jsdelivr.net', 'gcore.jsdelivr.net', 'cdn.jsdelivr.net'];
  var NAV = CFG.nav || [['football', 'Football', '/florida-football-roster']];
  var GLABEL = { ST: 'K/P/LS', G: 'Guards', F: 'Forwards', C: 'Centers' };
  var PROMO = 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.';
  var S = { sport: '', q: '', g: 'All', sort: 'no', dir: 1, data: null, host: 0 };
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
  function ini(n) { return String(n || '').split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2).toUpperCase(); }
  function last(n) { var w = String(n || '').replace(/\s+(Jr\.|Sr\.|II|III|IV)$/, '').split(/\s+/); return w[w.length - 1]; }
  function dlabel(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); if (!m) return ''; return ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][+m[2] - 1] + ' ' + (+m[3]); }
  function storyOk(u) { return /^\/post\/[a-z0-9-]+$/.test(u || '') ? u : ''; }

  var CSS = '' +
    'html:has(#gbm-rs) #SITE_PAGES{display:none!important}' +
    'html:has(#gbm-rs) #SITE_CONTAINER,html:has(#gbm-rs) #masterPage,html:has(#gbm-rs) #PAGES_CONTAINER,html:has(#gbm-rs) #SITE_PAGES_TRANSITION_GROUP{height:auto!important;min-height:0!important;padding-bottom:0!important;margin-bottom:0!important}' +
    '#gbm-rs{--navy:#10264b;--or:#fa4616;--ork:#b93a0e;--line:#e3e7ee;--mute:#4b5a73;position:relative;z-index:3;background:#fff;color:var(--navy);font:400 16px/1.5 Barlow,Arial,sans-serif;-webkit-text-size-adjust:100%}' +
    '#gbm-rs *{box-sizing:border-box}#gbm-rs a{color:var(--navy)}#gbm-rs a:focus-visible,#gbm-rs button:focus-visible,#gbm-rs input:focus-visible,#gbm-rs select:focus-visible{outline:3px solid var(--or);outline-offset:2px}' +
    '#gbm-rs .w{max-width:1240px;margin:0 auto;padding:0 16px}' +
    '#gbm-rs .promo{background:var(--navy);color:#fff;text-align:center;font:600 14px/1.35 Barlow,sans-serif;padding:7px 12px}' +
    '#gbm-rs .hero{border-top:6px solid var(--or);padding:20px 0 12px}' +
    '#gbm-rs .nav{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0 0 10px;padding:0;list-style:none}#gbm-rs .nav a{display:inline-flex;align-items:center;min-height:44px;font:700 15px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;color:var(--mute);border-bottom:3px solid transparent}#gbm-rs .nav a[aria-current=page]{color:var(--navy);border-bottom-color:var(--or)}' +
    '#gbm-rs h1{margin:0 0 6px;font:800 clamp(36px,9vw,60px)/.95 "Barlow Condensed",Barlow,sans-serif;text-transform:uppercase;color:var(--navy)}' +
    '#gbm-rs .meta{margin:0;font:500 15px/1.45 Barlow,sans-serif;color:var(--mute)}#gbm-rs .meta b{color:var(--navy)}' +
    '#gbm-rs .ctl{position:sticky;top:0;z-index:5;background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:10px 0}' +
    '#gbm-rs .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '#gbm-rs .q{flex:1 1 200px;min-width:0;height:44px;padding:0 12px;border:1px solid #c7cfdb;border-radius:0;font:500 16px Barlow,sans-serif;color:var(--navy);background:#fff}' +
    '#gbm-rs select{height:44px;max-width:100%;padding:0 10px;border:1px solid #c7cfdb;border-radius:0;font:600 16px Barlow,sans-serif;color:var(--navy);background:#fff}' +
    '#gbm-rs .tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}' +
    '#gbm-rs .tab{min-width:44px;height:44px;padding:0 12px;border:1px solid #c7cfdb;background:#fff;color:var(--navy);font:700 16px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}#gbm-rs .tab[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}' +
    '#gbm-rs .cnt{margin:12px 0 8px;font:600 14px Barlow,sans-serif;color:var(--mute)}' +
    '#gbm-rs .tw{display:none}#gbm-rs table{width:100%;border-collapse:collapse;font:500 15px/1.35 Barlow,sans-serif}#gbm-rs thead th{background:var(--navy);color:#fff;text-align:left;padding:0}#gbm-rs thead th button{width:100%;min-height:44px;padding:0 10px;background:none;border:0;color:#fff;text-align:left;font:700 13px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;white-space:nowrap}' +
    '#gbm-rs tbody tr{border-bottom:1px solid var(--line)}#gbm-rs tbody tr:nth-child(even){background:#fafbfd}#gbm-rs td{padding:8px 10px;vertical-align:middle}#gbm-rs td.no{font:800 20px "Barlow Condensed",Barlow,sans-serif;color:var(--ork);width:56px}#gbm-rs td.nm{font:700 17px Barlow,sans-serif}#gbm-rs td.mu{color:var(--mute)}' +
    '#gbm-rs .ph{width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 10%;background:#e9edf4;display:block}#gbm-rs .in{width:48px;height:48px;border-radius:50%;background:#e9edf4;color:var(--mute);display:flex;align-items:center;justify-content:center;font:700 14px Barlow,sans-serif}' +
    '#gbm-rs .cards{display:grid;grid-template-columns:1fr;gap:10px;margin:0;padding:0;list-style:none}' +
    '#gbm-rs .card{display:grid;grid-template-columns:64px 1fr;gap:12px;border:1px solid var(--line);padding:10px 12px;background:#fff;min-width:0}#gbm-rs .card .ph,#gbm-rs .card .in{width:64px;height:64px}#gbm-rs .card>div{min-width:0}' +
    '#gbm-rs .c-no{font:800 22px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--ork)}#gbm-rs .c-nm{display:block;margin-top:2px;font:700 18px/1.2 Barlow,sans-serif;overflow-wrap:anywhere}#gbm-rs .c-l{font:400 15px/1.4 Barlow,sans-serif;color:var(--mute);overflow-wrap:anywhere}' +
    '#gbm-rs .chip{display:inline-block;margin:3px 6px 0 0;padding:3px 8px;font:800 12px/1.2 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.08em;text-transform:uppercase}#gbm-rs .chip.r{background:#e8f5ec;color:#1b6b3a;border:1px solid #a9d7b8}#gbm-rs .chip.p{background:#fff0e5;color:#9a3412;border:1px solid #f5b48a}' +
    '#gbm-rs .st{display:inline-block;margin-top:3px;font:700 13px/1.2 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.08em;text-transform:uppercase}' +
    '#gbm-rs .empty,#gbm-rs .err{padding:24px 0;font:500 16px Barlow,sans-serif;color:var(--mute)}' +
    '#gbm-rs .foot{margin:24px 0 0;padding:14px 0 32px;border-top:1px solid var(--line);font:400 13px/1.55 Barlow,sans-serif;color:var(--mute)}' +
    '@media(min-width:620px){#gbm-rs .cards{grid-template-columns:1fr 1fr}}' +
    '@media(min-width:900px){#gbm-rs .cards{display:none}#gbm-rs .tw{display:block}#gbm-rs .w{padding:0 24px}}' +
    '@media(max-width:1099px){#gbm-rs tr>:nth-child(9){display:none}}';

  function styles() {
    if (!document.getElementById('gbm-rs-css')) { var s = document.createElement('style'); s.id = 'gbm-rs-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!document.querySelector('link[href*="family=Barlow"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l); }
  }

  function url(host, path) { if (CFG.base) return CFG.base + path; return 'https://' + host + '/gh/Presidente49/gatorbait-media-redesign@' + CFG.sha + '/sports-live/rosters/' + path; }
  function load(sport, i) {
    if (datas[sport]) return Promise.resolve(datas[sport]);
    i = i || 0;
    if (i >= HOSTS.length) return Promise.reject(new Error('all hosts failed'));
    var init = { cache: 'force-cache' }; if (CFG.sri && CFG.sri[sport]) init.integrity = CFG.sri[sport];
    return fetch(url(HOSTS[i], sport + '.json'), init).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function (d) {
      if (!d || !d.players || d.players.length < 5) throw new Error('bad data'); datas[sport] = d; S.host = i; return d;
    }).catch(function () { return load(sport, i + 1); });
  }

  function rows() {
    var d = S.data, q = S.q.trim().toLowerCase();
    var out = d.players.filter(function (p) {
      if (S.g !== 'All' && p.g !== S.g) return false;
      if (q && (p.name + ' ' + p.pos + ' #' + p.no + ' ' + p.home + ' ' + p.hs + ' ' + p.prev + ' ' + p.cls).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var yrs = ['Fr.', 'R-Fr.', 'So.', 'R-So.', 'Jr.', 'R-Jr.', 'Sr.', 'R-Sr.', '5th', 'Gr.', '6th', '7th'];
    out.sort(function (a, b) {
      var r = 0, k = S.sort;
      if (k === 'no') r = num(a.no) - num(b.no);
      else if (k === 'name') r = last(a.name).localeCompare(last(b.name)) || a.name.localeCompare(b.name);
      else if (k === 'pos') r = d.groups.indexOf(a.g) - d.groups.indexOf(b.g) || a.pos.localeCompare(b.pos) || num(a.no) - num(b.no);
      else if (k === 'cls') r = yrs.indexOf(a.cls) - yrs.indexOf(b.cls) || num(a.no) - num(b.no);
      else if (k === 'ht') r = htIn(a.ht) - htIn(b.ht);
      else if (k === 'wt') r = (parseInt(a.wt, 10) || 0) - (parseInt(b.wt, 10) || 0);
      else if (k === 'home') r = a.home.localeCompare(b.home);
      return r * S.dir || num(a.no) - num(b.no);
    });
    return out;
  }
  function photo(p, cls) {
    if (!p.img) return '<div class="in" aria-hidden="true">' + esc(ini(p.name)) + '</div>';
    return '<img class="ph" loading="lazy" decoding="async" width="64" height="64" src="' + esc(url(HOSTS[S.host], 'img/' + S.data.sport + '/' + p.img)) + '" alt="' + esc(p.name) + ', Florida ' + esc(p.pos) + '" onerror="this.outerHTML=\'<div class=&quot;in&quot; aria-hidden=&quot;true&quot;>' + esc(ini(p.name)) + '</div>\'">';
  }
  function chip(p) { if (!p.st) return ''; var t = p.st.label + (p.st.date ? ' (reported ' + dlabel(p.st.date) + ')' : ''); return '<span class="chip ' + (p.st.k === 'return' ? 'r' : 'p') + '">' + esc(t) + '</span>'; }
  function name(p) { var u = storyOk(p.story); return u ? '<a href="' + esc(u) + '" aria-label="' + esc(p.name) + ', read the GatorBait story">' + esc(p.name) + '</a>' : esc(p.name); }
  function sub(p) { var a = []; if (p.hs) a.push(p.hs); if (p.prev) a.push('Previously ' + p.prev); return a.join('. '); }

  function draw() {
    var root = document.getElementById('gbm-rs'); if (!root || !S.data) return;
    var list = rows(), d = S.data;
    root.querySelector('.cnt').textContent = list.length + (list.length === 1 ? ' player' : ' players') + (list.length !== d.players.length ? ' of ' + d.players.length : '');
    var tb = root.querySelector('tbody'), cb = root.querySelector('.cards');
    if (!list.length) { tb.innerHTML = ''; cb.innerHTML = '<li class="empty">No players match. Clear the search or pick All.</li>'; return; }
    tb.innerHTML = list.map(function (p) {
      return '<tr><td>' + photo(p) + '</td><td class="no">' + esc(p.no) + '</td><td class="nm">' + name(p) + chip(p) + '</td><td>' + esc(p.pos) + '</td><td>' + esc(p.cls) + '</td><td>' + esc(p.ht) + '</td><td style="white-space:nowrap">' + esc(p.wt ? p.wt + ' lbs' : '') + '</td><td class="mu">' + esc(p.home) + '</td><td class="mu">' + esc(sub(p)) + '</td></tr>';
    }).join('');
    cb.innerHTML = list.map(function (p) {
      var bits = [p.pos, p.cls, p.ht, p.wt ? p.wt + ' lbs' : ''].filter(Boolean).join(' \u00b7 ');
      return '<li class="card">' + photo(p) + '<div><span class="c-no">#' + esc(p.no) + '</span><span class="c-nm">' + name(p) + '</span><div class="c-l">' + esc(bits) + '</div>' + (p.home ? '<div class="c-l">' + esc(p.home) + '</div>' : '') + (sub(p) ? '<div class="c-l">' + esc(sub(p)) + '</div>' : '') + chip(p) + '</div></li>';
    }).join('');
  }

  function render() {
    var d = S.data, nav = NAV.map(function (n) { return '<li><a href="' + n[2] + '"' + (n[0] === d.sport ? ' aria-current="page"' : '') + '>' + n[1] + '</a></li>'; }).join('');
    var hdr = [['no', 'No.'], ['name', 'Name'], ['pos', 'Pos.'], ['cls', 'Class'], ['ht', 'Ht.'], ['wt', 'Wt.'], ['home', 'Hometown']];
    var th = '<th scope="col"><span style="position:absolute;left:-9999px">Photo</span></th>' + hdr.map(function (h) { return '<th scope="col"><button type="button" data-sort="' + h[0] + '" aria-label="Sort by ' + h[1] + '">' + h[1] + '</button></th>'; }).join('') + '<th scope="col"><button type="button" tabindex="-1" aria-disabled="true" style="cursor:default">Background</button></th>';
    var tabs = ['All'].concat(d.groups).map(function (g) { return '<button type="button" class="tab" data-g="' + esc(g) + '" aria-pressed="' + (g === S.g) + '">' + esc(GLABEL[g] || g) + '</button>'; }).join('');
    var opts = [['no', 'Number'], ['name', 'Last name'], ['pos', 'Position'], ['cls', 'Class'], ['ht', 'Height'], ['wt', 'Weight'], ['home', 'Hometown']].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('');
    var promo = (!CFG.promoUntil || Date.now() < Date.parse(CFG.promoUntil)) ? '<div class="promo">' + esc(PROMO) + '</div>' : '';
    return promo + '<div class="w"><header class="hero">' + (NAV.length > 1 ? '<ul class="nav" aria-label="Rosters">' + nav + '</ul>' : '') + '<h1>' + esc(d.season) + '</h1><p class="meta"><b>' + esc(d.label) + '</b>. ' + d.players.length + ' players. ' + esc(d.credit) + '.</p></header></div>' +
      '<div class="ctl"><div class="w"><div class="row"><input class="q" type="search" placeholder="Search name, number, position, hometown" aria-label="Search the roster" autocomplete="off"><label class="row" style="gap:6px"><span class="meta">Sort</span><select class="srt" aria-label="Sort by">' + opts + '</select></label></div><div class="tabs" role="group" aria-label="Filter by position group">' + tabs + '</div></div></div>' +
      '<div class="w"><p class="cnt" aria-live="polite"></p><div class="tw"><table><thead><tr>' + th + '</tr></thead><tbody></tbody></table></div><ul class="cards"></ul>' +
      '<footer class="foot">' + esc(d.credit) + '. Class, height, weight and hometown as listed by the school. ' + esc(d.photoCredit) + '. Status notes come from player announcements and two named outlets, and show the date reported. GatorBait Media is independent.</footer></div>';
  }

  function wire(root) {
    root.querySelector('.srt').value = S.sort;
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
      if (t.getAttribute('data-g')) { S.g = t.getAttribute('data-g'); [].forEach.call(root.querySelectorAll('.tab'), function (b) { b.setAttribute('aria-pressed', String(b === t)); }); draw(); }
      else if (t.getAttribute('data-sort')) { var k = t.getAttribute('data-sort'); if (S.sort === k) S.dir *= -1; else { S.sort = k; S.dir = 1; } root.querySelector('.srt').value = S.sort; draw(); }
    });
    root.querySelector('.q').addEventListener('input', function (e) { S.q = e.target.value; draw(); });
    root.querySelector('.srt').addEventListener('change', function (e) { S.sort = e.target.value; S.dir = 1; draw(); });
  }

  function mount(d) {
    var old = document.getElementById('gbm-rs'); if (old) old.remove();
    styles(); S.data = d; S.g = 'All'; S.q = ''; S.sort = 'no'; S.dir = 1; S.sport = d.sport;
    var m = document.createElement('main'); m.id = 'gbm-rs'; m.setAttribute('aria-label', d.label + ' roster'); m.innerHTML = render();
    var a = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
    if (a && a.parentNode === document.body) document.body.insertBefore(m, a.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    wire(m); draw(); document.title = d.label + ': ' + d.season + ' | GatorBait Media'; API.ready = true; document.documentElement.classList.remove('gbm-rspre');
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

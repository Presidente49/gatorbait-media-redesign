/* GatorBait Florida game page module v1, build c0520f6b. BUILT FILE: edit sports-live/src/game.{js,css}, then run node tools/games/build-games.mjs */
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

  var CSS = "html:has(#gbm-gamepage) #SITE_PAGES{display:none!important}html:has(#gbm-gamepage) #SITE_CONTAINER,html:has(#gbm-gamepage) #masterPage,html:has(#gbm-gamepage) #PAGES_CONTAINER,html:has(#gbm-gamepage) #SITE_PAGES_TRANSITION_GROUP{height:auto!important;min-height:0!important;padding-bottom:0!important;margin-bottom:0!important}#gbm-gamepage{--navy:#10264b;--or:#fa4616;--or-ink:#b93a0e;--line:#e3e7ee;--soft:#f6f7fa;--mute:#4b5a73;--win:#17653a;--loss:#a8261d;position:relative;z-index:3;background:#fff;color:var(--navy);font:400 16px/1.45 Barlow,Arial,sans-serif;-webkit-text-size-adjust:100%}#gbm-gamepage *{box-sizing:border-box;font-family:Barlow,Arial,sans-serif}#gbm-gamepage a{color:var(--navy)}#gbm-gamepage button:focus-visible,#gbm-gamepage a:focus-visible,#gbm-gamepage .g-scroll:focus-visible{outline:3px solid var(--or);outline-offset:2px}#gbm-gamepage .g-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}#gbm-gamepage .g-wrap{max-width:980px;margin:0 auto;padding:0 16px 40px;overflow-wrap:anywhere}#gbm-gamepage .g-hero{margin:0 -16px;padding:22px 16px 16px;border-top:6px solid var(--or);color:#fff;background:#10264b radial-gradient(circle at 50% 100%,transparent 56%,rgba(255,255,255,.07) 57% 60%,transparent 61%) 0 0/30px 20px}#gbm-gamepage .g-kick{font-weight:700;font-size:13px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;color:#ffb394}#gbm-gamepage h1{margin:6px 0 6px;font-weight:800;font-size:clamp(30px,8.4vw,54px);line-height:1;text-transform:uppercase;letter-spacing:-.005em;color:#fff}#gbm-gamepage .g-sub{margin:0 0 14px;font-size:17px;font-weight:600;color:#e5ebf6}#gbm-gamepage .g-promo{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;background:rgba(0,0,0,.28);color:#fff;padding:10px 14px;font-size:15px;line-height:1.35;border-left:5px solid var(--or)}#gbm-gamepage .g-promo a{color:#fff;font-weight:700;text-decoration:underline;text-underline-offset:3px;min-height:24px}#gbm-gamepage .g-promo b{color:#ffd9c9}#gbm-gamepage .g-sec{margin:22px 0 0}#gbm-gamepage h2{margin:0 0 10px;padding-bottom:6px;border-bottom:3px solid var(--navy);font-weight:800;font-size:22px;line-height:1.1;text-transform:uppercase;letter-spacing:.01em}#gbm-gamepage h3{margin:16px 0 6px;font-weight:800;font-size:16px;text-transform:uppercase;letter-spacing:.08em;color:var(--or-ink)}#gbm-gamepage .g-score{margin-top:16px}#gbm-gamepage .g-line{width:100%;border-collapse:collapse;table-layout:fixed;border:1px solid var(--line)}#gbm-gamepage .g-line th,#gbm-gamepage .g-line td{padding:8px 2px;text-align:center;border-bottom:1px solid var(--line);font-size:16px;font-variant-numeric:tabular-nums;color:var(--mute)}#gbm-gamepage .g-line thead th{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:var(--soft);padding:6px 2px;color:var(--mute)}#gbm-gamepage .g-line .g-tn{width:36%;text-align:left;padding-left:10px;font-weight:600;color:var(--navy);line-height:1.15}#gbm-gamepage .g-line .g-tn b{display:block;font-size:17px;font-weight:700}#gbm-gamepage .g-line .g-tn small{display:block;font-size:13px;color:var(--mute);font-weight:600}#gbm-gamepage .g-line .g-t{width:15%;font-weight:800;font-size:24px;color:var(--navy);border-left:1px solid var(--line)}#gbm-gamepage .g-line .g-w .g-tn b,#gbm-gamepage .g-line .g-w td{color:var(--navy);font-weight:800}#gbm-gamepage .g-line .g-w .g-t{background:#fffaf6;box-shadow:inset 0 -3px 0 var(--or)}#gbm-gamepage .g-facts{margin:14px 0 0;display:grid;grid-template-columns:1fr;gap:0}#gbm-gamepage .g-facts div{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);align-items:baseline}#gbm-gamepage .g-facts dt{flex:0 0 112px;margin:0;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--or-ink)}#gbm-gamepage .g-facts dd{margin:0;font-weight:600;min-width:0}#gbm-gamepage .g-recap{display:flex;align-items:center;justify-content:space-between;min-height:48px;margin:14px 0 0;padding:0 16px;background:var(--or);color:#fff!important;font-weight:800;font-size:17px;text-decoration:none;text-transform:uppercase;letter-spacing:.04em}#gbm-gamepage .g-note{margin:12px 0 0;color:var(--mute)}#gbm-gamepage .g-big{margin:0;font-weight:800;font-size:clamp(22px,6vw,30px);line-height:1.15;text-transform:uppercase}#gbm-gamepage .g-lead,#gbm-gamepage .g-ts{border:1px solid var(--line)}#gbm-gamepage .g-ts{max-width:720px}#gbm-gamepage .g-lh,#gbm-gamepage .g-th{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 10px;padding:6px 10px;background:var(--soft);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}#gbm-gamepage .g-th{display:flex;justify-content:space-between;gap:10px}#gbm-gamepage .g-th b:last-child{text-align:right}#gbm-gamepage .g-lh span,#gbm-gamepage .g-th span{display:none}#gbm-gamepage .g-lr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 10px;padding:10px;border-top:1px solid var(--line);line-height:1.25}#gbm-gamepage .g-lk{grid-column:1/-1;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--or-ink)}#gbm-gamepage .g-lr b{display:block;font-weight:800}#gbm-gamepage .g-lr span{color:var(--mute);font-size:15px}#gbm-gamepage .g-lr .g-lk{color:var(--or-ink)}#gbm-gamepage .g-none{color:var(--mute)}#gbm-gamepage .g-tr{display:grid;grid-template-columns:minmax(56px,auto) minmax(0,1fr) minmax(56px,auto);grid-template-areas:\"a k b\" \"bar bar bar\";gap:0 8px;padding:9px 10px;border-top:1px solid var(--line);align-items:baseline}#gbm-gamepage .g-tk{grid-area:k;font-size:15px;font-weight:600;color:var(--mute);text-align:center;line-height:1.2}#gbm-gamepage .g-tr b{font-weight:800;font-size:19px;font-variant-numeric:tabular-nums}#gbm-gamepage .g-tr b:nth-of-type(1){grid-area:a}#gbm-gamepage .g-tr b:nth-of-type(2){grid-area:b;text-align:right}#gbm-gamepage .g-bar{grid-area:bar;display:block;height:4px;background:#d5dbe6;margin-top:6px}#gbm-gamepage .g-bar i{display:block;height:100%;background:var(--or)}#gbm-gamepage .g-sc{list-style:none;margin:0;padding:0;border:1px solid var(--line)}#gbm-gamepage .g-sp{padding:6px 10px;background:var(--navy);color:#fff;font-weight:700;font-size:13px;letter-spacing:.1em;text-transform:uppercase}#gbm-gamepage .g-srow{display:grid;grid-template-columns:50px minmax(0,1fr);grid-template-areas:\"ck tx\" \"tm sco\";gap:2px 10px;padding:10px;border-top:1px solid var(--line);line-height:1.3}#gbm-gamepage .g-sp+.g-srow{border-top:0}#gbm-gamepage .g-srow.g-mine{background:#fffaf6;box-shadow:inset 4px 0 0 var(--or)}#gbm-gamepage .g-ck{grid-area:ck;font-weight:700;color:var(--mute);font-size:15px;font-variant-numeric:tabular-nums}#gbm-gamepage .g-tm{grid-area:tm;font-weight:800;font-size:13px;letter-spacing:.08em;color:var(--or-ink)}#gbm-gamepage .g-tx{grid-area:tx;font-size:16px}#gbm-gamepage .g-tx b{font-weight:800;margin-right:4px}#gbm-gamepage .g-sco{grid-area:sco;font-weight:700;font-size:15px;color:var(--mute);font-variant-numeric:tabular-nums}#gbm-gamepage .g-sw{display:flex;margin:0 0 6px;border-bottom:3px solid var(--navy)}#gbm-gamepage .g-sw button{flex:1 1 0;min-height:44px;padding:0 10px;border:1px solid #c7cfdb;border-bottom:0;background:#fff;color:var(--navy);font-weight:700;font-size:16px;cursor:pointer;border-radius:0;overflow-wrap:anywhere}#gbm-gamepage .g-sw button[aria-selected=true]{background:var(--navy);border-color:var(--navy);color:#fff}#gbm-gamepage .g-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line)}#gbm-gamepage .g-tbl{width:100%;border-collapse:separate;border-spacing:0;min-width:max-content}#gbm-gamepage .g-tbl th,#gbm-gamepage .g-tbl td{padding:8px 6px;text-align:right;font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap;border-bottom:1px solid var(--line);background:#fff}#gbm-gamepage .g-tbl thead th{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);background:var(--soft)}#gbm-gamepage .g-tbl .g-pn{position:sticky;left:0;z-index:1;text-align:left;min-width:104px;max-width:132px;padding-left:10px;white-space:normal;box-shadow:1px 0 0 var(--line);line-height:1.15;font-weight:600}#gbm-gamepage .g-tbl .g-pn b{display:block;font-weight:700;font-size:16px}#gbm-gamepage .g-tbl .g-pn small{display:block;font-size:12px;color:var(--mute);font-weight:600}#gbm-gamepage .g-tbl .g-bd{font-weight:800;color:var(--navy)}#gbm-gamepage .g-tbl .g-tot th,#gbm-gamepage .g-tbl .g-tot td{background:var(--soft);font-weight:800;border-top:2px solid var(--navy)}#gbm-gamepage .g-tbl .g-sepr th{text-align:left;background:var(--navy);color:#fff;font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding:5px 10px;position:static;box-shadow:none;max-width:none}#gbm-gamepage .g-hint{margin:4px 0 0;font-size:13px;color:var(--mute)}#gbm-gamepage .g-dnp{margin:10px 0 0;color:var(--mute);font-size:15px}#gbm-gamepage .g-gl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}#gbm-gamepage .g-gl a{display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:2px 10px;align-items:center;min-height:48px;padding:8px 4px;border-bottom:1px solid var(--line);text-decoration:none}#gbm-gamepage .g-gl a[aria-current=page]{background:#fffaf6;box-shadow:inset 4px 0 0 var(--or);padding-left:12px}#gbm-gamepage .g-gd{font-weight:700;color:var(--mute);font-size:15px}#gbm-gamepage .g-go{font-weight:800;font-size:17px;line-height:1.2}#gbm-gamepage .g-gr{display:flex;gap:8px;align-items:center;justify-content:flex-end;text-align:right}#gbm-gamepage .g-wl{display:inline-block;min-width:26px;padding:1px 6px;text-align:center;font-weight:800;font-size:15px;color:#fff;background:var(--navy)}#gbm-gamepage .g-wl.g-W{background:var(--win)}#gbm-gamepage .g-wl.g-L{background:var(--loss)}#gbm-gamepage .g-gs{font-weight:800;font-size:17px;white-space:nowrap;font-variant-numeric:tabular-nums}#gbm-gamepage .g-gs i{font-style:normal;font-size:12px;color:var(--mute);font-weight:600}#gbm-gamepage .g-up{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--mute)}#gbm-gamepage .g-more .g-sw{margin-bottom:0}#gbm-gamepage .g-empty{padding:24px 0;color:var(--mute)}#gbm-gamepage .g-src{margin:22px 0 0;font-size:14px;line-height:1.5;color:var(--mute)}@media (min-width:768px){#gbm-gamepage .g-wrap{padding:0 24px 56px}#gbm-gamepage .g-hero{margin:0 -24px;padding:30px 24px 20px}#gbm-gamepage .g-line .g-tn{width:30%}#gbm-gamepage .g-line .g-tn b{font-size:20px}#gbm-gamepage .g-line th,#gbm-gamepage .g-line td{font-size:18px;padding:12px 4px}#gbm-gamepage .g-facts{grid-template-columns:1fr 1fr;gap:0 28px}#gbm-gamepage .g-recap{display:inline-flex;min-width:340px}#gbm-gamepage .g-lh,#gbm-gamepage .g-th{grid-template-columns:200px minmax(0,1fr) minmax(0,1fr)}#gbm-gamepage .g-lh span,#gbm-gamepage .g-th span{display:block}#gbm-gamepage .g-lr{grid-template-columns:200px minmax(0,1fr) minmax(0,1fr);align-items:baseline}#gbm-gamepage .g-lk{grid-column:auto}#gbm-gamepage .g-srow{grid-template-columns:64px 64px minmax(0,1fr) 170px;grid-template-areas:\"ck tm tx sco\";align-items:baseline}#gbm-gamepage .g-sco{text-align:right}#gbm-gamepage .g-sw button{flex:0 0 auto;min-width:170px}#gbm-gamepage .g-gl a{grid-template-columns:90px minmax(0,1fr) 190px}}@media (max-width:359px){#gbm-gamepage .g-line .g-tn b{font-size:16px}#gbm-gamepage .g-line .g-t{font-size:21px}#gbm-gamepage .g-facts div{flex-direction:column;gap:0}#gbm-gamepage .g-facts dt{flex-basis:auto}#gbm-gamepage .g-recap{font-size:15px;letter-spacing:0}#gbm-gamepage .g-gl a{grid-template-columns:54px minmax(0,1fr) auto}}@media (prefers-reduced-motion:reduce){#gbm-gamepage *{transition:none!important;animation:none!important}}";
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

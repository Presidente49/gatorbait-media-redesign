/* GatorBait schedule and results module. Source: sports-live/src/schedule.js. BUILT by tools/schedule/build-schedule.mjs into sports-live/schedule-widget.js.
   Data: sports-live/schedule-data/<sport>.json (refreshed by tools/schedule/refresh-schedules.mjs from ESPN and FloridaGators.com).
   Owner order Dec. 17, 2026: no link leaves GatorBait. Links here go only to our own /post/ stories and /pricing-plans. Sources are credited as plain text. */
(function () {
  'use strict';
  var MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var DOW = { Sun: 'Sun.', Mon: 'Mon.', Tue: 'Tue.', Wed: 'Wed.', Thu: 'Thu.', Fri: 'Fri.', Sat: 'Sat.' };
  var TITLES = { football: 'Football', 'mens-basketball': 'Men\u2019s basketball', 'womens-basketball': 'Women\u2019s basketball', baseball: 'Baseball' };
  var PROMO_END = Date.UTC(2027, 0, 1, 4, 59, 59);

  function et(iso) {
    var d = new Date(iso), p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return { dow: DOW[p.weekday] || p.weekday, mon: +p.month, day: +p.day, h: +p.hour % 24, m: +p.minute };
  }
  function apDate(iso) { var t = et(iso); return MON[t.mon - 1] + ' ' + t.day; }
  function apTime(iso) {
    var t = et(iso); if (t.h === 12 && t.m === 0) return 'noon ET'; if (t.h === 0 && t.m === 0) return 'midnight ET';
    var h = t.h % 12 || 12, suf = t.h >= 12 ? 'p.m.' : 'a.m.';
    return h + (t.m ? ':' + (t.m < 10 ? '0' : '') + t.m : '') + ' ' + suf + ' ET';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safePost(u) { return /^\/post\/[a-z0-9-]+$/.test(u || '') ? u : ''; }
  function isGame(g) { return !g.bye; }
  function kickoff(g) { return Date.parse(g.d); }
  function pending(g, now) { return g.st === 'pre' && isGame(g) && !g.tbd && now > kickoff(g) + 5 * 36e5; }
  function nextGame(games, now) {
    for (var i = 0; i < games.length; i++) { var g = games[i]; if (isGame(g) && g.st !== 'post' && g.st !== 'off' && !pending(g, now) && (g.st === 'in' || kickoff(g) + (g.tbd ? 20 * 36e5 : 4 * 36e5) > now)) return g; }
    return null;
  }
  function record(games) {
    var r = { w: 0, l: 0, t: 0, cw: 0, cl: 0, ct: 0, cn: 0 };
    games.forEach(function (g) { if (g.st !== 'post' || !g.wl) return; var k = g.wl === 'W' ? 'w' : g.wl === 'L' ? 'l' : 't'; r[k]++; if (g.conf) { r['c' + k]++; r.cn++; } });
    return r;
  }
  function rec(w, l, t) { return w + '-' + l + (t ? '-' + t : ''); }
  function countdown(ms) {
    if (ms <= 0) return 'Game time';
    var m = Math.floor(ms / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); m = m % 60;
    return d ? d + 'd ' + h + 'h ' + m + 'm' : h ? h + 'h ' + m + 'm' : m + 'm';
  }
  function whereWord(g) { return g.loc === 'A' ? 'at' : 'vs.'; }
  function tag(g) { return g.loc === 'H' ? 'Home' : g.loc === 'A' ? 'Away' : 'Neutral'; }
  function whenText(g) { if (g.tbd) return 'Time TBA'; return apTime(g.d); }
  var T = { esc: esc, apDate: apDate, apTime: apTime, countdown: countdown, nextGame: nextGame, record: record, safePost: safePost, pending: pending };
  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = T; return; }
  if (window.__GBM_SCHED__ && window.__GBM_SCHED__.ready) { window.__GBM_SCHED__.sync(); return; }

  var CSS = '__CSS__';
  var CFG = window.__GBM_SCHED_CFG__ || {};
  var state = { keys: [], key: '', season: 0, view: '', data: {}, timer: 0 };
  var API = window.__GBM_SCHED__ = window.__GBM_SCHED__ || { ready: false };

  function routeKeys() {
    var p = (location.pathname || '').replace(/\/+$/, '') || '/'; var f = window.__GBM_SCHED_FORCE__;
    if (f) return String(f).split(',');
    var R = CFG.routes || {}; return R[p] || null;
  }
  function styles() { if (document.getElementById('gbm-sched-css')) return; var s = document.createElement('style'); s.id = 'gbm-sched-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fonts() { if (document.getElementById('gbm-sched-fonts')) return; var l = document.createElement('link'); l.id = 'gbm-sched-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&display=swap'; document.head.appendChild(l); }

  function fetchData(key) {
    var hosts = CFG.hosts || [''], sri = (CFG.int || {})[key], path = 'sports-live/schedule-data/' + key + '.json', i = 0;
    return new Promise(function (ok, bad) {
      (function next() {
        if (i >= hosts.length) { bad(new Error('data')); return; }
        var url = (CFG.base != null ? CFG.base : hosts[i++] + (CFG.sha || '') + '/') + path; if (CFG.base != null) i = hosts.length;
        var o = { credentials: 'omit' }; if (sri) { o.integrity = sri; o.mode = 'cors'; }
        fetch(url, o).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { if (!j || !j.seasons) throw new Error('shape'); ok(j); }).catch(next);
      })();
    });
  }

  function seasonIndex(D, now) {
    for (var i = 0; i < D.seasons.length; i++) if (nextGame(D.seasons[i].games, now)) return i;
    return Math.max(0, D.seasons.length - 1);
  }
  function rowHtml(g, nxt, now, D) {
    var t = et(g.d), cls = 's-row' + (g === nxt ? ' s-next' : '') + (g.bye ? ' s-bye' : '');
    var date = '<div class="s-date"><span class="s-dow">' + esc(t.dow) + '</span><span class="s-md">' + esc(apDate(g.d)) + '</span></div>';
    if (g.bye) return '<li class="' + cls + '">' + date + '<div class="s-opp"><b>Open date</b></div></li>';
    var rk = g.rk ? '<span class="s-rk">No. ' + g.rk + '</span> ' : '';
    var opp = '<div class="s-opp"><b>' + esc(whereWord(g)) + ' ' + rk + esc(g.opp) + '</b><span class="s-tag s-' + g.loc + '">' + tag(g) + '</span></div>';
    var meta = [whenText(g)]; if (g.tv) meta.push(g.tv); var line2 = meta.map(esc).join(' \u00b7 ');
    var extra = []; if (g.note) extra.push(esc(g.note)); if (g.site) extra.push(esc(g.site)); if (g.conf) extra.push(esc(D.conf || 'Conference') + ' game');
    var m = '<div class="s-meta"><span class="s-when">' + line2 + '</span>' + (extra.length ? '<span class="s-site">' + extra.join(' \u00b7 ') + '</span>' : '') + '</div>';
    var res = '';
    if (g.st === 'post' && g.wl) {
      res = '<div class="s-res"><span class="s-wl s-' + g.wl + '" aria-label="' + (g.wl === 'W' ? 'Win' : g.wl === 'L' ? 'Loss' : 'Tie') + '">' + g.wl + '</span><span class="s-score">' + g.fs + '-' + g.os + (g.ot ? ' <i>' + esc(g.ot) + '</i>' : '') + '</span>';
      var u = safePost(g.recap); if (u) res += '<a class="s-recap" href="' + u + '">Recap</a>'; res += '</div>';
    } else if (g.st === 'in') res = '<div class="s-res"><span class="s-wl s-live">Live</span><span class="s-score">' + (g.fs != null ? g.fs + '-' + g.os : '') + '</span></div>';
    else if (g.st === 'off') res = '<div class="s-res"><span class="s-pp">' + esc(g.off || 'Postponed') + '</span></div>';
    else if (pending(g, now)) res = '<div class="s-res"><span class="s-pp">Final score pending</span></div>';
    else res = '<div class="s-res"><span class="s-up">' + (g === nxt ? 'Up next' : 'Upcoming') + '</span></div>';
    return '<li class="' + cls + '">' + date + opp + m + res + '</li>';
  }
  function view(D, S, now) {
    var games = S.games, nxt = nextGame(games, now), r = record(games), played = r.w + r.l + r.t;
    var v = state.view || (games.some(function (g) { return g.st !== 'post' && isGame(g) && g !== nxt && !pending(g, now); }) ? 'up' : 'res');
    var list = games.filter(function (g) { return v === 'all' ? true : v === 'res' ? (g.st === 'post' || g.st === 'in' || pending(g, now)) : (g.st !== 'post' && !pending(g, now) && g !== nxt); });
    if (v === 'res') list = list.slice().reverse();
    var h = '<div class="s-nextcard">';
    if (nxt) {
      h += '<div class="s-nk">Next game</div><div class="s-nt">' + esc(whereWord(nxt)) + ' ' + (nxt.rk ? 'No. ' + nxt.rk + ' ' : '') + esc(nxt.opp) + '</div><div class="s-nd">' + esc(et(nxt.d).dow) + ', ' + esc(apDate(nxt.d)) + ' \u00b7 ' + esc(whenText(nxt)) + (nxt.tv ? ' \u00b7 ' + esc(nxt.tv) : '') + '</div>' + (nxt.note || nxt.site ? '<div class="s-ns">' + esc([nxt.note, nxt.site].filter(Boolean).join(' \u00b7 ')) + '</div>' : '');
      if (!nxt.tbd && nxt.st !== 'in') h += '<div class="s-cd" data-ko="' + kickoff(nxt) + '"><span class="s-cdl">Kickoff in</span> <b class="s-cdv">' + esc(countdown(kickoff(nxt) - now)) + '</b></div>'; else if (nxt.tbd) h += '<div class="s-cd"><span class="s-cdl">Date set. Time and TV to come.</span></div>';
    } else h += '<div class="s-nk">Next game</div><div class="s-nt">No game on the schedule</div><div class="s-nd">Check back when the school announces more dates.</div>';
    h += '</div>';
    var tabs = '<div class="s-seg" role="tablist" aria-label="Show games">';
    [['up', 'Upcoming'], ['res', 'Results'], ['all', 'All']].forEach(function (x) { tabs += '<button type="button" role="tab" data-v="' + x[0] + '" aria-selected="' + (v === x[0]) + '">' + x[1] + '</button>'; });
    tabs += '</div>';
    var rows = list.length ? '<ol class="s-list">' + list.map(function (g) { return rowHtml(g, nxt, now, D); }).join('') + '</ol>' : '<p class="s-empty">Nothing more on this schedule yet. Dates are added as they are announced.</p>';
    var sum = played ? '<div class="s-rec"><span><b>' + rec(r.w, r.l, r.t) + '</b> overall</span>' + (r.cn ? '<span><b>' + rec(r.cw, r.cl, r.ct) + '</b> ' + esc(D.conf || 'conference') + '</span>' : '') + '</div>' : '';
    return { h: sum + h + tabs + rows, v: v, nxt: nxt };
  }
  function ld(D, S, now) {
    var out = []; S.games.filter(function (g) { return isGame(g) && g.st === 'pre' && !g.tbd && kickoff(g) > now; }).slice(0, 8).forEach(function (g) {
      var e = { '@type': 'SportsEvent', name: 'Florida Gators ' + whereWord(g) + ' ' + g.opp, startDate: g.d, sport: D.title, homeTeam: { '@type': 'SportsTeam', name: g.loc === 'A' ? g.opp : 'Florida Gators' }, awayTeam: { '@type': 'SportsTeam', name: g.loc === 'A' ? 'Florida Gators' : g.opp } };
      if (g.site) e.location = { '@type': 'Place', name: g.site }; out.push(e);
    });
    return out.length ? '<script type="application/ld+json">' + JSON.stringify(out).replace(/</g, '\\u003c') + '</script>' : '';
  }
  function promo(now) {
    if (now > PROMO_END) return '';
    return '<div class="s-promo"><span>All Access Annual is $49 with code <b>MEMBER49</b> at GatorBaitMedia.com through Dec. 31.</span> <a href="/pricing-plans">Get All Access</a></div>';
  }
  function tick() {
    var el = document.querySelector('#gbm-schedpage .s-cd[data-ko] .s-cdv'); if (!el) return;
    var ko = +el.parentNode.getAttribute('data-ko'), t = countdown(ko - Date.now()); if (el.textContent !== t) el.textContent = t;
  }
  function render(keys) {
    var key = state.key; var D = state.data[key]; if (!D) return;
    var now = Date.now(); if (!state.season || state.season < 0) state.season = 0;
    var S = D.seasons[Math.min(state.season, D.seasons.length - 1)], V = view(D, S, now); state.view = V.v;
    var m = document.getElementById('gbm-schedpage'), first = !m;
    if (!m) { m = document.createElement('main'); m.id = 'gbm-schedpage'; m.setAttribute('aria-label', 'Florida ' + D.title.toLowerCase() + ' schedule and results'); }
    var kick = 'Gator ' + D.title.toLowerCase() + ' schedule';
    var sportTabs = '';
    if (keys.length > 1) { sportTabs = '<div class="s-sports" role="tablist" aria-label="Choose a team">' + keys.map(function (k) { return '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + (k === key) + '">' + esc(TITLES[k] || k) + '</button>'; }).join('') + '</div>'; }
    var seasonTabs = '';
    if (D.seasons.length > 1) { seasonTabs = '<div class="s-sports s-seasons" role="tablist" aria-label="Choose a season">' + D.seasons.map(function (s, i) { return '<button type="button" role="tab" data-s="' + i + '" aria-selected="' + (i === state.season) + '">' + esc(s.label) + '</button>'; }).join('') + '</div>'; }
    var asOf = new Date(D.asOf); var stamp = isNaN(asOf) ? '' : apDate(D.asOf) + ', ' + asOf.getUTCFullYear();
    m.innerHTML = '<div class="s-wrap"><div class="s-hero"><div class="s-kick">' + esc(kick) + '</div><h1>Florida ' + esc(D.title) + ' schedule and results</h1>' + promo(now) + '</div>' + sportTabs + seasonTabs +
      V.h + '<p class="s-src">Schedule, TV and scores: ESPN and FloridaGators.com data' + (stamp ? ', as of ' + esc(stamp) : '') + '. Times are Eastern. TV listings and kickoff times can change. ' + (S.source ? esc(S.source) : '') + '</p></div>' + ld(D, S, now);
    if (first) { var anchor = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header'); if (anchor && anchor.parentNode === document.body) document.body.insertBefore(m, anchor.nextSibling); else document.body.insertBefore(m, document.body.firstChild); }
    document.title = 'Florida ' + D.title + ' Schedule and Results | GatorBait Media';
    API.ready = true; clearInterval(state.timer); state.timer = setInterval(tick, 15000);
  }
  function wire() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('#gbm-schedpage button'); if (!b) return;
      if (b.getAttribute('data-v')) { state.view = b.getAttribute('data-v'); render(state.keys); return; }
      if (b.getAttribute('data-s') != null) { state.season = +b.getAttribute('data-s'); state.view = ''; render(state.keys); return; }
      if (b.getAttribute('data-k')) { load(b.getAttribute('data-k'), state.keys); }
    });
  }
  var wired = false;
  function load(key, keys) {
    state.key = key; state.view = '';
    var go = function () { state.season = seasonIndex(state.data[key], Date.now()); render(keys); };
    if (state.data[key]) { go(); return; }
    fetchData(key).then(function (j) { state.data[key] = j; go(); }).catch(function () {
      if (!document.getElementById('gbm-schedpage')) { var m = document.createElement('main'); m.id = 'gbm-schedpage'; m.innerHTML = '<div class="s-wrap"><p class="s-empty">The schedule did not load. Reload in a minute.</p></div>'; document.body.insertBefore(m, document.body.firstChild); }
    });
  }
  function teardown() { var m = document.getElementById('gbm-schedpage'); if (m) m.remove(); clearInterval(state.timer); API.ready = false; }
  API.sync = function () {
    var keys = routeKeys(); if (!keys) { teardown(); return; }
    styles(); fonts(); state.keys = keys; if (!wired) { wired = true; wire(); }
    if (document.getElementById('gbm-schedpage') && state.key && keys.indexOf(state.key) >= 0) return;
    load(keys[0], keys);
  };
  API.t = T; API.sync();
})();

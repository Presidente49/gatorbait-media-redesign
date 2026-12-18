/* GatorBait "Around college basketball" strip (Dec. 18, 2026).
   Mounts as the first block under the hero of the Gator Basketball hub (GBM_BB_V2) and lists the other men's Division I games on ESPN's scoreboard
   (Florida first, then live, ranked teams first, then tip times, then finals). Data: ESPN public scoreboard JSON read in the visitor's browser; nothing is stored.
   Fails closed: no games, a failed read or stale data draws nothing and holds no space. No links. Barlow only. Kill switch: repin the loader or disable the embed. */
(function () {
  'use strict';
  if (window.__GBM_AROUND__) return; window.__GBM_AROUND__ = 1;
  var ROUTE = /^\/gatorbait-media-blogs\/categories\/gator-basketball\/?$/;
  var BASE = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?groups=50&limit=300';
  var FLA = '57', CAP = { in: 8, pre: 6, post: 4 }, STALE = 10 * 60e3;
  var st = { rows: null, at: 0, err: false, all: false, key: '', timer: 0, busy: 0 }, mo = null, host = null;

  function now() { return typeof window.__GBAR_NOW === 'number' ? window.__GBAR_NOW : Date.now(); }
  function onRoute() { return ROUTE.test(location.pathname || ''); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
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
  function apTime(ms) { if (!(ms > 0)) return 'TBD'; var t = etp(ms), h = t.H % 12 || 12; if (t.M === 0 && (t.H === 12 || t.H === 0)) return t.H === 12 ? 'noon' : 'midnight'; return h + (t.M ? ':' + (t.M < 10 ? '0' : '') + t.M : '') + ' ' + (t.H < 12 ? 'a.m.' : 'p.m.') + ' ET'; }
  function hm(ms) { var t = etp(ms); return (t.H % 12 || 12) + ':' + (t.M < 10 ? '0' : '') + t.M + (t.H < 12 ? ' a.m.' : ' p.m.') + ' ET'; }
  function per(n) { return n === 1 ? '1st half' : n === 2 ? '2nd half' : n === 3 ? 'OT' : (n - 2) + 'OT'; }
  function side(x) {
    var tm = (x && x.team) || {}, r = (x && x.curatedRank && +x.curatedRank.current) || 0;
    return { id: String(tm.id || ''), n: tm.shortDisplayName || tm.location || tm.abbreviation || 'TBD', rank: r >= 1 && r <= 25 ? r : 0, score: x && x.score != null ? String(x.score) : '' };
  }
  function rows(ev) {
    var out = [];
    ev.forEach(function (e) {
      try {
        var c = e && e.competitions && e.competitions[0]; if (!c || !c.status || !c.status.type || !c.competitors) return;
        var xa = null, xh = null; c.competitors.forEach(function (x) { if (x.homeAway === 'away') xa = x; else if (x.homeAway === 'home') xh = x; });
        if (!xa || !xh) return;
        var ty = c.status.type, s = ty.state === 'pre' ? 'pre' : ty.state === 'in' ? 'in' : 'post', n = +c.status.period || 0, main = '', sub = '';
        if (ty.name === 'STATUS_POSTPONED' || ty.name === 'STATUS_CANCELED') return;
        if (s === 'pre') main = apTime(Date.parse(e.date));
        else if (s === 'in') { if (ty.name === 'STATUS_HALFTIME') main = 'Halftime'; else if (ty.name === 'STATUS_IN_PROGRESS' && n) { main = c.status.displayClock || ''; sub = per(n); } else main = ty.shortDetail || 'Live'; }
        else if (ty.completed) { main = 'Final'; sub = n > 2 ? per(n) : ''; }
        else return;
        var a = side(xa), h = side(xh), br = Math.min(a.rank || 99, h.rank || 99);
        out.push({ id: String(e.id), st: s, t: Date.parse(e.date) || 0, a: a, h: h, main: main, sub: sub, br: br, fl: a.id === FLA || h.id === FLA });
      } catch (x) { /* one malformed game never blanks the list */ }
    });
    out.sort(function (x, y) {
      if (x.fl !== y.fl) return x.fl ? -1 : 1;
      if (x.st !== y.st) return x.st === 'in' ? -1 : y.st === 'in' ? 1 : x.st === 'pre' ? -1 : 1;
      if (x.br !== y.br) return x.br - y.br;
      if (x.st === 'post') return y.t - x.t || (x.id < y.id ? -1 : 1);
      return x.t - y.t || (x.id < y.id ? -1 : 1);
    });
    return out;
  }
  function get(u) {
    var ac = window.AbortController ? new AbortController() : null, to = ac ? setTimeout(function () { ac.abort(); }, 15000) : 0;
    return fetch(u, { cache: 'no-store', credentials: 'omit', signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(to); if (!r.ok) throw new Error('http'); return r.json(); }, function (e) { clearTimeout(to); throw e; })
      .then(function (j) { if (!j || !Array.isArray(j.events)) throw new Error('shape'); return j.events; });
  }
  function load() {
    if (!onRoute() || (st.busy && now() - st.busy < 20000)) return Promise.resolve();
    st.busy = now();
    var t = etp(now());
    return get(BASE).catch(function () { return get(BASE + '&dates=' + t.ymd); }).then(function (ev) {
      var r = rows(ev); if (!r.length && ev.length) throw new Error('parse'); st.rows = r; st.at = now(); st.err = false;
    }).catch(function () { st.err = true; }).then(function () { st.busy = 0; draw(); schedule(); });
  }
  function schedule() {
    clearTimeout(st.timer); st.timer = 0;
    if (!onRoute() || document.hidden) return;
    var live = (st.rows || []).some(function (r) { return r.st === 'in' || (r.st === 'pre' && r.t - now() < 30 * 60e3); });
    st.timer = setTimeout(function () { st.timer = 0; load(); }, st.err ? 15000 : live ? 30000 : 120000);
  }
  function teamEl(x, scored, win) {
    var d = el('div', 'ar-t' + (win ? ' w' : '')), nm = el('span', 'ar-n');
    if (x.rank) { nm.appendChild(el('span', 'ar-r', 'No. ' + x.rank)); nm.appendChild(document.createTextNode(' ')); }
    nm.appendChild(document.createTextNode(x.n)); d.appendChild(nm);
    if (scored) d.appendChild(el('b', 'ar-p', x.score || '0')); return d;
  }
  function rowEl(r) {
    var scored = r.st !== 'pre', sa = +r.a.score || 0, sh = +r.h.score || 0, li = el('li', 'ar-g' + (r.st === 'in' ? ' lv' : '') + (r.fl ? ' fl' : '')), m = el('div', 'ar-m'), s = el('div', 'ar-s');
    m.appendChild(teamEl(r.a, scored, r.st === 'post' && sa > sh)); m.appendChild(teamEl(r.h, scored, r.st === 'post' && sh > sa));
    s.appendChild(el('b', '', r.main)); if (r.sub) s.appendChild(el('small', '', r.sub));
    li.appendChild(m); li.appendChild(s); return li;
  }
  function title() { var t = etp(now()); return 'Around college basketball ' + (t.H >= 16 || t.H < 4 ? 'tonight' : 'today'); }
  function fresh() { return st.rows && st.rows.length && (!st.err || now() - st.at < STALE); }
  function draw() {
    if (!host || !document.body.contains(host)) return;
    if (!fresh()) { if (host.firstChild) host.textContent = ''; host.style.display = 'none'; st.key = ''; return; }
    var all = st.rows, sec = [['in', 'Live'], ['pre', 'Upcoming'], ['post', 'Final']], over = false, total = all.length;
    var key = (st.all ? 'A' : 'C') + '|' + title() + '|' + all.map(function (r) { return [r.id, r.st, r.a.score, r.h.score, r.main, r.sub, r.a.rank, r.h.rank].join(','); }).join(';');
    if (key !== st.key || !host.firstChild) {
      st.key = key; host.textContent = ''; host.style.display = '';
      var hd = el('div', 'ar-h'), h2 = el('h2', 'b-h', title()); hd.appendChild(h2);
      var u = el('span', 'ar-u', 'updated ' + hm(st.at)); hd.appendChild(u); host.appendChild(hd);
      host.appendChild(el('p', 'b-sub', 'Men\u2019s Division I. Florida first, then live games, then ranked teams. Refreshes while this page is open.'));
      var card = el('div', 'ar-c'), ul = el('ul', 'ar-l');
      var fl = all.filter(function (r) { return r.fl; });
      if (fl.length) { ul.appendChild(el('li', 'ar-lt', 'Florida')); fl.forEach(function (r) { ul.appendChild(rowEl(r)); }); }
      sec.forEach(function (S) {
        var g = all.filter(function (r) { return r.st === S[0] && !r.fl; }); if (!g.length) return;
        var shown = st.all ? g : g.slice(0, CAP[S[0]]); if (shown.length < g.length) over = true;
        var lt = el('li', 'ar-lt'); if (S[0] === 'in') { var dt = el('span', 'ar-dot'); dt.setAttribute('aria-hidden', 'true'); lt.appendChild(dt); }
        lt.appendChild(document.createTextNode(S[1] + ' (' + g.length + ')')); ul.appendChild(lt);
        shown.forEach(function (r) { ul.appendChild(rowEl(r)); });
      });
      card.appendChild(ul); host.appendChild(card);
      if (over || st.all) { var b = el('button', 'ar-more', st.all ? 'Show fewer games' : 'Show all ' + total + ' games'); b.type = 'button'; b.setAttribute('aria-expanded', st.all ? 'true' : 'false'); b.addEventListener('click', function () { st.all = !st.all; draw(); }); host.appendChild(b); }
      host.appendChild(el('p', 'ar-src', 'Scores: ESPN. All times Eastern.'));
    } else {
      var uu = host.querySelector('.ar-u'), ut = 'updated ' + hm(st.at); if (uu && uu.textContent !== ut) uu.textContent = ut;
    }
  }
  var CSS = '#gbm-bb-ar{padding:30px 0 4px;scroll-margin-top:90px}#gbm-bb-ar .ar-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '#gbm-bb-ar .ar-u{font-size:14px;color:var(--mute)}#gbm-bb-ar .ar-c{background:#fff;border:1px solid var(--line);border-top:5px solid var(--or)}' +
    '#gbm-bb-ar .ar-l{margin:0;padding:0;list-style:none}#gbm-bb-ar .ar-lt{display:flex;align-items:center;gap:8px;padding:9px 14px;background:var(--soft);font:800 14px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--or-ink);border-bottom:1px solid var(--line)}' +
    '#gbm-bb-ar .ar-dot{width:10px;height:10px;border-radius:50%;background:var(--or);box-shadow:0 0 0 4px #fa461630}' +
    '#gbm-bb-ar .ar-g{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line)}#gbm-bb-ar .ar-g.fl{background:#fff4ef}' +
    '#gbm-bb-ar .ar-m{flex:1 1 auto;min-width:0}#gbm-bb-ar .ar-t{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font:600 17px/1.35 Barlow,sans-serif}#gbm-bb-ar .ar-t.w{font-weight:800}' +
    '#gbm-bb-ar .ar-r{font:800 13px "Barlow Condensed",Barlow,sans-serif;color:var(--or-ink);letter-spacing:.04em}#gbm-bb-ar .ar-p{font:800 19px/1.2 "Barlow Condensed",Barlow,sans-serif}' +
    '#gbm-bb-ar .ar-f{display:inline-block;margin-top:2px;font:800 12px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--or-ink)}' +
    '#gbm-bb-ar .ar-s{flex:none;width:92px;text-align:right;font-size:14px;line-height:1.3;color:var(--navy)}#gbm-bb-ar .ar-s b{display:block;font-weight:800}#gbm-bb-ar .ar-s small{display:block;color:var(--mute);font-size:13px}' +
    '#gbm-bb-ar .ar-more{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin:12px 0 0;padding:0 18px;background:#fff;border:2px solid var(--navy);color:var(--navy);font:800 15px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}' +
    '#gbm-bb-ar .ar-src{margin:10px 0 0;font-size:13px;color:var(--mute)}';
  function mount() {
    if (!onRoute()) { if (host && host.parentNode) host.parentNode.removeChild(host); host = null; clearTimeout(st.timer); st.timer = 0; return; }
    var hub = document.getElementById('gbm-bb'); if (!hub || hub.getAttribute('data-ph')) return;
    var wrap = hub.querySelector(':scope > .b-wrap'); if (!wrap) return;
    if (!document.getElementById('gbm-bb-ar-css')) { var s = document.createElement('style'); s.id = 'gbm-bb-ar-css'; s.textContent = CSS; document.head.appendChild(s); }
    if (!host || host.parentNode !== wrap || wrap.firstChild !== host) {
      if (!host) { host = document.createElement('section'); host.id = 'gbm-bb-ar'; host.setAttribute('aria-label', 'Around college basketball'); host.style.display = 'none'; }
      wrap.insertBefore(host, wrap.firstChild); st.key = '';
    }
    draw();
    if (!st.at && !st.busy) load();
  }
  var q = 0;
  function later() { if (q) return; q = setTimeout(function () { q = 0; mount(); }, 120); }
  function boot() {
    mount();
    try { mo = new MutationObserver(later); mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { setInterval(mount, 1500); }
    document.addEventListener('visibilitychange', function () { if (!document.hidden && onRoute()) { if (st.at && now() - st.at > 30000) load(); else schedule(); } });
    window.addEventListener('popstate', later); window.addEventListener('gbmroutechange', later);
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot, { once: true });
})();

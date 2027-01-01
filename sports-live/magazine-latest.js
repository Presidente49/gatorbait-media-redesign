/* "Latest from GatorBait" strip for /magazine. Mobile first (390 px), Barlow only, gator-scales look.
   Reads /blog-feed.xml, shows the newest 8 posts, keeps the last good list in localStorage if the feed fails.
   Mounts at the end of #gbm-magazine-page. Additive: the hand-built issue is untouched. A story the issue already carries is
   skipped here, so nothing runs twice on the page (Dec. 23, 2026). */
(function () {
  'use strict';
  if (window.__GBM_ML__) { window.__GBM_ML__.run(); return; }
  var ID = 'gbm-latest-strip', KEY = 'gbm-latest-v1', N = 8;
  var AP = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  function on() { return /^\/magazine\/?$/.test(location.pathname || ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function when(d) {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'numeric', day: 'numeric' }).formatToParts(d), m = 0, dd = 0;
    p.forEach(function (x) { if (x.type === 'month') m = +x.value; if (x.type === 'day') dd = +x.value; });
    return AP[m - 1] + ' ' + dd;
  }
  function parse(xml) {
    var doc = new DOMParser().parseFromString(xml, 'text/xml'), out = [];
    var items = doc.getElementsByTagName('item');
    for (var i = 0; i < items.length && out.length < 40; i++) {
      var it = items[i];
      function g(t) { var e = it.getElementsByTagName(t)[0]; return e ? e.textContent.trim() : ''; }
      var enc = it.getElementsByTagName('enclosure')[0], link = g('link');
      var title = g('title').replace(/&(?:amp|#0*38|#x0*26);/gi, '&');
      if (!link || !title || /^LIVE NOW:/i.test(title)) continue; // the live show has its own player
      out.push({ t: title, l: link, a: g('dc:creator') || 'GatorBait Staff', d: g('pubDate'), i: thumb(enc ? enc.getAttribute('url') : '') });
    }
    return out;
  }
  var CSS = '#' + ID + '{--or:#fa4616;box-sizing:border-box;margin:32px auto 0;padding:0 16px 8px;max-width:1100px;font-family:"Barlow",Arial,sans-serif;color:#eef3ff}' +
    '#' + ID + ' *{box-sizing:border-box}' +
    '#' + ID + ' .ml-panel{border-radius:20px;padding:20px 16px 16px;background:linear-gradient(180deg,rgba(16,52,128,.82),rgba(6,30,77,.92)),url(https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@396e7fd289c34c121ff6e1ddabac01c58252a450/assets/brand/gatorbait-background-gator-scales-1280x720.webp) center/cover;border:2px solid #fa4616;box-shadow:0 0 22px rgba(250,70,22,.35),0 14px 34px rgba(0,16,60,.5),inset 0 1px 0 rgba(255,255,255,.14)}' +
    '#' + ID + ' h2{margin:0 0 4px;font:800 34px/1 "Barlow Condensed","Barlow",Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#fff}' +
    '#' + ID + ' h2 b{color:var(--or)}' +
    '#' + ID + ' .ml-sub{margin:0 0 14px;font:600 16px/1.3 "Barlow",Arial,sans-serif;color:#c9d6f5}' +
    '#' + ID + ' ol{list-style:none;margin:0;padding:0}' +
    '#' + ID + ' li{margin:0 0 10px}' +
    '#' + ID + ' a.ml-row{display:flex;gap:12px;align-items:center;min-height:64px;padding:10px;border-radius:14px;text-decoration:none;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(250,70,22,.75)}' +
    '#' + ID + ' a.ml-row:focus-visible,#' + ID + ' a.ml-more:focus-visible{outline:3px solid var(--or);outline-offset:2px}' +
    '#' + ID + ' img{flex:0 0 88px;width:88px;height:66px;object-fit:cover;border-radius:8px;background:#0a2a6e}' +
    '#' + ID + ' .ml-t{display:block;font:700 18px/1.2 "Barlow",Arial,sans-serif;color:#fff}' +
    '#' + ID + ' .ml-m{display:block;margin-top:4px;font:600 14px/1.2 "Barlow",Arial,sans-serif;color:#c9d6f5}' +
    '#' + ID + ' a.ml-more{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0 18px;border-radius:999px;font:800 16px/1 "Barlow",Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;color:#fff;border:2px solid var(--or)}' +
    '@media(min-width:768px){#' + ID + ' ol{display:grid;grid-template-columns:1fr 1fr;gap:12px}#' + ID + ' li{margin:0}#' + ID + ' img{flex-basis:120px;width:120px;height:80px}#' + ID + ' h2{font-size:44px}}' +
    '@media(min-width:900px){#' + ID + ' .ml-panel{background:linear-gradient(180deg,rgba(16,52,128,.82),rgba(6,30,77,.92)),url(https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@6a4eb6a66281eccc5e8b1e5e37088fa53e651024/assets/brand/gatorbait-background-gator-scales-1920x1080.jpg) center/cover}}';
  /* Card-size photo: the feed's full file is up to 1.5 MB for an 88-pixel slot. */
  function thumb(u) { var m = /^(https:\/\/static\.wixstatic\.com\/media\/[^\/?#]+)/.exec(u || ''); return m ? m[1] + '/v1/fill/w_264,h_198,al_c,q_80,enc_auto/file.jpg' : u; }
  function html(list) {
    var li = list.map(function (p) {
      var dt = new Date(p.d), m = esc(p.a) + (isNaN(dt) ? '' : ' · ' + when(dt));
      return '<li><a class="ml-row" href="' + esc(p.l) + '">' + (p.i ? '<img src="' + esc(p.i) + '" alt="" loading="lazy" width="88" height="66">' : '') +
        '<span><span class="ml-t">' + esc(p.t) + '</span><span class="ml-m">' + m + '</span></span></a></li>';
    }).join('');
    return '<div class="ml-panel"><h2>Latest from <b>GatorBait</b></h2><p class="ml-sub">The newest stories and columns, updated live.</p><ol>' + li + '</ol><a class="ml-more" href="/gatorbait-media-blogs">All stories →</a></div>';
  }
  function path(u) { try { return new URL(u, location.href).pathname.replace(/\/$/, ''); } catch (e) { return ''; } }
  function fresh(host, list) {
    var seen = {};
    [].forEach.call(host.querySelectorAll('a[href*="/post/"]'), function (a) { if (!a.closest('#' + ID)) seen[path(a.getAttribute('href'))] = 1; });
    return list.filter(function (p) { return !seen[path(p.l)]; }).slice(0, N);
  }
  function mount(list) {
    var host = document.getElementById('gbm-magazine-page'); if (!host || !list.length) return;
    list = fresh(host, list); if (!list.length) return;
    var el = document.getElementById(ID);
    if (!el) {
      el = document.createElement('section'); el.id = ID; el.setAttribute('aria-label', 'Latest from GatorBait');
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var box = document.createElement('div'); box.className = 'ml-box'; el.appendChild(box); host.appendChild(el);
    }
    el.querySelector('.ml-box').innerHTML = html(list);
  }
  function cached() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function run() {
    if (!on()) return;
    var c = cached(); if (c.length) mount(c);
    fetch('/blog-feed.xml', { credentials: 'omit' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (x) {
      var l = x ? parse(x) : []; if (!l.length) return;
      try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { }
      mount(l);
    }).catch(function () { });
  }
  window.__GBM_ML__ = { run: run };
  var tries = 0, iv = setInterval(function () { tries++; if (!on() || document.getElementById(ID) || tries > 40) { if (tries > 40 || document.getElementById(ID)) clearInterval(iv); if (on() && !document.getElementById(ID)) run(); return; } if (document.getElementById('gbm-magazine-page')) { run(); } }, 500);
  window.addEventListener('popstate', run); window.addEventListener('gbmroutechange', run);
})();

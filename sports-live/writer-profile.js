/* GatorBait writer profile hero for the native Wix member profile pages (/profile/<slug>/profile). Brenden, Dec. 5, 2026: the writers' pages "look sort of basic".
   Adds one hero card above the native page: portrait, name, role, a short bio, the author's latest stories and a link to all of their stories. The native page below is untouched.
   Bios use only facts already on the site (the About copy and the Wix member titles). Look: the brand gator-scale background, chrome and hot-orange type, glass panels. Barlow only.
   Mobile first: built for the 320 px viewport Wix forces on profile routes, fluid up to desktop. Stories: /blog-feed.xml (dc:creator), baked fallback below. */
(function () {
  'use strict';
  var SITE = 'https://www.gatorbaitmedia.com', MEDIA = 'https://static.wixstatic.com/media/';
  var BG = 'd3cfa5_df82139702ce4150b59790b0f4489030~mv2.png';
  var W = {
    buddymartinshow: {
      by: 'Buddy Martin', role: 'Editor-in-Chief and CEO',
      bio: ['Emmy-winning journalist and New York Times best-selling author. Hosts The Buddy Martin Show.', 'Editor-in-chief of GatorBait Media, which he co-owns with his son Brenden. Independent Florida Gators coverage since 1979.'],
      photo: ['ae876a_e16c7b4ace814386964d2f892f85b470~mv2.jpg', '72% 18%'], alt: 'Buddy Martin, editor-in-chief of GatorBait Media',
      all: ['/gatorbait-media-blogs/categories/buddy-s-blog', 'Read all of Buddy’s stories'], alt2: ['/the-buddy-martin-show', 'Watch The Buddy Martin Show'],
      baked: [['/post/grizzard-sec-championship-plan', 'The Lewis Grizzard SEC Championship Plan: Go Not So Gently Into That Sweet Night', '2026-12-04']]
    },
    franz: {
      by: 'Franz Beard', role: 'Senior Columnist',
      bio: ['Writes the Thoughts of the Day column.', 'Author of The Golden Season, sold in the GatorBait store.'],
      photo: ['5b5b65_791f6948393c4058be4afcdc0b717af2~mv2_d_2320_3088_s_2.jpeg', '50% 30%'], alt: 'Franz Beard, senior columnist at GatorBait Media',
      all: ['/gatorbait-media-blogs/categories/franz-beard-blog', 'Read all of Franz’s stories'], alt2: null,
      baked: [['/post/thoughts-of-the-day-december-3-2026', 'Thoughts of the Day: December 3, 2026', '2026-12-03']]
    }
  };
  function slug() { var m = /^\/profile\/([^\/]+)\/profile\/?$/.exec(location.pathname || ''); return m && W[m[1]] ? m[1] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    var o = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', year: 'numeric' }).formatToParts(d).forEach(function (p) { o[p.type] = p.value; });
    var m = { Jan: 'Jan.', Feb: 'Feb.', Aug: 'Aug.', Sep: 'Sept.', Oct: 'Oct.', Nov: 'Nov.', Dec: 'Dec.' }[o.month] || o.month;
    return m + ' ' + o.day + ', ' + o.year;
  }
  var CSS = ':host{display:block}.root{--or:#fa4616;position:relative;overflow:hidden;color:#eef3ff;font:500 17px/1.5 Barlow,Arial,sans-serif;padding:26px 16px 30px;background:#061e4d url("' + MEDIA + BG + '/v1/fill/w_1400,h_900,al_c,q_70,enc_jpg/bg.jpg") center/cover no-repeat}' +
    '*{box-sizing:border-box}.root .w-in{max-width:1040px;margin:0 auto;display:grid;gap:22px}' +
    '.w-top{display:flex;gap:16px;align-items:center}' +
    '.w-ph{flex:none;width:112px;height:140px;border-radius:16px;overflow:hidden;border:2px solid #ffffff55;box-shadow:0 14px 34px #00103ccc,0 0 0 4px #0a2a6e66;background:#0b1f55}.w-ph img{display:block;width:100%;height:100%;object-fit:cover}' +
    '.w-tag{display:inline-block;font:800 14px/1.2 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#111827;padding:5px 12px 3px;background:linear-gradient(180deg,#ff8a57,#fa4616);box-shadow:0 0 20px #fa461666}' +
    'h1{margin:10px 0 0;font:800 clamp(40px,11vw,76px)/.92 "Barlow Condensed",Barlow,sans-serif;text-transform:uppercase;letter-spacing:-.005em;color:#eef2f7;text-shadow:0 2px 0 #1a3a8c,0 4px 0 #13306f,0 8px 16px #00103caa}' +
    '.w-bio{margin:0;padding:16px 16px 6px;border-radius:16px;background:linear-gradient(180deg,#103480cc,#061e4de6);border:1px solid #ffffff2e;box-shadow:0 12px 28px #00103c66,inset 0 1px 0 #ffffff26}.w-bio p{margin:0 0 12px;color:#fff;font:500 18px/1.45 Barlow,sans-serif}' +
    '.w-acts{display:grid;gap:10px}.w-btn{display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 18px;border-radius:10px;font:800 18px "Barlow Condensed",Barlow,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:#111827;background:linear-gradient(180deg,#ff8a57,#fa4616);box-shadow:0 8px 20px #fa461655}.w-btn.sec{color:#fff;background:#ffffff14;border:2px solid #ffffff66;box-shadow:none}' +
    'h2{margin:0 0 10px;font:800 26px/1 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff}h2:after{content:"";display:block;width:48px;height:3px;margin-top:8px;background:var(--or)}' +
    'ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}li a{display:block;min-height:48px;padding:12px 14px;border-radius:14px;background:linear-gradient(180deg,#103480cc,#061e4de6);border:1px solid #ffffff2e;text-decoration:none;color:#fff;font:700 19px/1.2 "Barlow Condensed",Barlow,sans-serif;box-shadow:0 8px 20px #00103c55}li a:hover{border-color:#fa4616}li time{display:block;margin-top:5px;font:600 14px/1.2 Barlow,sans-serif;color:#c9d6f5;letter-spacing:.02em}' +
    'a:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '@media(min-width:760px){.root{padding:44px 28px 48px}.w-in{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px 34px}.w-top{grid-column:1/-1;gap:26px}.w-ph{width:176px;height:220px}.w-acts{grid-template-columns:repeat(2,minmax(0,1fr))}.w-bio{padding:22px 22px 10px}}';
  function fonts() { if (document.getElementById('gbm-wp-font') || document.getElementById('gbm-bc-fonts')) return; var l = document.createElement('link'); l.id = 'gbm-wp-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Barlow+Condensed:wght@700;800&display=swap'; document.head.appendChild(l); }
  function render(key, stories) {
    var w = W[key], h = document.getElementById('gbm-wp');
    if (!h) { h = document.createElement('section'); h.id = 'gbm-wp'; h.setAttribute('aria-label', w.by); h.style.cssText = 'display:block;width:100%'; h.attachShadow({ mode: 'open' }); }
    var list = stories.slice(0, 4).map(function (s) { return '<li><a href="' + esc(s[0]) + '">' + esc(s[1]) + (s[2] ? '<time datetime="' + esc(s[2]) + '">' + esc(fmt(s[2])) + '</time>' : '') + '</a></li>'; }).join('');
    h.shadowRoot.innerHTML = '<style>' + CSS + '</style><div class="root"><div class="w-in"><div class="w-top"><div class="w-ph"><img src="' + MEDIA + w.photo[0] + '/v1/fill/w_480,h_600,al_c,q_80/portrait.jpg" alt="' + esc(w.alt) + '" width="480" height="600" style="object-position:' + w.photo[1] + '" fetchpriority="high"></div>' +
      '<div><span class="w-tag">' + esc(w.role) + '</span><h1>' + esc(w.by) + '</h1></div></div>' +
      '<div><div class="w-bio">' + w.bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>' +
      '<div><h2>Latest from ' + esc(w.by.split(' ')[0]) + '</h2><ul>' + list + '</ul></div>' +
      '<div class="w-acts" style="grid-column:1/-1"><a class="w-btn" href="' + esc(w.all[0]) + '">' + esc(w.all[1]) + '</a>' + (w.alt2 ? '<a class="w-btn sec" href="' + esc(w.alt2[0]) + '">' + esc(w.alt2[1]) + '</a>' : '') + '</div></div></div>';
    return h;
  }
  function mount(h) {
    if (h.isConnected) return;
    var host = document.getElementById('SITE_PAGES') || document.getElementById('PAGES_CONTAINER') || document.querySelector('main');
    if (host) host.insertBefore(h, host.firstChild);
  }
  function feed(key, cb) {
    var w = W[key], base = w.baked.slice();
    if (!window.fetch) return cb(base);
    fetch('/blog-feed.xml', { credentials: 'omit' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (!t) return cb(base);
      var doc = new DOMParser().parseFromString(t, 'text/xml'), out = [];
      Array.prototype.forEach.call(doc.getElementsByTagName('item'), function (it) {
        var by = (it.getElementsByTagNameNS('*', 'creator')[0] || {}).textContent || '';
        if (by.trim() !== w.by) return;
        var link = (it.getElementsByTagName('link')[0] || {}).textContent || '', title = (it.getElementsByTagName('title')[0] || {}).textContent || '', d = (it.getElementsByTagName('pubDate')[0] || {}).textContent || '';
        var path = link.replace(SITE, ''); if (!path || path.charAt(0) !== '/') return;
        out.push([path, title.trim(), d ? new Date(d).toISOString() : '']);
      });
      cb(out.length ? out : base);
    }).catch(function () { cb(base); });
  }
  function run() {
    var key = slug(); if (!key) return;
    fonts();
    var h = render(key, W[key].baked); mount(h);
    feed(key, function (st) { render(key, st); mount(h); });
    var n = 0, t = setInterval(function () { if (++n > 20 || !slug()) return clearInterval(t); if (!document.getElementById('gbm-wp')) mount(h); }, 500);
  }
  window.__GBM_WP__ = { run: run };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('popstate', run); window.addEventListener('gbmroutechange', run);
})();

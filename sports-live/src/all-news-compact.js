/* GatorBait All News, compact list (CANDIDATE, not live). Replaces the News Wire newspaper layout on /gatorbait-media-blogs and its
   /categories/*, /tags/* and /page/N routes with dense rows: a small thumbnail on the left, the headline (h2), a short excerpt and the
   byline/date/category wrapping beside it. 30 to 50 stories on one screen of scrolling, newest first.
   Data (same approach as News Wire and Latest Feed v1): /blog-feed.xml (20 newest, exact times and excerpts) merged with the native Wix list on
   the page, then native pages 2..4 fetched in the background to reach 40 stories. Any failure falls back to the native Wix list.
   Crawl: every story is a real <a href="/post/...">, rows are <article> with <h2> and <time datetime>, one <h1>, ItemList JSON-LD for the
   visible stories, older stories through real /page/N links. Posts are never touched. Barlow / Barlow Condensed only.
   Standalone: styles are embedded below (the build collapses them). Build: node sports-live/build-all-news-compact.mjs */
var FEED = /^\/gatorbait-media-blogs(\/|$)/;
var D = document, H = D.documentElement, W = window;
if (!W.__GBM_NP__ && !W.__GBM_LF__ && FEED.test(location.pathname) && !W.__GBM_NP_FAIL__) {
  W.__GBM_NP__ = 1;
  var ORIGIN = 'https://www.gatorbaitmedia.com';
  var ROOT_PATH = '/gatorbait-media-blogs';
  var path = location.pathname.replace(/\/+$/, '');
  var pageNo = +((path.match(/\/page\/(\d+)$/) || [0, 1])[1]);
  var base = path.replace(/\/page\/\d+$/, '');
  var firstMonth = base === ROOT_PATH + '/archive/2019/07';
  var catSlug = (base.match(/\/categories\/([^/]+)$/) || [])[1] || '';
  var isRoot = base === ROOT_PATH && pageNo === 1;
  var TARGET = 40, CAP = 50, MAX_FETCH = 4, EAGER = 4, EXCERPT = 105;
  // [RSS category name, short label, slug, nav group]
  var CATS = [
    ['Franz Beard - Blog', 'Franz Beard', 'franz-beard-blog', 1],
    ["Buddy's Blog", 'Buddy Martin', 'buddy-s-blog', 1],
    ['Loren Meadows - Blogs', 'Loren Meadows', 'loren-meadows-blogs', 1],
    ['Eddie Gilley - Blog', 'Eddie Gilley', 'eddie-gilley-blog', 1],
    ['Gator Football', 'Football', 'gator-football', 1],
    ['Gator Basketball', 'Basketball', 'gator-basketball', 1],
    ["Gator Women's Basketball", "Women's Basketball", 'gator-womens-basketball', 1],
    ['Gator Recruiting', 'Recruiting', 'gator-recruiting', 1],
    ['Gatorbait Magazine', 'Magazine', 'gatorbait-magazine', 1],
    ['The Buddy Martin Show', 'The Buddy Martin Show', 'the-buddy-martin-show', 1],
    ['Gator Breaking News', 'Breaking News', 'gator-breaking-news', 2],
    ['Thoughts Of The Day', 'Thoughts of the Day', 'thoughts-of-the-day-franz-beard-1', 2],
    ['Carlton Reese', 'Carlton Reese', 'carlton-reese', 2],
    ['Gator Baseball', 'Baseball', 'gator-baseball', 2],
    ['Gator Softball', 'Softball', 'gator-softball', 2],
    ['Gator Gymnastics', 'Gymnastics', 'gator-gymnastics', 2],
    ['Gators in The NFL', 'Gators in the NFL', 'gators-in-the-nfl', 2]
  ];
  var CAT_BY_NAME = {}, CAT_BY_SLUG = {};
  CATS.forEach(function (c) { CAT_BY_NAME[c[0].toLowerCase()] = c; CAT_BY_SLUG[c[2]] = c; });
  // Kicker order: the topic a reader scans for first, then the show or the writer's own blog.
  var KICK_ORDER = ['Gator Breaking News', 'Gator Football', 'Gator Basketball', "Gator Women's Basketball", 'Gator Recruiting', 'Gator Baseball', 'Gator Softball', 'Gator Gymnastics', 'Gators in The NFL', 'Gatorbait Magazine', 'The Buddy Martin Show', 'Thoughts Of The Day', 'Franz Beard - Blog', "Buddy's Blog", 'Loren Meadows - Blogs', 'Eddie Gilley - Blog', 'Carlton Reese'];
  var root = null, state = null, PS = 12, lastPage = 1, loading = false, stopped = false, ldEl = null;

  /*CSS*/
  var CSS = `
#gbm-np{--o:#fa4616;--od:#b83208;--b:#0021a5;--n:#0b1f4d;--ink:#07122e;--tx:#1f2a44;--mu:#4a5670;--ln:#d9deea;--wash:#f3f5f9;--c:"Barlow Condensed","Barlow",Arial,sans-serif;--f:"Barlow",Arial,sans-serif;--tw:120px;--th:68px;
position:relative;display:block;width:var(--np-vw,100vw);max-width:100vw;margin:0 0 0 calc(50% - var(--np-vw,100vw)/2);padding:0;box-sizing:border-box;background:#fff;color:var(--tx);font-family:var(--f);text-align:left;text-transform:none;letter-spacing:0;-webkit-text-size-adjust:100%}
#gbm-np *,#gbm-np *::before,#gbm-np *::after{box-sizing:border-box}
#gbm-np a{color:inherit;text-decoration:none;font-family:inherit}
#gbm-np h1,#gbm-np h2,#gbm-np p,#gbm-np ul,#gbm-np ol{margin:0;padding:0;list-style:none;text-transform:none;letter-spacing:0}
#gbm-np img{display:block;max-width:none}
#gbm-np .np-in{width:100%;max-width:1180px;margin:0 auto;padding:0 16px 8px}
#gbm-np a:focus-visible{outline:3px solid var(--b);outline-offset:2px}
/* header */
#gbm-np .np-hd{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 14px;padding:16px 0 10px;border-bottom:4px solid var(--n);position:relative}
#gbm-np .np-hd::after{content:"";position:absolute;left:0;right:0;bottom:-7px;height:2px;background:var(--o)}
#gbm-np .np-title{flex:0 1 auto;font:800 clamp(30px,6.4vw,44px)/1 var(--c);text-transform:uppercase;color:var(--n)}
#gbm-np .np-sub{flex:1 1 auto;font:600 13px/1.3 var(--f);letter-spacing:.04em;color:var(--mu)}
/* section chips */
#gbm-np .np-nav{display:flex;gap:6px;margin:16px -16px 0;padding:0 16px 2px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#gbm-np .np-nav::-webkit-scrollbar{display:none}
#gbm-np .np-nav a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--ln);border-radius:22px;background:#fff;font:700 15px/1 var(--f);color:var(--n);white-space:nowrap}
#gbm-np .np-nav a:hover{border-color:var(--n)}
#gbm-np .np-nav a[aria-current=page]{background:var(--n);border-color:var(--n);color:#fff}
/* rows */
#gbm-np .np-list{display:grid;grid-template-columns:minmax(0,1fr);column-gap:36px;margin-top:6px}
#gbm-np .np-list>li{min-width:0;border-bottom:1px solid var(--ln)}
#gbm-np .np-row{position:relative;display:flow-root;padding:10px 0 9px}
#gbm-np .np-th{float:left;width:var(--tw);height:var(--th);margin:1px 11px 3px 0;object-fit:cover;object-position:50% 50%;background:var(--wash);border-bottom:3px solid var(--o)}
#gbm-np .np-k{display:flex;align-items:center;gap:8px;margin:0 0 3px;font:800 12px/1.2 var(--f);letter-spacing:.1em;text-transform:uppercase;color:var(--od)}
#gbm-np .np-k a{position:relative;z-index:2;color:var(--od)}
#gbm-np .np-k a:hover{text-decoration:underline}
#gbm-np .np-new{padding:3px 6px 2px;background:var(--o);color:var(--ink);font:800 11px/1 var(--f);letter-spacing:.1em}
#gbm-np .np-hl{font:800 19px/1.1 var(--c);color:var(--n)}
#gbm-np .np-hl a::after{content:"";position:absolute;inset:0;z-index:1}
#gbm-np .np-row:hover .np-hl a{color:var(--b);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
#gbm-np .np-ex{margin:3px 0 0;font:400 14px/1.32 var(--f);color:var(--tx);overflow-wrap:anywhere}
#gbm-np .np-meta{display:flex;flex-wrap:wrap;gap:1px 9px;margin:4px 0 0;font:600 12.5px/1.3 var(--f);color:var(--mu)}
#gbm-np .np-meta b{color:var(--n);font-weight:700}
#gbm-np .np-meta>*+*::before{content:"\\00b7";margin-right:9px;color:#8a93a8}
/* footer: real links to older pages */
#gbm-np .np-foot{display:flex;flex-direction:column;align-items:center;gap:12px;margin:22px 0 0;padding:22px 0 44px;border-top:4px solid var(--n)}
#gbm-np .np-status{font:600 14px/1.3 var(--f);color:var(--mu)}
#gbm-np .np-older{display:inline-flex;align-items:center;justify-content:center;min-height:52px;width:100%;max-width:420px;padding:0 28px;background:var(--n);color:#fff;font:800 19px/1 var(--c);letter-spacing:.08em;text-transform:uppercase}
#gbm-np .np-older:hover{background:var(--b)}
#gbm-np .np-pg{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#gbm-np .np-pg a{display:inline-flex;align-items:center;justify-content:center;min-width:46px;min-height:46px;padding:0 14px;border:1px solid var(--n);background:#fff;color:var(--n);font:800 17px/1 var(--c);letter-spacing:.06em;text-transform:uppercase}
#gbm-np .np-pg a:hover{background:var(--n);color:#fff}
#gbm-np .np-pg a[aria-current=page]{background:var(--o);border-color:var(--o);color:var(--ink)}
#gbm-np .np-empty{padding:60px 0;text-align:center;font:600 20px/1.3 var(--f);color:var(--mu)}
@media(min-width:390px){#gbm-np{--tw:136px;--th:77px}#gbm-np .np-hl{font-size:20px}}
@media(min-width:700px){#gbm-np{--tw:160px;--th:90px}#gbm-np .np-in{padding:0 24px 8px}#gbm-np .np-nav{margin:16px 0 0;padding:0;flex-wrap:wrap;overflow:visible}#gbm-np .np-hl{font-size:23px}#gbm-np .np-ex{font-size:15px}#gbm-np .np-meta{font-size:13px}}
@media(min-width:1024px){#gbm-np .np-nav a{min-height:38px}#gbm-np .np-list{grid-template-columns:repeat(2,minmax(0,1fr))}#gbm-np .np-hl{font-size:22px}}
@media(prefers-reduced-motion:reduce){#gbm-np *{transition:none!important}}
`;

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function feedRoot() { return D.querySelector('[data-hook=feed-page-root]'); }
  function fail(why) {
    try { console.warn('[GatorBait] compact list fell back to the native list:', why); } catch (e) {}
    W.__GBM_NP_FAIL__ = 1; stopped = true;
    if (root && root.parentNode) root.parentNode.removeChild(root);
    if (ldEl && ldEl.parentNode) ldEl.parentNode.removeChild(ldEl);
    var fr = feedRoot(); if (fr) { fr.removeAttribute('inert'); fr.removeAttribute('aria-hidden'); }
    H.classList.remove('gbm-np-pre', 'gbm-np-on');
  }
  // Wix image URLs: cropped to the 4:3 thumbnail at the requested width, webp.
  function thumb(u, w) {
    if (!u) return '';
    if (u.indexOf('static.wixstatic.com/media/') < 0) return u;
    u = u.replace(/\/v1\/(?:fill|fit)\/[^/]+\//, '/v1/fill/w_' + w + ',h_' + Math.round(w * 9 / 16) + ',al_c,q_75/');
    return u.replace(/\/file\.(png|jpe?g)$/i, '/file.webp');
  }
  function mediaId(u) { var m = (u || '').match(/\/media\/([^/]+)/); return m ? m[1] : u || ''; }
  function clip(s, n) {
    s = (s || '').replace(/\s+/g, ' ').trim();
    if (s.length <= n) return s;
    var c = s.slice(0, n); c = c.slice(0, Math.max(c.lastIndexOf(' '), n * .6)); return c.replace(/[\s,;:.\-–—]+$/, '') + '…';
  }

  /* ---------- time (AP style, Eastern) ---------- */
  var AP_MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var ETF = null;
  function et(ts) {
    try {
      ETF = ETF || new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
      var p = {}; ETF.formatToParts(new Date(ts)).forEach(function (x) { p[x.type] = x.value; });
      return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, n: +p.minute };
    } catch (e) { var d = new Date(ts); return { y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), h: d.getHours(), n: d.getMinutes() }; }
  }
  function dayKey(p) { return p.y * 10000 + p.m * 100 + p.d; }
  function apTime(ts) {
    var p = et(ts);
    if (p.h === 0 && p.n === 0) return 'midnight';
    if (p.h === 12 && p.n === 0) return 'noon';
    var h = p.h % 12 || 12;
    return h + (p.n ? ':' + (p.n < 10 ? '0' : '') + p.n : '') + ' ' + (p.h < 12 ? 'a.m.' : 'p.m.');
  }
  // A clock time (ET) for today, "Yesterday", otherwise the date: "Nov. 27", "Nov. 27, 2025".
  function stamp(ts) {
    var p = et(ts), n = et(Date.now());
    if (dayKey(p) === dayKey(n)) return apTime(ts) + ' ET';
    return AP_MONTHS[p.m] + ' ' + p.d + (p.y !== n.y ? ', ' + p.y : '');
  }
  function approxTs(t) {
    if (!t) return 0;
    var now = Date.now(), m = t.match(/^(\d+|an?|one)\s+(second|minute|hour|day|week|month|year)s?\s+ago/i);
    if (m) {
      var n = /^(a|an|one)$/i.test(m[1]) ? 1 : +m[1], u = m[2].toLowerCase();
      return now - n * { second: 1e3, minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5, month: 2592e6, year: 31536e6 }[u];
    }
    if (/^(just now|now)$/i.test(t)) return now;
    if (/^yesterday/i.test(t)) return now - 864e5;
    m = t.match(/^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})(?:,?\s+(\d{4}))?/);
    if (m && MONTHS[m[1].toLowerCase()] != null) {
      var y = m[3] ? +m[3] : new Date().getFullYear(), d = new Date(Date.UTC(y, MONTHS[m[1].toLowerCase()], +m[2], 16));
      if (!m[3] && d.getTime() > now + 864e5) d = new Date(Date.UTC(y - 1, MONTHS[m[1].toLowerCase()], +m[2], 16));
      return d.getTime();
    }
    return 0;
  }

  /* ---------- data ---------- */
  function canon(u) { try { var a = new URL(u, location.origin); return a.pathname.replace(/\/+$/, ''); } catch (e) { return u; } }
  function parseRss(xml) {
    var doc = new DOMParser().parseFromString(xml, 'text/xml'), out = [];
    var its = doc.getElementsByTagName('item');
    for (var i = 0; i < its.length; i++) {
      var it = its[i], g = function (n) { var e = it.getElementsByTagName(n)[0]; return e ? (e.textContent || '').trim() : ''; };
      var link = g('link'), enc = it.getElementsByTagName('enclosure')[0], cr = it.getElementsByTagNameNS('http://purl.org/dc/elements/1.1/', 'creator')[0];
      var cats = [], cs = it.getElementsByTagName('category');
      for (var k = 0; k < cs.length; k++) cats.push((cs[k].textContent || '').trim());
      var ts = Date.parse(g('pubDate'));
      if (!link || !ts) continue;
      out.push({ key: canon(link), url: link, title: g('title'), desc: g('description'), img: enc ? enc.getAttribute('url') : '', alt: '', cats: cats, catHref: '', by: cr ? (cr.textContent || '').trim() : '', ts: ts, exact: 1, read: '', ago: '' });
    }
    return out.sort(function (a, b) { return b.ts - a.ts; });
  }
  function nativeItems(scope) {
    var out = [], seen = {}, ws = scope.querySelectorAll('[data-hook=post-list-item]');
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], t = w.querySelector('[data-hook=post-title]') || w.querySelector('h2,h3');
      var a = (t && t.closest('a')) || w.querySelector('a[href*="/post/"]'), href = a && a.getAttribute('href');
      if (!href) continue;
      var key = canon(href); if (seen[key]) continue; seen[key] = 1;
      var box = w.closest('[data-hook=item-container]') || w.closest('.item-link-wrapper') || w;
      var im = box.querySelector('img[data-hook=gallery-item-image-img]') || box.querySelector('img');
      var cl = w.querySelector('[data-hook=post-category-label] a');
      var tx = txt(w.querySelector('[data-hook=time-ago]'));
      out.push({ key: key, url: new URL(href, location.origin).href, title: txt(t), desc: '', img: im ? (im.getAttribute('src') || '') : '', alt: im ? (im.getAttribute('alt') || '') : '', cats: cl ? [txt(cl)] : [], catHref: cl ? cl.getAttribute('href') : '', by: txt(w.querySelector('[data-hook=user-name]')), ts: approxTs(tx), exact: 0, read: txt(w.querySelector('[data-hook=time-to-read]')), ago: tx });
    }
    return out;
  }
  var RE_ROOT = /<div[^>]*data-hook="feed-page-root"/, RE_PAG = /<div[^>]*data-hook="(?:feed|category)-pagination-container"/;
  function nativeFromHtml(html) {
    var m = RE_ROOT.exec(html);
    if (!m) return [];
    var rest = html.slice(m.index), e = RE_PAG.exec(rest);
    return nativeItems(new DOMParser().parseFromString(rest.slice(0, e ? e.index : 900000), 'text/html'));
  }
  // Fold native facts (real alt text, reading time, category link, writer) into an item we already have.
  function enrich(x, n) {
    if (!x.read && n.read) x.read = n.read;
    if (n.alt && !/^featured image for/i.test(n.alt) && (!x.alt || /^featured image for/i.test(x.alt))) x.alt = n.alt;
    if (!x.img && n.img) x.img = n.img;
    if (!x.cats.length && n.cats.length) x.cats = n.cats;
    if (!x.catHref && n.catHref) x.catHref = n.catHref;
    if (!x.by && n.by) x.by = n.by;
  }
  // Stories in `extra` that `list` does not have yet (native order kept); the ones it has are enriched in place.
  function fresh(list, extra) {
    var by = {}; list.forEach(function (x) { by[x.key] = x; });
    var added = [];
    extra.forEach(function (n) {
      var x = by[n.key];
      if (x) enrich(x, n);
      else { by[n.key] = n; added.push(n); }
    });
    return added;
  }
  // Newest first. A story with only a relative time ("4 days ago") never sorts above the one before it.
  function order(list) {
    var prev = Infinity;
    list.forEach(function (x, i) {
      x.i = i;
      if (!x.exact) { var t = x.ts || (prev === Infinity ? Date.now() : prev); x.ts = Math.min(t, prev); }
      if (x.ts < prev) prev = x.ts;
    });
    return list.sort(function (a, b) { return b.ts - a.ts || a.i - b.i; });
  }

  /* ---------- render ---------- */
  function kickOf(x) {
    var names = (x.cats || []).filter(function (c) { return !/^(featured article|archive \d{4})$/i.test(c); });
    names.sort(function (a, b) { var ia = KICK_ORDER.indexOf(a), ib = KICK_ORDER.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
    var n = names[0]; if (!n) return null;
    var c = CAT_BY_NAME[n.toLowerCase()];
    if (c) return { label: c[1], href: ROOT_PATH + '/categories/' + c[2] };
    return { label: n.replace(/\s+-\s+Blogs?$/i, ''), href: x.catHref || '' };
  }
  function rowHtml(x, i) {
    var kk = kickOf(x), fresh = x.exact && Date.now() - x.ts < 3 * 36e5 && Date.now() >= x.ts;
    var im = '';
    if (x.img) {
      var alt = (x.alt || '').trim(); if (/^featured image for/i.test(alt)) alt = '';
      im = '<img class="np-th" src="' + esc(thumb(x.img, 320)) + '" srcset="' + esc(thumb(x.img, 160) + ' 1x, ' + thumb(x.img, 320) + ' 2x') + '" width="160" height="90" alt="' + esc(alt) + '"' + (i < EAGER ? ' decoding="async"' : ' loading="lazy" decoding="async"') + '>';
    }
    var ab = !x.exact && /^[A-Za-z]{3}[a-z]*\.?\s+\d{1,2}/.test(x.ago || '') ? et(approxTs(x.ago)) : null;
    var when = x.exact ? '<time datetime="' + new Date(x.ts).toISOString() + '">' + esc(stamp(x.ts)) + '</time>' : ab ? '<time datetime="' + ab.y + '-' + (ab.m < 9 ? '0' : '') + (ab.m + 1) + '-' + (ab.d < 10 ? '0' : '') + ab.d + '">' + esc(AP_MONTHS[ab.m] + ' ' + ab.d + (ab.y !== et(Date.now()).y ? ', ' + ab.y : '')) + '</time>' : (x.ago ? '<span>' + esc(x.ago) + '</span>' : '');
    var meta = (x.by ? '<span>By <b>' + esc(x.by) + '</b></span>' : '') + when + (x.read ? '<span>' + esc(x.read.replace(/\s*read$/i, ' read')) + '</span>' : '');
    var kick = (kk || fresh) ? '<p class="np-k">' + (kk ? (kk.href ? '<a href="' + esc(kk.href) + '">' + esc(kk.label) + '</a>' : '<span>' + esc(kk.label) + '</span>') : '') + (fresh ? '<span class="np-new">Just in</span>' : '') + '</p>' : '';
    return '<li><article class="np-row">' + im + kick + '<h2 class="np-hl"><a href="' + esc(x.url) + '">' + esc(x.title) + '</a></h2>' +
      (x.desc ? '<p class="np-ex">' + esc(clip(x.desc, EXCERPT)) + '</p>' : '') + (meta ? '<p class="np-meta">' + meta + '</p>' : '') + '</article></li>';
  }
  function pageTitle() {
    if (firstMonth) return 'July 2019 archive';
    if (catSlug) {
      var c = CAT_BY_SLUG[catSlug];
      if (c) return c[1];
      var n = D.querySelector('[data-hook="header-navigation__/categories/' + catSlug + '"]');
      return txt(n) || catSlug.replace(/-/g, ' ');
    }
    var tg = base.match(/\/tags\/([^/]+)/);
    if (tg) { var dt = (D.title || '').split('|')[0].trim(); return dt && !/gatorbait/i.test(dt) ? dt : decodeURIComponent(tg[1]).replace(/-+$/, '').replace(/-/g, ' '); }
    return 'Latest Florida Gators News';
  }
  function navHtml() {
    var h = '<a href="' + ROOT_PATH + '"' + (base === ROOT_PATH ? ' aria-current="page"' : '') + '>All news</a>';
    CATS.forEach(function (c) { h += '<a href="' + ROOT_PATH + '/categories/' + c[2] + '"' + (catSlug === c[2] ? ' aria-current="page"' : '') + '>' + esc(c[1]) + '</a>'; });
    return h;
  }
  function hrefFor(n) { return n <= 1 ? base : base + '/page/' + n; }
  function totalPages() {
    var lastEl = D.querySelector('a[data-hook="pagination__last"]'), lm = lastEl && (lastEl.getAttribute('href') || '').match(/\/page\/(\d+)/);
    return lm ? +lm[1] : (firstMonth ? pageNo : 0);
  }
  // Real links only: Older stories, then page numbers. Newer goes back to where this view started.
  function footHtml() {
    var s = state, shown = s.items.length, total = totalPages(), nxt = lastPage + 1, out = '';
    out += '<p class="np-status" id="np-status" role="status" aria-live="polite">' + shown + ' stories shown, newest first' + (loading ? ' · loading more…' : '') + '</p>';
    var more = !total || nxt <= total;
    if (more) out += '<a class="np-older" rel="next" href="' + esc(hrefFor(nxt)) + '">Older stories &rarr;</a>';
    var pg = '';
    if (pageNo > 1) pg += '<a rel="prev" href="' + esc(hrefFor(Math.max(1, pageNo - 1))) + '">&larr; Newer</a>';
    for (var n = nxt; n <= nxt + 3 && (!total || n <= total); n++) pg += '<a href="' + esc(hrefFor(n)) + '">' + n + '</a>';
    // Wix counts all posts but rejects the deep offset for the last general-feed page.
    // The first publication month is a native archive containing the earliest articles.
    if (base === ROOT_PATH && total && nxt + 3 < total)
      pg += '<a href="' + ROOT_PATH + '/archive/2019/07">Oldest stories (July 2019)</a>';
    else if (total && nxt + 3 < total) pg += '<a href="' + esc(hrefFor(total)) + '">Last (' + total + ')</a>';
    if (pg) out += '<nav class="np-pg" aria-label="More story pages">' + pg + '</nav>';
    return out;
  }
  function render() {
    var it = state.items;
    var h = '<div class="np-in"><header class="np-hd"><h1 class="np-title" id="np-h1">' + esc(pageTitle()) + '</h1><p class="np-sub">Newest first &middot; times Eastern &middot; GatorBait Media</p></header>' +
      '<nav class="np-nav" aria-label="Browse by writer or section">' + navHtml() + '</nav>';
    h += it.length ? '<ul class="np-list" id="np-list">' + it.map(rowHtml).join('') + '</ul>' : '<p class="np-empty">No stories here yet.</p>';
    h += '<div class="np-foot" id="np-foot">' + footHtml() + '</div></div>';
    root.innerHTML = h;
    root.setAttribute('aria-labelledby', 'np-h1');
    writeLd();
  }
  function appendRows(added) {
    var ul = root.querySelector('#np-list'); if (!ul || !added.length) return;
    var from = state.items.length - added.length, tmp = D.createElement('ul');
    tmp.innerHTML = added.map(function (x, k) { return rowHtml(x, from + k); }).join('');
    while (tmp.firstChild) ul.appendChild(tmp.firstChild);
  }
  function refreshFoot() { var f = root && root.querySelector('#np-foot'); if (f) f.innerHTML = footHtml(); }
  // ItemList for the stories on screen (Google reads JSON-LD added by script).
  function writeLd() {
    var u = ORIGIN + (path || ROOT_PATH), name = pageTitle();
    var list = state.items.map(function (x, i) { return { '@type': 'ListItem', position: i + 1, url: x.url, name: x.title }; });
    var g = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': u + '#compact-list', url: u, name: name + ' | GatorBait Media', isPartOf: { '@type': 'WebSite', name: 'GatorBait Media', url: ORIGIN + '/' }, mainEntity: { '@type': 'ItemList', itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: list.length, itemListElement: list } },
      { '@type': 'BreadcrumbList', '@id': u + '#compact-crumbs', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'GatorBait Media', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: 'Latest news', item: ORIGIN + ROOT_PATH }].concat(base === ROOT_PATH ? [] : [{ '@type': 'ListItem', position: 3, name: name, item: ORIGIN + base }]) }
    ] };
    if (!ldEl) { ldEl = D.getElementById('gbm-np-ld'); if (!ldEl) { ldEl = D.createElement('script'); ldEl.type = 'application/ld+json'; ldEl.id = 'gbm-np-ld'; (D.head || H).appendChild(ldEl); } }
    ldEl.textContent = JSON.stringify(g).replace(/</g, '\\u003c');
  }

  /* ---------- background extension to ~40 stories ---------- */
  function fetchPage(p, cb) {
    var u = base + '/page/' + p + '?gbmnp=' + Date.now();
    fetch(u, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      if (!r.body || !r.body.getReader || !W.TextDecoder) return r.text();
      var rd = r.body.getReader(), dec = new TextDecoder(), buf = '';
      return (function pump() {
        return rd.read().then(function (c) {
          if (c.done) return buf;
          buf += dec.decode(c.value, { stream: true });
          var m = RE_ROOT.exec(buf);
          if ((m && RE_PAG.test(buf.slice(m.index))) || buf.length > 1800000) { try { rd.cancel(); } catch (e) {} return buf; }
          return pump();
        });
      })();
    }).then(function (t) { cb(nativeFromHtml(t)); }).catch(function () { cb(null); });
  }
  function extend() {
    if (pageNo > 1 || stopped || !root || !root.isConnected || (firstMonth && totalPages() === 1)) return;
    var c = navigator.connection || {};
    if (c.saveData || /^(slow-2g|2g|3g)$/.test(c.effectiveType || '')) return refreshFoot();
    var p = 2, tries = 0;
    loading = true; refreshFoot();
    (function step() {
      if (stopped || !root || !root.isConnected) return;
      if (state.items.length >= TARGET || tries >= MAX_FETCH) { loading = false; return refreshFoot(); }
      tries++;
      fetchPage(p, function (got) {
        if (stopped || !root || !root.isConnected) return;
        if (!got) { loading = false; return refreshFoot(); }
        lastPage = p; p++;
        var added = fresh(state.items, got).slice(0, Math.max(0, CAP - state.items.length));
        var prev = state.items.length ? state.items[state.items.length - 1].ts : Infinity;
        added.forEach(function (x) { if (!x.exact) x.ts = Math.min(x.ts || prev, prev); if (x.ts < prev) prev = x.ts; });
        state.items = state.items.concat(added);
        patchAlts();
        appendRows(added); writeLd();
        if (!got.length) { loading = false; return refreshFoot(); }
        refreshFoot(); step();
      });
    })();
  }
  // Pages 2..n also carry the real alt text for stories we only had from the feed.
  function patchAlts() {
    var by = {}; state.items.forEach(function (x) { by[x.key] = x; });
    var rows = root.querySelectorAll('.np-row');
    for (var i = 0; i < rows.length; i++) {
      var a = rows[i].querySelector('.np-hl a'), im = rows[i].querySelector('img.np-th');
      var x = a && by[canon(a.getAttribute('href'))];
      if (x && im && x.alt && !im.getAttribute('alt')) im.setAttribute('alt', x.alt);
    }
  }

  /* ---------- mount ---------- */
  function place() {
    var fr = feedRoot(); if (!fr || !fr.parentNode) return false;
    if (!root) { root = D.createElement('section'); root.id = 'gbm-np'; }
    if (root.parentNode !== fr.parentNode || root.nextSibling !== fr) fr.parentNode.insertBefore(root, fr);
    if (!fr.hasAttribute('inert')) { fr.setAttribute('inert', ''); fr.setAttribute('aria-hidden', 'true'); }
    return true;
  }
  function setVw() { var w = H.clientWidth; if (w > 300) H.style.setProperty('--np-vw', w + 'px'); }
  function fonts() {
    if (!D.fonts || !D.fonts.load) return Promise.resolve();
    var f = ['800 24px "Barlow Condensed"', '400 16px Barlow', '600 14px Barlow', '700 14px Barlow'].map(function (s) { return D.fonts.load(s).catch(function () {}); });
    return Promise.race([Promise.all(f), new Promise(function (r) { setTimeout(r, 900); })]);
  }
  function waitNative(cb, ms) {
    var t0 = Date.now();
    (function tick() {
      var fr = feedRoot(), n = fr ? nativeItems(fr) : [];
      if (n.length || Date.now() - t0 > ms) return cb(n);
      setTimeout(tick, 60);
    })();
  }
  function getRss() {
    var p = W.__GBM_NP_RSS__ || fetch('/blog-feed.xml?gbmnp=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); });
    return p.then(function (x) { return typeof x === 'string' ? x : x.text(); });
  }
  function start() {
    var st = D.createElement('style'); st.id = 'gbm-np-style'; st.textContent = CSS.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '');
    if (!D.getElementById('gbm-np-style')) (D.head || H).appendChild(st);
    var rss = getRss().then(parseRss).catch(function () { return []; });
    Promise.all([fonts(), new Promise(function (r) { waitNative(r, 2000); }), rss]).then(function (res) {
      if (W.__GBM_NP_FAIL__) return;
      var nat = res[1], feed = res[2], items;
      if (isRoot) {
        if (!feed.length) return fail('empty feed');
        var natBy = {}; nat.forEach(function (n) { natBy[n.key] = n; });
        feed.forEach(function (x) { if (natBy[x.key]) enrich(x, natBy[x.key]); });
        items = feed;
      } else {
        if (!nat.length) return fail('no native items');
        var by = {}; feed.forEach(function (x) { by[x.key] = x; });
        nat.forEach(function (n) { var x = by[n.key]; if (x) { n.ts = x.ts; n.exact = 1; n.desc = x.desc; n.img = x.img || n.img; n.cats = n.cats.length ? n.cats.concat(x.cats.filter(function (c) { return n.cats.indexOf(c) < 0; })) : x.cats; n.by = x.by || n.by; } });
        items = nat;
      }
      PS = Math.max(1, nat.length);
      lastPage = pageNo;
      // The feed's 20 newest cover native pages 1 and 2 (the second page is fetched next); a page-1 view links on from there.
      if (isRoot) lastPage = 1;
      state = { items: order(items.slice(0, CAP)) };
      if (!place()) return fail('no mount point');
      setVw();
      render();
      H.classList.add('gbm-np-on'); H.classList.remove('gbm-np-pre');
      W.__GBM_NP_OK__ = 1;
      afterMount();
    }).catch(function (e) { fail(e && e.message || e); });
  }
  function afterMount() {
    var mo = null, t0 = Date.now();
    if (W.MutationObserver && D.body) {
      mo = new MutationObserver(function () {
        if (Date.now() - t0 > 14000) return mo.disconnect();
        if (root && (!root.isConnected || root.nextSibling !== feedRoot())) place();
      });
      mo.observe(D.body, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 14000);
    }
    var rz = 0; W.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(setVw); });
    (W.requestIdleCallback || function (f) { setTimeout(f, 800); })(extend, { timeout: 2500 });
  }
  // Any link into the feed gets a full page load so the first-paint guard and this build always run.
  D.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || !FEED.test(u.pathname) || (u.pathname === location.pathname && !u.search)) return;
    if (!root || !root.contains(a)) return;
    e.preventDefault(); e.stopPropagation(); location.assign(u.href);
  }, true);
  start();
}

/* GatorBait News front page (Dec. 18, 2026). Newspaper layout for ONE page only:
   /gatorbait-media-blogs/categories/gatorbait-news
   Data: /blog-feed.xml (20 newest, the same feed Google gets), plus the native Wix list already in the page, plus (only for thin sections,
   on a good connection) one native category page each. Every link goes to gatorbaitmedia.com. Falls back to the current list on any failure:
   the native Wix list is never removed from the DOM, only clipped while this layout is on. One h1 (the masthead). Barlow only. */
var D = document, H = D.documentElement, W = window;
var PAGE = '/gatorbait-media-blogs/categories/gatorbait-news';
var SITE = 'https://www.gatorbaitmedia.com';
if (!W.__GBM_NF__ && location.pathname.replace(/\/+$/, '') === PAGE) {
  W.__GBM_NF__ = 1;
  var root = null, FIRST_PAINT = false;
  var SEC = [
    { id: 'football', h: 'Florida Gators Football News', s: 'Football', slug: 'gator-football', n: 5, wide: 1 },
    { id: 'basketball', h: 'Gators Basketball', s: 'Basketball', slug: 'gator-basketball', n: 4 },
    { id: 'recruiting', h: 'Gators Recruiting and Transfer Portal', s: 'Recruiting and Portal', slug: 'gator-recruiting', n: 4 },
    { id: 'show', h: 'The Buddy Martin Show', s: 'The Show', slug: 'the-buddy-martin-show', n: 4 },
    { id: 'columns', h: 'Gators Columns', s: 'Columns', slug: 'buddy-s-blog', n: 4 },
    { id: 'more', h: 'More Gators News', s: 'More News', slug: '', n: 5 }
  ];
  var COLUMNISTS = [['Buddy Martin', 'buddy-s-blog'], ['Franz Beard', 'franz-beard-blog'], ['Carlton Reese', 'carlton-reese']];
  // Our own pages only. Each target returned 200 on Dec. 18, 2026.
  var TOOLS = [
    ['Football roster', '/florida-football-roster'], ['Schedule', '/schedule'], ['Football stats', '/groups'],
    ['Recruiting tracker', '/gatorbait-media-blogs/categories/gator-recruiting'], ['The Buddy Martin Show', '/the-buddy-martin-show'],
    ['Magazine', '/magazine'], ['Search GatorBait', '/search'], ['All Access', '/pricing-plans']
  ];
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var AP = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  var CSS = `
#gbm-nf{--o:#fa4616;--od:#b83208;--n:#10264b;--ink:#07122e;--tx:#14213d;--mu:#4a5670;--ln:#d5dbe6;--wash:#f3f5f9;--c:"Barlow Condensed","Barlow",Arial,sans-serif;--f:"Barlow",Arial,sans-serif;
position:relative;display:block;width:var(--np-vw,100vw);max-width:100vw;margin:0 0 0 calc(50% - var(--np-vw,100vw)/2);padding:0;box-sizing:border-box;background:#fff;color:var(--tx);font-family:var(--f);text-align:left;text-transform:none;letter-spacing:0;overflow-x:clip}
#gbm-nf *,#gbm-nf *::before,#gbm-nf *::after{box-sizing:border-box}
#gbm-nf a{color:inherit;text-decoration:none;font-family:inherit}
#gbm-nf h1,#gbm-nf h2,#gbm-nf h3,#gbm-nf p,#gbm-nf ol,#gbm-nf ul{margin:0;padding:0;list-style:none;font-family:var(--c);color:var(--n);text-transform:none;letter-spacing:0;border:0}
#gbm-nf img{display:block;max-width:100%;height:auto}
#gbm-nf a:focus-visible{outline:3px solid var(--o);outline-offset:2px}
#gbm-nf .nf-in{width:100%;max-width:1280px;margin:0 auto;padding:0 16px 24px}
#gbm-nf .nf-dl{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 16px;padding:12px 0 8px;border-bottom:1px solid var(--ln);font:700 12px/1.3 var(--f);letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}
#gbm-nf .nf-dl b{color:var(--n);font-weight:800}
#gbm-nf .nf-mast{padding:14px 0 12px;text-align:center;border-bottom:4px solid var(--n);position:relative;margin-bottom:12px}
#gbm-nf .nf-mast::after{content:"";position:absolute;left:0;right:0;bottom:-9px;height:2px;background:var(--o)}
#gbm-nf h1{font:800 clamp(46px,13vw,112px)/.92 var(--c);text-transform:uppercase;color:var(--n);text-align:center}
#gbm-nf .nf-tag{margin-top:8px;font:600 14px/1.35 var(--f);color:var(--mu)}
#gbm-nf .nf-nav{display:flex;gap:6px;margin:16px -16px 0;padding:0 16px 4px;overflow-x:auto;scrollbar-width:none}
#gbm-nf .nf-nav::-webkit-scrollbar{display:none}
#gbm-nf .nf-nav a{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--ln);border-radius:22px;font:700 15px/1 var(--f);color:var(--n);white-space:nowrap;background:#fff}
#gbm-nf .nf-nav a:hover{border-color:var(--n)}
#gbm-nf .nf-front{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;margin-top:18px}
#gbm-nf .nf-kick{display:block;margin:0 0 5px;font:800 12px/1.2 var(--f);letter-spacing:.12em;text-transform:uppercase;color:var(--od)}
#gbm-nf .nf-kick a:hover{text-decoration:underline}
#gbm-nf .nf-lock{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding:2px 6px 1px;background:var(--n);color:#fff;font:800 10.5px/1.2 var(--f);letter-spacing:.1em;text-transform:uppercase;vertical-align:1px}
#gbm-nf .nf-lock svg{width:9px;height:10px;fill:currentColor}
#gbm-nf .nf-img{display:block;position:relative;background:var(--wash);border-bottom:3px solid var(--o);overflow:hidden}
#gbm-nf .nf-img img{width:100%;aspect-ratio:16/9;object-fit:cover;object-position:50% 28%}
#gbm-nf .nf-lead h2.nf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#gbm-nf .nf-lead h3{font:800 clamp(30px,8.4vw,52px)/1.02 var(--c);margin:12px 0 0}
#gbm-nf .nf-lead h3 a:hover,#gbm-nf h3 a:hover{color:var(--od);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
#gbm-nf .nf-dek{margin:8px 0 0;font:400 17px/1.4 var(--f);color:var(--tx)}
#gbm-nf .nf-meta{display:flex;flex-wrap:wrap;gap:1px 9px;margin:6px 0 0;font:600 12.5px/1.3 var(--f);color:var(--mu)}
#gbm-nf .nf-meta b{color:var(--n);font-weight:700}
#gbm-nf .nf-meta>*+*::before{content:"\\00b7";margin-right:9px;color:#8a93a8}
#gbm-nf .nf-rail{border-top:4px solid var(--n);padding-top:8px}
#gbm-nf .nf-sh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;font:800 26px/1.05 var(--c);text-transform:uppercase;color:var(--n)}
#gbm-nf .nf-sh a{font:700 13px/1.2 var(--f);letter-spacing:.06em;color:var(--od);text-transform:uppercase}
#gbm-nf .nf-sh a:hover{text-decoration:underline}
#gbm-nf .nf-row{display:grid;grid-template-columns:104px minmax(0,1fr);gap:0 12px;padding:11px 0;border-bottom:1px solid var(--ln);align-items:start}
#gbm-nf .nf-row .nf-img{grid-column:1;grid-row:1/span 3}
#gbm-nf .nf-row h3{font:800 19px/1.1 var(--c)}
#gbm-nf .nf-row .nf-txt{grid-column:2;min-width:0}
#gbm-nf .nf-row.nf-noimg{grid-template-columns:minmax(0,1fr)}
#gbm-nf .nf-row.nf-noimg .nf-txt{grid-column:1}
#gbm-nf .nf-sec{border-top:4px solid var(--n);padding-top:8px;margin-top:26px;scroll-margin-top:70px}
#gbm-nf .nf-feat{padding:12px 0;border-bottom:1px solid var(--ln)}
#gbm-nf .nf-feat h3{font:800 clamp(24px,6.6vw,32px)/1.05 var(--c);margin-top:9px}
#gbm-nf .nf-feat .nf-dek{font-size:15.5px}
#gbm-nf .nf-body{display:grid;grid-template-columns:minmax(0,1fr);column-gap:28px}
#gbm-nf .nf-tools{margin-top:30px;border-top:4px solid var(--n);padding-top:8px}
#gbm-nf .nf-tools ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
#gbm-nf .nf-tools a{display:flex;align-items:center;min-height:48px;padding:0 14px;border:1px solid var(--n);font:800 17px/1.1 var(--c);letter-spacing:.04em;text-transform:uppercase;color:var(--n);background:#fff}
#gbm-nf .nf-tools a:hover{background:var(--n);color:#fff}
#gbm-nf .nf-by{margin-top:20px;font:600 13px/1.4 var(--f);color:var(--mu)}
@media(min-width:700px){
#gbm-nf .nf-in{padding:0 24px 32px}
#gbm-nf .nf-nav{margin:16px 0 0;padding:0 0 4px;flex-wrap:wrap;overflow:visible}
#gbm-nf .nf-row{grid-template-columns:132px minmax(0,1fr);gap:0 14px}
#gbm-nf .nf-tools ul{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media(min-width:1000px){
#gbm-nf .nf-front{grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:0 32px}
#gbm-nf .nf-lead{padding-right:32px;border-right:1px solid var(--ln)}
#gbm-nf .nf-front{margin-top:22px}
#gbm-nf .nf-secs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:48px}
#gbm-nf .nf-sec.nf-wide{grid-column:1/-1}
#gbm-nf .nf-wide .nf-body{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
#gbm-nf .nf-wide .nf-feat{border-bottom:0}
#gbm-nf .nf-wide .nf-feat+.nf-list{border-left:1px solid var(--ln);padding-left:28px}
}
`;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function canon(u) { try { return new URL(u, location.origin).pathname.replace(/\/+$/, ''); } catch (e) { return u; } }
  function ownUrl(u) { try { var a = new URL(u, location.origin); return a.origin === location.origin || /(^|\.)gatorbaitmedia\.com$/.test(a.hostname) ? a.pathname + a.search : ''; } catch (e) { return ''; } }
  function size(u, w) {
    if (!u || u.indexOf('static.wixstatic.com/media/') < 0) return u || '';
    u = u.replace(/\/v1\/(?:fill|fit)\/[^/]+\//, '/v1/fit/w_' + w + ',h_' + w + ',al_c,q_80/');
    return u.replace(/\/file\.(png|jpe?g)$/i, '/file.webp');
  }
  function srcset(u, ws) { return ws.map(function (w) { return size(u, w) + ' ' + w + 'w'; }).join(', '); }

  var ETF = null;
  function et(ts) {
    try {
      ETF = ETF || new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short' });
      var p = {}; ETF.formatToParts(new Date(ts)).forEach(function (x) { p[x.type] = x.value; });
      return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, n: +p.minute, w: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday] };
    } catch (e) { var d = new Date(ts); return { y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), h: d.getHours(), n: d.getMinutes(), w: d.getDay() }; }
  }
  function key(p) { return p.y * 10000 + p.m * 100 + p.d; }
  function apTime(ts) { var p = et(ts), h = p.h % 12 || 12; return h + (p.n ? ':' + (p.n < 10 ? '0' : '') + p.n : '') + ' ' + (p.h < 12 ? 'a.m.' : 'p.m.') + ' ET'; }
  function apDay(p, yr) { return AP[p.m] + ' ' + p.d + (yr ? ', ' + p.y : ''); }
  function stamp(ts) { var p = et(ts), n = et(Date.now()); return key(p) === key(n) ? apTime(ts) : apDay(p, p.y !== n.y); }
  function iso(x) { return x.exact ? new Date(x.ts).toISOString() : new Date(x.ts).toISOString().slice(0, 10); }
  function approxTs(t) {
    if (!t) return 0;
    var now = Date.now(), m = t.match(/^(\d+|an?|one)\s+(second|minute|hour|day|week|month|year)s?\s+ago/i);
    if (m) { var n = /^(a|an|one)$/i.test(m[1]) ? 1 : +m[1]; return now - n * { second: 1e3, minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5, month: 2592e6, year: 31536e6 }[m[2].toLowerCase()]; }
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

  function parseRss(xml) {
    var doc = new DOMParser().parseFromString(xml, 'text/xml'), out = [], its = doc.getElementsByTagName('item');
    for (var i = 0; i < its.length; i++) {
      var it = its[i], g = function (n) { var e = it.getElementsByTagName(n)[0]; return e ? (e.textContent || '').trim() : ''; };
      var link = g('link'), enc = it.getElementsByTagName('enclosure')[0], cr = it.getElementsByTagNameNS('http://purl.org/dc/elements/1.1/', 'creator')[0];
      var cats = [], cs = it.getElementsByTagName('category');
      for (var k = 0; k < cs.length; k++) cats.push((cs[k].textContent || '').trim());
      var ts = Date.parse(g('pubDate'));
      if (!ownUrl(link) || !ts) continue;
      out.push({ key: canon(link), url: ownUrl(link), title: g('title'), desc: g('description'), img: enc ? enc.getAttribute('url') : '', cats: cats, by: cr ? (cr.textContent || '').trim() : '', ts: ts, exact: 1 });
    }
    return out.sort(function (a, b) { return b.ts - a.ts; });
  }
  function nativeItems(scope) {
    var out = [], seen = {}, ws = scope.querySelectorAll('[data-hook=post-list-item]');
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], t = w.querySelector('[data-hook=post-title]') || w.querySelector('h2,h3');
      var a = (t && t.closest('a')) || w.querySelector('a[href*="/post/"]'), href = a && a.getAttribute('href');
      if (!href || !ownUrl(href)) continue;
      var k = canon(href); if (seen[k]) continue; seen[k] = 1;
      var box = w.closest('[data-hook=item-container]') || w.closest('.item-link-wrapper') || w;
      var im = box.querySelector('img[data-hook=gallery-item-image-img]') || box.querySelector('img');
      var cl = w.querySelector('[data-hook=post-category-label] a'), ago = txt(w.querySelector('[data-hook=time-ago]'));
      out.push({ key: k, url: ownUrl(href), title: txt(t), desc: '', img: im ? (im.getAttribute('src') || '') : '', cats: cl ? [txt(cl)] : [], by: txt(w.querySelector('[data-hook=user-name]')), ts: approxTs(ago), exact: 0 });
    }
    return out;
  }
  var RE_ROOT = /<div[^>]*data-hook="feed-page-root"/, RE_PAG = /<div[^>]*data-hook="(?:feed|category)-pagination-container"/;
  function nativeFromHtml(html) {
    var m = RE_ROOT.exec(html); if (!m) return [];
    var rest = html.slice(m.index), e = RE_PAG.exec(rest);
    return nativeItems(new DOMParser().parseFromString(rest.slice(0, e ? e.index : 900000), 'text/html'));
  }

  function hasCat(x, re) { return x.cats.some(function (c) { return re.test(c); }); }
  function secOf(x) {
    if (hasCat(x, /^the buddy martin show$/i)) return 'show';
    if (hasCat(x, /^(buddy's blog|franz beard - blog|thoughts of the day|carlton reese|loren meadows - blogs|eddie gilley - blog)$/i) || /^(Buddy Martin|Franz Beard|Carlton Reese)$/.test(x.by)) return 'columns';
    if (hasCat(x, /^gator recruiting$/i) || /transfer portal|\bportal\b|recruit|commit(s|ment|ted)?\b|signing day/i.test(x.title)) return 'recruiting';
    if (hasCat(x, /basketball/i)) return 'basketball';
    if (hasCat(x, /^gator football$/i)) return 'football';
    return 'more';
  }
  function paid(x) { return /all access members|members get the rest|for all access members/i.test(x.desc || ''); }
  function isIssue(x) { return /^gatorbait news:/i.test(x.title); }
  function label(x) {
    if (isIssue(x)) return ['GatorBait News', '/gatorbait-media-blogs/categories/gatorbait-news'];
    var id = secOf(x), s = SEC.filter(function (z) { return z.id === id; })[0];
    if (id === 'more') {
      var c = x.cats.filter(function (n) { return !/^(gatorbait news|featured article|archive \d{4})$/i.test(n); })[0];
      return [c ? c.replace(/\s+-\s+Blogs?$/i, '') : 'Gators News', '/gatorbait-media-blogs'];
    }
    return [s.s, s.slug ? '/gatorbait-media-blogs/categories/' + s.slug : '/gatorbait-media-blogs'];
  }
  function lockHtml(x) { return paid(x) ? '<span class="nf-lock"><svg viewBox="0 0 9 10" aria-hidden="true"><path d="M2 4V3a2.5 2.5 0 015 0v1h1v6H1V4h1zm1.2 0h2.6V3a1.3 1.3 0 00-2.6 0v1z"/></svg>All Access</span>' : ''; }
  function meta(x) {
    return '<p class="nf-meta">' + (x.by ? '<span>By <b>' + esc(x.by) + '</b></span>' : '') + '<span><time datetime="' + iso(x) + '">' + esc(stamp(x.ts)) + '</time></span></p>';
  }
  function alt(x) { return x.title + ' (photo: GatorBait Media)'; }
  function img(x, w, h, ws, sizes, eager) {
    if (!x.img) return '';
    return '<a class="nf-img" href="' + esc(x.url) + '" tabindex="-1" aria-hidden="true"><img alt="' + esc(alt(x)) + '" src="' + esc(size(x.img, ws[Math.min(1, ws.length - 1)])) + '" srcset="' + esc(srcset(x.img, ws)) + '" sizes="' + sizes + '" width="' + w + '" height="' + h + '"' + (eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"') + '></a>';
  }
  function kick(x) { var l = label(x); return '<span class="nf-kick"><a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>' + lockHtml(x) + '</span>'; }
  function head(x) { return '<h3><a href="' + esc(x.url) + '">' + esc(x.title) + '</a></h3>'; }
  function clip(s, n) { s = (s || '').replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; var c = s.slice(0, n); c = c.slice(0, Math.max(c.lastIndexOf(' '), n * .6)); return c.replace(/[\s,;:.\-]+$/, '') + '\u2026'; }
  function leadHtml(x) {
    return '<article class="nf-lead"><h2 class="nf-sr">Top story</h2>' + img(x, 1200, 675, [640, 960, 1200, 1600], '(min-width:1000px) 62vw,100vw', 1) + '<div class="nf-txt">' + kick(x) + head(x).replace('<h3>', '<h3>') + (x.desc ? '<p class="nf-dek">' + esc(clip(x.desc, 230)) + '</p>' : '') + meta(x) + '</div></article>';
  }
  function row(x) {
    return '<li><article class="nf-row' + (x.img ? '' : ' nf-noimg') + '">' + img(x, 320, 180, [208, 320, 480], '(min-width:700px) 132px,104px') + '<div class="nf-txt">' + kick(x) + head(x) + meta(x) + '</div></article></li>';
  }
  function featHtml(x) {
    return '<article class="nf-feat">' + img(x, 640, 360, [480, 640, 960], '(min-width:1000px) 30vw,(min-width:700px) 48vw,100vw') + kick(x) + head(x) + (x.desc ? '<p class="nf-dek">' + esc(clip(x.desc, 170)) + '</p>' : '') + meta(x) + '</article>';
  }
  function topHtml(items) { return '<aside class="nf-rail" aria-labelledby="nf-top-h"><h2 class="nf-sh" id="nf-top-h">Top Stories</h2><ul>' + items.map(row).join('') + '</ul></aside>'; }
  function secLinks(s) {
    if (s.id === 'columns') return COLUMNISTS.map(function (c) { return '<a href="/gatorbait-media-blogs/categories/' + c[1] + '">' + esc(c[0]) + '</a>'; }).join(' ');
    return '<a href="' + (s.slug ? '/gatorbait-media-blogs/categories/' + s.slug : '/gatorbait-media-blogs') + '">More in ' + esc(s.id === 'more' ? 'Gators News' : s.s) + ' <span aria-hidden="true">\u2192</span></a>';
  }
  function secHtml(s, items) {
    var f = items[0], rest = items.slice(1);
    return '<section class="nf-sec' + (s.wide ? ' nf-wide' : '') + '" id="nf-' + s.id + '" aria-labelledby="nf-' + s.id + '-h"><h2 class="nf-sh" id="nf-' + s.id + '-h">' + esc(s.h) + secLinks(s) + '</h2><div class="nf-body">' + featHtml(f) + (rest.length ? '<ul class="nf-list">' + rest.map(row).join('') + '</ul>' : '') + '</div></section>';
  }
  function toolsHtml() {
    return '<nav class="nf-tools" aria-labelledby="nf-tools-h"><h2 class="nf-sh" id="nf-tools-h">Gators Tools</h2><ul>' + TOOLS.map(function (t) { return '<li><a href="' + t[1] + '">' + esc(t[0]) + '</a></li>'; }).join('') + '</ul></nav>';
  }

  var L = null; // layout: { lead, top, secs: {id: [items]} }
  function layout(items) {
    var used = {}, take = function (x) { used[x.key] = 1; return x; };
    items = items.filter(function (x) { return !/\bMEMBER49\b|all access for \$49|gift guide/i.test(x.title); });
    var lead = items.filter(isIssue)[0] || items.filter(function (x) { return hasCat(x, /^gatorbait news$/i); })[0] || items[0];
    if (!lead) return null;
    take(lead);
    var top = items.filter(function (x) { return !used[x.key]; }).slice(0, 4).map(take);
    var secs = {}; SEC.forEach(function (s) { secs[s.id] = []; });
    items.forEach(function (x) { if (used[x.key]) return; var s = secOf(x); if (secs[s].length < SEC.filter(function (z) { return z.id === s; })[0].n) { secs[s].push(x); used[x.key] = 1; } });
    return { lead: lead, top: top, secs: secs, used: used };
  }
  function ld(items) {
    var url = SITE + PAGE, list = [L.lead].concat(L.top);
    SEC.forEach(function (s) { list = list.concat(L.secs[s.id]); });
    var seen = {}; list = list.filter(function (x) { if (seen[x.key]) return false; seen[x.key] = 1; return true; });
    var g = [
      { '@type': 'CollectionPage', '@id': url + '#page', url: url, name: 'GatorBait News', headline: 'GatorBait News', inLanguage: 'en-US', isPartOf: { '@id': SITE + '/#organization' }, publisher: { '@id': SITE + '/#organization' }, mainEntity: { '@id': url + '#list' }, breadcrumb: { '@id': url + '#crumbs' }, about: ['Florida Gators', 'Gator football', 'Gator basketball', 'Gators recruiting', 'transfer portal'] },
      { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'GatorBait Media', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Gators News', item: SITE + '/gatorbait-media-blogs' }, { '@type': 'ListItem', position: 3, name: 'GatorBait News', item: url }] },
      { '@type': 'ItemList', '@id': url + '#list', name: 'GatorBait News top stories', itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: list.length, itemListElement: list.map(function (x, i) {
        var a = { '@type': 'NewsArticle', '@id': SITE + x.url, headline: x.title, url: SITE + x.url, datePublished: x.exact ? new Date(x.ts).toISOString() : iso(x) };
        if (x.img) a.image = [size(x.img, 1200)];
        if (x.by) a.author = { '@type': 'Person', name: x.by };
        return { '@type': 'ListItem', position: i + 1, url: SITE + x.url, name: x.title, item: a };
      }) }
    ];
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
  }
  function bodyHtml(items) {
    var now = Date.now(), p = et(now), newest = items.length ? items[0].ts : now;
    var live = SEC.filter(function (s) { return L.secs[s.id].length; });
    var nav = '<nav class="nf-nav" aria-label="GatorBait News sections">' + live.map(function (s) { return '<a href="#nf-' + s.id + '">' + esc(s.s) + '</a>'; }).join('') + '<a href="#nf-tools-h">Tools</a></nav>';
    return '<div class="nf-in"><div class="nf-dl"><span><b>' + DOW[p.w] + ', ' + apDay(p, 1) + '</b></span><span>Latest story ' + esc(stamp(newest)) + '</span></div>' +
      '<header class="nf-mast"><h1>GatorBait News</h1><p class="nf-tag">Florida Gators football, basketball, recruiting, the transfer portal and The Buddy Martin Show, by section.</p></header>' + nav +
      '<div class="nf-front">' + leadHtml(L.lead) + topHtml(L.top) + '</div>' +
      '<div class="nf-secs">' + live.map(function (s) { return secHtml(s, L.secs[s.id]); }).join('') + '</div>' + toolsHtml() +
      '<p class="nf-by">GatorBait Media, independent Florida Gators coverage since 1979. Stories marked All Access show a free preview here; members read the rest.</p></div>';
  }

  function feedRoot() { return D.querySelector('[data-hook=feed-page-root]'); }
  function fail(why) {
    try { console.warn('[GatorBait] news front fell back to the list:', why); } catch (e) {}
    W.__GBM_NF_FAIL__ = 1;
    if (root && root.parentNode) root.parentNode.removeChild(root);
    var j = D.getElementById('gbm-nf-ld'); if (j && j.parentNode) j.parentNode.removeChild(j);
    var fr = feedRoot(); if (fr) { fr.removeAttribute('inert'); fr.removeAttribute('aria-hidden'); }
    H.classList.remove('gbm-np-pre', 'gbm-np-on');
    if (typeof W.__GBM_NF_FALL__ === 'function') { var f = W.__GBM_NF_FALL__; W.__GBM_NF_FALL__ = null; f(); }
  }
  // One h1 per page: the masthead above. The native Wix title (clipped, inert) and the header logo become plain divs on this route.
  function oneH1() {
    var hs = D.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i]; if (root && root.contains(h)) continue;
      var d = D.createElement('div'); d.className = h.className; d.setAttribute('style', h.getAttribute('style') || '');
      while (h.firstChild) d.appendChild(h.firstChild);
      h.parentNode.replaceChild(d, h);
    }
  }
  function setVw() { var w = H.clientWidth; if (w > 300) H.style.setProperty('--np-vw', w + 'px'); }
  function fonts() {
    if (!D.fonts || !D.fonts.load) return Promise.resolve();
    var f = ['800 24px "Barlow Condensed"', '700 24px "Barlow Condensed"', '400 16px Barlow', '700 14px Barlow'].map(function (s) { return D.fonts.load(s).catch(function () {}); });
    return Promise.race([Promise.all(f), new Promise(function (r) { setTimeout(r, 900); })]);
  }
  function waitRoot(cb) { var t0 = Date.now(); (function tick() { var fr = feedRoot(); if (fr || Date.now() - t0 > 2500) return cb(fr); setTimeout(tick, 60); })(); }
  function preloadLead(x) {
    if (!x || !x.img) return;
    var l = D.createElement('link'); l.rel = 'preload'; l.as = 'image'; l.setAttribute('imagesrcset', srcset(x.img, [640, 960, 1200, 1600])); l.setAttribute('imagesizes', '(min-width:1000px) 62vw,100vw'); l.setAttribute('fetchpriority', 'high');
    (D.head || H).appendChild(l);
  }
  function getRss() {
    var p = W.__GBM_NP_RSS__ || fetch('/blog-feed.xml?gbmnf=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); });
    return Promise.resolve(p).then(function (x) { return typeof x === 'string' ? x : x.text(); });
  }
  function fetchCat(slug) {
    return fetch('/gatorbait-media-blogs/categories/' + slug + '?gbmnf=' + Date.now(), { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      if (!r.body || !r.body.getReader || !W.TextDecoder) return r.text();
      var rd = r.body.getReader(), dec = new TextDecoder(), buf = '';
      return (function pump() { return rd.read().then(function (c) {
        if (c.done) return buf;
        buf += dec.decode(c.value, { stream: true });
        var m = RE_ROOT.exec(buf);
        if ((m && RE_PAG.test(buf.slice(m.index))) || buf.length > 3300000) { try { rd.cancel(); } catch (e) {} return buf; }
        return pump();
      }); })();
    }).then(nativeFromHtml);
  }
  // Thin sections get filled from their own category page, one at a time, after first paint, on a good connection only.
  function topUp(all) {
    var c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;
    var todo = SEC.filter(function (s) { return s.slug && s.id !== 'columns' && L.secs[s.id].length > 0 && L.secs[s.id].length < 3; }).slice(0, 3);
    (function next() {
      var s = todo.shift(); if (!s || !root) return;
      fetchCat(s.slug).then(function (got) {
        got = got.filter(function (x) { return x.ts && !L.used[x.key] && secOf(x) === s.id; }).sort(function (a, b) { return b.ts - a.ts; });
        var cur = L.secs[s.id], add = got.slice(0, Math.max(0, 4 - cur.length));
        if (add.length) {
          add.forEach(function (x) { L.used[x.key] = 1; cur.push(x); });
          var el = D.getElementById('nf-' + s.id);
          if (el) { var ul = el.querySelector('.nf-list'); if (!ul) { ul = D.createElement('ul'); ul.className = 'nf-list'; el.querySelector('.nf-body').appendChild(ul); } ul.insertAdjacentHTML('beforeend', add.map(row).join('')); }
          var j = D.getElementById('gbm-nf-ld'); if (j) j.textContent = ld(all);
        }
      }).catch(function () {}).then(function () { setTimeout(next, 600); });
    })();
  }
  function place() {
    var fr = feedRoot(); if (!fr || !fr.parentNode || !root) return false;
    if (root.parentNode !== fr.parentNode || root.nextSibling !== fr) fr.parentNode.insertBefore(root, fr);
    if (!fr.hasAttribute('inert')) { fr.setAttribute('inert', ''); fr.setAttribute('aria-hidden', 'true'); }
    return true;
  }
  // Wix re-renders the page container while it hydrates and can drop a node added by script: put the front page back for 14 s.
  function keep() {
    if (!W.MutationObserver || !D.body) return;
    var t0 = Date.now(), mo = new MutationObserver(function () {
      if (Date.now() - t0 > 14000) return mo.disconnect();
      if (root && !W.__GBM_NF_FAIL__) { if (!root.isConnected || root.nextSibling !== feedRoot()) place(); oneH1(); }
    });
    mo.observe(D.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 14000);
  }
  function start() {
    var st = D.createElement('style'); st.id = 'gbm-nf-style'; st.textContent = CSS.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '');
    if (!D.getElementById('gbm-nf-style')) (D.head || H).appendChild(st);
    var rss = getRss().then(parseRss).catch(function () { return []; });
    rss.then(function (a) { if (a[0]) preloadLead(a.filter(isIssue)[0] || a[0]); });
    Promise.all([fonts(), new Promise(waitRoot), rss]).then(function (res) {
      if (W.__GBM_NF_FAIL__) return;
      var fr = res[1], feed = res[2], items = feed.slice();
      if (!fr) throw new Error('no native list');
      var have = {}; feed.forEach(function (x) { have[x.key] = 1; });
      var byKey = {}; feed.forEach(function (x) { byKey[x.key] = x; });
      // The native list on this page is the GatorBait News category itself: mark its stories so the lead is the newest issue.
      nativeItems(fr).forEach(function (n) { var x = byKey[n.key]; if (x) { if (!hasCat(x, /^gatorbait news$/i)) x.cats.push('GatorBait News'); } else if (n.ts) { n.cats = ['GatorBait News']; items.push(n); } });
      items.sort(function (a, b) { return b.ts - a.ts; });
      L = layout(items);
      if (!L) throw new Error('no stories');
      setVw();
      root = D.createElement('section'); root.id = 'gbm-nf'; root.setAttribute('aria-label', 'GatorBait News front page');
      root.innerHTML = bodyHtml(items);
      place();
      var j = D.createElement('script'); j.type = 'application/ld+json'; j.id = 'gbm-nf-ld'; j.textContent = ld(items); (D.head || H).appendChild(j);
      H.classList.add('gbm-np-on'); H.classList.remove('gbm-np-pre'); oneH1(); keep();
      W.__GBM_NP_OK__ = 1; W.__GBM_NF_OK__ = 1; W.__GBM_NF_FALL__ = null;
      setTimeout(function () { topUp(items); }, 700);
    }).catch(function (e) { fail(e && e.message || e); });
  }
  W.addEventListener('resize', function () { if (root) setVw(); });
  try { start(); } catch (e) { fail(e && e.message || e); }
}

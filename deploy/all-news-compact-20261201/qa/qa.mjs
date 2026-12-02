#!/usr/bin/env node
// QA for the compact All News list. Read-only: never touches Wix. Everything runs against a local stand-in page fed by REAL public data:
//   fixtures/feed.xml            the live /blog-feed.xml (20 newest)
//   fixtures/page-N.fragment.html the native Wix feed list (12 stories each) from the live /gatorbait-media-blogs/page/N, unchanged markup
// The stand-in page carries the real loader (loader.html built with --local), the Wix data-hook structure and a hidden native h1, so the
// widget runs the same code path it runs on the live page. Time is frozen to the moment the fixtures were pulled (fixtures/meta.json).
// Usage: NODE_PATH=/opt/node-tools/node_modules node qa.mjs [--refresh] [--out <dir>] [--cache <dir>] [--baseline]
//   --refresh   re-pull the fixtures from the live site with curl (public pages only), then run
//   --baseline  also render the News Wire build that is live today (git be82af45 bundle) for a before/after count
import http from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '../../..');
const FX = join(here, 'fixtures');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const OUT = arg('out', '/tmp/np-compact-qa'), CACHE = arg('cache', '/tmp/np-compact-cache');
mkdirSync(OUT, { recursive: true }); mkdirSync(CACHE, { recursive: true }); mkdirSync(FX, { recursive: true });
const SITE = 'https://www.gatorbaitmedia.com';
const PAGES = [1, 2, 3, 4];

/* ---------- fixtures from the live public site ---------- */
function curl(url) { return execFileSync('curl', ['-sS', '-m', '90', '--compressed', '-A', 'Mozilla/5.0 (compatible; gbm-qa-fixture)', url], { maxBuffer: 64 * 1024 * 1024 }).toString('utf8'); }
function refresh() {
  const feed = curl(SITE + '/blog-feed.xml');
  if (!/<item>/.test(feed)) throw new Error('feed fixture has no items');
  writeFileSync(join(FX, 'feed.xml'), feed);
  let lastHref = '';
  for (const n of PAGES) {
    const html = curl(SITE + '/gatorbait-media-blogs' + (n > 1 ? '/page/' + n : ''));
    const m = /<div[^>]*data-hook="feed-page-root"/.exec(html); if (!m) throw new Error('page ' + n + ' has no feed root');
    const rest = html.slice(m.index), e = /<div[^>]*data-hook="(?:feed|category)-pagination-container"/.exec(rest);
    if (!e) throw new Error('page ' + n + ' has no pagination container');
    writeFileSync(join(FX, `page-${n}.fragment.html`), rest.slice(0, e.index));
    if (n === 1) { const l = /data-hook="pagination__last"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*data-hook="pagination__last"/.exec(html); lastHref = l ? (l[1] || l[2]) : ''; }
  }
  writeFileSync(join(FX, 'meta.json'), JSON.stringify({ pulledAt: new Date().toISOString(), site: SITE, pages: PAGES, last: lastHref }, null, 1));
  console.log('fixtures refreshed', new Date().toISOString());
}
if (arg('refresh') || !existsSync(join(FX, 'meta.json'))) refresh();
const meta = JSON.parse(readFileSync(join(FX, 'meta.json'), 'utf8'));
const NOW = Date.parse(meta.pulledAt);
const feedXml = readFileSync(join(FX, 'feed.xml'), 'utf8');
const frag = (n) => readFileSync(join(FX, `page-${Math.min(Math.max(n, 1), PAGES.length)}.fragment.html`), 'utf8');
const lastN = +((meta.last.match(/\/page\/(\d+)/) || [0, 407])[1]);

/* ---------- fonts (Barlow from jsDelivr, cached) ---------- */
const FONTS = [['barlow-condensed@5.3.0', 'barlow-condensed-latin-700-normal', 'Barlow Condensed', 700], ['barlow-condensed@5.3.0', 'barlow-condensed-latin-800-normal', 'Barlow Condensed', 800], ['barlow@5.3.0', 'barlow-latin-400-normal', 'Barlow', 400], ['barlow@5.3.0', 'barlow-latin-500-normal', 'Barlow', 500], ['barlow@5.3.0', 'barlow-latin-600-normal', 'Barlow', 600], ['barlow@5.3.0', 'barlow-latin-700-normal', 'Barlow', 700]];
for (const [pkg, f] of FONTS) { const p = join(CACHE, f + '.woff2'); if (!existsSync(p) || !statSync(p).size) execFileSync('curl', ['-sS', '-m', '30', '-o', p, `https://cdn.jsdelivr.net/npm/@fontsource/${pkg}/files/${f}.woff2`]); }
const fontCss = FONTS.map(([, f, fam, w]) => `@font-face{font-family:"${fam}";font-weight:${w};font-display:swap;src:url(/cache/${f}.woff2) format("woff2")}`).join('');

/* ---------- stand-in Wix page ---------- */
const PORT = 18766, ORIGIN = 'http://localhost:' + PORT;
let loaderFile = join(OUT, 'loader.local.html');
function standIn(url, loader) {
  const m = url.match(/^\/gatorbait-media-blogs(?:\/categories\/([^/]+))?(?:\/page\/(\d+))?\/?$/); if (!m) return null;
  const pg = +(m[2] || 1), base = '/gatorbait-media-blogs' + (m[1] ? '/categories/' + m[1] : '');
  const href = (n) => SITE + (n <= 1 ? base : base + '/page/' + n);
  const pag = `<div data-hook="feed-pagination-container"><nav>${pg > 1 ? `<a data-hook="pagination__previous" href="${href(pg - 1)}">Previous</a>` : ''}<a data-hook="pagination__next" href="${href(pg + 1)}">Next</a><a data-hook="pagination__last" href="${href(lastN)}">${lastN}</a></nav></div>`;
  // The native feed has its own h1 (inside the feed root, which the widget makes inert), exactly like the live page.
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Latest Florida Gators News &amp; Analysis | GatorBait Media</title><link rel="canonical" href="${SITE}${base}">
<style>${fontCss}body{margin:0;background:#fff;font-family:Barlow,Arial,sans-serif}.site-hdr{height:64px;background:#fff;border-bottom:1px solid #d9deea;color:#0b1f4d;display:flex;align-items:center;padding:0 16px;font:800 22px "Barlow Condensed";letter-spacing:.08em}.site-hdr b{color:#fa4616}.site-ftr{height:200px;background:#0b1f4d;color:#fff;padding:24px 16px;font:600 16px Barlow}</style>
${loader}</head><body><header class="site-hdr"><span><b>GATOR</b>BAIT</span>&nbsp;&middot; stand-in for the Wix header</header><div id="SITE_PAGES"><main><div data-hook="feed-page-root"><h1 class="font_0">Florida Gators Headlines</h1>${frag(pg).replace(/^<div[^>]*data-hook="feed-page-root"[^>]*>/, '')}${pag}</div></main></div><footer class="site-ftr">stand-in for the Wix footer</footer></body></html>`;
}
const MODE = {};
function serve() {
  const opts = MODE;
  const srv = http.createServer((req, res) => {
    const u = req.url.split('?')[0];
    const send = (t, b, code = 200) => { res.writeHead(code, { 'content-type': t, 'cache-control': 'no-store' }); res.end(b); };
    if (u === '/blog-feed.xml') return opts.feedFail ? send('text/plain', 'x', 503) : send('application/xml', feedXml);
    if (u === '/sports-live/all-news-compact-widget.js') return opts.widgetFail ? send('text/plain', 'nope', 404) : send('application/javascript', readFileSync(join(repo, 'sports-live/all-news-compact-widget.js')));
    if (u === '/baseline/news-paper-widget.js') return send('application/javascript', readFileSync(join(OUT, 'news-paper-widget.rev6.js')));
    if (u.startsWith('/cache/')) { const p = join(CACHE, u.slice(7)); return existsSync(p) ? send('font/woff2', readFileSync(p)) : send('text/plain', '', 404); }
    const h = standIn(u, opts.baseline ? readFileSync(join(OUT, 'loader.baseline.html'), 'utf8') : readFileSync(loaderFile, 'utf8'));
    if (h) return send('text/html; charset=utf-8', h);
    res.writeHead(404); res.end('nope');
  });
  return new Promise((r) => srv.listen(PORT, () => r(srv)));
}

/* ---------- build the loaders used for QA ---------- */
execFileSync('node', [join(repo, 'sports-live/build-all-news-compact.mjs'), '--local', ORIGIN + '/sports-live/all-news-compact-widget.js', '--out', loaderFile], { stdio: 'inherit' });
if (arg('baseline')) {
  // The News Wire bundle live today (loader rev 6 pins commit be82af45). The embed HTML is kept in rollback/29d559b0.rev6.html.
  writeFileSync(join(OUT, 'news-paper-widget.rev6.js'), execFileSync('git', ['-C', repo, 'show', 'be82af45f8dbdb60dc2e9dfe3a8e6394f6c9b804:sports-live/news-paper-widget.js'], { maxBuffer: 16 * 1024 * 1024 }));
  writeFileSync(join(OUT, 'loader.baseline.html'), readFileSync(join(here, '../rollback/29d559b0.rev6.html'), 'utf8').replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/[^']+news-paper-widget\.js/, ORIGIN + '/baseline/news-paper-widget.js'));
}

/* ---------- checks that run inside the page ---------- */
const probe = () => {
  const R = document.getElementById('gbm-np'), q = (s) => [...(R ? R.querySelectorAll(s) : [])];
  const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; } return 'rgb(255,255,255)'; };
  const ratio = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
  const worst = (sel) => { const els = q(sel); let w = 99; els.forEach((e) => { if (e.textContent.trim()) w = Math.min(w, ratio(e)); }); return els.length ? +w.toFixed(2) : null; };
  const visibleH1 = [...document.querySelectorAll('h1')].filter((h) => !h.closest('[inert],[aria-hidden=true]') && h.getBoundingClientRect().height > 0);
  const rows = q('article.np-row'), imgs = q('img.np-th'), fams = new Set();
  q('*').forEach((e) => { if (e.childNodes && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) fams.add(getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()); });
  const ld = []; document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => { try { ld.push(JSON.parse(s.textContent)); } catch (e) { ld.push({ error: String(e) }); } });
  const mine = ld.find((g) => g['@graph'] && g['@graph'].some((n) => n['@type'] === 'CollectionPage'));
  const il = mine && mine['@graph'].find((n) => n['@type'] === 'CollectionPage').mainEntity;
  const anchors = rows.map((r) => r.querySelector('.np-hl a')).filter(Boolean);
  const ids = [...(R ? R.querySelectorAll('[id]') : [])].map((e) => e.id).concat(R ? [R.id] : []), dupIds = ids.filter((x, i) => ids.indexOf(x) !== i);
  const times = q('time'), badTimes = times.filter((t) => isNaN(Date.parse(t.getAttribute('datetime') || ''))).length;
  const rect = (e) => e.getBoundingClientRect();
  const heights = rows.map((r) => rect(r).height);
  const nav = q('.np-nav a'), foot = q('.np-older,.np-pg a');
  return {
    vw: innerWidth, docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, docH: document.documentElement.scrollHeight,
    h1Visible: visibleH1.length, h1Text: visibleH1.map((h) => h.textContent.trim()), h2: q('h2').length, rows: rows.length,
    postLinks: anchors.filter((a) => /\/post\//.test(a.getAttribute('href'))).length, allLinks: q('a[href]').length, emptyHref: q('a').filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#').length,
    imgs: imgs.length, imgNoDims: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length, imgNoAltAttr: imgs.filter((i) => !i.hasAttribute('alt')).length, imgEmptyAlt: imgs.filter((i) => i.getAttribute('alt') === '').length,
    imgLazy: imgs.filter((i) => i.loading === 'lazy').length, imgEager: imgs.filter((i) => i.loading !== 'lazy').length, eagerBelowFold: imgs.filter((i) => i.loading !== 'lazy' && rect(i).top > innerHeight * 1.5).length,
    excerpts: q('.np-ex').length, times: times.length, badTimes, dupIds: [...new Set(dupIds)],
    ldItems: il ? il.itemListElement.length : 0, ldNumberOf: il ? il.numberOfItems : 0, ldUrlsMatch: il ? JSON.stringify(il.itemListElement.map((x) => x.url)) === JSON.stringify(anchors.map((a) => a.href)) : false, ldPositionsOk: il ? il.itemListElement.every((x, i) => x.position === i + 1) : false, ldCount: ld.length, ldErrors: ld.filter((g) => g.error).length,
    fonts: [...fams], fontCheck: ['16px Barlow', '800 20px "Barlow Condensed"'].map((f) => document.fonts.check(f)),
    contrast: { kicker: worst('.np-k a,.np-k span:not(.np-new)'), headline: worst('.np-hl a'), excerpt: worst('.np-ex'), meta: worst('.np-meta'), nav: worst('.np-nav a:not([aria-current])'), navCurrent: worst('.np-nav a[aria-current]'), older: worst('.np-older'), sub: worst('.np-sub'), status: worst('.np-status') },
    tap: { navMinH: nav.length ? Math.min(...nav.map((a) => rect(a).height)) : null, footMinH: foot.length ? Math.min(...foot.map((a) => rect(a).height)) : null, rowMinH: heights.length ? Math.min(...heights) : null },
    row: { avg: heights.length ? +(heights.reduce((a, b) => a + b, 0) / heights.length).toFixed(1) : 0, min: heights.length ? Math.min(...heights) : 0, max: heights.length ? Math.max(...heights) : 0 },
    thumb: imgs[0] ? [Math.round(rect(imgs[0]).width), Math.round(rect(imgs[0]).height)] : null,
    textBesideThumb: rows[0] && imgs[0] ? (() => { const a = rows[0].querySelector('.np-hl a'), t = a.getClientRects()[0], i = rect(imgs[0]); return t.left >= i.right - 1 && t.top < i.bottom; })() : false,
    visibleStoriesFirstScreen: rows.filter((r) => rect(r).bottom <= innerHeight && rect(r).top >= 0).length,
    storiesInTwoScreens: rows.filter((r) => rect(r).top < innerHeight * 2).length,
    olderHref: (q('.np-older')[0] || {}).href || null, pgLinks: q('.np-pg a').map((a) => a.getAttribute('href')),
    rootTop: R ? Math.round(rect(R).top + scrollY) : null, nativeInert: !!document.querySelector('[data-hook=feed-page-root][inert]')
  };
};

/* ---------- run ---------- */
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const results = [], fails = [];
const expect = (name, ok, detail) => { results.push({ name, ok: !!ok, detail }); if (!ok) fails.push(name + (detail !== undefined ? ' => ' + JSON.stringify(detail) : '')); };
async function open(browser, w, h, url, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 });
  const page = await ctx.newPage();
  await page.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {} });
  await page.clock.install({ time: NOW });
  const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await page.goto(ORIGIN + url, { waitUntil: 'domcontentloaded' });
  return { ctx, page, errs };
}
async function settle(page, ms = 9000) {
  await page.clock.runFor(100);
  for (let i = 0; i < 80; i++) { await page.clock.runFor(250); const s = await page.evaluate(() => ({ on: document.documentElement.classList.contains('gbm-np-on'), loading: /loading more/.test((document.getElementById('np-status') || {}).textContent || ''), n: document.querySelectorAll('#gbm-np article.np-row').length })); if (s.on && s.n && !s.loading) return s; await page.waitForTimeout(100); }
  return null;
}
async function scrollAll(page) { const h = await page.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); } await page.waitForTimeout(500); await page.evaluate(() => scrollTo(0, 0)); }

const srv = await serve();
const browser = await chromium.launch();
const WIDTHS = [[320, 700], [390, 844], [430, 932], [1366, 900]];
const summary = {};
try {
  for (const [w, h] of WIDTHS) {
    const { ctx, page, errs } = await open(browser, w, h, '/gatorbait-media-blogs');
    const ready = await settle(page);
    expect(`${w}: widget mounted and extension finished`, ready, ready);
    await scrollAll(page);
    await page.waitForFunction(() => [...document.querySelectorAll('#gbm-np img.np-th')].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
    await page.screenshot({ path: join(OUT, `compact-${w}-top.png`) });
    const p = await page.evaluate(probe);
    const imgState = await page.evaluate(() => [...document.querySelectorAll('#gbm-np img.np-th')].map((i) => ({ ok: i.complete && i.naturalWidth > 0, lazy: i.loading === 'lazy' })));
    const cls = await page.evaluate(() => window.__cls);
    await page.screenshot({ path: join(OUT, `compact-${w}-full.png`), fullPage: true });
    summary[w] = { ...p, cls: +cls.toFixed(4), imgLoaded: imgState.filter((i) => i.ok).length, imgBroken: imgState.filter((i) => !i.ok).length, errs };
    expect(`${w}: no horizontal overflow`, p.docW <= p.vw && p.bodyW <= p.vw, [p.docW, p.bodyW, p.vw]);
    expect(`${w}: exactly one visible h1`, p.h1Visible === 1, p.h1Text);
    expect(`${w}: 30-50 stories`, p.rows >= 30 && p.rows <= 50, p.rows);
    expect(`${w}: every story has one h2 and one /post/ link`, p.h2 === p.rows && p.postLinks === p.rows, [p.h2, p.rows, p.postLinks]);
    expect(`${w}: no empty or # links`, p.emptyHref === 0, p.emptyHref);
    expect(`${w}: all thumbnails have width, height and an alt attribute`, p.imgNoDims === 0 && p.imgNoAltAttr === 0, [p.imgNoDims, p.imgNoAltAttr]);
    expect(`${w}: thumbnails below the fold are lazy (first 4 eager)`, p.imgEager <= 4 && p.imgLazy === p.imgs - p.imgEager && p.eagerBelowFold === 0, [p.imgEager, p.imgLazy]);
    expect(`${w}: every thumbnail loaded`, summary[w].imgBroken === 0, summary[w].imgBroken);
    expect(`${w}: thumbnail is 120-160 px wide, text wraps beside it`, p.thumb && p.thumb[0] >= 120 && p.thumb[0] <= 160 && p.textBesideThumb, [p.thumb, p.textBesideThumb]);
    expect(`${w}: ItemList JSON-LD matches the visible stories in order`, p.ldItems === p.rows && p.ldNumberOf === p.rows && p.ldUrlsMatch && p.ldPositionsOk && p.ldErrors === 0, [p.ldItems, p.rows, p.ldUrlsMatch]);
    expect(`${w}: time elements carry valid datetime`, p.times > 0 && p.badTimes === 0, [p.times, p.badTimes]);
    expect(`${w}: no duplicate ids`, p.dupIds.length === 0, p.dupIds);
    expect(`${w}: Barlow only`, p.fonts.every((f) => /^Barlow( Condensed)?$/.test(f)) && p.fontCheck.every(Boolean), [p.fonts, p.fontCheck]);
    expect(`${w}: text contrast AA (4.5:1)`, Object.entries(p.contrast).every(([k, v]) => v === null || v >= (k === 'navCurrent' ? 4.5 : 4.5)), p.contrast);
    expect(`${w}: tap targets (44 px on touch widths, 36 px with a mouse)`, p.tap.navMinH >= (w < 1024 ? 44 : 36) && p.tap.footMinH >= 44 && p.tap.rowMinH >= 44, p.tap);
    expect(`${w}: Older stories is a real link to the next native page`, /\/gatorbait-media-blogs\/page\/\d+$/.test(p.olderHref || ''), p.olderHref);
    expect(`${w}: layout shift under 0.1`, cls < 0.1, cls);
    expect(`${w}: native list kept inert for fallback`, p.nativeInert, p.nativeInert);
    expect(`${w}: no page errors`, errs.length === 0, errs);
    await ctx.close();
  }

  // Route pages: page 3 (native list only), category route, fallbacks.
  { const { ctx, page, errs } = await open(browser, 390, 844, '/gatorbait-media-blogs/page/3'); const r = await settle(page); const p = await page.evaluate(probe);
    expect('page/3: renders the native 12 with Newer/Older real links, one h1', r && p.rows >= 10 && p.rows <= 12 && p.h1Visible === 1 && p.pgLinks.length >= 3 && /page\/4$/.test(p.olderHref || '') && p.docW <= p.vw, { rows: p.rows, older: p.olderHref, pg: p.pgLinks, h1: p.h1Text });
    summary.page3 = { rows: p.rows, older: p.olderHref, pg: p.pgLinks }; await page.screenshot({ path: join(OUT, 'compact-390-page3-top.png') }); await ctx.close(); }
  { const { ctx, page } = await open(browser, 390, 844, '/gatorbait-media-blogs/categories/gator-football'); const r = await settle(page); const p = await page.evaluate(probe);
    expect('category route: h1 is the section name, chip is current, no overflow', r && p.h1Text[0] === 'Football' && p.docW <= p.vw, { h1: p.h1Text }); await ctx.close(); }
  for (const [label, opt] of [['widget script 404', { widgetFail: 1 }], ['feed 503', { feedFail: 1 }]]) {
    Object.keys(MODE).forEach((k) => delete MODE[k]); Object.assign(MODE, opt);
    const { ctx, page } = await open(browser, 390, 844, '/gatorbait-media-blogs');
    await page.waitForTimeout(500); await page.clock.runFor(6500); await page.waitForTimeout(600);
    const st = await page.evaluate(() => ({ pre: document.documentElement.classList.contains('gbm-np-pre'), on: document.documentElement.classList.contains('gbm-np-on'), root: !!document.getElementById('gbm-np'), inert: !!document.querySelector('[data-hook=feed-page-root][inert]'), items: document.querySelectorAll('[data-hook=post-list-item]').length }));
    expect(`fallback (${label}): native list is back, no hold class, no widget`, !st.pre && !st.on && !st.root && !st.inert && st.items >= 10, st);
    await page.screenshot({ path: join(OUT, `fallback-${label.replace(/\W+/g, '-')}.png`) }); await ctx.close();
  }
  Object.keys(MODE).forEach((k) => delete MODE[k]);

  if (arg('baseline')) {
    MODE.baseline = 1;
    for (const [w, h] of [[390, 844], [1366, 900]]) {
      const { ctx, page } = await open(browser, w, h, '/gatorbait-media-blogs');
      await page.waitForFunction(() => document.documentElement.classList.contains('gbm-np-on') || window.__GBM_NP_FAIL__, null, { timeout: 15000 }).catch(() => {});
      for (let i = 0; i < 20; i++) { await page.clock.runFor(300); await page.waitForTimeout(80); }
      const b = await page.evaluate(() => { const R = document.getElementById('gbm-np'); const cards = [...R.querySelectorAll('a[href*="/post/"]')]; const uniq = new Set(cards.map((a) => a.getAttribute('href'))); const vis = (n) => [...uniq].filter((h) => { const a = R.querySelector('a[href="' + h + '"]'); const r = a.getBoundingClientRect(); return r.top < innerHeight * n && r.bottom > 0; }).length; return { docH: document.documentElement.scrollHeight, stories: uniq.size, firstScreen: vis(1), twoScreens: vis(2), h1: document.querySelectorAll('#gbm-np h1').length, h2: R.querySelectorAll('h2').length, ld: document.querySelectorAll('script[type="application/ld+json"]').length, imgW: [...R.querySelectorAll('img')].slice(0, 6).map((i) => Math.round(i.getBoundingClientRect().width)) }; });
      summary['baseline' + w] = b;
      await page.screenshot({ path: join(OUT, `baseline-${w}-top.png`) }); await page.screenshot({ path: join(OUT, `baseline-${w}-full.png`), fullPage: true }); await ctx.close();
    }
  }
} finally { await browser.close(); try { srv.closeAllConnections(); srv.close(); } catch (e) {} }

writeFileSync(join(OUT, 'results.json'), JSON.stringify({ fixturesPulledAt: meta.pulledAt, summary, results }, null, 1));
const slim = (s) => ({ rows: s.rows, vw: s.vw, docH: s.docH, avgRow: s.row && s.row.avg, thumb: s.thumb, firstScreen: s.visibleStoriesFirstScreen, twoScreens: s.storiesInTwoScreens, links: s.allLinks, postLinks: s.postLinks, imgs: s.imgs, lazy: s.imgLazy, excerpts: s.excerpts, ldItems: s.ldItems, cls: s.cls, older: s.olderHref, contrast: s.contrast });
for (const w of Object.keys(summary)) if (/^\d+$/.test(w)) console.log(w, JSON.stringify(slim(summary[w])));
for (const k of Object.keys(summary)) if (/^baseline/.test(k)) console.log(k, JSON.stringify(summary[k]));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} checks passed`);
if (fails.length) { console.log('FAILED:\n - ' + fails.join('\n - ')); process.exit(1); }

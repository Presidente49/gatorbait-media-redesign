#!/usr/bin/env node
// QA for the National Signing Day Magazine (edition "signing"). Loads sports-live/magazine-signing-frame.html at https://qa.local/magazine, serves the local bundle in place of
// the CDN pin and recruiting/recruits.json in place of the GitHub Pages feed (held back until the first paint has been measured), and lets Wix photos and Google Fonts go to
// the real network. At 320, 390, 430, 1366 and 1920 px it checks: no horizontal overflow, one h1, every image loads, Barlow and Barlow Condensed only, each article URL once,
// no navy-black panel (#060b1c, #0d1222 or any fill darker than CIE L* 8), the owner's background image present and loaded, WCAG AA contrast on the lists, snapshot, contents,
// story and departments text, no empty band taller than 80 px, card photos exact 16:9 fills, the count equals the number of Signed rows, and the page is exactly as tall after the live
// data arrives as before it when the data is the same. Every story card must be a real photo (no type plate, no flat card) and the very photo, alt text and credit the live post carries
// (covers.json, read from Wix Blog), cropped on the focal point the issue names; no stale count or ESPN wording may appear. At 390 and 1366 it then feeds changed data (one signing
// more, or, once all 27 have signed, one fewer), older data and a failed request, and checks that nothing above the lists moves; the ESPN note must give way to a feed reading that is
// as new as it is. It also writes the stories (lead and all seven cards) at 390 and 1366 as JPEGs. With --game-center FILE it loads the built Duke Game Center with its clock inside the game window and checks #gbgc does not appear, with a control run
// on the Duke edition showing the same script does mount there.
// Usage: node deploy/signing-day-magazine-20261202/qa.mjs [outdir] [--game-center deploy/gameday-20261201-basketball/game-center.built.js]
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const args = process.argv.slice(2), gcAt = args.indexOf('--game-center'), gcFile = gcAt >= 0 ? args[gcAt + 1] : '';
const out = args.find((a, i) => !a.startsWith('--') && (gcAt < 0 || i !== gcAt + 1)) || '/tmp/signing-qa'; mkdirSync(out, { recursive: true });
const read = (p) => readFileSync(p, 'utf8');
const bundle = read('sports-live/magazine-signing.js'), frame = read('sports-live/magazine-signing-frame.html'), issue = JSON.parse(read('sports-live/magazine-issue-signing.json'));
const feed = JSON.parse(read('recruiting/recruits.json'));
const covers = JSON.parse(read('deploy/signing-day-magazine-20261202/covers.json'));
const gc = gcFile ? read(gcFile) : '';
const YEAR = issue.feed.year, FEED_HOST = 'presidente49.github.io', BG_ID = 'd3cfa5_df82139702ce4150b59790b0f4489030';
const classRows = (d) => d.recruits.filter((r) => r.classYear === YEAR && (r.status === 'Signed' || r.status === 'Committed'));
const signedOf = (d) => classRows(d).filter((r) => r.status === 'Signed').length;
const EXPECT = { signed: signedOf(feed), total: classRows(feed).length };
if (JSON.stringify(classRows(issue.data).map((r) => [r.name, r.status])) !== JSON.stringify(classRows(feed).map((r) => [r.name, r.status]))) { console.error('The built-in list is not recruits.json: run build_issue.py and rebuild first.'); process.exit(1); }
// One change on the feed, same date, so the page must accept it. While anyone is still committed, the best-rated one signs (+1). Once all 27 have signed (Dec. 2, 4:20 p.m. ET) no
// committed row is left, so the same test runs the other way: the lowest-rated signed player is committed again (-1). Either way one row moves from one list to the other.
const rating = (r) => ((r.ratings || []).find((x) => x.service === '247Sports') || {}).rating || 0;
const DELTA = classRows(feed).some((r) => r.status === 'Committed') ? 1 : -1;
const plusOne = JSON.parse(JSON.stringify(feed));
const mover = DELTA > 0 ? classRows(plusOne).find((r) => r.status === 'Committed') : classRows(plusOne).filter((r) => r.status === 'Signed').sort((a, b) => rating(a) - rating(b))[0];
if (DELTA > 0) { mover.status = 'Signed'; mover.signedDate = feed.meta.asOf; } else { mover.status = 'Committed'; delete mover.signedDate; }
const older = JSON.parse(JSON.stringify(plusOne)); older.meta.asOf = '2026-12-01';
// The same class with an ESPN reading as new as the ESPN note (a tie) and with a newer one: the file must win over the note.
const espnAs = (rank, readDate) => { const d = JSON.parse(JSON.stringify(feed)); const e = d.meta.classRanks.find((x) => x.service === 'ESPN'); e.rank = rank; e.readDate = readDate; delete e.secondhand; return d; };
const NOW_GAME = Date.UTC(2026, 11, 1, 23, 0); // 6 p.m. ET Dec. 1: inside the Game Center's window (5 p.m. ET to 11 a.m. ET the next day)
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const browser = await chromium.launch();
const results = [], fails = [], consoleErrors = [];
const widths = [['320', 320, 800], ['390', 390, 844], ['430', 430, 932], ['1366', 1366, 900], ['1920', 1920, 1000]];

async function open(name, width, height, feedBody, { status = 200, withGc = false, duke = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, userAgent: UA, extraHTTPHeaders: { 'sec-ch-ua': '"Chromium";v="126", "Google Chrome";v="126", "Not-A.Brand";v="8"', 'sec-ch-ua-mobile': '?0', 'sec-ch-ua-platform': '"Windows"' } });
  const page = await ctx.newPage(); const feedCalls = [], bgBytes = {}; let release; const gate = new Promise((r) => { release = r; });
  page.on('response', async (r) => { if (r.url().includes(BG_ID)) { try { bgBytes[r.url().replace(/^.*\/fill\/([^/]+)\/.*$/, '$1')] = (await r.body()).length; } catch {} } });
  page.on('console', (m) => { if (m.type() === 'error' && !withGc && status === 200) consoleErrors.push(`${name}: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => { if (!withGc) consoleErrors.push(`${name}: pageerror ${String(e).slice(0, 200)}`); });
  await page.route('**/*', async (route) => {
    const u = route.request().url();
    if (u === 'https://qa.local/magazine') return route.fulfill({ contentType: 'text/html', body: duke ? read('sports-live/magazine-duke-frame.html') : frame });
    if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: duke ? read('sports-live/magazine-duke.js') : bundle });
    if (u.includes(FEED_HOST) && u.includes('/recruiting/recruits.json')) { feedCalls.push(u); await gate; return route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: status === 200 ? JSON.stringify(feedBody) : 'no' }); }
    return route.continue();
  });
  if (withGc) await page.addInitScript((t) => { window.__GBGC_NOW = t; }, NOW_GAME);
  await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
  await page.waitForSelector('#gbm-magazine-page.pg', { timeout: 10000 });
  await page.evaluate(async () => { const root = document.getElementById('gbm-magazine-page'); const imgs = [...root.querySelectorAll('img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 9000); }))); await document.fonts.ready; });
  await page.waitForTimeout(400);
  return { ctx, page, feedCalls, release, bgBytes };
}
// Sizes of the page and of every block above the two lists, and what the data-bound parts say.
const measure = (page) => page.evaluate(() => {
  const root = document.getElementById('gbm-magazine-page'), box = (s) => { const e = root.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round((r.top + scrollY) * 10) / 10, Math.round(r.height * 10) / 10, Math.round(r.width * 10) / 10]; };
  const txt = (s) => [...root.querySelectorAll(s)].map((e) => e.textContent.replace(/\s+/g, ' ').trim());
  return { pageH: Math.round(root.getBoundingClientRect().height * 10) / 10, docH: document.documentElement.scrollHeight,
    above: Object.fromEntries(['.pg-ticker', '.pg-mast', '#sd-cover', '.sd-ct', '.sd-count', '.sd-big', '.sd-meter', '.sd-cb', '#sd-signed .pg-sh'].map((s) => [s, box(s)])),
    lists: [box('#sd-signed'), box('#sd-pending')], below: Object.fromEntries(['#sd-snap', '#sd-stories', '#sd-next', '.pg-foot'].map((s) => [s, box(s)])),
    counts: txt('[data-sd="count"]'), n: txt('[data-sd="n"]'), total: txt('[data-sd="total"]'), left: txt('[data-sd="left"]'), meterOn: root.querySelectorAll('.sd-meter .sd-on').length, meterAll: root.querySelectorAll('.sd-meter i').length,
    signedRows: txt('#sd-signed .sd-tb .sd-nm'), pendingRows: txt('#sd-pending .sd-tb .sd-nm'), groups: txt('[data-sd="groups"] li'), ranks: txt('[data-sd="ranks"] li'), live: root.getAttribute('data-sd-live'), key: root.querySelector('.sd').getAttribute('data-sd-key') };
});
const audit = (page) => page.evaluate(() => {
  const root = document.getElementById('gbm-magazine-page'), doc = document.documentElement, vw = doc.clientWidth;
  const scrolls = (el) => { for (let p = el.parentElement; p && p !== root; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const hid = (e) => { const h = e.closest('.sd-th'); return !!h && getComputedStyle(h).position === 'absolute'; }; // the column heads are for screen readers only on a phone
  const all = [...root.querySelectorAll('*')].filter((e) => !hid(e));
  const over = all.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !scrolls(e) && !e.closest('.sd-year') && !e.classList.contains('sd-year') && getComputedStyle(e).position !== 'fixed'; }).slice(0, 6).map((e) => e.className || e.tagName);
  const imgs = [...root.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0, alt: i.alt }));
  const fam = new Map();
  all.forEach((e) => { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fam.set(f, (fam.get(f) || 0) + 1); });
  // Navy-black: the old panels (#060b1c, #0d1222) at any opacity, or any fill at least half opaque darker than CIE L* 8. The owner's ground (#061e4d, L* about 12) is not.
  const lab = (r, g, b) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; const Y = 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); return Y > 0.008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y; };
  const OLD = ['6,11,28', '13,18,34'];
  const isDark = (r, g, b, a) => a > 0.05 && (OLD.includes([r, g, b].join(',')) || (a >= 0.5 && lab(r, g, b) < 8));
  const cols = (s) => [...String(s).matchAll(/rgba?\(([^)]+)\)/g)].map((m) => m[1].split(/[, /]+/).map(Number)).map((c) => [c[0], c[1], c[2], c.length > 3 && !Number.isNaN(c[3]) ? c[3] : 1]);
  const dark = [];
  all.concat([root]).forEach((e) => { const s = getComputedStyle(e); for (const pseudo of [null, '::before', '::after']) { const ps = pseudo ? getComputedStyle(e, pseudo) : s; if (pseudo && ps.content === 'none') continue; for (const c of cols(ps.backgroundColor).concat(cols(ps.backgroundImage))) if (isDark(...c)) dark.push((e.className || e.tagName) + (pseudo || '') + ' rgb(' + c.slice(0, 3).join(',') + ')'); } });
  // Contrast (WCAG AA) on the reading text: the effective background is the first opaque fill up the tree; text over an image or a part-transparent fill cannot be measured and fails.
  const lum = (r, g, b) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  // The backgrounds behind a text box: the first opaque fill up the tree, or every stop of an opaque gradient (worst case is measured). A fill clipped to the
  // text itself (the chrome and orange display type) is not behind it and is skipped. Text over a photo, the owner image or a part-transparent fill cannot be measured.
  const bgOf = (el) => { for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); if (/text/.test(s.backgroundClip || s.webkitBackgroundClip || '')) continue;
    if (/url\(/.test(s.backgroundImage)) return null; if (/gradient/.test(s.backgroundImage)) { const st = cols(s.backgroundImage); return st.length && st.every((c) => c[3] >= 0.99) ? st : null; }
    const c = cols(s.backgroundColor)[0]; if (c && c[3] >= 0.99) return [c]; if (c && c[3] > 0.05) return null; } return null; };
  const lowContrast = [];
  let measured = 0;
  root.querySelectorAll('.sd-t *, .sd-snap *, .sd-idx *, .sd-sheet .pg-card .dk-cb *, .sd-next *, .sd-sheet .pg-sh *, .sd-sheet .pg-src').forEach((e) => {
    if (hid(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const s = getComputedStyle(e); if (s.visibility === 'hidden' || e.getBoundingClientRect().width === 0) return;
    const fg = cols(s.color)[0], bg = bgOf(e), size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700, need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    if (!bg) { lowContrast.push((e.className || e.tagName) + ': no solid background behind the text'); return; }
    const a = fg[3], ratio = Math.min(...bg.map((b) => { const mix = [0, 1, 2].map((i) => fg[i] * a + b[i] * (1 - a)), L1 = lum(...mix), L2 = lum(...b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); })); measured++;
    if (ratio < need) lowContrast.push((e.className || e.tagName) + ' "' + e.textContent.trim().slice(0, 24) + '" ' + ratio.toFixed(2) + ' < ' + need);
  });
  const bgImg = getComputedStyle(root).backgroundImage, bgUrls = [...new Set([...bgImg.matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]))];
  // Empty bands: stretches of the page with no text, picture, plate or meter in them.
  const marks = all.filter((e) => e.tagName === 'IMG' || e.classList.contains('sd-meter') || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0).map((r) => [r.top + scrollY, r.bottom + scrollY]).sort((a, b) => a[0] - b[0]);
  const rr = root.getBoundingClientRect(); let edge = rr.top + scrollY; const gaps = [];
  for (const [t, b] of marks) { if (t - edge > 80) gaps.push([Math.round(edge), Math.round(t)]); if (b > edge) edge = b; }
  // Wide screens: the same, column by column inside each row of boxes (a short box beside a tall one).
  const uneven = [];
  [...root.querySelectorAll('.pg-cgrid,.sd-tiles,.sd-next ul,.sd-cover')].forEach((g) => { const kids = [...g.children].map((k) => k.getBoundingClientRect()); const rows = new Map(); kids.forEach((r) => { const k = Math.round(r.top); rows.set(k, (rows.get(k) || []).concat([r])); }); rows.forEach((rs) => { const hs = rs.map((r) => Math.round(r.height)); if (g.className.includes('sd-cover')) return; if (Math.max(...hs) - Math.min(...hs) > 2) uneven.push(g.className + ' ' + hs.join('/')); const right = Math.max(...rs.map((r) => r.right)), gr = g.getBoundingClientRect(); if (gr.right - right > 24) uneven.push(g.className + ' row leaves ' + Math.round(gr.right - right) + 'px empty'); }); });
  const hrefs = [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
  const cardBox = [...root.querySelectorAll('.pg-card .mz-frame')].map((f) => { const r = f.getBoundingClientRect(), i = f.querySelector('img'); if (!i) return { noImage: true, ratio: 0, fills: false, natRatio: 0, fit: '' }; const ir = i.getBoundingClientRect(); return { ratio: +(r.width / r.height).toFixed(3), fills: Math.abs(ir.width - r.width) < 1 && Math.abs(ir.height - r.height) < 1, natRatio: +(i.naturalWidth / i.naturalHeight).toFixed(3), fit: getComputedStyle(i).objectFit }; });
  const small = [...root.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 44 && getComputedStyle(e).display !== 'inline'; }).map((e) => (e.textContent || '').trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().height));
  const clipped = [...root.querySelectorAll('.sd-big b,.sd-big span,.sd-cover h1,.sd-tiles li,.sd-tr>*')].filter((e) => { if (hid(e)) return false; const p = e.closest('.sd-count,.sd-ct,.sd-tiles li,.sd-tr') || e.parentElement, r = e.getBoundingClientRect(), q = p.getBoundingClientRect(); return r.width > 0 && (r.left < q.left - 1 || r.right > q.right + 1 || e.scrollWidth > e.clientWidth + 1); }).slice(0, 6).map((e) => (e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 20));
  const textAll = root.textContent;
  const staleHits = textAll.match(/twenty[- ]five|25 of 27|had not appeared|reported by si|oct\. 16/gi) || [];
  const plates = root.querySelectorAll('.sd-plate, .sd-chip, .sd-ph, .sd-pt, .sd-pb').length;
  const cards = [...root.querySelectorAll('.pg-card')].map((c) => { const i = c.querySelector('.mz-frame img'); return { href: c.getAttribute('href'), src: i ? (i.currentSrc || i.src) : '', alt: i ? i.alt : '', credit: (c.querySelector('.pg-cr') || {}).textContent || '' }; });
  return { staleHits, plates, cards, scrollW: doc.scrollWidth, clientW: vw, over, h1: root.querySelectorAll('h1').length, h1Text: (root.querySelector('h1') || {}).textContent, imgsTotal: imgs.length, imgsBad: imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 120)), noAlt: imgs.filter((i) => !i.alt).length,
    fam: Object.fromEntries(fam), badFont: [...fam.keys()].filter((f) => !/^Barlow( Condensed)?$/.test(f)), dark: [...new Set(dark)].slice(0, 8), lowContrast: [...new Set(lowContrast)].slice(0, 8), measured, bgUrls, gaps, uneven, hrefs, cardBox, small, clipped,
    badAnchor: hrefs.filter((h) => h.startsWith('#') && h.length > 1 && !document.querySelector(h)), issue: root.getAttribute('data-issue'), title: document.title,
    marks: { pmCover: !!document.querySelector('#pm-cover'), pmCapb: !!document.querySelector('.pm-capb'), pmWrap: !!document.querySelector('.pm-wrap') }, gbgc: !!document.getElementById('gbgc'), gbgcBar: !!document.getElementById('gbgc-bar'),
    banned: /gator\s*country/i.test(textAll + root.innerHTML), stars: /[★☆⭐]|five-star|four-star|three-star/i.test(textAll), mast: { print: !!root.querySelector('.pg-mast .pg-print,[data-pg-print]'), edition: /national signing day/i.test((root.querySelector('.pg-mast') || {}).textContent || ''), arrow: getComputedStyle(root.querySelector('.pg-mast a'), '::before').content },
    editionCount: [...root.querySelectorAll('.pg-ticker, .pg-mast, #sd-cover')].map((e) => (e.innerText.match(/national signing day/gi) || []).length).reduce((x, y) => x + y, 0),
    wrapW: Math.round(root.querySelector('.pg-wrap').getBoundingClientRect().width), nativeHidden: getComputedStyle(document.getElementById('SITE_PAGES')).display === 'none' };
});
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const stories = [issue.lead, ...issue.cards.items, ...issue.more.items];
const posts = stories.map((c) => c.url);

// ---- 1. Every width, same data on the feed as in the bundle ----
for (const [name, width, height] of widths) {
  const s = await open(name, width, height, feed);
  const first = await measure(s.page);                       // first paint: the built-in list, the feed still unanswered
  s.release(); await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'), null, { timeout: 8000 });
  await s.page.waitForTimeout(300);
  const after = await measure(s.page), info = await audit(s.page), bgSeen = { ...s.bgBytes }; // background bytes as a reader loads them (a full-page screenshot can fetch other cuts)
  if (['320', '390', '1366', '1920'].includes(name)) { await s.page.evaluate(() => Promise.all([...document.images].map((i) => i.decode ? i.decode().catch(() => 0) : 0))); await s.page.screenshot({ path: `${out}/signing-${name}-top.png`, animations: 'disabled' }); await s.page.screenshot({ path: `${out}/signing-${name}-full.png`, fullPage: true, animations: 'disabled' }); }
  if (['390', '1366'].includes(name)) { // the stories: the lead and all seven cards, as a reader sees them
    const box = await s.page.evaluate(() => { const a = document.getElementById('sd-stories').getBoundingClientRect(), b = document.getElementById('sd-more2').getBoundingClientRect(); return { y: Math.round(a.top + scrollY), h: Math.round(b.bottom - a.top) }; });
    await s.page.screenshot({ path: `${out}/signing-${name}-stories.jpg`, type: 'jpeg', quality: 72, fullPage: true, clip: { x: 0, y: box.y, width, height: box.h }, animations: 'disabled' });
  }
  const t = name;
  if (first.live !== null) fails.push(`${t}: the feed answered before the first paint was measured`);
  if (after.live !== feed.meta.asOf) fails.push(`${t}: live data not applied (data-sd-live=${after.live})`);
  if (first.pageH !== after.pageH || first.docH !== after.docH) fails.push(`${t}: page height changed after the live fetch with the same data: ${first.pageH}/${first.docH} -> ${after.pageH}/${after.docH}`);
  if (!same(first.above, after.above) || !same(first.lists, after.lists) || !same(first.below, after.below)) fails.push(`${t}: a block moved after the live fetch with the same data`);
  if (first.key !== after.key) fails.push(`${t}: same data, different key`);
  if (s.feedCalls.length !== 1 || !/\?b=\d+$/.test(s.feedCalls[0])) fails.push(`${t}: expected one cache-busted feed request, saw ${JSON.stringify(s.feedCalls)}`);
  const want = `${EXPECT.signed} of ${EXPECT.total} signed`;
  if (after.signedRows.length !== EXPECT.signed || after.pendingRows.length !== EXPECT.total - EXPECT.signed) fails.push(`${t}: rows ${after.signedRows.length}/${after.pendingRows.length}, want ${EXPECT.signed}/${EXPECT.total - EXPECT.signed}`);
  if (after.counts.length < 1 || after.counts.some((c) => c !== want) || after.n[0] !== String(after.signedRows.length) || after.total[0] !== String(EXPECT.total) || after.left[0] !== String(after.pendingRows.length) || after.meterOn !== after.signedRows.length || after.meterAll !== EXPECT.total) fails.push(`${t}: count does not match the Signed rows: ${JSON.stringify([after.counts, after.n, after.total, after.left, after.meterOn, after.meterAll])}`);
  if (info.scrollW > info.clientW + 1) fails.push(`${t}: horizontal scroll ${info.scrollW}>${info.clientW}`);
  if (info.over.length) fails.push(`${t}: overflowing ${info.over.join(', ')}`);
  if (info.h1 !== 1) fails.push(`${t}: ${info.h1} h1`);
  if (info.imgsBad.length || info.noAlt) fails.push(`${t}: images not loaded or without alt: ${info.imgsBad.join(' | ')} ${info.noAlt}`);
  if (info.badFont.length) fails.push(`${t}: fonts ${info.badFont.join(', ')}`);
  for (const u of posts) { const k = info.hrefs.filter((h) => h === u).length - (u === issue.cover.ctaUrl ? 1 : 0); if (k !== 1) fails.push(`${t}: ${u} appears ${k} times as a story link`); }
  if (info.hrefs.filter((h) => h === issue.cover.ctaUrl).length !== 2) fails.push(`${t}: the live post should be linked by the cover button and its story card only`);
  if (info.dark.length) fails.push(`${t}: navy-black panel ${info.dark.join(' | ')}`);
  if (info.lowContrast.length || info.measured < 150) fails.push(`${t}: contrast below AA (${info.measured} text boxes measured) ${info.lowContrast.join(' | ')}`);
  if (!info.bgUrls.length || !info.bgUrls.every((u) => u.includes(BG_ID))) fails.push(`${t}: the owner's background image is not the page background ${JSON.stringify(info.bgUrls)}`);
  const bgOk = await s.page.evaluate((us) => Promise.all(us.map((u) => new Promise((r) => { const i = new Image(); i.onload = () => r(i.naturalWidth > 0); i.onerror = () => r(false); i.src = u; }))), info.bgUrls);
  if (!bgOk.every(Boolean)) fails.push(`${t}: a background image did not load`);
  // No type plate or flat card anywhere: every story is a real photo, the very photo the live post carries, cut on the focal point the issue names.
  if (info.plates) fails.push(`${t}: ${info.plates} type plate or chip element(s) on the page`);
  if (info.cards.length !== posts.length || info.cards.some((c) => !c.src)) fails.push(`${t}: ${info.cards.length} story cards, ${info.cards.filter((c) => !c.src).length} without a photo (want ${posts.length}, all with one)`);
  for (const c of info.cards) {
    const live = (covers.posts[(c.href || '').replace('/post/', '')] || {}).cover, st = stories.find((x) => x.url === c.href);
    if (!live || !st) { fails.push(`${t}: ${c.href} is not in covers.json`); continue; }
    const tok = st.image.fp ? `fp_${st.image.fp[0].toFixed(2)}_${st.image.fp[1].toFixed(2)}` : 'al_c';
    if (!c.src.includes(`/media/${live.id}~mv2.${live.ext}/`)) fails.push(`${t}: ${c.href} shows ${c.src.replace(/^.*\/media\//, '')}, not the live cover ${live.id}`);
    if (!c.src.includes(`,${tok},`)) fails.push(`${t}: ${c.href} is not cut on ${tok}: ${c.src.replace(/^.*\/fill\//, '')}`);
    if (c.alt !== live.alt || c.credit !== live.credit) fails.push(`${t}: ${c.href} alt text or credit differs from the live post`);
    if (/58efa2e815034435/.test(c.src)) fails.push(`${t}: ${c.href} still shows the flat Recruiting Notebook card`);
  }
  if (new Set(info.cards.map((c) => c.src.replace(/^.*\/media\/([^/]+)\/.*$/, '$1'))).size !== info.cards.length) fails.push(`${t}: one photo is on two cards`);
  if (info.staleHits.length) fails.push(`${t}: stale wording on the page: ${[...new Set(info.staleHits)].join(', ')}`);
  for (const [label, ranks] of [['built-in', first.ranks], ['after the feed', after.ranks]]) {
    const espn = ranks.filter((x) => /ESPN/.test(x));
    if (espn.length !== 1 || !/No\. 5\b/.test(espn[0]) || !(espn[0].includes('Per Florida\u2019s release, Dec. 2') || espn[0].includes('Reported by Florida Athletics, Dec. 2'))) fails.push(`${t}: ESPN class rank ${label} reads ${JSON.stringify(espn)}, want No. 5 with the Dec. 2 Florida release note (copy.json wording, or the recruits.json wording once the data carries ESPN No. 5)`);
  }
  if (info.gaps.length) fails.push(`${t}: empty band over 80px at ${JSON.stringify(info.gaps)}`);
  if (info.uneven.length) fails.push(`${t}: uneven boxes ${info.uneven.join(' | ')}`);
  if (info.clipped.length) fails.push(`${t}: text runs out of its box ${info.clipped.join(' | ')}`);
  for (const b of info.cardBox) if (Math.abs(b.ratio - 16 / 9) > 0.01 || !b.fills || Math.abs(b.natRatio - 16 / 9) > 0.03 || b.fit !== 'cover') fails.push(`${t}: card art not an exact 16:9 fill ${JSON.stringify(b)}`);
  if (info.badAnchor.length) fails.push(`${t}: dead anchors ${info.badAnchor.join(', ')}`);
  if (info.issue !== '2026-12-02-signing-day') fails.push(`${t}: data-issue is ${info.issue}`);
  if (info.marks.pmCover || info.marks.pmCapb || info.marks.pmWrap) fails.push(`${t}: a Game Center mount point is on the page ${JSON.stringify(info.marks)}`);
  if (info.banned || info.stars) fails.push(`${t}: banned outlet name or star rating on the page`);
  if (!info.nativeHidden) fails.push(`${t}: the native Wix page is not hidden`);
  if (info.mast.print || info.mast.edition || !/^(none|normal)$/.test(info.mast.arrow)) fails.push(`${t}: masthead still has the print button, the edition name or the arrow ${JSON.stringify(info.mast)}`);
  if (info.editionCount !== 2) fails.push(`${t}: "National Signing Day" shows ${info.editionCount} times in the ticker, masthead and cover (want 2: ticker and cover kicker)`);
  if (width >= 1366 && info.wrapW < Math.min(width - 16, 1760)) fails.push(`${t}: content is ${info.wrapW}px wide at ${width}px (want near full width, cap 1760)`);
  results.push({ tag: t, wrapW: info.wrapW, bgBytes: bgSeen, contrastMeasured: info.measured, pageH: [first.pageH, after.pageH], docH: [first.docH, after.docH], count: after.counts[0], rows: [after.signedRows.length, after.pendingRows.length], imgs: info.imgsTotal, fonts: info.fam, feedCalls: s.feedCalls.length, small: info.small, ranks: after.ranks, groups: after.groups, title: info.title, h1: info.h1Text });
  await s.ctx.close();
}
// ---- 2. Changed, older and failed feeds at 390 and 1366: nothing above the lists may move ----
for (const [name, width, height] of widths.filter((w) => ['390', '1366'].includes(w[0]))) {
  let s = await open(name + '+1', width, height, plusOne); const a = await measure(s.page); s.release();
  await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'), null, { timeout: 8000 }); await s.page.waitForTimeout(300);
  const b = await measure(s.page), t = name + (DELTA > 0 ? ' one more signing' : ' one fewer signing'), nowSigned = EXPECT.signed + DELTA;
  const inSigned = DELTA > 0 ? b.signedRows.includes(mover.name) && !b.pendingRows.includes(mover.name) : b.pendingRows.includes(mover.name) && !b.signedRows.includes(mover.name);
  if (b.counts.some((c) => c !== `${nowSigned} of ${EXPECT.total} signed`) || b.signedRows.length !== nowSigned || b.pendingRows.length !== EXPECT.total - nowSigned || !inSigned || b.meterOn !== nowSigned || b.n[0] !== String(nowSigned) || b.left[0] !== String(EXPECT.total - nowSigned)) fails.push(`${t}: the change was not shown everywhere ${JSON.stringify([b.counts, b.n, b.left, b.meterOn])}`);
  if (!same(a.above, b.above)) fails.push(`${t}: a block above the lists changed size or place ${JSON.stringify([a.above, b.above])}`);
  // Below the lists nothing may move while both lists have rows (ceil(n/2) + ceil((27-n)/2) is the same for every n under 27). The step to or from 27 of 27 swaps the "every commitment has signed" line for a row, so the page may differ there.
  const edge = EXPECT.signed === EXPECT.total || nowSigned === EXPECT.total;
  if ((!edge && (a.pageH !== b.pageH || !same(a.below, b.below))) || a.lists[0][0] !== b.lists[0][0]) fails.push(`${t}: the page below the lists moved: ${a.pageH} -> ${b.pageH}`);
  if (same(a.groups, b.groups)) fails.push(`${t}: position groups did not update`);
  await s.page.screenshot({ path: `${out}/signing-${name}-plus-one-top.png`, animations: 'disabled' });
  results.push({ tag: t, pageH: [a.pageH, b.pageH], count: b.counts[0], moved: mover.name, delta: DELTA }); await s.ctx.close();
  s = await open(name + ' older', width, height, older); s.release(); await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'), null, { timeout: 8000 });
  const c = await measure(s.page); if (c.live !== 'baked' || c.counts[0] !== `${EXPECT.signed} of ${EXPECT.total} signed` || c.key !== a.key) fails.push(`${name} older feed: stale data was applied ${c.live} ${c.counts[0]}`); await s.ctx.close();
  if (name === '390') for (const [label, d, line, rank] of [['tie', espnAs(6, '2026-12-02'), 'Read Dec. 2', 6], ['newer', espnAs(6, '2026-12-03'), 'Read Dec. 3', 6]]) {
    s = await open(name + ' espn ' + label, width, height, d); s.release(); await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'), null, { timeout: 8000 });
    const e = (await measure(s.page)).ranks.filter((x) => /ESPN/.test(x)); if (e.length !== 1 || !new RegExp('No\\. ' + rank + '\\b').test(e[0]) || !e[0].includes(line) || e[0].includes('Per Florida')) fails.push(`${name} ESPN feed reading dated ${label}: the note did not give way ${JSON.stringify(e)}`); await s.ctx.close();
  }
  s = await open(name + ' failed', width, height, feed, { status: 500 }); s.release(); await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'), null, { timeout: 8000 });
  const d = await measure(s.page); if (d.live !== 'baked' || d.counts[0] !== `${EXPECT.signed} of ${EXPECT.total} signed` || d.pageH !== a.pageH) fails.push(`${name} failed feed: the built-in list did not hold ${d.live} ${d.counts[0]}`); await s.ctx.close();
}
// ---- 3. The page asks the feed again no sooner than five minutes later (clock run forward), and a remount inside five minutes does not ask at all ----
{
  const s = await open('poll', 390, 844, feed); s.release(); await s.page.waitForFunction(() => document.getElementById('gbm-magazine-page').hasAttribute('data-sd-live'));
  await s.page.evaluate(() => { const r = document.getElementById('gbm-magazine-page'); r.remove(); window.__GBM_MAG26__.sync(); }); await s.page.waitForTimeout(700);
  const remount = await measure(s.page); if (s.feedCalls.length !== 1) fails.push(`poll: a remount asked the feed again (${s.feedCalls.length} requests)`); if (remount.counts[0] !== `${EXPECT.signed} of ${EXPECT.total} signed`) fails.push('poll: remount lost the count');
  await s.ctx.close();
  const src = read('sports-live/src/magazine-signing.js'); const every = /var SD_EVERY = (\d+);/.exec(src); if (!every || +every[1] < 300000) fails.push('poll: SD_EVERY is under five minutes'); if ((src.match(/setInterval\(/g) || []).length !== 1) fails.push('poll: the signing page should have exactly one timer');
  results.push({ tag: 'poll', feedCallsAfterRemount: s.feedCalls.length, everyMs: every && +every[1] });
}
// ---- 4. Game Center: must not mount here; the same script and clock do mount on the Duke edition (control) ----
if (gc) {
  for (const [name, width, height] of widths) {
    const s = await open(name + '-gc', width, height, feed, { withGc: true }); s.release();
    await s.page.addScriptTag({ content: gc }); await s.page.waitForTimeout(2500);
    const g = await s.page.evaluate(() => ({ gbgc: !!document.getElementById('gbgc'), bar: !!document.getElementById('gbgc-bar'), css: !!document.getElementById('gbgc-css'), now: window.__GBGC_NOW }));
    if (g.gbgc || g.bar || g.css) fails.push(`${name}: the Game Center mounted on the Signing Day edition ${JSON.stringify(g)}`);
    results.push({ tag: name + '-gc', ...g }); await s.ctx.close();
  }
  const c = await open('duke-control', 1366, 900, feed, { withGc: true, duke: true }); await c.page.addScriptTag({ content: gc }); await c.page.waitForTimeout(2500);
  const k = await c.page.evaluate(() => !!document.getElementById('gbgc')); if (!k) fails.push('control: the Game Center did not mount on the Duke edition either, so its absence here proves nothing');
  results.push({ tag: 'duke-control-gc', gbgc: k }); await c.ctx.close();
}
await browser.close();
if (consoleErrors.length) fails.push('console: ' + [...new Set(consoleErrors)].slice(0, 6).join(' || '));
writeFileSync(`${out}/results.json`, JSON.stringify({ expect: EXPECT, results, fails }, null, 1));
console.log(JSON.stringify(results, null, 1));
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log(`Signing Day QA passed: ${EXPECT.signed} of ${EXPECT.total} signed at every width.`);

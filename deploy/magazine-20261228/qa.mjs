#!/usr/bin/env node
// QA for the ReliaQuest Bowl Magazine (Dec. 28). Loads sports-live/magazine-rulebook-frame.html at https://www.gatorbaitmedia.com/magazine with the local bundle in place of the
// CDN pin and the repo's own art in place of jsDelivr; Wix photos and Google Fonts come from the network. The page address is intercepted; nothing here opens the live site.
// Usage: PLAYWRIGHT_DIR=<playwright> node deploy/magazine-20261228/qa.mjs [outdir]
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const out = process.argv[2] || '/tmp/magazine-20261223-qa'; mkdirSync(out, { recursive: true });
const R = 'sports-live/magazine-rulebook', bundle = readFileSync(R + '.js', 'utf8'), frame = readFileSync(R + '-frame.html', 'utf8'), issue = JSON.parse(readFileSync('sports-live/magazine-issue-rulebook.json', 'utf8'));
const strip = existsSync('sports-live/magazine-latest.js') ? readFileSync('sports-live/magazine-latest.js', 'utf8') : '';
const posts = [issue.buddy.lead, ...issue.buddy.items, issue.franz.lead, ...issue.franz.items, ...issue.hoops.items, issue.back, issue.bowls];
const item = (t, l) => `<item><title>${t}</title><link>https://www.gatorbaitmedia.com${l}</link><pubDate>Tue, 22 Dec 2026 12:00:00 GMT</pubDate></item>`;
const feed = '<?xml version="1.0"?><rss xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>' + posts.map((p) => item(p.title, p.url)).join('') + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => item((n === 1 ? 'LIVE NOW: ' : n === 2 ? 'Florida A&amp;#38;M ' : '') + 'Other story ' + n, '/post/other-' + n)).join('') + '</channel></rss>';
const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
const fails = [], report = [];
for (const [w, h] of [[320, 700], [390, 844], [430, 932], [820, 1180], [1366, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ignoreHTTPSErrors: true }); const page = await ctx.newPage(); const errs = [], hits = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); page.on('pageerror', (e) => errs.push('pageerror ' + e));
  await page.route('**/*', (route) => {
    const u = route.request().url(); hits.push(u);
    if (u === 'https://www.gatorbaitmedia.com/magazine') return route.fulfill({ contentType: 'text/html', body: frame });
    if (u.startsWith('https://www.gatorbaitmedia.com/blog-feed.xml')) return route.fulfill({ contentType: 'text/xml', body: feed });
    if (/jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: bundle });
    const art = /jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/(assets\/creative\/magazine-2026122[34]\/.+)$/.exec(u);
    if (art) return route.fulfill({ contentType: 'image/webp', body: readFileSync(art[1]) });
    if (/gator-scales-1280x720\.webp$/.test(u)) return route.fulfill({ contentType: 'image/jpeg', body: readFileSync('assets/brand/gatorbait-background-gator-scales-1920x1080.jpg') });
    if (/gatorbaitmedia\.com/.test(new URL(u).hostname)) return route.abort(); // never touches the live site: the address is only borrowed so relative links resolve
    return route.continue();
  });
  await page.goto('https://www.gatorbaitmedia.com/magazine', { waitUntil: 'load' }); await page.waitForSelector('#gbm-magazine-page .rb', { timeout: 15000 });
  await page.addStyleTag({ content: readFileSync('assets/sitewide-type.css', 'utf8') }); // live pages load this; it sets Barlow with !important
  const early = hits.filter((u) => /static\.wixstatic\.com\/media\/(?!d3cfa5_95dd8a25)/.test(u)).length;
  await page.evaluate(async () => { const im = [...document.querySelectorAll('#gbm-magazine-page img')]; im.forEach((i) => { i.loading = 'eager'; }); await Promise.all(im.map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 15000); }))); await document.fonts.ready; });
  const before = await page.evaluate(() => document.querySelectorAll('#gbm-magazine-page img').length);
  if (strip) { await page.addScriptTag({ content: strip }); await page.waitForSelector('#gbm-latest-strip .ml-row', { timeout: 8000 }).catch(() => {}); }
  const r = await page.evaluate(() => {
    const root = document.getElementById('gbm-magazine-page'), rb = root.querySelector('.rb'), vw = document.documentElement.clientWidth, all = [...rb.querySelectorAll('*')];
    const box = (e) => e.getBoundingClientRect(), name = (e) => e.tagName + '.' + e.className + ' ' + (e.textContent || '').trim().slice(0, 30);
    const hasText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const rg = document.createRange();
    return {
      scroll: document.documentElement.scrollWidth, vw,
      over: all.filter((e) => { const b = box(e); return b.width && (b.right > vw + 1 || b.left < -1) && !e.closest('.rb-ph'); }).map(name).slice(0, 5),
      clipped: all.filter((e) => hasText(e) && !e.closest('[aria-hidden]')).filter((e) => { rg.selectNodeContents(e); const t = rg.getBoundingClientRect(); for (let p = e; p && p !== root; p = p.parentElement) { if (/hidden|clip/.test(getComputedStyle(p).overflow)) { const b = box(p); if (t.right > b.right + 1 || t.left < b.left - 1 || t.bottom > b.bottom + 4) return true; } } return t.right > vw + 1; }).map(name).slice(0, 5),
      tiny: all.filter((e) => hasText(e) && parseFloat(getComputedStyle(e).fontSize) < 14).map(name).slice(0, 5),
      fonts: [...new Set(all.filter(hasText).map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '')))],
      taps: [...rb.querySelectorAll('a')].filter((e) => getComputedStyle(e).display !== 'inline' && box(e).height < 44).map(name).slice(0, 5),
      // contents-page thumbnails are the same photo as the page they open (it grows into it) and are decorative (alt=""): checked for loading only
      imgs: [...rb.querySelectorAll('img')].map((i) => [i.currentSrc, i.complete && i.naturalWidth > 0, i.alt.length > 10 || !!i.closest('.rb-toc'), i.loading, !!i.closest('.rb-toc')]),
      hrefs: [...rb.querySelectorAll('a')].map((a) => a.getAttribute('href')), dead: [...rb.querySelectorAll('a[href^="#"]')].filter((a) => !root.querySelector(a.getAttribute('href'))).map(name),
      h1: rb.querySelectorAll('h1').length, subscribe: rb.querySelectorAll('a[href^="/pricing-plans"]').length, offer: rb.querySelector('.rb-join p').textContent,
      strip: [...document.querySelectorAll('#gbm-latest-strip .ml-row')].map((a) => new URL(a.href).pathname), text: rb.innerText, edition: window.__GBM_MAG_EDITION__, title: document.title };
  });
  const bad = (m) => fails.push(w + ': ' + m);
  const wide = await page.evaluate(() => [...document.querySelectorAll('#gbm-magazine-page .rb :is(h1,h2,h3,.rb-k,.rb-btn,.rb-name,.rb-sig,blockquote p)')].filter((e) => !/^"?Barlow Condensed/.test(getComputedStyle(e).fontFamily)).map((e) => e.textContent.slice(0, 30)));
  if (wide.length) bad('display type lost Barlow Condensed: ' + wide.slice(0, 5).join(' | '));
  if (r.scroll > r.vw) bad('sideways scroll ' + r.scroll); for (const k of ['over', 'clipped', 'tiny', 'taps', 'dead']) if (r[k].length) bad(k + ' ' + r[k].join(' | '));
  if (r.fonts.some((f) => !/^Barlow( Condensed)?$/.test(f))) bad('fonts ' + r.fonts);
  r.imgs.forEach((i) => { if (!i[1]) bad('image not loaded ' + i[0]); if (!i[2]) bad('no alt ' + i[0]); });
  const key = r.imgs.filter((i) => !i[4]).map((i) => i[0].replace(/\/v1\/.*/, '')); if (new Set(key).size !== key.length) bad('a photo repeats');
  if (r.h1 !== 1) bad('h1 count ' + r.h1); if (r.subscribe !== 1) bad('subscribe buttons ' + r.subscribe);
  if (r.offer !== 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.') bad('offer line: ' + r.offer);
  for (const p of posts) { const n = r.hrefs.filter((x) => x === p.url).length; if (n < 1 || n > 2) bad(p.url + ' linked ' + n + ' times'); }
  if (new Set(posts.map((p) => p.url)).size !== posts.length) bad('duplicate story');
  r.hrefs.filter((x) => !/^[#/]/.test(x) && !/^https:\/\/www\.youtube\.com\/@TheBuddyMartinShow\/live$/.test(x)).forEach((x) => bad('outside link ' + x));
  const banned = r.text.match(/undefined|\[object|\bNaN\b|podium|Gator Country|HOLIDAY49|signed into law|the new law/gi); if (banned) bad('words ' + banned);
  if (strip) { const dup = r.strip.filter((x) => posts.some((p) => p.url === x)); if (dup.length) bad('Latest strip repeats ' + dup.join(', ')); if (r.strip.length !== 8) bad('Latest strip rows ' + r.strip.length); }
  if (errs.length) bad('console ' + errs.slice(0, 4).join(' || '));
  await page.evaluate(() => { const s = document.getElementById('gbm-latest-strip'); if (s) s.remove(); });
  await page.evaluate(async () => { for (const i of document.querySelectorAll('#gbm-magazine-page img')) { i.decoding = 'sync'; await i.decode().catch(() => {}); } for (let y = 0; y < document.documentElement.scrollHeight; y += 900) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 200)); });
  await page.screenshot({ path: `${out}/page-${w}.png`, fullPage: true, animations: 'disabled' });
  report.push({ w, height: await page.evaluate(() => document.documentElement.scrollHeight), images: before, wixPhotosBeforeScroll: early, title: r.title });
  await ctx.close();
}
await browser.close(); console.table(report);
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('PASS Magazine Dec. 23 QA at 320, 390, 430, 820 and 1366.');

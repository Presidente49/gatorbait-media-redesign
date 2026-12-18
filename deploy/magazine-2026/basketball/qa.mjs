#!/usr/bin/env node
// QA for the Gators Basketball Magazine (edition "basketball"). Loads sports-live/magazine-basketball-frame.html at https://qa.local/magazine, serves the local bundle in place
// of the CDN pin, lets every other request (Wix photos, Google Fonts) go to the real network, and checks 320/390/430/1366 for horizontal overflow, every section, one h1, real images
// (loaded, exact crops, no repeats), fonts (Barlow and Barlow Condensed only), links and anchors, text size, tap targets, the issue's numbers against the JSON, forbidden words
// and console errors. Usage: node deploy/magazine-2026/basketball/qa.mjs [outdir]
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) || '/tmp/basketball-qa'; mkdirSync(out, { recursive: true });
const bundle = readFileSync('sports-live/magazine-basketball.js', 'utf8'), frame = readFileSync('sports-live/magazine-basketball-frame.html', 'utf8');
const issue = JSON.parse(readFileSync('sports-live/magazine-issue-basketball.json', 'utf8'));
const browser = await chromium.launch();
const results = [], consoleErrors = [];
const widths = [['320', 320, 800], ['390', 390, 844], ['430', 430, 932], ['1366', 1366, 900]];
const IDS = ['bk-cover', 'bk-record', 'bk-results', 'bk-stories', 'bk-more', 'bk-leaders', 'bk-ahead', 'pg-team-rosters', 'bk-promo', 'pg-cover'];
for (const [name, width, height] of widths) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36' });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`${name}: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => consoleErrors.push(`${name}: pageerror ${String(e).slice(0, 200)}`));
  await page.route('**/*', async (route) => {
    const u = route.request().url();
    if (u === 'https://qa.local/magazine') return route.fulfill({ contentType: 'text/html', body: frame });
    if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: bundle });
    return route.continue();
  });
  await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
  await page.waitForSelector('#gbm-magazine-page.pg', { timeout: 10000 });
  await page.evaluate(async () => { const root = document.getElementById('gbm-magazine-page'); const imgs = [...root.querySelectorAll('img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 12000); }))); await document.fonts.ready; });
  await page.waitForTimeout(500);
  const info = await page.evaluate((expectIds) => {
    const root = document.getElementById('gbm-magazine-page'), doc = document.documentElement, vw = doc.clientWidth;
    const scrolls = (el) => { for (let p = el.parentElement; p && p !== root; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
    const over = [...root.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !scrolls(e) && getComputedStyle(e).position !== 'fixed'; }).slice(0, 6).map((e) => e.className || e.tagName);
    const ids = Object.fromEntries(expectIds.map((id) => [id, !!root.querySelector('#' + id)]));
    const imgs = [...root.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0, nw: i.naturalWidth }));
    const fam = new Map();
    [...root.querySelectorAll('*')].forEach((e) => { const t = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!t) return; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fam.set(f, (fam.get(f) || 0) + 1); });
    const badFont = [...fam.keys()].filter((f) => !/^Barlow( Condensed)?$/.test(f));
    const hrefs = [...root.querySelectorAll('a[href]')].filter((a) => !a.closest('.pg-prose')).map((a) => a.getAttribute('href'));
    const badAnchor = hrefs.filter((h) => h.startsWith('#') && h.length > 1 && !root.querySelector(h) && !document.querySelector(h));
    const small = [...root.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 40 && getComputedStyle(e).display !== 'inline' && !e.closest('.bk-x') && !e.closest('.pg-prose') && !e.closest('.pg-jump') && !e.closest('.pg-foot') && !e.closest('.pg-mast'); }).slice(0, 6).map((e) => (e.textContent || '').trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().height));
    const tiny = [...root.querySelectorAll('.pg-prose p,.pg-dek,.bk-ll,.dk-dek,.bk-pc p')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 15.5).map((e) => e.className + ':' + getComputedStyle(e).fontSize);
    const crops = [...root.querySelectorAll('.bk-story .mz-frame,.bk-lc .mz-frame,.bk-fig .mz-frame')].map((f) => { const r = f.getBoundingClientRect(), i = f.querySelector('img'), ir = i.getBoundingClientRect(); return { cls: f.parentElement.className, ratio: +(r.width / r.height).toFixed(3), fills: Math.abs(ir.width - r.width) < 1.5 && Math.abs(ir.height - r.height) < 1.5, nat: +(i.naturalWidth / i.naturalHeight).toFixed(3) }; });
    const text = root.innerText;
    return { scrollW: doc.scrollWidth, clientW: vw, over, ids, h1: root.querySelectorAll('h1').length, imgsTotal: imgs.length, imgsBad: imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 120)), srcs: imgs.map((i) => i.src), fam: Object.fromEntries(fam), badFont, hrefs, badAnchor, small, tiny, crops, resRows: root.querySelectorAll('.bk-res li').length, aheadRows: root.querySelectorAll('.bk-al li').length, rosterRows: root.querySelectorAll('#pg-team-rosters tbody tr:not(.pg-rt-g)').length, stories: root.querySelectorAll('.bk-story').length, prose: [...root.querySelectorAll('.bk-story .pg-prose')].map((e) => e.textContent.length), banned: /football|gator\s*country|ole miss/i.test(text.replace(/Ole Miss Rebels|Ole Miss/g, (m, o) => (/Ole Miss/.test(m) ? '' : m))) ? text.match(/football|gator\s*country/gi) : null, title: document.title, h1text: root.querySelector('h1').textContent.trim() };
  }, IDS);
  await page.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800)); }); // paint every lazy photo before the full-page screenshot
  await page.screenshot({ path: `${out}/page-${name}.png`, fullPage: true, animations: 'disabled' });
  results.push({ tag: name, ...info });
  await ctx.close();
}
await browser.close();
const fails = [];
const wantPlayed = issue.results.rows.length, wantAhead = issue.ahead.groups.reduce((n, g) => n + g.rows.length, 0), wantRoster = issue.teamRosters.teams[0].groups.reduce((n, g) => n + g[1].length, 0);
for (const r of results) {
  if (r.scrollW > r.clientW + 1) fails.push(`${r.tag}: horizontal scroll ${r.scrollW}>${r.clientW}`);
  if (r.over.length) fails.push(`${r.tag}: overflowing ${r.over.join(', ')}`);
  for (const [id, ok] of Object.entries(r.ids)) if (!ok) fails.push(`${r.tag}: missing #${id}`);
  if (r.h1 !== 1) fails.push(`${r.tag}: ${r.h1} h1`);
  if (r.imgsBad.length) fails.push(`${r.tag}: images not loaded ${r.imgsBad.join(' | ')}`);
  if (new Set(r.srcs.map((s) => s.replace(/\/v1\/.*/, ''))).size !== r.srcs.length) fails.push(`${r.tag}: a photo repeats`);
  for (const c of r.crops) if (!c.fills) fails.push(`${r.tag}: crop does not fill its box ${JSON.stringify(c)}`);
  if (r.badFont.length) fails.push(`${r.tag}: fonts ${r.badFont.join(', ')}`);
  if (r.badAnchor.length) fails.push(`${r.tag}: dead anchors ${r.badAnchor.join(', ')}`);
  if (r.small.length) fails.push(`${r.tag}: small tap targets ${r.small.join(' | ')}`);
  if (r.tiny.length) fails.push(`${r.tag}: body text under 15.5 px: ${[...new Set(r.tiny)].join(', ')}`);
  if (r.resRows !== wantPlayed) fails.push(`${r.tag}: ${r.resRows} result rows, expected ${wantPlayed}`);
  if (r.aheadRows !== wantAhead) fails.push(`${r.tag}: ${r.aheadRows} schedule rows, expected ${wantAhead}`);
  if (r.rosterRows !== wantRoster) fails.push(`${r.tag}: ${r.rosterRows} roster rows, expected ${wantRoster}`);
  if (r.stories !== issue.stories.items.length) fails.push(`${r.tag}: ${r.stories} stories`);
  r.prose.forEach((n, i) => { const want = issue.stories.items[i].html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").length; if (Math.abs(n - want) > 8) fails.push(`${r.tag}: story ${i + 1} text length ${n} vs ${want}`); });
  if (r.banned) fails.push(`${r.tag}: banned words ${r.banned}`);
  const posts = issue.stories.items.map((s) => s.url).concat(issue.more.items.map((m) => m.url));
  for (const u of posts) if (r.hrefs.filter((h) => h === u).length !== 1) fails.push(`${r.tag}: ${u} appears ${r.hrefs.filter((h) => h === u).length} times`);
}
if (consoleErrors.length) fails.push('console: ' + consoleErrors.slice(0, 6).join(' || '));
writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 1));
console.log(JSON.stringify(results.map((r) => ({ tag: r.tag, scrollW: r.scrollW, clientW: r.clientW, imgs: r.imgsTotal, imgsBad: r.imgsBad.length, fonts: r.fam, res: r.resRows, ahead: r.aheadRows, roster: r.rosterRows, stories: r.stories, h1: r.h1text })), null, 1));
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('Gators Basketball QA passed.');

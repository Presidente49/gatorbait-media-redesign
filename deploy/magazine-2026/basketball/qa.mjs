#!/usr/bin/env node
// QA for the Gators Basketball Magazine (edition "basketball"). Loads sports-live/magazine-basketball-frame.html at https://qa.local/magazine, serves the local bundle in place
// of the CDN pin, lets every other request (Wix photos, jsDelivr cover art, Google Fonts) go to the real network, and checks 320/390/430/1366 for horizontal overflow, every section,
// one h1, real images (loaded, visible, no repeats, none empty), fonts (Barlow and Barlow Condensed only), links and anchors, text size, tap targets, the issue's numbers against the JSON,
// forbidden words, the PDF button rule and console errors. Usage: node deploy/magazine-2026/basketball/qa.mjs [outdir]
// Proxy: if HTTPS_PROXY is set it is used for Chromium (this container reaches the network only through it). Playwright is not installed here: set PLAYWRIGHT_DIR if needed.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) || '/tmp/basketball-qa'; mkdirSync(out, { recursive: true });
const bundle = readFileSync('sports-live/magazine-basketball.js', 'utf8'), frame = readFileSync('sports-live/magazine-basketball-frame.html', 'utf8');
const issue = JSON.parse(readFileSync('sports-live/magazine-issue-basketball.json', 'utf8'));
const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
const results = [], consoleErrors = [];
const widths = [['320', 320, 800], ['390', 390, 844], ['430', 430, 932], ['1366', 1366, 900]];
const IDS = ['bk-cover', 'bk-next', 'bk-record', 'bk-results', 'bk-leaders', 'bk-stories', 'bk-recruiting', 'bk-portal', 'bk-standings', 'bk-ahead', 'pg-team-rosters', 'bk-gallery', 'bk-women', 'bk-join', 'bk-signup', 'pg-cover'];
for (const [name, width, height] of widths) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, ignoreHTTPSErrors: true, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36' });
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
  await page.waitForSelector('#gbm-magazine-page.pg', { timeout: 15000 });
  await page.evaluate(async () => { const root = document.getElementById('gbm-magazine-page'); const imgs = [...root.querySelectorAll('img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 12000); }))); });
  await page.waitForTimeout(500);
  const info = await page.evaluate((expectIds) => {
    const root = document.getElementById('gbm-magazine-page'), doc = document.documentElement, vw = doc.clientWidth;
    const scrolls = (el) => { for (let p = el.parentElement; p && p !== root; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
    const over = [...root.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !scrolls(e) && getComputedStyle(e).position !== 'fixed'; }).slice(0, 6).map((e) => e.className || e.tagName);
    const ids = Object.fromEntries(expectIds.map((id) => [id, !!root.querySelector('#' + id)]));
    const imgs = [...root.querySelectorAll('img')].map((i) => { const r = i.getBoundingClientRect(); return { src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 && r.width > 20 && r.height > 20, nw: i.naturalWidth }; });
    const fam = new Map();
    [...root.querySelectorAll('*')].forEach((e) => { const t = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!t) return; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fam.set(f, (fam.get(f) || 0) + 1); });
    const badFont = [...fam.keys()].filter((f) => !/^Barlow( Condensed)?$/.test(f));
    const hrefs = [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
    const badAnchor = hrefs.filter((h) => h.startsWith('#') && h.length > 1 && !root.querySelector(h) && !document.querySelector(h));
    const small = [...root.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 40 && getComputedStyle(e).display !== 'inline' && !e.closest('.bk-x') && !e.closest('.pg-jump') && !e.closest('.pg-mast') && !e.closest('.pg-foot') && !e.closest('.bk-cd-img') && !e.closest('.gbc') && !e.closest('.pg-ticker'); }).slice(0, 6).map((e) => (e.textContent || '').trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().height));
    const tiny = [...root.querySelectorAll('.bk-cd-d,.bk-ll,.dk-dek,.bk-offer p,.bk-nx-w,.bk-strip span')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 15).map((e) => e.className + ':' + getComputedStyle(e).fontSize);
    const q = (s) => root.querySelectorAll(s).length;
    const text = root.innerText;
    const pdf = root.querySelector('.pg-pdf');
    return { scrollW: doc.scrollWidth, clientW: vw, over, ids, h1: q('h1'), h1text: (root.querySelector('h1') || {}).textContent, imgsTotal: imgs.length, imgsBad: imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 120)), srcs: imgs.map((i) => i.src), fam: Object.fromEntries(fam), badFont, hrefs, badAnchor, small, tiny,
      resRows: q('.bk-res>li'), aheadRows: q('.bk-al>li'), rosterRows: q('#pg-team-rosters tbody tr'), stRows: q('.bk-st>li:not(.bk-st-h)'), cards: q('.bk-cd'), more: q('.bk-ml>li'), gal: q('.bk-gl>li'), leaders: q('.bk-lc'), recruits: q('.bk-rc>li'), portal: q('.bk-pt'), joinCards: q('.bk-jc>li'), offers: q('.bk-offer'),
      capture: q('.gbc form'), pdf: !!pdf, banned: (text.match(/football|gator country|keep gatorbait alive|HOLIDAY49|desperate|save gatorbait/gi) || []).join(','), scoreboard: q('.bk-board>div') };
  }, IDS);
  await page.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500)); });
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
  if (r.imgsBad.length) fails.push(`${r.tag}: images not loaded or empty ${r.imgsBad.join(' | ')}`);
  if (new Set(r.srcs.map((s) => s.replace(/\/v1\/.*/, '').replace(/-\d+\.jpg$/, ''))).size !== r.srcs.length) fails.push(`${r.tag}: a photo repeats`);
  if (r.badFont.length) fails.push(`${r.tag}: fonts ${r.badFont.join(', ')}`);
  if (r.badAnchor.length) fails.push(`${r.tag}: dead anchors ${r.badAnchor.join(', ')}`);
  if (r.small.length) fails.push(`${r.tag}: small tap targets ${r.small.join(' | ')}`);
  if (r.tiny.length) fails.push(`${r.tag}: text under 15 px: ${[...new Set(r.tiny)].join(', ')}`);
  if (r.resRows !== wantPlayed) fails.push(`${r.tag}: ${r.resRows} result rows, expected ${wantPlayed}`);
  if (r.aheadRows !== wantAhead) fails.push(`${r.tag}: ${r.aheadRows} schedule rows, expected ${wantAhead}`);
  if (r.rosterRows !== wantRoster + issue.teamRosters.teams[0].groups.length) fails.push(`${r.tag}: ${r.rosterRows} roster rows, expected ${wantRoster}`);
  if (r.stRows !== issue.standings.rows.length) fails.push(`${r.tag}: ${r.stRows} standings rows`);
  if (r.cards !== issue.stories.items.length) fails.push(`${r.tag}: ${r.cards} story cards`);
  if (r.more !== issue.more.items.length) fails.push(`${r.tag}: ${r.more} more links`);
  if (r.gal !== issue.gallery.items.length) fails.push(`${r.tag}: ${r.gal} gallery photos`);
  if (r.leaders !== 3 || r.scoreboard !== 4 || r.offers < 3 || r.capture !== 1) fails.push(`${r.tag}: leaders ${r.leaders}, scoreboard ${r.scoreboard}, offers ${r.offers}, signup forms ${r.capture}`);
  if (r.recruits !== issue.recruiting.teams.reduce((n, t) => n + t.rows.length, 0) || r.portal !== issue.portal.rows.length) fails.push(`${r.tag}: tracker rows ${r.recruits}/${r.portal}`);
  if (r.pdf !== !!(issue.pdf && issue.pdf.url)) fails.push(`${r.tag}: PDF button shown=${r.pdf} but pdf.url is ${issue.pdf ? issue.pdf.url : 'unset'}`);
  if (r.banned) fails.push(`${r.tag}: banned words ${r.banned}`);
  // A story card links its post three ways (thumbnail, headline, button); a "more" row once. No post is on two cards.
  for (const [list, n] of [[issue.stories.items, 3], [issue.more.items, 1]]) for (const { url: u } of list) if (r.hrefs.filter((h) => h === u).length !== n) fails.push(`${r.tag}: ${u} appears ${r.hrefs.filter((h) => h === u).length} times, expected ${n}`);
}
if (consoleErrors.length) fails.push('console: ' + consoleErrors.slice(0, 6).join(' || '));
writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 1));
console.log(JSON.stringify(results.map((r) => ({ tag: r.tag, scrollW: r.scrollW, clientW: r.clientW, imgs: r.imgsTotal, imgsBad: r.imgsBad.length, fonts: r.fam, res: r.resRows, ahead: r.aheadRows, roster: r.rosterRows, standings: r.stRows, cards: r.cards, h1: r.h1text })), null, 1));
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('Gators Basketball QA passed.');

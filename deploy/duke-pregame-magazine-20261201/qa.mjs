#!/usr/bin/env node
// QA for the Florida-Duke pregame Magazine (edition "duke"). Loads sports-live/magazine-duke-frame.html at https://qa.local/magazine, serves the local bundle in place of the
// CDN pin, lets every other request (Wix photos, ESPN logos, Google Fonts) go to the real network, and checks 320/390/430/1366/1920 for overflow, sections, h1, images,
// fonts (Barlow only), links and anchors, scrolling tables and console errors. With --game-center FILE it also loads the Game Center bundle (from PR #643) with the clock set to
// 6 p.m. ET and checks that it mounts right after #pm-cover. Usage: node deploy/duke-pregame-magazine-20261201/qa.mjs [outdir] [--game-center FILE]
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const args = process.argv.slice(2), gcAt = args.indexOf('--game-center'), gcFile = gcAt >= 0 ? args[gcAt + 1] : '';
const out = args.find((a, i) => !a.startsWith('--') && i !== gcAt + 1) || '/tmp/duke-qa'; mkdirSync(out, { recursive: true });
const bundle = readFileSync('sports-live/magazine-duke.js', 'utf8'), frame = readFileSync('sports-live/magazine-duke-frame.html', 'utf8');
const issue = JSON.parse(readFileSync('sports-live/magazine-issue-duke.json', 'utf8'));
const gc = gcFile ? readFileSync(gcFile, 'utf8') : '';
const NOW6PM = Date.UTC(2026, 11, 1, 23, 0); // 6 p.m. ET, inside the Game Center window (5 p.m. ET to 11 a.m. ET next day)
const browser = await chromium.launch();
const results = [], consoleErrors = [];
const widths = [['320', 320, 800], ['390', 390, 844], ['430', 430, 932], ['1366', 1366, 900], ['1920', 1920, 1000]];
for (const withGc of gc ? [false, true] : [false]) for (const [name, width, height] of widths) {
  if (withGc && !['390', '1366'].includes(name)) continue;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36', extraHTTPHeaders: { 'sec-ch-ua': '"Chromium";v="126", "Google Chrome";v="126", "Not-A.Brand";v="8"', 'sec-ch-ua-mobile': '?0', 'sec-ch-ua-platform': '"Windows"' } }); // normal Chrome client hints: headless defaults make ESPN answer 403
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error' && !withGc) consoleErrors.push(`${name}${withGc ? '+gc' : ''}: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => withGc ? 0 : consoleErrors.push(`${name}${withGc ? '+gc' : ''}: pageerror ${String(e).slice(0, 200)}`));
  await page.route('**/*', async (route) => {
    const u = route.request().url();
    if (u === 'https://qa.local/magazine') return route.fulfill({ contentType: 'text/html', body: frame });
    if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: bundle });
    return route.continue();
  });
  if (withGc) await page.addInitScript((t) => { window.__GBGC_NOW = t; }, NOW6PM);
  await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
  await page.waitForSelector('#gbm-magazine-page.pg', { timeout: 10000 });
  if (withGc) { await page.addScriptTag({ content: gc }); await page.waitForTimeout(1500); }
  await page.evaluate(async () => { const root = document.getElementById('gbm-magazine-page'); const imgs = [...root.querySelectorAll('img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 9000); }))); await document.fonts.ready; });
  await page.waitForTimeout(500);
  const info = await page.evaluate((expectIds) => {
    const root = document.getElementById('gbm-magazine-page'), doc = document.documentElement, vw = doc.clientWidth;
    const scrolls = (el) => { for (let p = el.parentElement; p && p !== root; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
    const over = [...root.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !scrolls(e) && getComputedStyle(e).position !== 'fixed'; }).slice(0, 6).map((e) => e.className || e.tagName);
    const ids = Object.fromEntries(expectIds.map((id) => [id, !!root.querySelector('#' + id)]));
    const imgs = [...root.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }));
    const fam = new Map();
    [...root.querySelectorAll('*')].forEach((e) => { if (!e.childNodes.length) return; const t = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!t) return; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fam.set(f, (fam.get(f) || 0) + 1); });
    const badFont = [...fam.keys()].filter((f) => !/^Barlow( Condensed)?$/.test(f));
    const hrefs = [...root.querySelectorAll('a[href]')].filter((a) => !a.closest('#gbgc')).map((a) => a.getAttribute('href'));
    const badAnchor = hrefs.filter((h) => h.startsWith('#') && h.length > 1 && h !== '#gbgc' && !root.querySelector(h) && !document.querySelector(h));
    const tw = [...root.querySelectorAll('.dk-tw,.dk-jump')].map((e) => ({ c: e.className, sw: e.scrollWidth, cw: e.clientWidth }));
    const tables = [...root.querySelectorAll('table')].map((t) => { const r = t.getBoundingClientRect(); return { cls: t.className, right: Math.round(r.right), within: r.right <= vw + 1 || scrolls(t) }; });
    const small = [...root.querySelectorAll('a,button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 40 && getComputedStyle(e).display !== 'inline'; }).slice(0, 5).map((e) => (e.textContent || '').trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().height));
    const cardBox = [...root.querySelectorAll('.pg-card .mz-frame')].map((f) => { const r = f.getBoundingClientRect(), i = f.querySelector('img'), ir = i.getBoundingClientRect(); return { ratio: +(r.width / r.height).toFixed(3), fills: Math.abs(ir.width - r.width) < 1 && Math.abs(ir.height - r.height) < 1, natRatio: +(i.naturalWidth / i.naturalHeight).toFixed(3), fit: getComputedStyle(i).objectFit }; });
    const cover = root.querySelector('#pm-cover'), gcEl = document.getElementById('gbgc'), bar = document.getElementById('gbgc-bar');
    return { cardBox, scrollW: doc.scrollWidth, clientW: vw, over, ids, h1: root.querySelectorAll('h1').length, imgsTotal: imgs.length, imgsBad: imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 120)), fam: Object.fromEntries(fam), badFont, hrefs, badAnchor, tw, tables, small, coverH: cover ? Math.round(cover.getBoundingClientRect().height) : 0,
      gc: { mounted: !!gcEl, afterCover: !!(cover && gcEl && cover.nextElementSibling === gcEl), barBeforeWrap: !!(bar && root.querySelector('.pm-wrap') && bar.nextElementSibling === root.querySelector('.pm-wrap')), insideWrap: !!(gcEl && gcEl.closest('.pm-wrap')) }, title: document.title, marginGc: gcEl ? getComputedStyle(gcEl).marginTop : '' };
  }, ['pm-cover', 'dk-gc', 'dk-info', 'pg-injuries', 'dk-lead', 'dk-starters', 'dk-size', 'dk-tape', 'dk-polls', 'dk-slate', 'pg-team-rosters', 'pg-team-schedules', 'dk-more1', 'dk-more2']);
  const tag = `${name}${withGc ? '-gc' : ''}`;
  await page.screenshot({ path: `${out}/page-${tag}.png`, fullPage: true, animations: 'disabled' });
  await page.locator('#pm-cover .dk-art').screenshot({ path: `${out}/cover-${tag}.png`, animations: 'disabled' });
  results.push({ tag, ...info });
  await ctx.close();
}
await browser.close();
const posts = issue.cards.items.concat(issue.more.items, [issue.lead]).map((c) => c.url);
const fails = [];
for (const r of results) {
  if (r.scrollW > r.clientW + 1) fails.push(`${r.tag}: horizontal scroll ${r.scrollW}>${r.clientW}`);
  if (r.over.length) fails.push(`${r.tag}: overflowing ${r.over.join(', ')}`);
  for (const [id, ok] of Object.entries(r.ids)) if (!ok) fails.push(`${r.tag}: missing #${id}`);
  if (r.h1 !== 1) fails.push(`${r.tag}: ${r.h1} h1`);
  if (r.imgsBad.length) fails.push(`${r.tag}: images not loaded ${r.imgsBad.join(' | ')}`);
  for (const b of r.cardBox) if (Math.abs(b.ratio - 16 / 9) > 0.01 || !b.fills || Math.abs(b.natRatio - 16 / 9) > 0.03 || b.fit !== 'cover') fails.push(`${r.tag}: card photo not an exact 16:9 fill ${JSON.stringify(b)}`);
  if (r.badFont.length) fails.push(`${r.tag}: fonts ${r.badFont.join(', ')}`);
  if (r.badAnchor.length) fails.push(`${r.tag}: dead anchors ${r.badAnchor.join(', ')}`);
  for (const u of posts) if (r.hrefs.filter((h) => h === u).length !== 1) fails.push(`${r.tag}: ${u} appears ${r.hrefs.filter((h) => h === u).length} times`);
  for (const t of r.tables) if (!t.within) fails.push(`${r.tag}: table ${t.cls} runs past the screen outside a scroll box`);
  if (r.tag.endsWith('-gc')) { if (!r.gc.mounted || !r.gc.afterCover || !r.gc.barBeforeWrap || !r.gc.insideWrap) fails.push(`${r.tag}: Game Center did not mount where expected ${JSON.stringify(r.gc)}`); }
  else if (r.gc.mounted) fails.push(`${r.tag}: Game Center mounted without being loaded`);
}
if (consoleErrors.length) fails.push('console: ' + consoleErrors.slice(0, 6).join(' || '));
writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 1));
console.log(JSON.stringify(results.map((r) => ({ tag: r.tag, scrollW: r.scrollW, clientW: r.clientW, coverH: r.coverH, imgs: r.imgsTotal, imgsBad: r.imgsBad.length, fonts: r.fam, small: r.small, tw: r.tw, gc: r.gc, marginGc: r.marginGc })), null, 1));
if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('Duke pregame QA passed.');

#!/usr/bin/env node
// Browser check of the built section module at 320, 390, 430 and 1366 px for every sport with data.
//   PLAYWRIGHT=/opt/node-tools/node_modules/playwright node tools/sections/qa-sections.mjs [screenshotDir] [sport ...]
// Checks: one h1, row counts, every photo loaded, no horizontal overflow, no outbound link (every href is a path on this site), Barlow only,
// promo line present, 44 px tap targets, search / position filter / sort work, stats rows reconcile with the JSON, nothing blank.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const shots = process.argv[2] && !process.argv[2].startsWith('-') ? process.argv[2] : '';
const only = process.argv.slice(3);
const ROOT = process.cwd(), WIDTHS = [320, 390, 430, 1366];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u.startsWith('/harness') ? 'deploy/sections-20261218/harness.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('no'); return; }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const sports = fs.readdirSync('sports-live/section-data').filter((f) => f.endsWith('.json') && f !== 'refresh-report.json').map((f) => f.replace('.json', '')).filter((k) => !only.length || only.includes(k));
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
let fails = 0; const fail = (m) => { fails++; console.log('  FAIL ' + m); };
if (shots) fs.mkdirSync(shots, { recursive: true });
for (const sport of sports) {
  const D = JSON.parse(fs.readFileSync(`sports-live/section-data/${sport}.json`, 'utf8'));
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 }); const page = await ctx.newPage();
    const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()); // offline QA: the page falls back to the generic family, metrics are checked on the declared stack
    await page.goto(`http://127.0.0.1:${port}/harness?sport=${sport}`); await page.waitForSelector('#gbm-secpage .s-p', { timeout: 15000 });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForLoadState('networkidle'); await page.waitForTimeout(300);
    const m = await page.evaluate(() => {
      const root = document.getElementById('gbm-secpage');
      const imgs = [...root.querySelectorAll('img.s-ph')];
      const bad = []; root.querySelectorAll('*').forEach((el) => { const ff = getComputedStyle(el).fontFamily; if (el.textContent.trim() && el.children.length === 0 && !/^("?Barlow( Condensed)?"?)(,|$)/.test(ff)) bad.push(el.tagName + ':' + ff); });
      const small = []; root.querySelectorAll('button,input,select,summary').forEach((el) => { const r = el.getBoundingClientRect(); if (r.width && (r.height < 43.5)) small.push(el.className + ' ' + Math.round(r.height)); });
      return {
        h1: root.querySelectorAll('h1').length, rows: root.querySelectorAll('.s-p').length, imgs: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
        ini: root.querySelectorAll('.s-ini').length, overflow: document.documentElement.scrollWidth - window.innerWidth, rootOverflow: root.scrollWidth - root.clientWidth,
        links: [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')), promo: /All Access Annual is \$49 with code MEMBER49 at GatorBaitMedia\.com through Dec\. 31\./.test(root.textContent),
        hidden: getComputedStyle(document.getElementById('SITE_PAGES')).display, fonts: bad.slice(0, 5), small: small.slice(0, 5), text: root.innerText.length, credit: /Photo: Florida Athletics/.test(root.textContent),
        height: root.getBoundingClientRect().height,
      };
    });
    console.log(`${sport} @${w}: rows ${m.rows}/${D.players.length}, photos ${m.loaded}/${m.imgs} (+${m.ini} initials), overflow ${m.overflow}/${m.rootOverflow}, height ${Math.round(m.height)}`);
    if (m.h1 !== 1) fail('h1 count ' + m.h1); if (m.rows !== D.players.length) fail('row count'); if (m.loaded !== m.imgs) fail('photo not loaded'); if (m.overflow > 0 || m.rootOverflow > 0) fail('horizontal overflow');
    if (m.links.some((h) => !/^\/[A-Za-z0-9\-_\/]*$/.test(h))) fail('outbound or malformed link ' + m.links.filter((h) => !/^\/[A-Za-z0-9\-_\/]*$/.test(h)).join(',')); if (!m.promo) fail('promo line missing'); if (m.hidden !== 'none') fail('native page not hidden');
    if (m.fonts.length) fail('non-Barlow font ' + m.fonts.join(' | ')); if (m.small.length) fail('tap target under 44 px ' + m.small.join(' | ')); if (!m.credit) fail('photo credit missing'); if (errs.length) fail('console errors ' + errs.join(' | ')); if (m.text < 400) fail('page nearly blank');
    if (w === 390 || w === 1366) {
      // search, position filter, sort and the stats tab
      const first = D.players[0].name.split(' ').pop();
      await page.fill('.s-search', first); const n1 = await page.locator('.s-p').count(); if (n1 < 1 || n1 > D.players.length) fail('search result ' + n1); await page.fill('.s-search', ''); 
      const posBtns = await page.locator('[data-pos]').count();
      if (posBtns > 1) { const pos = await page.locator('[data-pos]').nth(1).getAttribute('data-pos'); await page.locator('[data-pos]').nth(1).click(); const n2 = await page.locator('.s-p').count(); const exp = D.players.filter((p) => p.pos === pos).length; if (n2 !== exp) fail(`position ${pos}: ${n2} vs ${exp}`); await page.locator('[data-pos="All"]').click(); }
      await page.selectOption('.s-sortsel', 'name'); const names = await page.$$eval('.s-p .s-nm', (els) => els.map((e) => e.textContent.replace(/^#\S+/, '').trim())); const last = (s) => s.split(' ').pop().toLowerCase(); if (names.some((x, i) => i && last(names[i - 1]) > last(x))) fail('name sort');
      if (D.hasStats) {
        await page.click('[data-tab="stats"]'); await page.waitForSelector('.s-sp');
        const sr = await page.locator('.s-sp').count(); const exp = D.players.filter((p) => p.stats).length; if (sr !== exp) fail(`stats rows ${sr} vs ${exp}`);
        const ppg = await page.$$eval('.s-sp', (els) => els.map((e) => parseFloat(e.querySelectorAll('.s-st b')[2].textContent))); if (ppg.some((x, i) => i && ppg[i - 1] < x)) fail('default stats sort is not points high to low');
        const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); if (ov > 0) fail('stats overflow ' + ov);
        const top = D.players.filter((p) => p.stats).sort((a, b) => b.stats.ppg - a.stats.ppg)[0]; const firstText = await page.locator('.s-sp .s-nm').first().textContent(); if (!firstText.includes(top.name)) fail('top scorer mismatch');
        if (shots) await page.screenshot({ path: path.join(shots, `${sport}-stats-${w}.png`), fullPage: true });
        await page.click('[data-tab="roster"]');
      }
    }
    if (shots && (w === 390 || w === 1366 || w === 320)) await page.screenshot({ path: path.join(shots, `${sport}-roster-${w}.png`), fullPage: true });
    await ctx.close();
  }
}
await browser.close(); server.close();
console.log(fails ? `\n${fails} check(s) failed` : '\nall section-module checks passed'); process.exit(fails ? 1 : 0);

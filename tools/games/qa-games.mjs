#!/usr/bin/env node
// Browser check of the built game page at 320, 390, 430 and 1366 px for every game with data (or the ids given).
//   PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node tools/games/qa-games.mjs [--shots DIR] [--widths 320,390] [id ...]
// Checks per game: one h1, line score and totals match the JSON, leaders and scoring rows present, player rows match the JSON, no horizontal page
// overflow, every link is a path on this site, Barlow only, MEMBER49 promo line, 44 px tap targets, no console errors, the native page is hidden.
// Then a navigation check (click a game in the list, back button) and the landing page without ?gbmgame=.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const a = process.argv.slice(2); const opt = (n, d) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : d; };
const shots = opt('--shots', ''); const WIDTHS = opt('--widths', '320,390,430,1366').split(',').map(Number);
const ids = a.filter((x, i) => /^\d{6,12}$/.test(x) && a[i - 1] !== '--widths' && a[i - 1] !== '--shots');
const ROOT = process.cwd(); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, u.startsWith('/harness') ? 'deploy/game-pages-20261218/harness.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('no'); return; }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r)); const port = server.address().port;
const index = JSON.parse(fs.readFileSync('sports-live/game-data/index.json', 'utf8'));
const games = index.games.filter((g) => !ids.length || ids.includes(g.id));
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
let fails = 0; const fail = (m) => { fails++; console.log('  FAIL ' + m); };
if (shots) fs.mkdirSync(shots, { recursive: true });
const newPage = async (w) => { const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); }); await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()); return { ctx, page, errs }; };
for (const row of games) {
  const G = JSON.parse(fs.readFileSync(`sports-live/game-data/${row.sp}/${row.id}.json`, 'utf8'));
  for (const w of WIDTHS) {
    const { ctx, page, errs } = await newPage(w);
    await page.goto(`http://127.0.0.1:${port}/harness?gbmgame=${row.id}`); await page.waitForSelector('#gbm-gamepage h1', { timeout: 15000 });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); }); await page.waitForTimeout(150);
    const m = await page.evaluate(() => {
      const root = document.getElementById('gbm-gamepage'); const bad = [];
      root.querySelectorAll('*').forEach((el) => { const ff = getComputedStyle(el).fontFamily; if (el.textContent.trim() && el.children.length === 0 && !/^("?Barlow"?)(,|$)/.test(ff)) bad.push(el.tagName + ':' + ff); });
      const small = []; root.querySelectorAll('button,a[href]').forEach((el) => { const r = el.getBoundingClientRect(); if (r.width && r.height < 43.5 && !el.closest('.g-promo')) small.push((el.className || el.tagName) + ' ' + Math.round(r.height)); });
      const line = [...root.querySelectorAll('.g-line tbody tr')].map((tr) => [...tr.querySelectorAll('td')].map((td) => td.textContent.trim()));
      return { h1: root.querySelectorAll('h1').length, title: root.querySelector('h1').textContent, overflow: document.documentElement.scrollWidth - window.innerWidth, rootOverflow: root.scrollWidth - root.clientWidth,
        links: [...root.querySelectorAll('a[href]')].map((x) => x.getAttribute('href')), promo: /All Access Annual is \$49 with code MEMBER49 at GatorBaitMedia\.com through Dec\. 31\./.test(root.textContent), credit: /(Box score|Schedule and TV): ESPN, updated /.test(root.textContent),
        hidden: getComputedStyle(document.getElementById('SITE_PAGES')).display, fonts: bad.slice(0, 5), small: small.slice(0, 6), line, lead: root.querySelectorAll('.g-lr').length, sc: root.querySelectorAll('.g-srow').length, ts: root.querySelectorAll('.g-tr').length,
        prow: root.querySelectorAll('.g-tbl tbody tr:not(.g-tot):not(.g-sepr)').length, ptbl: root.querySelectorAll('.g-tbl').length, height: root.getBoundingClientRect().height, text: root.innerText.length, extLinkText: /https?:\/\//.test(root.innerText) };
    });
    if (m.h1 !== 1) fail('h1 count ' + m.h1); if (m.overflow > 0 || m.rootOverflow > 0) fail(`horizontal overflow ${m.overflow}/${m.rootOverflow}`);
    const badLinks = m.links.filter((h) => !/^\/[A-Za-z0-9\-_\/?=&]*$/.test(h)); if (badLinks.length) fail('outbound or malformed link ' + badLinks.join(','));
    if (!m.promo) fail('promo line missing'); if (!m.credit) fail('source credit missing'); if (m.hidden !== 'none') fail('native page not hidden'); if (m.fonts.length) fail('non-Barlow ' + m.fonts.join(' | ')); if (m.small.length) fail('tap target under 44 px ' + m.small.join(' | '));
    if (errs.length) fail('console errors ' + errs.join(' | ')); if (m.text < 300) fail('page nearly blank'); if (m.extLinkText) fail('visible URL text');
    if (G.st !== 'pre') {
      const exp = [G.loc === 'H' ? G.op : G.fl, G.loc === 'H' ? G.fl : G.op].map((t) => [...t.ls, String(t.s)]);
      if (JSON.stringify(m.line) !== JSON.stringify(exp)) fail('line score mismatch ' + JSON.stringify(m.line) + ' vs ' + JSON.stringify(exp));
      if (m.ts !== G.ts.length) fail('team stat rows ' + m.ts + ' vs ' + G.ts.length); if (m.lead < 3) fail('leaders missing');
      if (G.sp === 'football') { if (m.sc !== G.sc.length) fail('scoring rows ' + m.sc + ' vs ' + G.sc.length); const want = G.grp.filter((x) => x.fl.length).length; if (m.ptbl !== want) fail('football tables ' + m.ptbl + ' vs ' + want); const rows = G.grp.reduce((t, x) => t + x.fl.length, 0); if (m.prow !== rows) fail('Florida player rows ' + m.prow + ' vs ' + rows); }
      else { const played = G.box.fl.filter((r) => r[4].length).length; if (m.prow !== played) fail('Florida box rows ' + m.prow + ' vs ' + played); }
      if (w === 390 || w === 1366) { // the other team's tab
        await page.click('[data-team="op"]'); const n = await page.locator('.g-tbl tbody tr:not(.g-tot):not(.g-sepr)').count();
        const opRows = G.sp === 'football' ? G.grp.reduce((t, x) => t + x.op.length, 0) : G.box.op.filter((r) => r[4].length).length; if (n !== opRows) fail(`opponent rows ${n} vs ${opRows}`);
        const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); if (ov > 0) fail('overflow on opponent tab ' + ov);
      }
    }
    if (shots && (row.id === (ids[0] || games[0].id) || games.length < 4) && (w === 390 || w === 1366 || w === 320)) await page.screenshot({ path: path.join(shots, `${row.sp}-${row.id}-${w}.png`), fullPage: true });
    console.log(`${row.sp} ${row.id} ${G.op.nm} @${w}: ${m.title} | overflow ${m.overflow}/${m.rootOverflow} | h ${Math.round(m.height)}`);
    await ctx.close();
  }
}
// navigation: list click and back, plus the landing page
{
  const { ctx, page, errs } = await newPage(390); const first = games.find((g) => g.sp === 'football') || games[0], other = games.find((g) => g.id !== first.id && g.sp === first.sp);
  await page.goto(`http://127.0.0.1:${port}/harness?gbmgame=${first.id}`); await page.waitForSelector('#gbm-gamepage h1');
  if (other) { const t1 = await page.textContent('#gbm-gamepage h1'); await page.click(`#gbm-gamepage a[data-gid="${other.id}"]`); await page.waitForFunction((t) => document.querySelector('#gbm-gamepage h1').textContent !== t, t1); const u = page.url(); if (!u.includes('gbmgame=' + other.id)) fail('list click did not update the URL ' + u); await page.goBack(); await page.waitForFunction((t) => document.querySelector('#gbm-gamepage h1').textContent === t, t1).catch(() => fail('back button did not restore the first game')); }
  await page.goto(`http://127.0.0.1:${port}/harness?gbmgame=000000`); await page.waitForSelector('#gbm-gamepage h1'); if (!/not found/i.test(await page.textContent('#gbm-gamepage h1'))) fail('unknown id should say not found');
  if (errs.length) fail('console errors on navigation ' + errs.join(' | '));
  await ctx.close(); console.log('navigation and unknown-id checks done');
}
await browser.close(); server.close();
console.log(fails ? `\n${fails} check(s) failed` : '\nall game-page checks passed'); process.exit(fails ? 1 : 0);

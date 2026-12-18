#!/usr/bin/env node
// Browser QA for the roster section. Two modes:
//   fixture (default): serves a stand-in Wix page at https://www.gatorbaitmedia.com/<route> that carries the REAL loader embed, routes the
//     jsDelivr requests to files in this checkout (so SRI is really checked), and runs the checks at 320 / 390 / 430 / 1366.
//   live: node tools/rosters/qa-rosters.mjs --live [origin] [--path /policies] : opens the roster route on the real site, or (with --path) an existing page with ?gbmroster=football.
// Usage: NODE_PATH=/opt/node22/lib/node_modules node tools/rosters/qa-rosters.mjs [--shots DIR] [--live [origin]] [--sha <40hex>]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { loaderHtml, ROUTES } from './make-loader.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const a = process.argv.slice(2);
const opt = (n) => { const i = a.indexOf('--' + n); return i > -1 ? a[i + 1] : ''; };
const live = a.includes('--live');
const origin = (live && a[a.indexOf('--live') + 1] && !a[a.indexOf('--live') + 1].startsWith('--') ? a[a.indexOf('--live') + 1] : 'https://www.gatorbaitmedia.com').replace(/\/$/, '');
const shots = opt('shots'); if (shots) fs.mkdirSync(shots, { recursive: true });
const sha = opt('sha') || execSync('git rev-parse HEAD', { cwd: ROOT }).toString().trim();
const PAGES = [['/florida-football-roster', 'football', 100]];
const SIZES = [[320, 700], [390, 844], [430, 932], [1366, 900]];
const fixture = (loader) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wix page</title><style>body{margin:0;font-family:Arial}#gbm-site-header{height:64px;background:#10264b}#SITE_PAGES{min-height:600px;background:#eee}</style>${loader}</head><body><div id="gbm-site-header"></div><div id="SITE_CONTAINER"><div id="SITE_PAGES"><h1>Page not found</h1></div></div></body></html>`;

let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('  FAIL', m); } else console.log('  ok  ', m); };
const browser = await chromium.launch();
for (const [route, sport, min] of PAGES) {
  for (const [w, h] of SIZES) {
    console.log(`${route} @${w}`);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: !live && w < 800, hasTouch: !live && w < 800 });
    const page = await ctx.newPage();
    const errors = []; page.on('pageerror', (e) => { if (!/wixTagManager/.test(String(e))) errors.push(String(e)); });
    if (!live) {
      await page.route('https://www.gatorbaitmedia.com' + route, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: fixture(loaderHtml(sha)) }));
      await page.route(/https:\/\/[a-z]+\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/(.*)/, (r) => {
        const rel = r.request().url().match(/@[0-9a-f]{40}\/(.*?)(\?|$)/)[1];
        const f = path.join(ROOT, rel); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: 'no' });
        r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': rel.endsWith('.js') ? 'application/javascript' : rel.endsWith('.json') ? 'application/json' : 'image/webp' }, body: fs.readFileSync(f) });
      });
      await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    }
    await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    const lp = opt('path'); await page.goto(live ? origin + (lp ? lp + '?gbmroster=football&cb=' : route + '?cb=') + Date.now() : 'https://www.gatorbaitmedia.com' + route, { waitUntil: 'load' });
    await page.waitForSelector('#gbm-rs tbody tr, #gbm-rs .cards .card', { timeout: 20000 }).catch(() => { });
    await page.waitForTimeout(1200);
    const r = await page.evaluate(() => {
      const m = document.getElementById('gbm-rs'); if (!m) return { mounted: false };
      const vis = (el) => el && el.offsetParent !== null;
      const cards = m.querySelectorAll('.cards .card').length, rows = m.querySelectorAll('tbody tr').length;
      const hrefs = [...m.querySelectorAll('a[href]')].map((x) => x.getAttribute('href'));
      const imgs = [...m.querySelectorAll('img.ph')]; const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).length;
      const small = [...m.querySelectorAll('button,select,input,a')].filter((e) => e.offsetParent !== null && e.getBoundingClientRect().height < 40 && !e.closest('.cards') && !e.closest('td')).length;
      return { mounted: true, cards, rows, hrefs, imgs: imgs.length, broken, small, sw: document.documentElement.scrollWidth, iw: innerWidth, cls: window.__cls, promo: /MEMBER49/.test(m.textContent), credit: /Roster: ESPN \/ FloridaGators\.com, updated/.test(m.textContent), photo: /Photo: Florida Athletics/.test(m.textContent), fonts: getComputedStyle(m).fontFamily, count: m.querySelector('.cnt').textContent, body: parseFloat(getComputedStyle(m.querySelector('.c-l') || m.querySelector('td')).fontSize) };
    });
    ok(r.mounted, 'section mounted');
    if (r.mounted) {
      const n = w >= 900 ? r.rows : r.cards;
      ok(n >= min, `${n} rows visible (>= ${min})`);
      ok(r.hrefs.every((h) => h.startsWith('/')), `no outbound links (${r.hrefs.length} internal links)`);
      ok(r.sw <= r.iw, `no horizontal overflow (${r.sw} <= ${r.iw})`);
      ok(r.promo && r.credit && r.photo, 'promo bar, roster credit and photo credit are plain text');
      ok(/Barlow/.test(r.fonts), 'Barlow font stack');
      ok(r.broken === 0, `headshots load (${r.imgs} in view or lazy, ${r.broken} broken)`);
      ok(r.cls < 0.1, `layout shift ${r.cls.toFixed(3)} < 0.1`);
      ok(r.body >= 14, `text size ${r.body}px`);
      if (w === 390 || w === 1366) {
        await page.fill('#gbm-rs .q', 'chiles');
        const c1 = await page.evaluate(() => document.querySelector('#gbm-rs .cnt').textContent);
        ok(/of \d+/.test(c1), `search filters ("${c1}")`);
        await page.fill('#gbm-rs .q', '');
        await page.click('#gbm-rs .tab[data-g]:nth-of-type(2)');
        const c2 = await page.evaluate(() => document.querySelector('#gbm-rs .cnt').textContent);
        ok(/of \d+/.test(c2), `position tab filters ("${c2}")`);
        await page.click('#gbm-rs .tab[data-g="All"]');
        await page.selectOption('#gbm-rs .srt', 'name');
        const first = await page.evaluate(() => (document.querySelector('#gbm-rs .cards .c-nm, #gbm-rs tbody .nm') || {}).textContent);
        console.log('  sort by last name, first row:', first);
      }
    }
    ok(errors.length === 0, 'no script errors' + (errors.length ? ': ' + errors[0] : ''));
    if (shots) await page.screenshot({ path: path.join(shots, `${sport}-${w}.png`), fullPage: false });
    await ctx.close();
  }
}
await browser.close();
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exit(fails ? 1 : 0);

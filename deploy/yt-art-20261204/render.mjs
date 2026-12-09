// Render the 19 YouTube art masters from the HTML/CSS/SVG templates with Playwright Chromium.
// Usage: node deploy/yt-art-20261204/render.mjs [piece-id ...]
// Masters go to $YT_MASTERS (default: the session scratchpad path below); then run export.py.
// A piece fails (exit 1) if any Barlow face is missing, a text node falls back to another font, or an image fails.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
let chromium;
for (const p of ['playwright', '/opt/node22/lib/node_modules/playwright', '/opt/node-tools/node_modules/playwright']) {
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) throw new Error('playwright not found');

const here = path.dirname(fileURLToPath(import.meta.url));
const PIECES = require(path.join(here, 'templates/pieces.js'));
const MASTERS = process.env.YT_MASTERS || '/tmp/claude-0/-home-user-gatorbait-media-redesign/cd3b0a89-2678-5856-96f6-cbc2d6d437c6/scratchpad/yt-art-20261204/masters';
fs.mkdirSync(MASTERS, { recursive: true });
const SIZE = { cover: [1280, 720], banner: [1280, 720], podcast: [1000, 1000], icon: [800, 800] }; // css px, rendered at 2x
const only = process.argv.slice(2);

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 1280, height: 720 } });
const report = [];
let failed = 0;
for (const p of PIECES) {
  if (only.length && !only.includes(p.id)) continue;
  const [w, h] = SIZE[p.kind];
  const page = await ctx.newPage();
  await page.setViewportSize({ width: w, height: h });
  const url = pathToFileURL(path.join(here, 'templates', p.channel + '.html')).href + '?id=' + encodeURIComponent(p.id);
  await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const r = await page.evaluate(() => {
    const rep = window.__report;
    // Every visible text node must compute to a Barlow family.
    const bad = [];
    document.querySelectorAll('#art *').forEach(el => {
      const own = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
      if (!own) return;
      const fam = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
      if (fam !== 'Barlow' && fam !== 'Barlow Condensed') bad.push(el.className + ':' + fam);
    });
    const crit = Array.from(document.querySelectorAll('.critical')).map(el => { const b = el.getBoundingClientRect(); return { cls: el.className, x: b.x, y: b.y, w: b.width, h: b.height }; });
    return { ...rep, badFamilies: bad, critical: crit };
  });
  const need = ['Barlow Condensed 900', 'Barlow Condensed 800', 'Barlow 500', 'Barlow 600'];
  const missing = need.filter(f => !r.loadedFaces.includes(f));
  const checks = Object.values(r.check).every(Boolean);
  const imgFail = r.imgs.filter(i => !i.ok);
  let safeFail = [];
  if (p.kind === 'banner') { // centered 1235x338 of 2560x1440 = 617.5x169 css px
    const sx0 = (1280 - 617.5) / 2, sy0 = (720 - 169) / 2;
    safeFail = r.critical.filter(c => c.x < sx0 - 0.5 || c.y < sy0 - 0.5 || c.x + c.w > sx0 + 617.5 + 0.5 || c.y + c.h > sy0 + 169 + 0.5);
  }
  const ok = checks && !missing.length && !r.badFamilies.length && !imgFail.length && !safeFail.length;
  if (!ok) failed++;
  const file = path.join(MASTERS, (p.kind === 'podcast' ? 'tbms_podcast' : p.id) + '_master.png');
  if (ok) await page.locator('#art').screenshot({ path: file });
  report.push({ id: p.id, ok, fontsCheck: r.check, loadedFaces: r.loadedFaces, missing, badFamilies: r.badFamilies, imgFail, safeFail, critical: r.critical, file: ok ? file : null });
  console.log((ok ? 'OK  ' : 'FAIL') + ' ' + p.id + (ok ? '' : ' ' + JSON.stringify({ missing, bad: r.badFamilies, imgFail, safeFail, check: r.check })));
  await page.close();
}
await browser.close();
fs.writeFileSync(path.join(MASTERS, 'render-report.json'), JSON.stringify(report, null, 2));
if (failed) { console.error(failed + ' piece(s) failed'); process.exit(1); }

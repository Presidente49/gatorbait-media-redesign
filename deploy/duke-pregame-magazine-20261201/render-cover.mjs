#!/usr/bin/env node
// Renders the Florida-Duke pregame cover to PNG from the built bundle itself (so the PNG and the page cannot differ).
// Sizes: 1600x900 (landscape master), 1200x630 (share card), 1080x1350 (4:5 feed/portrait, the phone layout at 2x), 390x488 (phone thumbnail check).
// Logos load from a.espncdn.com (the same ESPN logo files the Game Center uses). Usage: node deploy/duke-pregame-magazine-20261201/render-cover.mjs [outdir]
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(process.env.PLAYWRIGHT_DIR || '/opt/node-tools/node_modules/playwright')); }
const out = process.argv[2] || 'assets/magazine/duke-pregame-20261201'; mkdirSync(out, { recursive: true });
const bundle = readFileSync('sports-live/magazine-duke.js', 'utf8'), frame = readFileSync('sports-live/magazine-duke-frame.html', 'utf8');
const jobs = [['cover-1600x900', 1600, 900, 1, ''], ['cover-1200x630', 1200, 630, 1, 'dk-og'], ['cover-1080x1350', 540, 675, 2, ''], ['cover-390x488', 390, 488, 1, '']];
const browser = await chromium.launch();
for (const [name, w, h, dsf, cls] of jobs) {
  const ctx = await browser.newContext({ viewport: { width: w, height: Math.max(h, 900) }, deviceScaleFactor: dsf });
  const page = await ctx.newPage();
  await page.route('**/*', (route) => { const u = route.request().url();
    if (u === 'https://qa.local/magazine') return route.fulfill({ contentType: 'text/html', body: frame });
    if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: bundle });
    return route.continue(); });
  await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
  await page.waitForSelector('#pm-cover .dk-art');
  await page.addStyleTag({ content: '#gbm-magazine-page.pg .pg-wrap{max-width:none!important;padding:0!important}#gbm-magazine-page.pg{background:#040817!important}#gbm-magazine-page.pg .dk-cover{border:0!important;border-radius:0!important;box-shadow:none!important}' });
  await page.evaluate((c) => { if (c) document.querySelector('#pm-cover').classList.add(c); }, cls);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.querySelectorAll('#pm-cover img')].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))); });
  await page.waitForTimeout(400);
  const el = page.locator('#pm-cover .dk-art');
  const box = await el.boundingBox();
  await el.screenshot({ path: `${out}/${name}.png`, animations: 'disabled' });
  console.log(name, Math.round(box.width * dsf) + 'x' + Math.round(box.height * dsf));
}
await browser.close();

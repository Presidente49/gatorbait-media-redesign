// Rebuild: node deploy/magazine-20261224/poem-sleigh/render.mjs   (from the repo root; chromium via playwright)
import { createRequire } from 'node:module'; import { fileURLToPath, pathToFileURL } from 'node:url'; import path from 'node:path'; import fs from 'node:fs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../../../assets/creative/magazine-20261224');
const jobs = [['banner', 2400, 775, '', 'poem-sleigh-2400x775.jpg'], ['post', 1920, 1080, '', 'poem-sleigh-1920x1080.jpg'],
  ['banner', 2400, 775, 'gators', 'poem-sleigh-gators-2400x775.jpg'], ['post', 1920, 1080, 'gators', 'poem-sleigh-gators-1920x1080.jpg']];
const browser = await chromium.launch();
for (const [v, width, height, team, name] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(here, 'sleigh.html')).href + '?v=' + v + '&team=' + team);
  await page.waitForFunction(() => document.title.startsWith('ready:'));
  const reindeer = (await page.title()).split(':')[1];
  let quality = 88, file = path.join(out, name);
  for (;;) { await page.screenshot({ path: file, type: 'jpeg', quality }); if (fs.statSync(file).size < 690e3 || quality <= 80) break; quality -= 2; }
  console.log(name, `${width}x${height}`, team || 'reindeer', 'drawn:', reindeer, 'quality', quality, Math.round(fs.statSync(file).size / 1024) + ' KB');
  await page.close();
}
await browser.close();

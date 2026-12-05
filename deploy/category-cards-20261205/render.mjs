import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const cards = JSON.parse(fs.readFileSync(path.join(dir, 'cards.json'), 'utf8'));
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })).newPage();
for (const c of cards) {
  const qs = new URLSearchParams({ kicker: c.kicker, title: c.title, sub: c.sub, img: c.img, fx: c.fx, fy: c.fy, z: c.z || 1, blur: c.blur || 0, credit: c.credit || '' });
  await p.goto('file://' + path.join(dir, 'card.html') + '?' + qs, { waitUntil: 'networkidle' });
  await p.waitForSelector('body[data-ready="1"]');
  await p.waitForTimeout(400);
  const fonts = await p.evaluate(() => [document.fonts.check('800 100px "Barlow Condensed"'), document.fonts.check('600 40px "Barlow"')]);
  if (!fonts[0] || !fonts[1]) throw new Error('Barlow not loaded for ' + c.slug);
  await p.locator('#card').screenshot({ path: path.join(dir, 'out', `category-${c.slug}.jpg`), type: 'jpeg', quality: 90 });
  console.log('ok', c.slug);
}
await b.close();

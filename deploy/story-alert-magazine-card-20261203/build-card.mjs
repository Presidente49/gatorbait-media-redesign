// Renders cover.html to the 1600 x 900 JPEG the story-alert email uses for its Magazine block.
// Usage (repo root): node deploy/story-alert-magazine-card-20261203/build-card.mjs [out.jpg]
// Needs Playwright with Chromium (preinstalled in the cloud container) and Python Pillow for the PNG to JPEG step.
// Nothing here touches Wix, sends mail or posts; it renders a local file.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] || resolve(here, '../../assets/magazine/2026-12-03-email-card-signing-day-1600x900.jpg'));
const png = out.replace(/\.jpg$/, '.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve(here, 'cover.html')).href);
await page.evaluate(() => document.fonts.ready);
const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight));
await page.locator('#card').screenshot({ path: png });
await browser.close();
console.log('fonts loaded:', fonts.join(', '));

execFileSync('python3', ['-I', '-c', `
from PIL import Image
im = Image.open(${JSON.stringify(png)}).convert('RGB')
assert im.size == (1600, 900), im.size
im.save(${JSON.stringify(out)}, 'JPEG', quality=90, optimize=True, progressive=True, subsampling=0)
print('wrote', ${JSON.stringify(out)}, im.size)
`], { stdio: 'inherit' });

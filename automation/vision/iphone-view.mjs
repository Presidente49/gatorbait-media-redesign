// iPhone view of the live site in WebKit, Safari's engine, on a Mac runner.
// Reads automation/vision/iphone-view.request.json; writes pictures and report.json to build/iphone-view.
// It never types into a form and never presses pay.
import { webkit, devices } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.gatorbaitmedia.com';
const OUT = 'build/iphone-view';
const req = JSON.parse(readFileSync('automation/vision/iphone-view.request.json', 'utf8'));
mkdirSync(OUT, { recursive: true });
const slug = (p) => p.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '').slice(0, 40) || 'home';
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 72 }).catch(() => {});
const state = (page) => page.evaluate(() => {
  const inView = [...document.images].filter((i) => {
    const r = i.getBoundingClientRect();
    return r.width > 30 && r.height > 30 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(i).visibility !== 'hidden';
  });
  return {
    look: document.documentElement.getAttribute('data-gbn'),
    width: innerWidth,
    pageWidth: document.documentElement.scrollWidth,
    viewport: document.querySelector('meta[name=viewport]')?.content || null,
    picturesInView: inView.length,
    picturesNotLoaded: inView.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => (i.currentSrc || i.src).slice(-70)),
    background: getComputedStyle(document.body).backgroundColor
  };
}).catch((e) => ({ error: String(e).slice(0, 160) }));

const browser = await webkit.launch();
const report = { at: new Date().toISOString(), engine: 'WebKit ' + browser.version(), pages: [] };

for (const path of req.paths || []) {
  const context = await browser.newContext({ ...devices['iPhone 15'] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  const name = slug(path);
  const row = { path, errors };
  const started = Date.now();
  try {
    const early = [1500, 3500].map((ms) => new Promise((done) => setTimeout(async () => { await shot(page, `${name}-0-at-${ms}ms`); done(); }, ms)));
    await page.goto(SITE + path, { waitUntil: 'load', timeout: 60000 });
    row.loadMs = Date.now() - started;
    await Promise.all(early);
    await page.waitForTimeout(5000);
    await shot(page, `${name}-1-top`);
    row.top = await state(page);
    for (let i = 1; i <= 3; i++) {
      await page.evaluate((y) => scrollTo(0, y), i * 720);
      await page.waitForTimeout(1500);
      await shot(page, `${name}-${i + 1}-down${i}`);
    }
    row.lower = await state(page);
    // A frozen page cannot answer this within three seconds.
    row.responsive = await Promise.race([page.evaluate(() => 1).then(() => true), new Promise((r) => setTimeout(() => r(false), 3000))]);
  } catch (e) {
    row.failed = String(e).slice(0, 200);
  }
  report.pages.push(row);
  await context.close();
}

if (req.join) {
  const context = await browser.newContext({ ...devices['iPhone 15'] });
  const page = await context.newPage();
  const row = { path: 'join: plans to checkout' };
  try {
    await page.goto(SITE + '/pricing-plans', { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(7000);
    const button = page.locator('[data-hook="plan-cta"]').first();
    await button.scrollIntoViewIfNeeded({ timeout: 5000 });
    await shot(page, 'join-1-plans');
    await button.tap({ timeout: 6000 });
    await page.waitForURL(/checkout/, { timeout: 20000 });
    await page.waitForTimeout(10000);
    await shot(page, 'join-2-checkout');
    row.checkout = await page.evaluate(() => {
      const email = [...document.querySelectorAll('input')].find((x) => /email/i.test(x.getAttribute('aria-label') || x.name || x.type));
      return {
        emailBoxTop: email ? Math.round(email.getBoundingClientRect().top) : null,
        screenHeight: innerHeight,
        total: (/Total\s+\$[\d.]+/.exec(document.body.innerText) || [null])[0],
        look: document.documentElement.getAttribute('data-gbn')
      };
    });
  } catch (e) {
    row.failed = String(e).slice(0, 200);
    await shot(page, 'join-failed');
  }
  report.pages.push(row);
  await context.close();
}

await browser.close();
writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

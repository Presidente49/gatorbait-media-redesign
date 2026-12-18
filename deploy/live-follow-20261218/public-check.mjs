// Real public pages, no fixtures. Not live (real Worker) -> zero nodes; ?gblive=1 preview -> card. usage: node public-check.mjs
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs'; import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname); const out = [];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const w of (process.env.W ? [+process.env.W] : [390, 1366])) for (const route of (process.env.R ? [process.env.R] : ['/', '/about', '/magazine'])) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'] } : { viewport: { width: w, height: 800 } }); const p = await c.newPage(); const reqs = [];
  p.on('request', r => { if (/live-now|live-follow/.test(r.url())) reqs.push(r.url().replace('https://', '').slice(0, 50)) });
  await p.goto('https://www.gatorbaitmedia.com' + route + '?pc=' + Date.now(), { waitUntil: 'load' }); await p.waitForTimeout(7000);
  const off = await p.evaluate(() => ({ loader: !!document.getElementById('gbm-lf-loader'), ours: [...document.querySelectorAll('[id^=gbm-lf]')].map(e => e.id), card: !!document.getElementById('gbm-lf') }));
  const row = { w, route, notLive: off, reqs: [...reqs] };
  await p.goto('https://www.gatorbaitmedia.com' + route + '?gblive=1&pc=' + Date.now(), { waitUntil: 'load' }); await p.waitForTimeout(6000);
  row.preview = await p.evaluate(() => { const r = document.getElementById('gbm-lf'); return r ? { text: r.querySelector('.lf-t').textContent, pill: r.classList.contains('lf-pill'), rect: [Math.round(r.getBoundingClientRect().width), Math.round(r.getBoundingClientRect().height)], overflow: document.documentElement.scrollWidth - innerWidth } : null });
  if (route === '/magazine') await p.screenshot({ path: path.join(D, `results/public-preview-${w}.png`) });
  out.push(row); console.log(JSON.stringify(row)); await c.close();
}
fs.writeFileSync(path.join(D, 'results/public-check.json'), JSON.stringify(out, null, 1)); await b.close();

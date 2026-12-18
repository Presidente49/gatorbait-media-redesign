// Real Worker + real pinned bundle (jsDelivr, SRI) with the loader injected into the live page. usage: node real-e2e.mjs
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs'; import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname), loader = fs.readFileSync(path.join(D, 'candidate/embed.html'), 'utf8');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const w of [390, 1366]) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'] } : { viewport: { width: w, height: 800 } }); const p = await c.newPage();
  await p.route(u => u.hostname === 'www.gatorbaitmedia.com' && u.pathname === '/about', async r => { if (r.request().resourceType() !== 'document') return r.continue(); const resp = await r.fetch(); await r.fulfill({ response: resp, body: (await resp.text()).replace('</head>', loader + '</head>') }) });
  await p.goto('https://www.gatorbaitmedia.com/about?qa=' + Date.now(), { waitUntil: 'domcontentloaded' });
  const ok = await p.waitForSelector('#gbm-lf', { timeout: 45000 }).then(() => true).catch(() => false);
  const r = ok ? await p.evaluate(() => ({ text: document.querySelector('#gbm-lf .lf-t').textContent, pill: document.getElementById('gbm-lf').classList.contains('lf-pill'), bundle: document.getElementById('gbm-lf-bundle').src.slice(0, 70) })) : null;
  if (ok && w === 1366) { await p.click('#gbm-lf .lf-v'); await p.waitForSelector('#gbm-lf iframe', { timeout: 5000 }); r.iframe = await p.$eval('#gbm-lf iframe', f => f.src); await p.waitForTimeout(2500); await p.screenshot({ path: path.join(D, 'results/real-live-1366-playing.png') }); }
  console.log(w, ok, JSON.stringify(r)); await c.close();
}
await b.close();

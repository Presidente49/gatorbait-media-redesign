// CLS A/B on one route: same document proxy, loader off (ctrl) vs on+live (live). usage: node cls-ab.mjs <route> <width> <runs>
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs'; import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname), loader = fs.readFileSync(path.join(D, 'candidate/embed-local.html'), 'utf8'), bundle = fs.readFileSync(path.join(D, '../../sports-live/live-follow.js'));
const [route, W, N] = process.argv.slice(2); const w = +W;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const out = { ctrl: [], live: [] };
for (let i = 0; i < +N; i++) for (const mode of ['ctrl', 'live']) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'], viewport: { width: w, height: 800 } } : { viewport: { width: w, height: 800 } }); const p = await c.newPage();
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) });
  await p.route(u => u.hostname === 'www.gatorbaitmedia.com' && u.pathname === route, async r => { if (r.request().resourceType() !== 'document') return r.continue(); const resp = await r.fetch(); const t = await resp.text(); await r.fulfill({ response: resp, body: mode === 'live' ? t.replace('</head>', loader + '</head>') : t }) });
  await p.route(/jsdelivr\.net\/gh\/.*live-follow\.js/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: bundle }));
  await p.route(/live-now\.gatorbaitmedia/, r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":true,"videoId":"4mtQLup8NdY","title":"Test"}' }));
  await p.goto('https://www.gatorbaitmedia.com' + route + '?ab=' + Date.now(), { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(10000);
  out[mode].push(await p.evaluate(() => +window.__cls.toFixed(4)) + (mode === 'live' ? (await p.evaluate(() => document.getElementById('gbm-lf') ? '' : '(no card)')) : '')); await c.close();
}
console.log(route, w, JSON.stringify(out)); await b.close();

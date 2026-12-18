// Same pages, same fixture proxy, NO loader: baseline CLS + console errors to compare with qa.mjs.  usage: node control.mjs
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname);
const ROUTES = ['/', '/post/florida-won-both-halves-at-florida-state', '/magazine', '/recruiting', '/about'];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const rows = [];
for (const w of [390, 1366]) for (const route of ROUTES) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'], viewport: { width: w, height: 800 } } : { viewport: { width: w, height: 800 } });
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 100))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 100)); });
  await p.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) } catch (e) {} });
  await p.goto('https://www.gatorbaitmedia.com' + route + '?qa=' + Date.now(), { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(9000);
  const r = { w, route, cls: await p.evaluate(() => +window.__cls.toFixed(4)), errKinds: [...new Set(errs.map(e => e.slice(0, 50)))] }; rows.push(r); console.log(JSON.stringify(r)); await c.close();
}
fs.writeFileSync(path.join(D, 'results/control.json'), JSON.stringify(rows, null, 1)); await b.close();

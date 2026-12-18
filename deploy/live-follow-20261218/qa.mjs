// Live-site fixture QA: real gatorbaitmedia.com pages, loader injected into the document, Worker faked (or real with --real).
// usage: node qa.mjs [--real]
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict';
const D = path.dirname(new URL(import.meta.url).pathname), OUT = path.join(D, 'results'), REAL = process.argv.includes('--real');
const loader = fs.readFileSync(path.join(D, 'candidate/embed-local.html'), 'utf8');
const bundle = fs.readFileSync(path.join(D, '../../sports-live/live-follow.js'));
const ROUTES = ['/', '/post/florida-won-both-halves-at-florida-state', '/magazine', '/recruiting', '/about'];
const LIVE = { live: true, videoId: '4mtQLup8NdY', title: 'The Buddy Martin Show: Gators, Playoff Picks and More', asOf: 'x' };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const rows = [];
async function mk(w, state, route, opts = {}) {
  const c = await b.newContext(w < 821 ? { ...devices['iPhone 13'], viewport: { width: w, height: 800 } } : { viewport: { width: w, height: 800 } });
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 140))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 140)); });
  await p.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) } catch (e) {} });
  await p.route(u => u.hostname === 'www.gatorbaitmedia.com', async r => {
    if (r.request().resourceType() !== 'document' || opts.control) return r.continue();
    const resp = await r.fetch(); let t = await resp.text(); const n = t.replace('</head>', loader + '</head>'); if (n === t) console.log('WARN no </head>');
    await r.fulfill({ response: resp, body: n });
  });
  await p.route(/jsdelivr\.net\/gh\/.*live-follow\.js/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: bundle }));
  if (!REAL) await p.route(/live-now\.gatorbaitmedia\.workers\.dev/, r => state.get() ? r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(state.get()) }) : r.fulfill({ status: 200, contentType: 'application/json', body: '{"live":false}' }));
  return { c, p, errs };
}
for (const w of (process.env.W ? process.env.W.split(',').map(Number) : [320, 390, 430, 1366])) for (const route of (process.env.R ? process.env.R.split(',') : ROUTES)) {
  let live = null; const st = { get: () => live };
  const { c, p, errs } = await mk(w, st, route);
  live = LIVE;
  await p.goto('https://www.gatorbaitmedia.com' + route + '?qa=' + Date.now(), { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#gbm-lf', { timeout: 40000 });
  await p.waitForTimeout(1500);
  const m = await p.evaluate(() => {
    const r = document.getElementById('gbm-lf'), q = s => r.querySelectorAll(s), bb = r.getBoundingClientRect(), hb = document.getElementById('gbm-hbar'), hbr = hb && getComputedStyle(hb).display !== 'none' ? hb.getBoundingClientRect() : null;
    const taps = [...r.querySelectorAll('button,a')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()).map(x => [Math.round(x.width), Math.round(x.height)]);
    return { pill: r.classList.contains('lf-pill'), w: Math.round(bb.width), h: Math.round(bb.height), right: Math.round(innerWidth - bb.right), bottomGap: Math.round(innerHeight - bb.bottom), hbarShown: !!hbr, hbarTop: hbr && Math.round(hbr.top), cardTop: Math.round(bb.top),
      overlapHbar: !!(hbr && bb.bottom > hbr.top + 1), overflow: document.documentElement.scrollWidth - innerWidth, minTap: Math.min(...taps.map(t => t[1])), minTapW: Math.min(...taps.map(t => t[0])),
      fonts: [...new Set([...r.querySelectorAll('*')].filter(e => e.textContent.trim() && e.children.length === 0).map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '')))],
      text: r.querySelector('.lf-t').textContent, promo: (r.querySelector('.lf-p') || {}).textContent || null, sr: r.querySelector('.lf-sr').textContent, ext: [...r.querySelectorAll('a')].map(a => a.href), z: getComputedStyle(r).zIndex, minFontEl: (([...r.querySelectorAll('*')].filter(e => e.textContent.trim() && e.children.length === 0).sort((a, b) => parseFloat(getComputedStyle(a).fontSize) - parseFloat(getComputedStyle(b).fontSize))[0]) || {}).className, minFont: Math.min(...[...r.querySelectorAll('*')].filter(e => e.textContent.trim() && e.children.length === 0).map(e => parseFloat(getComputedStyle(e).fontSize))) };
  });
  const row = { w, route, ...m, cls: await p.evaluate(() => +window.__cls.toFixed(4)), errs: [...new Set(errs)].filter(e => !/wixTagManager/.test(e)) };
  if (route === '/' || route === '/magazine') { if (w === 390 || w === 1366) await p.screenshot({ path: path.join(OUT, `qa-live-${w}-${route.replace(/\W+/g, '_')}.png`) }); }
  if (w === 390 && m.pill) { await p.click('#gbm-lf .lf-go'); await p.waitForTimeout(300); if (route === '/') await p.screenshot({ path: path.join(OUT, 'qa-live-390-expanded.png') }); row.expandedH = await p.evaluate(() => Math.round(document.getElementById('gbm-lf').getBoundingClientRect().height)); }
  rows.push(row); console.log(JSON.stringify(row));
  if (route === '/about' && (w === 390 || w === 1366)) {
    // persistence across SPA navigation, dismiss memory, hidden routes, stream end, new stream
    await p.evaluate(() => { document.getElementById('gbm-lf').__tag = 7 });
    let persisted = null;
    const hrefs = await p.$$eval('a[data-testid="linkElement"]', as => as.map(a => a.href).filter(h => /^https:\/\/www\.gatorbaitmedia\.com\/(magazine|recruiting|the-buddy-martin-show|about|contact|pricing-plans)/.test(h) && !/about\/?$|pricing-plans/.test(h)));
    console.log('nav candidates', hrefs.slice(0, 5));
    if (hrefs.length) { await p.evaluate(() => { window.__m = 1 });
      const h = new URL(hrefs[0]).pathname; await p.evaluate(h => { const a = [...document.querySelectorAll('a[data-testid="linkElement"]')].find(x => new URL(x.href).pathname === h); a.click() }, h);
      await p.waitForTimeout(4000); persisted = await p.evaluate(n => ({ path: location.pathname, sameDocument: window.__m === 1, sameNode: !!(document.getElementById('gbm-lf') || {}).__tag })); }
    await p.evaluate(() => history.pushState({}, '', '/checkout')); await p.waitForTimeout(1200); const onCheckout = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    await p.evaluate(() => history.pushState({}, '', '/pricing-plans/some-plan')); await p.waitForTimeout(1200); const onPlan = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    await p.evaluate(() => history.pushState({}, '', '/pricing-plans')); await p.waitForTimeout(1200); const onPlans = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    await p.evaluate(() => history.pushState({}, '', '/about')); await p.waitForTimeout(1200);
    // dismiss
    console.log('before dismiss', JSON.stringify({ persisted, onCheckout, onPlan, onPlans, path: await p.evaluate(() => location.pathname + ' root=' + !!document.getElementById('gbm-lf')) }));
    await p.click('#gbm-lf .lf-x', { timeout: 8000 }); const afterX = await p.evaluate(() => ({ root: !!document.getElementById('gbm-lf'), css: !!document.getElementById('gbm-lf-css') }));
    await p.evaluate(() => history.pushState({}, '', '/recruiting')); await p.waitForTimeout(1200); const afterNav = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000); const afterReload = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    live = { ...LIVE, videoId: 'Zhc4Xr_QXRY', title: 'Next stream' }; await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000); const nextStream = await p.evaluate(() => !!document.getElementById('gbm-lf'));
    live = null; await p.evaluate(() => 0); await p.waitForTimeout(100);
    // stream ends: poll again (60 s timer) -> node removed
    await p.evaluate(() => { window.__GBM_LF__.update(null) }); const gone = await p.evaluate(() => ({ root: !!document.getElementById('gbm-lf'), css: !!document.getElementById('gbm-lf-css') }));
    rows.push({ w, route: 'STATE', persisted, onCheckout, onPlan, onPlans, afterX, afterNav, afterReload, nextStream, gone });
  }
  await c.close();
}
fs.writeFileSync(path.join(OUT, REAL ? 'qa-real.json' : 'qa.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
await b.close();

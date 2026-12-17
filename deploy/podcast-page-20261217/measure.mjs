// Before/after on the live page with the candidate embeds swapped into the served HTML (route-intercept fixture).
// usage: node measure.mjs <before|after> <390|1366> [runs] [outDir]
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const [mode, W, RUNS = '3', OUT = '.'] = process.argv.slice(2), w = +W, D = path.dirname(new URL(import.meta.url).pathname);
const rd = f => fs.readFileSync(path.join(D, f), 'utf8');
const SWAPS = [['live/390d4907-rev4.html', 'candidate/390d4907.html'], ['live/cc6bc2c2-rev5.html', 'candidate/cc6bc2c2.html']].map(([a, b]) => [rd(a), rd(b)]);
const esc = s => JSON.stringify(s).slice(1, -1);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const WIN = w < 821 ? 25000 : 15000, res = [];
for (let i = 0; i < +RUNS; i++) {
  const mobile = w < 821;
  const c = await b.newContext(mobile ? { ...devices['iPhone 13'], viewport: { width: w, height: 900 } } : { viewport: { width: w, height: 900 } });
  const p = await c.newPage(); const cdp = await c.newCDPSession(p);
  await cdp.send('Network.enable');
  if (mobile) { await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
  let swaps = 0;
  if (mode === 'after') await p.route(/the-buddy-martin-show/, async r => {
    if (r.request().resourceType() !== 'document') return r.continue();
    const resp = await r.fetch(); let t = await resp.text();
    for (const [o, n] of SWAPS) for (const [x, y] of [[o, n], [esc(o), esc(n)]]) if (t.includes(x)) { t = t.split(x).join(y); swaps++; }
    r.fulfill({ response: resp, body: t });
  });
  const reqs = new Map(), t0 = { v: 0 }; let last = 0;
  cdp.on('Network.requestWillBeSent', e => { reqs.set(e.requestId, { u: e.request.url, t: e.timestamp, b: 0 }); });
  cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) { r.b = e.encodedDataLength; r.end = e.timestamp; } });
  await p.addInitScript(() => {
    window.__m = { lt: [], cls: 0, lcp: null, fcp: null };
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__m.lt.push([e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__m.lcp = { t: e.startTime, el: e.element && (e.element.tagName + '.' + (e.element.className || e.element.id)) , size: e.size })).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => { if (e.name === 'first-contentful-paint') window.__m.fcp = e.startTime; })).observe({ type: 'paint', buffered: true });
  });
  const start = Date.now();
  await p.goto('https://www.gatorbaitmedia.com/the-buddy-martin-show?pp=' + Date.now() + i, { waitUntil: 'commit' });
  await p.waitForTimeout(WIN);
  const m = await p.evaluate(() => ({ ...window.__m, iframes: [...document.querySelectorAll('iframe')].map(f => f.src.slice(0, 60)), imgs: [...document.images].filter(i => i.src.includes('ytimg')).length, sw: document.documentElement.scrollWidth - innerWidth, podcastLi: document.querySelectorAll('#gbm-podcast-sec li.ep').length, heroH1: !!document.querySelector('#gbm-showpage h1') }));
  const all = [...reqs.values()]; const t00 = Math.min(...all.map(r => r.t));
  const inWin = all.filter(r => r.t - t00 <= WIN / 1000);
  const ends = inWin.filter(r => r.end).map(r => r.end - t00).sort((a, b) => a - b);
  // quiet time: first moment after 2 s with no request in flight for 500 ms
  let quiet = null; const iv = inWin.map(r => [r.t - t00, (r.end || r.t + 99) - t00]);
  for (let t = 2; t < WIN / 1000; t += 0.05) { if (!iv.some(([s, e]) => s <= t + 0.5 && e >= t)) { quiet = +t.toFixed(2); break; } }
  const tbt = m.lt.filter(([s]) => s >= (m.fcp || 0) && s < WIN).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
  const yt = inWin.filter(r => /youtube\.com|googlevideo/.test(r.u)), ti = inWin.filter(r => /ytimg/.test(r.u)); const gt = inWin.filter(r => /googletagmanager/.test(r.u));
  res.push({ run: i, swaps, requests: inWin.length, kb: Math.round(inWin.filter(r => !/\/the-buddy-martin-show/.test(r.u)).reduce((a, r) => a + r.b, 0) / 1024), tiReq: ti.length, tiKB: Math.round(ti.reduce((a, r) => a + r.b, 0) / 1024), quietS: quiet, ytReq: yt.length, ytKB: Math.round(yt.reduce((a, r) => a + r.b, 0) / 1024), gtagReq: gt.length, fcp: Math.round(m.fcp), lcp: m.lcp && Math.round(m.lcp.t), lcpEl: m.lcp && m.lcp.el, tbtMs: Math.round(tbt), cls: +m.cls.toFixed(4), iframes: m.iframes, ytimgImgs: m.imgs, overflowPx: m.sw, podcastRows: m.podcastLi, hero: m.heroH1 });
  if (i === 0) await p.screenshot({ path: path.join(OUT, `${mode}-${w}.png`) });
  if (i === 0) { await p.evaluate(() => window.scrollTo(0, 1400)); await p.waitForTimeout(800); await p.screenshot({ path: path.join(OUT, `${mode}-${w}-scrolled.png`) }); }
  await c.close();
}
fs.writeFileSync(path.join(OUT, `${mode}-${w}.json`), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res));
await b.close();

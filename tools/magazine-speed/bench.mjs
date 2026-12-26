// Cold phone loads of the local test copy. Usage: node tools/magazine-speed/bench.mjs [runs] [--shot dir] [--trace]
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync } from 'node:fs'; import { start } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const runs = +process.argv[2] || 5, shot = process.argv.includes('--shot') && process.argv[process.argv.indexOf('--shot') + 1], trace = process.argv.includes('--trace');
const W = +process.env.W || 390, desk = W > 820;
const issue = JSON.parse(readFileSync('sports-live/magazine-issue-rulebook.json', 'utf8'));
const item = (t, l) => `<item><title>${t}</title><link>https://www.gatorbaitmedia.com${l}</link><pubDate>Tue, 22 Dec 2026 12:00:00 GMT</pubDate></item>`;
const feed = '<?xml version="1.0"?><rss xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>' + [1,2,3,4,5,6,7,8,9].map((n) => item('Other story ' + n, '/post/other-' + n)).join('') + '</channel></rss>';
const snap = readFileSync(process.env.SNAP, 'utf8'); // the served page source, saved once
const at = snap.lastIndexOf('<!-- GBM_MAGAZINE_2026_V1'), end = snap.indexOf('</script>', snap.indexOf('<script id="gbm-magazine-2026-loader">', at)) + 9; // the real tag; an escaped copy sits earlier in Wix's data
if (at < 0 || end - at > 16000) throw new Error('loader not found in snapshot');
const page = () => snap.slice(0, at) + readFileSync('tools/magazine-speed/loader.html', 'utf8') + snap.slice(end);
const S = await start({ cache: process.env.BENCH_CACHE || '/tmp/magazine-speed-cache', page, feed });
const b = await chromium.launch({ args: ['--no-proxy-server', '--ignore-certificate-errors'] });
const fl = []; const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1], R = [];
for (let i = 0; i < runs; i++) {
  const c = await b.newContext({ viewport: { width: W, height: desk ? 900 : 844 }, deviceScaleFactor: desk ? 1 : 3, isMobile: !desk, hasTouch: !desk, ignoreHTTPSErrors: true }), p = await c.newPage(), d = await c.newCDPSession(p);
  await d.send('Network.enable'); await d.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await d.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.addInitScript(() => { window.__m = { lcp: 0, cls: 0, long: 0, mount: 0 }; new MutationObserver((l, o) => { if (document.querySelector('#gbm-magazine-page .rb')) { __m.mount = performance.now(); o.disconnect(); } }).observe(document, { childList: true, subtree: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => { __m.lcp = e.startTime; __m.el = (e.element && (e.element.id || e.element.className || e.element.tagName)) + ' ' + (e.url || '').split('/').pop(); })).observe({ type: 'largest-contentful-paint', buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) __m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => { __m.long += e.duration - 50; })).observe({ type: 'longtask', buffered: true }); });
  if (trace) { p.on('requestfailed', (r) => fl.push(r.failure().errorText + ' ' + r.url().slice(0, 110))); p.on('pageerror', (e) => fl.push('ERR ' + String(e).slice(0, 160))); p.on('console', (e) => { if (e.type() === 'error') fl.push('CON ' + e.text().slice(0, 160)); }); }
  S.log.length = 0; await p.goto('https://www.gatorbaitmedia.com/magazine', { waitUntil: 'commit', timeout: 40000 }); await p.waitForSelector('#gbm-magazine-page .rb', { state: 'attached', timeout: 15000 }).catch(() => console.log('NOT MOUNTED'));
  await p.waitForFunction(() => { const i = document.querySelector('.rb-art img'); return i && i.complete && i.naturalWidth && (__m.hero = __m.hero || performance.now()); }, null, { timeout: 25000, polling: 50 }).catch(() => console.log('NO COVER')); await p.waitForTimeout(trace ? 6000 : 1500);
  const m = await p.evaluate(() => ({ ...__m, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, cover: performance.getEntriesByType('resource').filter((r) => /cover-/.test(r.name)).map((r) => r.responseEnd)[0] || 0, res: performance.getEntriesByType('resource').map((r) => [r.name.split('/').slice(-1)[0].slice(0, 50) + ' ' + r.name.split('/')[2], Math.round(r.startTime), Math.round(r.responseEnd), r.encodedBodySize]) }));
  m.bytes = S.log.reduce((a, x) => a + x[1], 0); m.reqs = S.log.length; R.push(m);
  if (trace && !i) { console.log(m.el, 'LCP', Math.round(m.lcp)); m.res.filter((x) => !process.env.SHORT || x[2] < +process.env.SHORT).forEach((x) => console.log(x.join(' | '))); console.log([...new Set(fl)].slice(0, 25).join('\n')); }
  if (shot && !i) await p.screenshot({ path: `${shot}/fold-${W}.png` });
  await c.close();
}
await b.close(); S.stop();
if (process.env.MISSING) writeFileSync(process.env.MISSING, S.missing.map((m) => m.join('\t')).join('\n'));
if (S.missing.length) console.log('uncached', S.missing.length);
const o = (n, f) => console.log(`METRIC ${n}=${f}`);
o('hero_ms', Math.round(med(R.map((r) => Math.max(r.mount, r.cover))))); o('lcp_ms', Math.round(med(R.map((r) => r.lcp)))); o('mount_ms', Math.round(med(R.map((r) => r.mount)))); o('fcp_ms', Math.round(med(R.map((r) => r.fcp)))); o('cover_ms', Math.round(med(R.map((r) => r.cover)))); o('cls', med(R.map((r) => r.cls)).toFixed(4)); o('blocking_ms', Math.round(med(R.map((r) => r.long)))); o('kb', Math.round(med(R.map((r) => r.bytes)) / 1024)); o('requests', med(R.map((r) => r.reqs)));
console.log('hero runs', R.map((r) => Math.round(Math.max(r.mount, r.cover))).join(' ')); process.exit(0);

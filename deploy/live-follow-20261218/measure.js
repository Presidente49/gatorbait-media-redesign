// Throttled iPhone 13 profile (same as deploy/magazine-speed-20261218/measure.js: 4x CPU, 150 ms, 1.6 Mbps).
// usage: NODE_PATH=$(npm root -g) node measure.js <tag> <control|off|live> <path>   (loader is the real pinned candidate/embed.html; Worker is stubbed)
const { chromium, devices } = require('playwright'); const fs = require('fs'), path = require('path');
const [tag, mode, route] = process.argv.slice(2); const url = 'https://www.gatorbaitmedia.com' + route;
const loader = fs.readFileSync(path.join(__dirname, 'candidate/embed.html'), 'utf8');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  await ctx.addInitScript(() => { window.__cls = 0; window.__lcp = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver(l => l.getEntries().forEach(e => { window.__lcp = e.startTime })).observe({ type: 'largest-contentful-paint', buffered: true }) } catch (e) {} });
  if (mode !== 'control') {  // 'ctrlfx' = same document proxy as off/live, loader not injected
    await ctx.route(u => u.hostname === 'www.gatorbaitmedia.com' && u.pathname === route, async r => { if (r.request().resourceType() !== 'document') return r.continue(); const resp = await r.fetch(); const t = await resp.text(); await r.fulfill({ response: resp, body: mode === 'ctrlfx' ? t : t.replace('</head>', loader + '</head>') }) });
    await ctx.route(/live-now\.gatorbaitmedia\.workers\.dev/, r => r.fulfill({ status: 200, contentType: 'application/json', body: mode === 'live' ? '{"live":true,"videoId":"4mtQLup8NdY","title":"The Buddy Martin Show"}' : '{"live":false}' }));
  }
  const page = await ctx.newPage(); const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const reqs = {}; const t0 = Date.now(); cdp.on('Network.requestWillBeSent', e => { reqs[e.requestId] = { url: e.request.url, t: Date.now() - t0 } }); cdp.on('Network.loadingFinished', e => { if (reqs[e.requestId]) reqs[e.requestId].bytes = e.encodedDataLength });
  let loadAt = null; page.on('load', () => loadAt = Date.now() - t0);
  page.goto(url, { waitUntil: 'commit', timeout: 120000 }).catch(() => {});
  const dl = Date.now() + 100000; while (Date.now() < dl && !loadAt) await page.waitForTimeout(500);
  await page.waitForTimeout(mode === 'live' ? 12000 : 10000);   // loader starts after load + first idle moment
  const m = await page.evaluate(() => { const f = performance.getEntriesByName('first-contentful-paint')[0]; return { fcp: f && Math.round(f.startTime), lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(4), card: !!document.getElementById('gbm-lf'), nodes: document.querySelectorAll('*').length } });
  const list = Object.values(reqs); const lf = list.filter(r => /live-follow|live-now|ytimg|youtube/.test(r.url));
  console.log(JSON.stringify({ tag, mode, route, loadAt, ...m, requests: list.length, KB: Math.round(list.reduce((a, r) => a + (r.bytes || 0), 0) / 1024), ourRequests: lf.map(r => r.url.replace(/^https:\/\//, '').slice(0, 60) + ' ' + Math.round((r.bytes || 0) / 1024) + 'KB') }));
  await b.close();
})();

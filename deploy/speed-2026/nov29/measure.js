// Usage: node measure.js <label> [runs] [pages csv] [profiles csv]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const label = process.argv[2] || 'before';
const RUNS = +(process.argv[3] || 3);
const ALLPAGES = ['/', '/magazine', '/post/florida-won-both-halves-at-florida-state', '/pricing-plans', '/gatorbait-media-blogs/categories/gator-recruiting'];
const PAGES = process.argv[4] ? process.argv[4].split(',').map(i => ALLPAGES[+i]) : ALLPAGES;
const PROFILES = process.argv[5] ? process.argv[5].split(',') : ['phone', 'desktop'];
const ORIGIN = 'https://www.gatorbaitmedia.com';
const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const DESK_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const init = () => {
  const P = (window.__P = { lcp: [], shifts: [], lt: [], fcp: null });
  const sel = (n) => { try { if (!n || !n.tagName) return n ? n.nodeName : null; let s = n.tagName.toLowerCase(); if (n.id) s += '#' + n.id; else if (n.className && typeof n.className === 'string') s += '.' + n.className.trim().split(/\s+/).slice(0, 2).join('.'); const p = n.parentElement; let ps = ''; if (p) { ps = p.tagName.toLowerCase() + (p.id ? '#' + p.id : (typeof p.className === 'string' && p.className ? '.' + p.className.trim().split(/\s+/)[0] : '')); } return (ps ? ps + ' > ' : '') + s; } catch (e) { return '?'; } };
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) P.lcp.push({ t: e.startTime, size: e.size, url: e.url || '', el: sel(e.element), txt: e.element && !e.url ? (e.element.textContent || '').trim().slice(0, 60) : '' }); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) P.shifts.push({ t: e.startTime, v: e.value, input: e.hadRecentInput, src: (e.sources || []).map(s => ({ n: sel(s.node), p: s.previousRect && [Math.round(s.previousRect.y), Math.round(s.previousRect.height)], c: s.currentRect && [Math.round(s.currentRect.y), Math.round(s.currentRect.height)] })).slice(0, 4) }); }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) P.lt.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') P.fcp = e.startTime; }).observe({ type: 'paint', buffered: true }); } catch (e) {}
};
function clsWindows(shifts) { let max = 0, cur = 0, start = -1, last = -1; for (const s of shifts) { if (s.input) continue; if (last < 0 || s.t - last > 1000 || s.t - start > 5000) { cur = 0; start = s.t; } cur += s.v; last = s.t; if (cur > max) max = cur; } return max; }
async function one(browser, path, prof, run) {
  const phone = prof === 'phone';
  const ctx = await browser.newContext(phone ? { userAgent: ANDROID_UA, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { userAgent: DESK_UA, viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  if (phone) {
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 0.75 * 1024 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  const req = new Map();
  cdp.on('Network.requestWillBeSent', e => { if (!req.has(e.requestId)) req.set(e.requestId, { url: e.request.url, type: e.type, t: e.timestamp }); });
  cdp.on('Network.responseReceived', e => { const r = req.get(e.requestId); if (r) { r.mime = e.response.mimeType; r.status = e.response.status; r.type = e.type || r.type; } });
  cdp.on('Network.loadingFinished', e => { const r = req.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
  cdp.on('Network.loadingFailed', e => { const r = req.get(e.requestId); if (r) { r.failed = e.errorText; } });
  if (process.env.SWAP) { const pairs = process.env.SWAP.split(',').map(x => x.split('=')); await page.route(/cdn\.jsdelivr\.net\/gh\/Presidente49\//, async (route) => { let u = route.request().url(); for (const [a, b] of pairs) u = u.split('@' + a + '/').join('@' + b + '/'); if (u === route.request().url()) return route.continue(); return route.continue({ url: u }); }); }
  if (process.env.DOCREPL) { const [a, b] = process.env.DOCREPL.split('|||').map(f => fs.readFileSync(f, 'utf8')); await page.route(u => u.origin === ORIGIN && u.pathname === path, async (route) => { if (route.request().resourceType() !== 'document') return route.continue(); const r = await route.fetch(); let body = await r.text(); const n = body.split(a).length - 1; body = body.split(a).join(b); console.error('DOCREPL hits', n); return route.fulfill({ response: r, body, headers: { ...r.headers(), 'content-encoding': '' } }); }); }
  await page.addInitScript(init);
  const t0 = Date.now();
  let err = null;
  try { await page.goto(ORIGIN + path, { waitUntil: 'load', timeout: phone ? 120000 : 60000 }); } catch (e) { err = String(e).slice(0, 120); }
  const loadAt = Date.now() - t0;
  const minEnd = phone ? 30000 : 12000, after = phone ? 10000 : 5000;
  await page.waitForTimeout(Math.max(after, minEnd - (Date.now() - t0)));
  const res = await page.evaluate(() => {
    const P = window.__P, nav = performance.getEntriesByType('navigation')[0] || {};
    const imgs = [...document.images].filter(i => i.complete && i.naturalWidth > 0).map(i => { const r = i.getBoundingClientRect(); return { src: i.currentSrc || i.src, nw: i.naturalWidth, nh: i.naturalHeight, rw: Math.round(r.width), rh: Math.round(r.height), vis: r.width > 0 && r.height > 0 }; });
    return { P, ttfb: nav.responseStart, dcl: nav.domContentLoadedEventEnd, load: nav.loadEventEnd, imgs, build: { fp: (document.documentElement.outerHTML.match(/gatorbait-media-redesign@([0-9a-f]{7,40})/g) || []).slice(0, 12) }, htmlLen: document.documentElement.outerHTML.length, dpr: devicePixelRatio, vw: innerWidth };
  });
  if (run === 1) { try { await page.screenshot({ path: `shots/${label}-${prof}-${path.replace(/[^a-z0-9]+/gi, '_')}.png` }); } catch (e) {} }
  await ctx.close();
  const P = res.P; const fcp = P.fcp;
  const lcpE = P.lcp[P.lcp.length - 1] || null;
  const tbt = P.lt.filter(([s]) => fcp == null || s >= fcp).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
  const rs = [...req.values()];
  const tot = rs.reduce((a, r) => a + (r.bytes || 0), 0);
  const js = rs.filter(r => r.type === 'Script').reduce((a, r) => a + (r.bytes || 0), 0);
  const hosts = {}; for (const r of rs) { let h; try { h = new URL(r.url).host; } catch (e) { h = r.url.slice(0, 20); } hosts[h] = hosts[h] || { n: 0, b: 0 }; hosts[h].n++; hosts[h].b += r.bytes || 0; }
  const byUrl = new Map(rs.map(r => [r.url, r]));
  const images = rs.filter(r => r.type === 'Image').sort((a, b) => (b.bytes || 0) - (a.bytes || 0)).slice(0, 8).map(r => { const im = res.imgs.find(i => i.src === r.url); return { url: r.url.slice(0, 200), b: r.bytes, mime: r.mime, nat: im ? im.nw + 'x' + im.nh : null, rend: im ? im.rw + 'x' + im.rh : null }; });
  const fonts = rs.filter(r => r.type === 'Font').map(r => ({ url: r.url.slice(0, 160), b: r.bytes }));
  const jsd = rs.filter(r => /jsdelivr|github.io|espncdn|ytimg/.test(r.url)).map(r => ({ url: r.url.slice(0, 170), b: r.bytes, type: r.type }));
  const topAll = rs.slice().sort((a, b) => (b.bytes || 0) - (a.bytes || 0)).slice(0, 12).map(r => ({ url: r.url.slice(0, 160), type: r.type, b: r.bytes }));
  const doc = rs.find(r => r.type === 'Document');
  return { path, prof, run, err, loadAt, ttfb: res.ttfb, fcp, lcp: lcpE && lcpE.t, lcpEl: lcpE, cls: clsWindows(P.shifts), clsSum: P.shifts.filter(s => !s.input).reduce((a, s) => a + s.v, 0), shifts: P.shifts.filter(s => s.v > 0.005).map(s => ({ t: Math.round(s.t), v: +s.v.toFixed(4), src: s.src })), tbt, longTasks: P.lt.length, bytes: tot, jsBytes: js, docBytes: doc && doc.bytes, requests: rs.length, hosts, images, fonts, topAll, jsd, build: res.build, htmlLen: res.htmlLen };
}
(async () => {
  fs.mkdirSync('shots', { recursive: true });
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const out = [];
  for (const prof of PROFILES) for (const path of PAGES) for (let run = 1; run <= RUNS; run++) {
    let r; try { r = await one(browser, path, prof, run); } catch (e) { r = { path, prof, run, fatal: String(e).slice(0, 200) }; }
    out.push(r);
    console.log(JSON.stringify({ path, prof, run, lcp: r.lcp && Math.round(r.lcp), cls: r.cls && +r.cls.toFixed(3), tbt: r.tbt && Math.round(r.tbt), fcp: r.fcp && Math.round(r.fcp), kb: r.bytes && Math.round(r.bytes / 1024), req: r.requests, err: r.err || r.fatal }));
    fs.writeFileSync(`${label}.json`, JSON.stringify(out, null, 1));
  }
  await browser.close();
})();

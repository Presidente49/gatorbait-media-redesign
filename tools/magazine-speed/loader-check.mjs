// Behaviour checks for the loader on the sealed copy: native page comes back when the bundle fails or the reader leaves, and wide screens still get the big cover.
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; import { start } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const snap = readFileSync(process.env.SNAP, 'utf8');
const at = snap.lastIndexOf('<!-- GBM_MAGAZINE_2026_V1'), end = snap.indexOf('</script>', snap.indexOf('<script id="gbm-magazine-2026-loader">', at)) + 9;
const S = await start({ cache: process.env.BENCH_CACHE, feed: '<rss><channel/></rss>', setupMs: 0, page: () => snap.slice(0, at) + readFileSync('tools/magazine-speed/loader.html', 'utf8') + snap.slice(end) });
const b = await chromium.launch({ args: ['--no-proxy-server', '--ignore-certificate-errors'] }), fails = [];
const native = () => { const s = document.querySelector('#SITE_PAGES'), im = [...s.querySelectorAll('picture img, wow-image img')].filter((i) => i.offsetParent); im.forEach((i) => i.scrollIntoView()); return { shown: getComputedStyle(s).display !== 'none' && getComputedStyle(s).visibility !== 'hidden', imgs: im.length, withSrc: im.filter((i) => i.getAttribute('src') || i.getAttribute('srcset')).length, loaded: im.filter((i) => i.complete && i.naturalWidth).length }; };
async function one(name, w, dpr, block, fn) {
  const c = await b.newContext({ viewport: { width: w, height: 850 }, deviceScaleFactor: dpr, ignoreHTTPSErrors: true }), p = await c.newPage(); if (block) await p.route(/magazine-rulebook\.js/, (r) => r.abort());
  await p.goto('https://www.gatorbaitmedia.com/magazine', { waitUntil: 'commit' }); if (!block) await p.waitForSelector('#gbm-magazine-page .rb', { state: 'attached', timeout: 15000 }); await p.waitForTimeout(block ? 4000 : 2500);
  const r = await fn(p); console.log(name, JSON.stringify(r)); await c.close(); return r;
}
await Promise.all([
  one('bundle blocked', 390, 2, true, async (p) => { await p.evaluate(native); await p.waitForTimeout(2500); return p.evaluate(native); }).then((r) => { if (!r.shown || !r.imgs || r.loaded < r.imgs) fails.push('fallback page incomplete'); }),
  one('leave the magazine', 390, 2, false, async (p) => { await p.evaluate(() => { history.pushState({}, '', '/magazine-archive'); window.dispatchEvent(new Event('gbmroutechange')); }); await p.waitForTimeout(800); await p.evaluate(native); await p.waitForTimeout(2500); return p.evaluate(native); }).then((r) => { if (!r.shown || !r.imgs || r.loaded < r.imgs) fails.push('native page incomplete after leaving'); }),
  one('leave, come back, leave', 390, 2, false, async (p) => { const go = (u) => p.evaluate((u) => { history.pushState({}, '', u); window.dispatchEvent(new Event('gbmroutechange')); }, u);
    await go('/magazine-archive'); await p.waitForTimeout(400); await go('/magazine'); await p.waitForTimeout(400);
    const held = await p.evaluate(async () => { const px = (c) => 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" id="' + c + '"/>', i = document.createElement('img'); i.id = 'late'; i.src = px('old'); const s = document.querySelector('#SITE_PAGES'); s.append(i); await new Promise((r) => setTimeout(r, 50)); const h = !i.getAttribute('src'); i.src = px('new'); i.remove(); s.append(i); await new Promise((r) => setTimeout(r, 50)); return h && !i.getAttribute('src'); });
    await go('/magazine-archive'); await p.waitForTimeout(300); return { held, newest: await p.evaluate(() => /new/.test(document.querySelector('#late').getAttribute('src') || '')) }; }).then((r) => { if (!r.held) fails.push('second visit not held'); if (!r.newest) fails.push('old photo restored'); }),
  one('desktop retina cover', 1366, 2, false, (p) => p.evaluate(() => ({ src: document.querySelector('.rb-art img').currentSrc.split('/').pop(), w: document.querySelector('.rb-art img').naturalWidth, nativeHidden: getComputedStyle(document.querySelector('#SITE_PAGES')).display === 'none' }))).then((r) => { if (!/^cover-1100\./.test(r.src) || !r.nativeHidden) fails.push('desktop cover or hidden page'); }),
]);
await b.close(); S.stop(); if (fails.length) { console.error('FAIL', fails.join('; ')); process.exit(1); } console.log('PASS loader checks'); process.exit(0);

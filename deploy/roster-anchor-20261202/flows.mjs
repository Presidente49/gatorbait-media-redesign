// Non-hash load, then in-page link clicks and hashchange, plus a user wheel scroll and a programmatic "back to top" after a click.
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [W, swapPath] = process.argv.slice(2);
const width = +W, URL_ = 'https://www.gatorbaitmedia.com/post/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play';
const swaps = swapPath ? JSON.parse(fs.readFileSync(swapPath, 'utf8')).map(s => ({ ...s, live: fs.readFileSync(s.live, 'utf8'), cand: fs.readFileSync(s.cand, 'utf8') })) : [];
const b = await chromium.launch();
const ctx = await b.newContext(width < 500 ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 900 } });
await ctx.addInitScript(() => { if (window.top !== window) return; const ev = window.__ev = [], T0 = performance.now(); const log = (k, t) => ev.push({ t: Math.round(performance.now() - T0), k, t, y: Math.round(scrollY) }); const sif = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function () { log('sIV', this.id || this.tagName); return sif.apply(this, arguments) }; for (const m of ['scrollTo', 'scroll']) { const o = window[m]; window[m] = function (a, b2) { log(m, typeof a === 'object' && a ? a.top : b2); return o.apply(this, arguments) } } });
if (swaps.length) await ctx.route(u => u.hostname === 'www.gatorbaitmedia.com', async r => { if (r.request().resourceType() !== 'document') return r.continue(); const res = await r.fetch(); let body = await res.text(); for (const s of swaps) { const lj = JSON.stringify(s.live).slice(1, -1), cj = JSON.stringify(s.cand).slice(1, -1); for (const [a, c] of [[s.live, s.cand], [lj, cj], [lj.replace(/<\//g, '<\\/'), cj.replace(/<\//g, '<\\/')], [lj.replace(/\//g, '\\/'), cj.replace(/\//g, '\\/')]]) if (body.includes(a)) body = body.split(a).join(c) } r.fulfill({ response: res, body, headers: { ...res.headers(), 'content-length': String(Buffer.byteLength(body)) } }) });
const p = await ctx.newPage();
await p.goto(URL_, { waitUntil: 'commit' }); await p.waitForFunction(() => { const s = document.getElementById('gbm-sched'); return s && s.querySelector('table') }, null, { timeout: 40000 }); await p.waitForTimeout(2500);
const snap = async label => console.log(label, JSON.stringify(await p.evaluate(() => ({ y: Math.round(scrollY), ev: window.__ev.splice(0).map(e => `${e.t} ${e.k} ${e.t === undefined ? '' : e.t}`.trim()) }))));
await snap('after plain load (no hash)');
// in-page links like the ones the roster module and menu use
await p.evaluate(() => { const a = document.createElement('a'); a.id = 'qa-r'; a.href = location.pathname + '#roster'; a.textContent = 'roster'; a.style.cssText = 'position:fixed;left:0;top:300px;z-index:2147483647;background:#fff'; document.body.appendChild(a); const b = document.createElement('a'); b.id = 'qa-s'; b.href = location.pathname + '#schedule'; b.textContent = 'sched'; b.style.cssText = 'position:fixed;left:80px;top:300px;z-index:2147483647;background:#fff'; document.body.appendChild(b) });
await p.click('#qa-r'); await p.waitForTimeout(2500); await snap('click #roster');
await p.click('#qa-s'); await p.waitForTimeout(2500); await snap('click #schedule');
await p.mouse.wheel(0, 700); await p.waitForTimeout(800); await snap('user wheel +700');
await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500); await snap('programmatic scrollTo(0,0) outside the guard window');
await b.close();

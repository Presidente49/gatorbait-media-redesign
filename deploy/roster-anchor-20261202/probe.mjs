// Anchor-scroll probe for the roster/schedule post. Wraps scrollIntoView/scrollTo/scroll/scrollBy, records layout shifts
// and samples anchor position. Optional embed swaps (Playwright route on the document only; no Wix writes).
// usage: node probe.mjs <outfile.json> <390|1366> <schedule|roster> [swap.json]
//   swap.json: [{ "id8": "360c9265", "live": "<path to live body>", "cand": "<path to candidate body>" }, ...]
import { chromium, webkit, devices } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [out, W, hash, swapPath] = process.argv.slice(2);
const width = +W, URL_ = 'https://www.gatorbaitmedia.com/post/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play';
const swaps = swapPath ? JSON.parse(fs.readFileSync(swapPath, 'utf8')).map(s => ({ ...s, live: fs.readFileSync(s.live, 'utf8'), cand: fs.readFileSync(s.cand, 'utf8') })) : [];
const init = () => {
  if (window.top !== window) return;
  const T0 = performance.now(), ev = [], shifts = [];
  window.__Q = { ev, shifts };
  const desc = n => !n ? null : (n.id ? '#' + n.id : (n.className && String(n.className).split(' ')[0] ? '.' + String(n.className).split(' ')[0] : n.nodeName));
  const log = (kind, target) => ev.push({ t: Math.round(performance.now() - T0), kind, target, y: Math.round(scrollY) });
  const sif = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () { log('scrollIntoView', desc(this)); return sif.apply(this, arguments) };
  for (const m of ['scrollTo', 'scroll', 'scrollBy']) { const o = window[m]; window[m] = function (a, b) { const y = typeof a === 'object' && a ? a.top : b; log(m, String(y)); return o.apply(this, arguments) } }
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), input: e.hadRecentInput, src: (e.sources || []).map(s => s.node ? desc(s.node) : '?').slice(0, 3) }) }).observe({ type: 'layout-shift', buffered: true }) } catch (e) { }
  // marks: when the nodes we care about first appear / disappear, with the roster block's document top
  window.__Q.marks = [];
  const seen = {}, watch = ['gbm-rosterpage', 'gbm-sched', 'gbm-opp', 'gbm-ref-css', 'SITE_PAGES'];
  const mo = new MutationObserver(() => { for (const id of watch) { const el = document.getElementById(id), now = !!el; if (seen[id] !== now) { seen[id] = now; const rp = document.getElementById('gbm-rosterpage'); window.__Q.marks.push({ t: Math.round(performance.now() - T0), id, now, rpTop: rp ? Math.round(rp.getBoundingClientRect().top + scrollY) : null, y: Math.round(scrollY) }) } } });
  const startMo = () => mo.observe(document, { childList: true, subtree: true }); startMo();
  // sample anchor position + scrollY (user-visible "does it stay put")
  window.__Q.samples = [];
  setInterval(() => {
    const id0 = location.hash.slice(1), id = id0 === 'roster' ? 'gbm-rosterpage' : id0 === 'schedule' ? 'gbm-sched' : id0, el = id && document.getElementById(id), vis = el && el.getClientRects().length;
    window.__Q.samples.push({ t: Math.round(performance.now() - T0), y: Math.round(scrollY), a: el ? (vis ? Math.round(el.getBoundingClientRect().top) : 'hidden') : null, h: document.documentElement.scrollHeight });
  }, 100);
};
const b = await (process.env.ENGINE === 'webkit' ? webkit : chromium).launch();
const ctx = await b.newContext(width < 500 ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' } : { viewport: { width: 1366, height: 900 } });
ctx.setDefaultTimeout(60000);
await ctx.addInitScript(init);
let swapped = [];
if (swaps.length) await ctx.route(u => u.hostname === 'www.gatorbaitmedia.com', async r => {
  if (r.request().resourceType() !== 'document') return r.continue();
  const res = await r.fetch(); let body = await res.text();
  for (const s of swaps) {
    const liveJ = JSON.stringify(s.live).slice(1, -1), candJ = JSON.stringify(s.cand).slice(1, -1);
    let n = 0;
    for (const [a, c] of [[s.live, s.cand], [liveJ, candJ], [liveJ.replace(/<\//g, '<\\/'), candJ.replace(/<\//g, '<\\/')], [liveJ.replace(/\//g, '\\/'), candJ.replace(/\//g, '\\/')]]) { if (body.includes(a)) { n += body.split(a).length - 1; body = body.split(a).join(c.split('$').join('$')) } }
    swapped.push(s.id8 + ':' + n);
  }
  r.fulfill({ response: res, body, headers: { ...res.headers(), 'content-length': String(Buffer.byteLength(body)) } });
});
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
await p.goto(URL_ + '#' + hash, { waitUntil: 'commit' });
await p.waitForTimeout(14000);
const q = await p.evaluate(() => { const Q = window.__Q || {}; const id0 = location.hash.slice(1); const id = id0 === 'roster' ? 'gbm-rosterpage' : id0 === 'schedule' ? 'gbm-sched' : id0; const el = document.getElementById(id); const r = el && el.getBoundingClientRect(); return { ev: Q.ev, shifts: Q.shifts, samples: Q.samples, finalY: Math.round(scrollY), anchorTop: r ? Math.round(r.top) : null, anchorVisible: !!(el && el.getClientRects().length), anchorId: id, marks: Q.marks, rosterpage: !!document.getElementById('gbm-rosterpage'), sched: !!document.getElementById('gbm-sched'), vh: innerHeight } });
await b.close();
q.swapped = swapped; q.errors = errs.slice(0, 5);
fs.writeFileSync(out, JSON.stringify(q, null, 1));
const lastScroll = Math.max(0, ...q.ev.map(e => e.t));
const after = q.samples.filter(x => x.t > lastScroll + 400 && typeof x.a === 'number').map(x => x.a);
const drift = after.length ? Math.max(...after) - Math.min(...after) : null;
const cls = q.shifts.filter(s => !s.input).reduce((a, s) => a + s.v, 0);
const clsLate = q.shifts.filter(s => !s.input && s.t > 1500).reduce((a, s) => a + s.v, 0);
console.log(JSON.stringify({ width, hash, swapped, scrolls: q.ev.map(e => `${e.t}ms ${e.kind} ${e.target} y=${e.y}`), finalY: q.finalY, anchorTop: q.anchorTop, driftAfterLastScrollPx: drift, anchorId: q.anchorId, anchorVisible: q.anchorVisible, cls: +cls.toFixed(3), clsAfter1500: +clsLate.toFixed(3), big: q.shifts.filter(s => s.v > 0.02).map(s => `${s.t}ms ${s.v} ${s.src.join('|')}`) }, null, 1));

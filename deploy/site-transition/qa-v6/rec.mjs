// Transition recorder: samples html gbm-vt-* classes, body opacity and layout shift per frame,
// across documents, around one in-site click. Optionally swaps the live v5 embed for a candidate.
// usage: node rec.mjs <outdir> <label> <width> <startUrl> <routeKind> [candidateHtmlPath]
import { chromium, webkit, devices } from '/opt/node-tools/node_modules/playwright/index.mjs';
const ENGINE = process.env.ENGINE || 'chromium';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [outdir, label, W, startUrl, kind, cand] = process.argv.slice(2);
const width = +W;
fs.mkdirSync(outdir, { recursive: true });
const vdir = path.join(outdir, '_v_' + label); fs.rmSync(vdir, { recursive: true, force: true });
const candHtml = cand ? fs.readFileSync(cand, 'utf8').trim() : null;

const noSpec = () => {
  // QA harness only: stop speculation-rules prefetch so Playwright's route can swap the candidate into the destination document.
  const d = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'type');
  Object.defineProperty(HTMLScriptElement.prototype, 'type', { get() { return d.get.call(this) }, set(v) { d.set.call(this, v === 'speculationrules' ? 'text/x-qa-disabled' : v) }, configurable: true });
  const sa = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (n, v) { if (this.tagName === 'SCRIPT' && String(n).toLowerCase() === 'type' && v === 'speculationrules') v = 'text/x-qa-disabled'; return sa.call(this, n, v) };
};
const init = () => {
  if (window.top !== window) return;
  const doc = Math.random().toString(36).slice(2, 7), buf = []; const D = () => document.documentElement;
  let cls = 0, shifts = [];
  const push = o => { o.doc = doc; o.t = Date.now(); o.path = location.pathname + location.hash; buf.push(o) };
  const flush = () => { try { sessionStorage.setItem('qa:' + doc, JSON.stringify(buf)) } catch (e) { } };
  let lastK = '', lastT = 0;
  push({ ev: 'doc', nav: (performance.getEntriesByType('navigation')[0] || {}).type });
  try {
    new PerformanceObserver(l => {
      for (const e of l.getEntries()) {
        if (e.hadRecentInput) continue; cls += e.value;
        push({ ev: 'shift', v: +e.value.toFixed(4), at: Math.round(e.startTime), src: (e.sources || []).map(s => s.node ? (s.node.id || s.node.className || s.node.nodeName).toString().slice(0, 40) : '?').slice(0, 3) })
      }
    }).observe({ type: 'layout-shift', buffered: true })
  } catch (e) { }
  const sample = () => {
    const b = document.body;
    const vt = (D() ? [...D().classList] : []).filter(c => c.startsWith('gbm-vt')).join(' '), op = b ? +(+getComputedStyle(b).opacity).toFixed(3) : null, k = vt + op + cls, n = Date.now();
    if (k === lastK && n - lastT < 50) return; lastK = k; lastT = n;
    push({ ev: 's', vt: (D() ? [...D().classList] : []).filter(c => c.startsWith('gbm-vt')).join(' '), op: b ? +(+getComputedStyle(b).opacity).toFixed(3) : null, cls: +cls.toFixed(4), y: Math.round(scrollY), h: b ? b.scrollHeight : 0 })
  };
  (function f() { sample(); requestAnimationFrame(f) })();
  setInterval(sample, 25); setInterval(flush, 100);
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    push({ ev: 'click-capture-first', href: a && a.getAttribute('href') });
    setTimeout(() => push({ ev: 'click-after-dispatch', vtOut: D().classList.contains('gbm-vt-out'), dp: e.defaultPrevented }), 0);
  }, true);
  document.addEventListener('click', e => push({ ev: 'click-bubble-reached-document', dp: e.defaultPrevented }), false);
  try { navigation.addEventListener('navigate', e => push({ ev: 'navigate', type: e.navigationType, hash: e.hashChange, dest: new URL(e.destination.url).pathname, intercept: e.canIntercept })) } catch (e) { }
  const ps = history.pushState; history.pushState = function () { push({ ev: 'pushState', url: String(arguments[2]) }); return ps.apply(this, arguments) };
  addEventListener('pagehide', () => { push({ ev: 'pagehide' }); flush() });
};

const b = await (ENGINE === 'webkit' ? webkit : chromium).launch();
const ctxOpt = width < 500 ? { ...devices['iPhone 13'] } : { viewport: { width: 1366, height: 900 } };
ctxOpt.recordVideo = { dir: vdir, size: ctxOpt.viewport }; ctxOpt.serviceWorkers = 'block';
const ctx = await b.newContext(ctxOpt);
const S = [];
await ctx.addInitScript(init);
if (ENGINE !== 'webkit') await ctx.addInitScript(noSpec);
const errors = [];
if (candHtml) {
  await ctx.route(u => u.hostname === 'www.gatorbaitmedia.com', async (route) => {
    const req = route.request();
    if (req.resourceType() !== 'document') return route.continue();
    const res = await route.fetch();
    let body = await res.text();
    const start = body.indexOf('<!-- GBM_PAGE_TRANSITION_V5');
    if (start >= 0) {
      const endTag = '</script>', k = body.indexOf('__GBM_KEEP__', start); const end = body.indexOf(endTag, k) + endTag.length;
      body = body.slice(0, start) + candHtml + body.slice(end);
      // JSON copy used for client-side re-injection
      const js = body.indexOf('"html":"<!-- GBM_PAGE_TRANSITION_V5');
      if (js >= 0) { let i = js + 8; for (; i < body.length; i++) { if (body[i] === '\\') { i++; continue } if (body[i] === '"') break } body = body.slice(0, js + 7) + JSON.stringify(candHtml).replace(/<\//g, "<\\/") + body.slice(i + 1) }
      errors.push('[qa] candidate swapped into ' + new URL(req.url()).pathname);
    }
    route.fulfill({ response: res, body, headers: { ...res.headers(), 'content-length': String(Buffer.byteLength(body)) } });
  });
}
const t0 = Date.now();
const p = await ctx.newPage();
p.on('pageerror', e => errors.push('pageerror ' + p.url() + ' ' + String(e).slice(0, 200)));
p.on('console', m => { if (m.type() === 'error') errors.push('console ' + m.text().slice(0, 200)) });
await p.goto(startUrl, { waitUntil: 'load', timeout: 60000 });
await p.waitForTimeout(4500);
const drawer = async () => {
  const btn = p.locator('#gbm-mobile-shell button, #gbm-mobile-shell [aria-controls], #gbm-mobile-shell [aria-label*="enu" i]').first();
  await btn.click(); await p.waitForTimeout(600);
};
const vis = sel => p.locator(sel).filter({ visible: true }).first();
let target;
switch (kind) {
  case 'home-article': target = vis('#gbm-live .sh-lead-copy a[href*="/post/"]'); break;
  case 'home-article-hash': if (width < 500) await drawer(); target = vis('a[href*="#schedule"]'); break;
  case 'article-home-logo': target = width < 500 ? vis('#gbm-mobile-shell a[href="/"]') : vis('a[href="/"], a[href="https://www.gatorbaitmedia.com/"]'); break;
  case 'menu-latest': if (width < 500) await drawer(); target = vis('a[href="/gatorbait-media-blogs"]'); break;
  case 'magazine': if (width < 500) await drawer(); target = vis('a[href="/magazine"]'); break;
  case 'recruiting': if (width < 500) await drawer(); target = vis('a[href*="categories/gator-recruiting"]'); break;
  case 'footer-nav': target = p.locator('#gbm-footer .gbf-map a[href^="/"]:not([href*="#"])').first(); await target.scrollIntoViewIfNeeded(); await p.waitForTimeout(800); break;
  case 'article-article': target = vis('main a[href*="/post/"]:not([href*="#"])'); await target.scrollIntoViewIfNeeded(); await p.waitForTimeout(800); break;
  case 'home-module': target = p.locator('#gbm-live .bc-row a[href*="/post/"]').first(); await target.scrollIntoViewIfNeeded(); await p.waitForTimeout(800); break;
  default: throw new Error('kind ' + kind);
}
const href = await target.getAttribute('href');
let tc = Date.now();
await target.click({ timeout: 10000 });
await p.waitForTimeout(500);
try { await p.waitForLoadState('load', { timeout: 20000 }) } catch (e) { }
await p.waitForTimeout(4500);
const endUrl = p.url();
try { const all = await p.evaluate(() => Object.keys(sessionStorage).filter(k => k.startsWith('qa:')).map(k => JSON.parse(sessionStorage.getItem(k)))); for (const a of all) S.push(...a) } catch (e) { errors.push('[qa] read ' + e) }
S.sort((a, b) => a.t - b.t);
const cc = S.find(s => s.ev === 'click-capture-first' && s.t >= tc - 50); if (cc) tc = cc.t;
await ctx.close(); await b.close();

// analysis
const after = S.filter(s => s.t >= tc - 50);
const docs = [...new Set(after.map(s => s.doc))];
const oldDoc = S.filter(s => s.t <= tc && s.ev === 's').pop()?.doc;
const newDoc = docs.find(x => x !== oldDoc) || null;
const fullReload = !!newDoc;
const ev = n => after.filter(s => s.ev === n);
const sm = after.filter(s => s.ev === 's');
const first = (f) => { const s = sm.find(f); return s ? s.t - tc : null };
const vtSeen = [...new Set(sm.map(s => s.vt).filter(Boolean))];
const newS = sm.filter(s => s.doc === (newDoc || oldDoc) && (newDoc || s.t > tc));
const minOpNew = newS.length ? Math.min(...newS.map(s => s.op ?? 1)) : null;
const firstNew = newS[0] ? newS[0].t - tc : null;
const visibleAgain = (() => { let last = null; for (const s of newS) { if ((s.op ?? 1) < 0.99) last = s; } return last ? last.t - tc : null })();
const shiftsNew = after.filter(s => s.ev === 'shift' && s.doc === (newDoc || oldDoc) && s.t > tc);
const clsNew = +shiftsNew.reduce((a, s) => a + s.v, 0).toFixed(4);
const strip = sm.filter(s => s.t - tc <= 2600).reduce((acc, s) => { const k = Math.floor((s.t - tc) / 50) * 50; if (!acc.find(x => x.ms === k)) acc.push({ ms: k, doc: s.doc === oldDoc ? 'old' : 'new', vt: s.vt || '-', op: s.op, cls: s.cls, y: s.y }); return acc }, []);
const summary = {
  label, engine: ENGINE, videoClickOffsetS: +((tc - t0) / 1000).toFixed(2), width, kind, startUrl, href, endUrl, candidate: cand ? path.basename(cand) : 'live-v5',
  navigation: fullReload ? 'full page load (new document)' : 'same document (Wix client nav or none)',
  clickCaptureFirst: ev('click-capture-first').length > 0,
  afterDispatch: ev('click-after-dispatch')[0] || null,
  bubbleReachedDocument: ev('click-bubble-reached-document').length > 0,
  navigateEvents: ev('navigate').map(e => ({ type: e.type, hash: e.hash, dest: e.dest })),
  pushStates: ev('pushState').map(e => e.url),
  firstOutMs: first(s => /gbm-vt-out/.test(s.vt)),
  newDocFirstSampleMs: firstNew,
  firstInMs: first(s => /gbm-vt-in/.test(s.vt)),
  vtClassesSeen: vtSeen,
  minOpacityOld: Math.min(...sm.filter(s => s.doc === oldDoc).map(s => s.op ?? 1)),
  minOpacityNew: minOpNew,
  fullyVisibleMs: visibleAgain,
  clsNewPage: clsNew,
  shiftsNewPage: shiftsNew.map(s => ({ ms: s.t - tc, v: s.v, src: s.src })),
  errors
};
fs.writeFileSync(path.join(outdir, label + '.json'), JSON.stringify({ summary, strip50ms: strip }, null, 1));
if (process.env.RAW) fs.writeFileSync(path.join(outdir, label + '.raw.json'), JSON.stringify(S.filter(s => s.t >= tc - 300).map(s => ({ ...s, ms: s.t - tc }))));
// video -> mp4 + frame strip
const vf = fs.readdirSync(vdir).find(f => f.endsWith('.webm'));
if (vf) {
  const mp4 = path.join(outdir, label + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(vdir, vf), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', mp4]);
  const off = Math.max(0, (tc - t0) / 1000 - 0.6);
  const sc = width < 500 ? 130 : 228;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', off.toFixed(2), '-t', '3.2', '-i', mp4, '-vf', `fps=10,scale=${sc}:-2,drawtext=text='%{pts\\:flt}':x=4:y=4:fontsize=14:fontcolor=red:box=1,tile=8x4`, '-frames:v', '1', path.join(outdir, label + '-strip100ms.png')]);
}
fs.rmSync(vdir, { recursive: true, force: true });
console.log(JSON.stringify(summary));

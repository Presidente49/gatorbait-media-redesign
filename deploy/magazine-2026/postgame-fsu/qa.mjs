#!/usr/bin/env node
// QA for the Florida State postgame edition: renders the built QA frame (sports-live/magazine-fsu-postgame-frame.html) with the local
// bundle (sports-live/magazine-fsu-postgame.js) in Chromium at 320/390/430/1366/1920 and checks what the renderer can get wrong:
// horizontal overflow, every section the issue JSON carries is on the page, one h1, links stay on the site, anchors resolve, text
// contrast (the shared signup form is reported separately; visually hidden .pm-vh text is skipped), 44 px tap targets, the win-probability chart (line + one numbered dot
// per mark), the signup tagged "magazine", no feed swap of the curated lead, unmount/remount, console errors. Photos are stand-ins
// unless QA_ART_DIR is set. Screenshots: 390 and 1366 px, full page, cover and one image per section.
// With the designed cover (cover.art) it also checks: the art box is 3:4 and full width on phones / 560 px from 600 px (centered alone below
// 1000 px), nothing is drawn over it, no layout shift touches it (box height at mount equals after load, and no layout-shift entry has a source
// in it), the wallpaper links (full-size static.wixstatic.com file with ?dn=, target=_blank, rel=noopener), and that the h1 is the
// visually hidden art title. The game-story-above-the-fold check is skipped then: the whole cover fills the first screen by design.
// Editorial layout (Nov. 29): "In this issue" lists every story in page order and the game widgets in page order, sits beside the art from
// 1000 px (top-aligned, the row centered) and under the download row before the score strip below that; each widget link lands with the
// section heading visible below the sticky bar; the blocks run story, numbers, columns, score by score, feature, game flow, duo, box score,
// package rows, up next; every story has a photo (Wix srcset, width/height, lazy) and none of them shifts; Chris Spears is credited only on
// 16b519_ photos; phones stack with full-width photos; fonts are Barlow and Barlow Condensed only.
// Email signups: the compact "magazine-top" band right after the cover row (between the cover row and the score strip) and the Up next
// one ("magazine"), both the site's capture component with its consent line, unique ids and working labels, no duplicate ids on the
// page, and the band keeps its height from mount to load. At 390 px a dry run fills the top form and submits it with every Wix call
// answered locally by this script (nothing reaches Wix, no contact is created): it must post form 6babfee8 with the email, consent and
// source "magazine-top", then show its confirmation and step the other signup back.
// QA_ART_DIR=<dir> serves <dir>/<wix id>.jpg (real bytes) for that id instead of the stand-in, so the screenshots show the real photos.
// QA_SALE_EMBED=<file> injects the sale embed HTML into the frame: the promo must land in #gbm-mag-promo-slot (left of the art from 1200 px,
// full width above it below that); the embed's own tap-target and contrast findings are reported, not failed. Without it the slot must be empty and hidden.
// Usage (from the repository root, after build-magazine.mjs): node deploy/magazine-2026/postgame-fsu/qa.mjs [outdir]   (default /tmp/fsupg-qa)
// Playwright comes from NODE_PATH or the cloud image's global install; exit code 1 on any failure.
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
if (!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync('/opt/pw-browsers')) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { chromium } = (() => { try { return require('playwright'); } catch (_) { return require('/opt/node22/lib/node_modules/playwright'); } })();
const out = process.argv[2] || '/tmp/fsupg-qa'; mkdirSync(out, { recursive: true });
const bundle = readFileSync('sports-live/magazine-fsu-postgame.js', 'utf8');
const SALE = process.env.QA_SALE_EMBED ? readFileSync(process.env.QA_SALE_EMBED, 'utf8') : '';
const frame0 = readFileSync('sports-live/magazine-fsu-postgame-frame.html', 'utf8'), frame = SALE ? frame0.replace('</body>', SALE + '</body>') : frame0;
const ISSUE = JSON.parse(readFileSync('sports-live/magazine-issue-fsu-postgame.json', 'utf8'));
const stand = (w, h, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16328f"/><stop offset=".65" stop-color="#3a4f8f"/><stop offset="1" stop-color="#fa4616"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="52%" fill="#fff" fill-opacity=".85" font-family="sans-serif" font-size="${Math.round(w / 16)}" text-anchor="middle">${label}</text></svg>`;
const OPTIONAL = { columns: '#pm-columns', duo: '#pm-duo', coverage: '#pm-coverage', damage: '#pm-damage', scoring: '#pm-scoring', box: '#pm-box', flow: '#pm-flow', quotes: '#pm-quotes' };
const present = Object.entries(OPTIONAL).filter(([k]) => ISSUE[k]);
const ART = ISSUE.cover && ISSUE.cover.art;
const ART_DIR = process.env.QA_ART_DIR || '';
const STORY_URLS = [ISSUE.cover.url].concat(...['columns', 'duo', 'coverage'].map((k) => ((ISSUE[k] || {}).items || []).map((s) => s.url)));
const SECTIONS = (ART ? ['.pm-cvart', '.pm-inx'] : []).concat(['.pm-strip', '#pm-story', '.pm-toc', '#pm-next', '.pm-foot']).concat(present.map(([, s]) => s));
const SHOT = (ART ? ['.pm-cvart'] : []).concat(['.pm-strip', '#pm-story', '.fp-r', '#pm-next', '.pm-foot']).concat(present.map(([, s]) => s));
const NMARKS = ISSUE.flow ? ISSUE.flow.marks.length : 0;
const browser = await chromium.launch();
const results = [];
for (const [name, width, height] of [['320', 320, 720], ['390', 390, 844], ['430', 430, 932], ['1366', 1366, 900], ['1920', 1920, 1080]]) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width < 700 ? 2 : 1, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const requests = [], errors = [], wix = [], CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
  page.on('request', (r) => requests.push(r.url()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => { window.__qaShifts = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) { const ns = (e.sources || []).map((x) => x.node && (x.node.nodeType === 1 ? x.node : x.node.parentElement)).filter(Boolean); window.__qaShifts.push({ v: e.value, art: ns.filter((n) => n.closest('.pm-cvart')).map((n) => n.tagName + '.' + n.className + (n.closest('.pm-ab') || n.matches('.pm-cvart') ? ' COVER' : '')), ph: ns.filter((n) => n.closest('.fp-ph')).length }); } }).observe({ type: 'layout-shift', buffered: true }); } catch (_) {} });
  await page.route('**/*', async (route) => {
    const u = route.request().url();
    if (u === 'https://qa.local/magazine' || u === 'https://qa.local/') return route.fulfill({ contentType: 'text/html', body: frame });
    if (/cdn\.jsdelivr\.net\/gh\/.*sports-live\/magazine-fsu-postgame\.js/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: bundle });
    const m = /static\.wixstatic\.com\/media\/([0-9a-f]+_[0-9a-f]{32})~mv2\.[a-z]+\/v1\/fit\/w_(\d+),h_(\d+)/.exec(u);
    if (m && ART_DIR && existsSync(`${ART_DIR}/${m[1]}.jpg`)) return route.fulfill({ contentType: 'image/jpeg', body: readFileSync(`${ART_DIR}/${m[1]}.jpg`) });
    if (m) return route.fulfill({ contentType: 'image/svg+xml', body: stand(+m[2], +m[3], 'Photo stand-in') });
    if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) return route.continue().catch(() => route.abort());
    if (/^data:|^about:/.test(u)) return route.continue();
    if (/^https:\/\/www\.wixapis\.com\//.test(u)) { // the signup dry run: answered here, never sent to Wix
      const rq = route.request(); if (rq.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
      wix.push({ url: u, body: rq.postData() || '' });
      return route.fulfill({ status: 200, headers: CORS, contentType: 'application/json', body: /oauth2/.test(u) ? '{"access_token":"qa-dry-run","expires_in":3600}' : '{"submission":{"id":"qa-dry-run"}}' });
    }
    return route.abort();
  });
  await page.goto('https://qa.local/magazine', { waitUntil: 'load' });
  await page.waitForSelector('#gbm-magazine-page.pm', { timeout: 8000 });
  if (SALE) await page.waitForSelector('#gbm-mag-promo-slot #gbm-sale-mag', { timeout: 4000 }).catch(() => {});
  const artH0 = await page.evaluate(() => { const a = document.querySelector('#gbm-magazine-page .pm-ab'); return a ? a.getBoundingClientRect().height : null; });
  const capH0 = await page.evaluate(() => { const a = document.querySelector('#gbm-magazine-page .pm-capb'); return a ? Math.round(a.getBoundingClientRect().height) : null; });
  // as rendered, before this script forces every image to load: story photos lazy with width/height and a srcset, the art eager
  const lazyBad = await page.evaluate(() => [...document.querySelectorAll('#gbm-magazine-page .fp-ph img,#gbm-magazine-page .pm-ab img')].filter((i) => (i.closest('.pm-ab') ? i.getAttribute('loading') !== 'eager' : i.getAttribute('loading') !== 'lazy') || !i.getAttribute('width') || !i.getAttribute('height') || !(i.getAttribute('srcset') || '').trim()).map((i) => i.alt.slice(0, 40)));
  await page.evaluate(async () => { const imgs = [...document.querySelectorAll('#gbm-magazine-page img')]; imgs.forEach((i) => { i.loading = 'eager'; }); await Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : 0))); await document.fonts.ready; });
  await page.waitForTimeout(700);
  const info = await page.evaluate(([SECTIONS, NMARKS, artH0, STORY_URLS]) => {
    const root = document.getElementById('gbm-magazine-page'), doc = document.documentElement, cw = doc.clientWidth, R = (e) => e && e.getBoundingClientRect();
    const promo = (el) => !!el.closest('#gbm-mag-promo-slot');
    const over = [...root.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > cw + 1 || r.left < -1); }).slice(0, 6).map((e) => e.tagName + '.' + e.className);
    const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = (el) => { for (let n = el; n && n !== document; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length >= 3 && (c.length < 4 || c[3] > 0.95)) return c; } return [255, 255, 255]; };
    const low = [], lowSignup = [], lowPromo = [];
    root.querySelectorAll('*').forEach((el) => {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('svg,[aria-hidden="true"] svg')) return;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height || el.closest('.gbc-hp,.gbc-l,.pm-vh')) return;
      const a = lum(rgb(cs.color).slice(0, 3)), b = lum(bgOf(el).slice(0, 3)), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700, large = size >= 24 || (bold && size >= 18.66);
      if (ratio < (large ? 3 : 4.5)) (promo(el) ? lowPromo : el.closest('[data-gbm-capture]') ? lowSignup : low).push(`${el.tagName}.${el.className} "${el.textContent.trim().slice(0, 30)}" ${ratio.toFixed(2)} ${size}px`);
    });
    const taps = [...root.querySelectorAll('a[href],button,input,label.gbc-c')].filter((a) => a.type !== 'checkbox').filter((a) => { const r = a.getBoundingClientRect(); return r.width && r.height < 43.5 && !a.closest('.pm-cover-type h1,.pm-it,.gbc-p'); });
    const smallTaps = taps.filter((a) => !promo(a)).map((a) => a.textContent.trim().slice(0, 30) + ' ' + Math.round(R(a).height)), promoTaps = taps.filter(promo).map((a) => a.textContent.trim().slice(0, 30) + ' ' + Math.round(R(a).height));
    const cap = root.querySelector('[data-gbm-capture]'), flow = root.querySelector('#pm-flow'), lineRows = [...root.querySelectorAll('.pm-line tbody tr')].map((r) => r.textContent.replace(/\s+/g, ' ').trim() + ' @' + Math.round(r.getBoundingClientRect().height));
    const fonts = [...new Set([...root.querySelectorAll('*')].filter((e) => !promo(e)).map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))];
    const shifts = window.__qaShifts || [];
    return {
      scrollW: doc.scrollWidth, clientW: cw, over, missing: SECTIONS.filter((s) => !root.querySelector(s)), h1: root.querySelectorAll('h1').length, h1Text: (root.querySelector('h1') || {}).textContent,
      imgs: root.querySelectorAll('img').length, imgsBroken: [...root.querySelectorAll('img')].filter((i) => !i.complete || !i.naturalWidth).length,
      bad: [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => !/^(\/|#pm-|https:\/\/www\.gatorbaitmedia\.com\/|https:\/\/floridagators\.com\/?(galleries)?$|https:\/\/www\.instagram\.com\/hannahmorganphoto\/$|https:\/\/static\.wixstatic\.com\/media\/[0-9a-f]+_[0-9a-f]{32}~mv2\.jpg\?dn=[a-z0-9-]+\.jpg$)/.test(h)),
      anchorsOk: [...root.querySelectorAll('a[href^="#"]')].every((a) => !!root.querySelector(a.getAttribute('href'))),
      chart: flow ? { line: !!flow.querySelector('path.pm-ln'), dots: flow.querySelectorAll('.pm-mk').length, keys: flow.querySelectorAll('.pm-key li').length, marks: NMARKS, h: Math.round(flow.querySelector('.pm-area').getBoundingClientRect().height), quarterLabels: flow.querySelectorAll('.pm-qx span').length } : null,
      lineRows, plays: root.querySelectorAll('.pm-plays li').length, tstats: root.querySelectorAll('.pm-tstats tbody tr').length, tiles: root.querySelectorAll('.pm-stats li').length, chip: (root.querySelector('.pm-sb2') || {}).textContent, alsoInside: /Also inside/i.test(root.textContent) || !!root.querySelector('.pm-lines,.pm-teasers'),
      dupHrefs: (() => { const h = [...root.querySelectorAll('.fp-sec a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]); return h.filter((x, i) => h.indexOf(x) !== i); })(),
      storyTop: Math.round((root.querySelector('#pm-columns h3') || root.querySelector('h2')).getBoundingClientRect().top + 0), foldH: window.innerHeight, capture: cap ? cap.getAttribute('data-gbm-capture') : null,
      fonts, fontsBad: fonts.filter((f) => !/^Barlow( Condensed)?$/.test(f)), low: low.slice(0, 12), lowCount: low.length, lowSignup: lowSignup.slice(0, 3), lowPromo: lowPromo.slice(0, 4), smallTaps: smallTaps.slice(0, 8), promoTaps, height: root.scrollHeight, title: document.title,
      flowOrder: (() => { const sels = ['#pm-story', '#pm-damage', '#pm-columns', '#pm-scoring', '.fp-r', '#pm-flow', '#pm-duo', '#pm-box', '#pm-coverage', '#pm-next'], els = sels.map((s) => root.querySelector(s)); if (els.some((e) => !e)) return 'missing ' + sels.filter((s, i) => !els[i]).join(' '); for (let i = 1; i < els.length; i++) if (!(els[i - 1].compareDocumentPosition(els[i]) & Node.DOCUMENT_POSITION_FOLLOWING)) return 'out of order at ' + sels[i]; return 'ok'; })(),
      stories: root.querySelectorAll('.fp-st').length + root.querySelectorAll('.fp-rows li').length, noPhoto: [...root.querySelectorAll('.fp-st,.fp-rows li')].filter((e) => !e.querySelector('.fp-ph img')).length,
      phShifts: shifts.reduce((n, e) => n + e.ph, 0),
      creditBad: [...root.querySelectorAll('.fp-fig')].filter((f) => { const s = (f.querySelector('img') || {}).currentSrc || (f.querySelector('img') || {}).src || '', cr = !!f.querySelector('.fp-cr'); return f.closest('.fp-st') ? /16b519_/.test(s) !== cr : cr; }).map((f) => (f.querySelector('img') || {}).alt.slice(0, 30)),
      layout: (() => { const b = []; if (cw >= 1000) {
          const sp = [...root.querySelectorAll('.fp-sp')], pr = [...root.querySelectorAll('.fp-2')], L = (e, sel) => R(e.querySelector(sel));
          if (sp.length === 2) { if (Math.abs(R(sp[0]).top - R(sp[1]).top) > 2) b.push('spread not side by side'); if (L(sp[0], '.fp-fig').right > L(sp[0], '.fp-tx').left) b.push('spread 1 photo not left'); if (L(sp[1], '.fp-fig').left < L(sp[1], '.fp-tx').right) b.push('spread 2 photo not right'); }
          root.querySelectorAll('.fp-r').forEach((e) => { if (L(e, '.fp-fig').left < L(e, '.fp-tx').right) b.push('feature photo not right'); });
          root.querySelectorAll('.fp-l').forEach((e) => { if (L(e, '.fp-fig').right > L(e, '.fp-tx').left) b.push('photo-left story not left'); });
          if (pr.length === 2 && Math.abs(R(pr[0]).top - R(pr[1]).top) > 2) b.push('pair not side by side');
        } else if (cw < 600) {
          root.querySelectorAll('.fp-st .fp-ph').forEach((p) => { const r = R(p); if (r.left > 0.5 || Math.abs(r.width - cw) > 1) b.push('photo not full width ' + Math.round(r.width)); });
          const st = [...root.querySelectorAll('.fp-st')].map(R); for (let i = 1; i < st.length; i++) if (st[i].top < st[i - 1].bottom - 1) b.push('stories not stacked');
        } return b; })(),
      panel: (() => {
        const p = root.querySelector('.pm-inx'); if (!p) return null;
        const art = R(root.querySelector('.pm-cvc')), pr = R(p), slot = root.querySelector('#gbm-mag-promo-slot'), sr = R(slot), filled = !!(slot && slot.children.length), strip = R(root.querySelector('.pm-strip')), wp = R(root.querySelector('.pm-cvwp'));
        const left = filled && cw >= 1200 ? sr.left : cw >= 1000 ? art.left : null, rightM = cw - pr.right;
        return { links: [...p.querySelectorAll('.pm-inl a')].map((a) => a.getAttribute('href')), labels: [...p.querySelectorAll('.pm-inl b')].map((b) => b.textContent), widgets: [...p.querySelectorAll('.pm-inw a')].map((a) => a.getAttribute('href')),
          widgetOrder: [...root.querySelectorAll('#pm-damage,#pm-scoring,#pm-box,#pm-flow,#pm-next')].map((e) => '#' + e.id), taps: [...p.querySelectorAll('a')].map((a) => Math.round(R(a).height)).filter((h) => h < 44).length,
          placed: cw >= 1000 ? pr.left >= art.right + 20 && Math.abs(pr.top - art.top) <= 1 : pr.top >= wp.bottom - 1 && pr.bottom <= strip.top + 1,
          gutters: left === null ? null : [Math.round(left), Math.round(rightM)], centered: left === null || Math.abs(left - rightM) <= 2,
          slots: document.querySelectorAll('#gbm-mag-promo-slot').length, inPage: !!(slot && root.contains(slot)), filled, slot: [Math.round(sr.left), Math.round(sr.top), Math.round(sr.width), Math.round(sr.height)],
          slotPlaced: !filled ? sr.width === 0 && sr.height === 0 : cw >= 1200 ? sr.right <= art.left - 16 && Math.abs(sr.top - art.top) <= 1 : sr.bottom <= art.top + 1 && sr.width >= Math.min(cw, 980) - 1,
          promoOverflow: filled ? [...slot.querySelectorAll('*')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow === 'visible').map((e) => e.className + ' ' + e.scrollWidth + '>' + e.clientWidth).slice(0, 3) : [] };
      })(),
      art: (() => {
        const box = root.querySelector('.pm-cvart .pm-ab'); if (!box) return null;
        const r = box.getBoundingClientRect(), img = box.querySelector('img'), ir = img.getBoundingClientRect(), h1 = root.querySelector('h1');
        const over = [...root.querySelectorAll('*')].filter((e) => !box.contains(e) && !e.contains(box) && !e.closest('.pm-vh')).filter((e) => { const q = e.getBoundingClientRect(); return q.width && q.height && q.left < r.right - 1 && q.right > r.left + 1 && q.top < r.bottom - 1 && q.bottom > r.top + 1; }).map((e) => e.tagName + '.' + e.className).slice(0, 4);
        const links = [...root.querySelectorAll('.pm-cvwp a')].map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel, h: Math.round(a.getBoundingClientRect().height), text: a.textContent }));
        return { w: Math.round(r.width), h: Math.round(r.height), h0: artH0 === null ? null : Math.round(artH0), ratio: +(r.width / r.height).toFixed(4), left: Math.round(r.left), right: Math.round(cw - r.right), imgFits: Math.abs(ir.height - r.height) < 1 && Math.abs(ir.width - r.width) < 1, natural: img.naturalWidth + 'x' + img.naturalHeight,
          fetchpriority: img.getAttribute('fetchpriority'), attrs: img.getAttribute('width') + 'x' + img.getAttribute('height'), srcset: (img.getAttribute('srcset') || '').split(',').length, over, links, h1Hidden: !!h1 && h1.classList.contains('pm-vh') && h1.getBoundingClientRect().width <= 1,
          shifts: shifts.reduce((n, e) => n + e.v, 0), artShifts: shifts.flatMap((e) => e.art).filter((x) => / COVER$/.test(x)), rowShifts: shifts.flatMap((e) => e.art).filter((x) => !/ COVER$/.test(x)) };
      })(),
      forms: [...root.querySelectorAll('[data-gbm-capture]')].map((b) => { const f = b.querySelector('form.gbc-f'), e = f && f.querySelector('input[type=email]'), btn = f && f.querySelector('.gbc-b'), c = f && f.querySelector('.gbc-c');
        return { src: b.getAttribute('data-gbm-capture'), id: e ? e.id : null, label: !!(e && e.id && f.querySelector('label[for="' + e.id + '"]')), k: ((b.querySelector('.gbc-k') || {}).textContent || '').trim(), h: ((b.querySelector('.gbc-h') || {}).textContent || '').trim(), btn: btn ? btn.textContent.trim() : null, btnH: btn ? Math.round(R(btn).height) : 0, emailH: e ? Math.round(R(e).height) : 0, consent: c ? c.textContent.trim() : null, box: !!(c && c.querySelector('input[type=checkbox][name=consent]')), privacy: !!b.querySelector('.gbc-p a[href]') }; }),
      dupIds: (() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))]; })(),
      capBand: (() => { const b = root.querySelector('.pm-capb'), cv = root.querySelector('.pm-cvart'), st = root.querySelector('.pm-strip'); if (!b) return null; const r = R(b);
        return { h: Math.round(r.height), w: Math.round(r.width), placed: cv.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING && b.compareDocumentPosition(st) & Node.DOCUMENT_POSITION_FOLLOWING && r.top >= R(cv).bottom - 1 && r.bottom <= R(st).top + 1 && Math.abs(r.width - cw) <= 1 }; })(),
      nativeHidden: getComputedStyle(document.getElementById('SITE_PAGES')).display === 'none', order: [...root.querySelectorAll('.fp-st h2,.fp-st h3,.fp-rows a>span:not(.fp-fig)')].map((h) => h.textContent.slice(0, 30))
    };
  }, [SECTIONS, NMARKS, artH0, STORY_URLS]);
  // each "Game widgets" link must land with its section heading visible below whatever is stuck to the top (the reader bar)
  const jumps = await page.evaluate(async () => {
    const root = document.getElementById('gbm-magazine-page'), res = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const a of root.querySelectorAll('.pm-inw a')) {
      window.scrollTo(0, 0); await wait(40); a.click(); await wait(220);
      const id = a.getAttribute('href'), sec = root.querySelector(id), h = sec && (sec.querySelector('h2') || sec), hr = h.getBoundingClientRect();
      const stuck = [...document.querySelectorAll('.pm-readerbar,#gbm-mobile-shell-host')].map((e) => e.getBoundingClientRect()).filter((r) => r.height && r.top <= 1 && r.bottom > 0).reduce((m, r) => Math.max(m, r.bottom), 0);
      res.push({ id, top: Math.round(hr.top), bar: Math.round(stuck), ok: hr.top >= stuck - 0.5 && hr.bottom <= innerHeight + 0.5 });
    }
    window.scrollTo(0, 0); history.replaceState(null, '', location.pathname); await wait(40); return res;
  });
  const life = await page.evaluate(async () => {
    history.pushState({}, '', '/'); window.dispatchEvent(new Event('gbmroutechange')); await new Promise((r) => setTimeout(r, 50));
    const gone = !document.getElementById('gbm-magazine-page') && !document.documentElement.classList.contains('gbm-magazine-live');
    history.pushState({}, '', '/magazine'); window.dispatchEvent(new Event('gbmroutechange')); await new Promise((r) => setTimeout(r, 300));
    return { gone, back: document.querySelectorAll('#gbm-magazine-page.pm').length, promoBack: !!document.querySelector('#gbm-mag-promo-slot #gbm-sale-mag') };
  });
  if (width === 390 || width === 1366) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${out}/pm-${name}-full.png`, fullPage: true });
    await page.screenshot({ path: `${out}/pm-${name}-cover.png`, fullPage: false });
    await page.addStyleTag({ content: '#gbm-magazine-page .pm-readerbar{position:static!important}' }); // the sticky bar would cover the top of every section capture
    for (const sel of SHOT) await page.locator(sel).first().screenshot({ path: `${out}/pm-${name}-${sel.replace(/^[#.]pm-?/, '').replace(/^[#.]/, '')}.png` });
    if (await page.locator('.pm-capb').count()) await page.locator('.pm-capb').screenshot({ path: `${out}/pm-${name}-signup-top.png` });
  }
  // the signup dry run (390 px only, after the screenshots): validation, then a submission whose Wix calls are answered above
  let dry = null;
  if (width === 390 && !SALE) {
    const top = page.locator('[data-gbm-capture="magazine-top"]'), msg = () => top.locator('.gbc-m').textContent();
    await top.locator('.gbc-b').click(); await page.waitForTimeout(100); const empty = await msg();
    await top.locator('input[type=email]').fill('reader@example.com'); await top.locator('.gbc-b').click(); await page.waitForTimeout(100); const noConsent = await msg();
    await top.locator('.gbc-c').click(); await top.locator('.gbc-b').click(); await page.waitForTimeout(1500);
    const sub = wix.find((w) => /form-submission-service/.test(w.url)), body = sub ? JSON.parse(sub.body).submission : null;
    dry = { empty, noConsent, calls: wix.map((w) => w.url.replace('https://www.wixapis.com', '')), formId: body && body.formId, values: body && body.submissions, state: await top.getAttribute('data-state'), done: await msg(), bottomHidden: await page.locator('[data-gbm-capture="magazine"]').evaluate((e) => e.hidden) };
  }
  const feed = requests.filter((u) => /blog-feed\.xml|scoreboard|espn/.test(u));
  results.push({ name, ...info, capH0, lazyBad, jumps, life, dry, feed, errors });
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(results.map((r) => ({ ...r, order: undefined })), null, 1));
function artBad(r) {
  const a = r.art, cw = r.clientW; if (!a) return true;
  const wide = cw >= 600, expW = wide ? Math.min(560, cw) : cw;
  return Math.abs(a.ratio - ART.width / ART.height) > 0.005 || Math.abs(a.w - expW) > 1 || (wide && cw < 1000 && Math.abs(a.left - a.right) > 1) || a.h0 !== a.h || !a.imgFits || a.over.length || a.artShifts.length || a.fetchpriority !== 'high' || a.attrs !== ART.width + 'x' + ART.height || a.srcset < 2 ||
    !a.h1Hidden || r.h1Text !== ART.title || a.links.length !== (ART.wallpapers || []).length || a.links.some((l, k) => l.target !== '_blank' || !/\bnoopener\b/.test(l.rel) || l.h < 44 || l.href !== `https://static.wixstatic.com/media/${ART.wallpapers[k].id}?dn=${ART.wallpapers[k].file}`);
}
function panelBad(r) {
  const p = r.panel; if (!p) return 'missing';
  if (p.links.join() !== STORY_URLS.join()) return 'story links ' + p.links.join(' ');
  if (p.widgets.join() !== p.widgetOrder.join()) return 'widget links ' + p.widgets.join(' ') + ' vs page ' + p.widgetOrder.join(' ');
  if (p.taps) return p.taps + ' links under 44px'; if (!p.placed) return 'not beside the art / not under the download row'; if (!p.centered) return 'cover row not centered ' + p.gutters;
  if (p.slots !== 1 || !p.inPage) return 'promo slot count ' + p.slots; if (!!SALE !== p.filled) return SALE ? 'promo did not land in the slot' : 'slot not empty'; if (!p.slotPlaced) return 'slot misplaced ' + p.slot;
  if (r.jumps.some((j) => !j.ok)) return 'widget anchor hidden: ' + r.jumps.filter((j) => !j.ok).map((j) => j.id + ' ' + j.top + '<' + j.bar).join(', ');
  return '';
}
const TOP = { k: 'Free · Every game week', h: 'Get the GatorBait Magazine and game alerts by email', btn: 'Sign me up' };
function formBad(r) {
  const f = r.forms; if (!ART) return r.capture === 'magazine' ? '' : 'signup source ' + r.capture;
  if (f.map((x) => x.src).join() !== 'magazine-top,magazine') return 'signups ' + f.map((x) => x.src).join();
  if (f.some((x) => !x.id || !x.label || !x.box || !x.privacy || x.btnH < 44 || x.emailH < 44)) return 'form incomplete ' + JSON.stringify(f);
  if (f[0].consent !== f[1].consent || !/^Yes, email me GatorBait Magazine/.test(f[0].consent)) return 'consent line differs';
  if (f[0].k !== TOP.k || f[0].h !== TOP.h || f[0].btn !== TOP.btn) return 'top copy ' + [f[0].k, f[0].h, f[0].btn].join(' | ');
  if (r.dupIds.length) return 'duplicate ids ' + r.dupIds.join(' ');
  if (!r.capBand || !r.capBand.placed || r.capBand.h !== r.capH0) return 'band ' + JSON.stringify(r.capBand) + ' at mount ' + r.capH0;
  const d = r.dry; if (!d) return '';
  if (d.empty !== 'Enter a valid email address.' || !/^Check the box/.test(d.noConsent || '')) return 'validation ' + d.empty + ' / ' + d.noConsent;
  if (d.formId !== '6babfee8-147f-428a-9e14-6b72f6225835' || !d.values || d.values.email_gatorbait !== 'reader@example.com' || d.values.subscribe_gatorbait !== true || (d.values.signup_source && d.values.signup_source !== 'magazine-top')) return 'dry-run submission ' + JSON.stringify(d);
  if (d.state !== 'done' || !d.bottomHidden) return 'dry-run end state ' + d.state + ' bottom hidden ' + d.bottomHidden;
  return '';
}
const fail = results.filter((r) => r.scrollW > r.clientW + 1 || r.over.length || r.missing.length || r.bad.length || r.h1 !== 1 || !r.anchorsOk || formBad(r) || r.lowCount || r.smallTaps.length || r.feed.length || r.errors.length || !r.life.gone || r.life.back !== 1 || !r.nativeHidden || r.alsoInside || r.dupHrefs.length || (!ART && r.storyTop > r.foldH) || (ART && (artBad(r) || panelBad(r))) || r.imgsBroken || (ISSUE.scoring && r.lineRows.length !== 2) || (ISSUE.scoring && r.plays !== ISSUE.scoring.plays.length) || (ISSUE.flow && (!r.chart || !r.chart.line || r.chart.dots !== r.chart.marks || r.chart.keys !== r.chart.marks)) ||
  r.flowOrder !== 'ok' || r.noPhoto || r.stories !== STORY_URLS.length - 1 + 1 || r.phShifts || r.lazyBad.length || r.creditBad.length || r.layout.length || r.fontsBad.length || (SALE && !r.life.promoBack));
console.log('Story order:', results[1].order.join(' | '), '| blocks:', results[1].flowOrder);
if (ART) for (const r of results) console.log(`Art ${r.name}: ${r.art ? `${r.art.w}x${r.art.h} (at mount ${r.art.h0}) ratio ${r.art.ratio} margins ${r.art.left}/${r.art.right} over [${r.art.over}] cover shifts ${r.art.artShifts.length} story-photo shifts ${r.phShifts} page CLS ${r.art.shifts.toFixed(4)} links ${r.art.links.map((l) => l.text + ' ' + l.h + 'px').join(', ')}` : 'MISSING'}${artBad(r) ? ' FAIL' : ''}`);
if (ART) for (const r of results) console.log(`Panel ${r.name}: ${r.panel ? `${r.panel.links.length} stories [${r.panel.labels.join(', ')}] widgets ${r.panel.widgets.join(' ')} placed ${r.panel.placed} row gutters ${r.panel.gutters} slot ${r.panel.filled ? 'filled' : 'empty'} ${r.panel.slot} landing ${r.jumps.map((j) => j.id.slice(4) + ':' + j.top + '>' + j.bar).join(' ')}` : 'MISSING'}${panelBad(r) ? ' FAIL ' + panelBad(r) : ''}`);
if (SALE) for (const r of results) console.log(`Promo ${r.name} (the sale embed's own markup; reported, not failed): small taps [${r.promoTaps.join('; ')}] low contrast [${r.lowPromo.join('; ')}] overflow [${r.panel ? r.panel.promoOverflow.join('; ') : ''}] back after remount ${r.life.promoBack}`);
console.log('Layout:', results.map((r) => r.name + ' ' + (r.layout.join('; ') || 'ok')).join(' | '), '| credits:', results[0].creditBad.join('; ') || 'ok', '| lazy:', results[0].lazyBad.join('; ') || 'ok');
for (const r of results) console.log(`Signups ${r.name}: ${r.forms.map((f) => f.src + ' #' + f.id + ' button "' + f.btn + '" ' + f.btnH + 'px').join(' + ')}; top band ${r.capBand ? r.capBand.w + 'x' + r.capBand.h + ' (at mount ' + r.capH0 + ') placed ' + r.capBand.placed : 'MISSING'}${formBad(r) ? ' FAIL ' + formBad(r) : ''}`);
const dr = results.find((r) => r.dry); if (dr) console.log('Signup dry run at 390 (Wix answered locally, nothing sent):', JSON.stringify(dr.dry));
console.log('Cover h1:', results[1].h1Text, '| score chip:', results[1].chip, '| document title:', results[1].title);
console.log('Fonts in use (first family):', [...new Set(results.flatMap((r) => r.fonts))].join(', '));
if (fail.length) { console.error('FAIL at', fail.map((f) => f.name).join(', ')); process.exit(1); }
console.log('FSU postgame QA passed at 320/390/430/1366/1920' + (SALE ? ' with the sale embed injected' : '') + '. Screenshots in ' + out);

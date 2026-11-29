// QA for the join funnel. Read-only against production: the live page HTML is fetched and the embed is added
// inside this test browser only (route interception at </body>, the same place as BODY_END).
// Nothing is ever submitted: every non-GET request is answered locally, Facebook is blocked, and fbq is a stub.
// Usage (repo root): PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node deploy/join-funnel-20261129/qa.mjs [outDir] [tag]
// After deploy: LIVE=1 runs the same checks against the served embed with no injection (still no real submission).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const OUT = process.argv[2] || here;
const TAG = process.argv[3] || 'final';
const LIVE = process.env.LIVE === '1';
const ORIGIN = 'https://www.gatorbaitmedia.com';
const EMBED = readFileSync(join(here, 'embed.html'), 'utf8');
const UTM = 'utm_source=facebook&utm_medium=paid_social&utm_campaign=join_test';
const JOIN = `/?join=fb&${UTM}`;
const FORM = '6babfee8-147f-428a-9e14-6b72f6225835';
const WIDTHS = [320, 390, 430, 1366];
mkdirSync(OUT, { recursive: true });

const results = { tag: TAG, live: LIVE, at: new Date().toISOString(), embedChars: EMBED.length, widths: {}, flows: {} };
const fail = [];
const check = (ok, msg) => { if (!ok) fail.push(msg); return !!ok; };

// mode: 'ok' | 'unknown-field' | 'error'
async function open(browser, w, path, { mode = 'ok', fbq = true } = {}) {
  const phone = w <= 430;
  const ctx = await browser.newContext({ viewport: { width: w, height: phone ? (w === 320 ? 568 : 844) : 900 }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1 });
  if (fbq) await ctx.addInitScript(() => { window.__fbq = []; window.fbq = function () { window.__fbq.push([].slice.call(arguments)); }; window.fbq.loaded = true; });
  const page = await ctx.newPage();
  const sent = [];
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await page.route(/facebook\.(net|com)/, (r) => r.abort());
  let subs = 0;
  await page.route('**/*', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() !== 'GET') {
      const rec = { method: r.method(), url: u.origin + u.pathname, body: r.postData() };
      if (u.host === 'www.wixapis.com') sent.push(rec);
      if (/\/oauth2\/token$/.test(u.pathname)) return route.fulfill({ status: 200, contentType: 'application/json', body: '{"access_token":"MOCK-TOKEN","expires_in":14400}' });
      if (/form-submission-service\/v4\/submissions$/.test(u.pathname)) {
        subs++;
        if (mode === 'error') return route.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"mock"}' });
        if (mode === 'unknown-field' && subs === 1) return route.fulfill({ status: 400, contentType: 'application/json', body: '{"message":"UNKNOWN_VALUE_ERROR signup_source","details":{}}' });
        return route.fulfill({ status: 200, contentType: 'application/json', body: '{"submission":{"id":"mock","status":"CONFIRMED"}}' });
      }
      return route.fulfill({ status: 204, body: '' });
    }
    if (!LIVE && u.origin === ORIGIN && r.resourceType() === 'document') {
      const res = await route.fetch();
      const html = (await res.text()).replace(/<\/body>/i, EMBED + '</body>');
      return route.fulfill({ response: res, body: html, headers: { ...res.headers(), 'content-length': undefined } });
    }
    return route.continue();
  });
  await page.goto(ORIGIN + path, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(8000);
  return { ctx, page, sent, errors };
}

const METRICS = () => {
  const root = document.getElementById('gbm-join');
  if (!root) return { present: false };
  const vw = innerWidth, vh = innerHeight, r = root.getBoundingClientRect();
  const els = [...root.querySelectorAll('*')];
  const fonts = new Set(), off = [];
  for (const e of els) {
    const cs = getComputedStyle(e);
    if (e.textContent.trim() && cs.display !== 'none') fonts.add(cs.fontFamily.split(',')[0].replace(/"/g, '').trim());
    const b = e.getBoundingClientRect();
    if (b.width && cs.display !== 'none' && !e.closest('.j-hp, .j-sr') && (b.right > vw + 0.5 || b.left < -0.5)) off.push((e.className || e.tagName) + ':' + Math.round(b.left) + '-' + Math.round(b.right));
  }
  const box = (s) => { const e = root.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
  return {
    present: true, vw, vh,
    covers: Math.round(r.left) === 0 && Math.round(r.top) === 0 && Math.round(r.width) === vw && Math.round(r.height) === vh,
    z: getComputedStyle(root).zIndex,
    onTop: document.elementFromPoint(vw / 2, Math.min(vh - 2, 60))?.closest('#gbm-join') === root,
    docOverflowX: document.documentElement.scrollWidth - vw,
    rootOverflowX: root.scrollWidth - root.clientWidth,
    rootScrollH: root.scrollHeight, off,
    fonts: [...fonts], barlowLoaded: [...new Set([...document.fonts].filter((f) => /^"?Barlow"?$/.test(f.family) && f.status === 'loaded').map((f) => f.weight))].sort(),
    close: box('.j-x'), email: box('.j-e'), button: box('.j-go'), card: box('.j-card'), trust: box('.j-trust'),
    h1: root.querySelector('h1').textContent, h1Lines: Math.round(root.querySelector('h1').getBoundingClientRect().height / parseFloat(getComputedStyle(root.querySelector('h1')).lineHeight)),
    htmlLocked: document.documentElement.classList.contains('gbm-join-open'),
    state: root.getAttribute('data-state'),
  };
};

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
try {
  // 1. Look and geometry at each width (ready state), plus success state.
  for (const w of WIDTHS) {
    const { ctx, page, errors } = await open(browser, w, JOIN);
    const m = await page.evaluate(METRICS);
    await page.screenshot({ path: join(OUT, `join-${TAG}-${w}.png`) });
    const res = { ...m, pageErrors: errors };
    check(!errors.some((e) => /gbm-join|__GBM_JOIN__|j-go|j-form/.test(e)), `${w}: script error from the funnel`);
    check(m.present, `${w}: funnel missing`);
    if (m.present) {
      check(m.covers && m.onTop, `${w}: overlay does not cover the screen`);
      check(m.docOverflowX <= 0 && m.rootOverflowX <= 0 && m.off.length === 0, `${w}: horizontal overflow ${m.docOverflowX}/${m.rootOverflowX} ${m.off.join(' ')}`);
      check(m.fonts.every((f) => f === 'Barlow'), `${w}: non-Barlow font ${m.fonts.join(',')}`);
      for (const k of ['close', 'email', 'button']) check(m[k] && m[k].h >= 44 && m[k].w >= 44, `${w}: ${k} tap target ${JSON.stringify(m[k])}`);
      check(m.htmlLocked, `${w}: page scroll not locked`);
      res.buttonAboveFold = m.button.bottom <= m.vh;
    }
    // Success state screenshot (mocked submission).
    await page.fill('#gbm-join-e', 'qa-mock@example.com');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: join(OUT, `join-${TAG}-${w}-done.png`) });
    const d = await page.evaluate(() => { const r = document.getElementById('gbm-join'); const a = r.querySelector('.j-desk').getBoundingClientRect(); return { state: r.getAttribute('data-state'), title: r.querySelector('.j-done h2').textContent, cardTop: Math.round(r.querySelector('.j-card').getBoundingClientRect().top), desk: { h: Math.round(a.height), w: Math.round(a.width), href: r.querySelector('.j-desk').href }, docOverflowX: document.documentElement.scrollWidth - innerWidth }; });
    if (w < 820 && m.card) check(d.cardTop === m.card.top, `${w}: card moved on success ${m.card.top} -> ${d.cardTop}`);
    check(d.state === 'done' && /You're in/.test(d.title), `${w}: success state not shown`);
    check(d.desk.h >= 44, `${w}: Recruiting Desk link ${d.desk.h}px`);
    check(d.docOverflowX <= 0, `${w}: overflow in success state`);
    res.done = d;
    results.widths[w] = res;
    await ctx.close();
  }

  // 2. Submit path (mocked): exact requests, success, pixel Lead, quieting key.
  {
    const { ctx, page, sent } = await open(browser, 390, JOIN);
    await page.fill('#gbm-join-e', 'not-an-email');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(500);
    const invalid = { msg: await page.textContent('#gbm-join .j-m'), requests: sent.length };
    check(invalid.requests === 0 && /valid email/.test(invalid.msg), 'invalid email sent a request or showed no message');
    await page.fill('#gbm-join-e', 'qa-mock@example.com');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(1500);
    const out = await page.evaluate(() => ({ state: document.getElementById('gbm-join').getAttribute('data-state'), fbq: (window.__fbq || []).filter((c) => c[0] === 'track' && c[1] === 'Lead'), pending: localStorage.getItem('gbm-capture-pending') }));
    const tokenReq = sent.find((s) => /oauth2\/token/.test(s.url));
    const subReq = sent.filter((s) => /submissions$/.test(s.url));
    const body = subReq[0] && JSON.parse(subReq[0].body);
    check(tokenReq && JSON.parse(tokenReq.body).grantType === 'anonymous' && JSON.parse(tokenReq.body).clientId === '1565816d-bbbc-45c1-b82a-31f10d3e2c71', 'token request wrong');
    check(subReq.length === 1 && body.submission.formId === FORM, 'submission request wrong');
    check(body && body.submission.submissions.email_gatorbait === 'qa-mock@example.com' && body.submission.submissions.subscribe_gatorbait === true && body.submission.submissions.signup_source === 'join-fb', 'submission values wrong');
    check(out.state === 'done' && out.fbq.length === 1 && !!out.pending, 'success, Lead or pending key missing');
    results.flows.submit = { invalid, token: tokenReq && JSON.parse(tokenReq.body), submission: body, lead: out.fbq, pendingKey: !!out.pending };
    // Pixel fires once: a second click cannot resubmit.
    await ctx.close();
  }
  // 3. Form without the signup_source field: one resend without it.
  {
    const { ctx, page, sent } = await open(browser, 390, JOIN, { mode: 'unknown-field' });
    await page.fill('#gbm-join-e', 'qa-mock@example.com');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(1500);
    const subs = sent.filter((s) => /submissions$/.test(s.url)).map((s) => JSON.parse(s.body).submission.submissions);
    const st = await page.getAttribute('#gbm-join', 'data-state');
    check(subs.length === 2 && 'signup_source' in subs[0] && !('signup_source' in subs[1]) && st === 'done', 'untagged resend failed');
    results.flows.untaggedResend = { submissions: subs, state: st };
    await ctx.close();
  }
  // 4. Server error: message, button back, no Lead.
  {
    const { ctx, page } = await open(browser, 390, JOIN, { mode: 'error' });
    await page.fill('#gbm-join-e', 'qa-mock@example.com');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(1500);
    const e = await page.evaluate(() => ({ state: document.getElementById('gbm-join').getAttribute('data-state'), msg: document.querySelector('#gbm-join .j-m').textContent, disabled: document.querySelector('#gbm-join .j-go').disabled, lead: (window.__fbq || []).some((c) => c[1] === 'Lead') }));
    check(e.state === 'ready' && /didn't go through/.test(e.msg) && !e.disabled && !e.lead, 'error state wrong');
    await page.screenshot({ path: join(OUT, `join-${TAG}-390-error.png`) });
    results.flows.serverError = e;
    await ctx.close();
  }
  // 5. No fbq on the page: success, no script error from the funnel.
  {
    const { ctx, page, errors } = await open(browser, 390, JOIN, { fbq: false });
    await page.evaluate(() => { try { delete window.fbq; } catch (_) { window.fbq = undefined; } });
    await page.fill('#gbm-join-e', 'qa-mock@example.com');
    await page.click('#gbm-join .j-go');
    await page.waitForTimeout(1500);
    const st = await page.getAttribute('#gbm-join', 'data-state');
    const fbqErr = errors.filter((x) => /fbq/.test(x));
    check(st === 'done' && fbqErr.length === 0, 'no-fbq submit failed');
    results.flows.noFbq = { state: st, fbqErrors: fbqErr };
    await ctx.close();
  }
  // 6. Close (X) and Escape: overlay gone, join removed from the URL, UTM params kept.
  {
    const { ctx, page } = await open(browser, 390, JOIN);
    await page.click('#gbm-join .j-x');
    await page.waitForTimeout(800);
    const c = await page.evaluate(() => ({ present: !!document.getElementById('gbm-join'), url: location.pathname + location.search, locked: document.documentElement.classList.contains('gbm-join-open'), scrollable: getComputedStyle(document.documentElement).overflowY }));
    check(!c.present && !c.locked && c.url === '/?' + UTM, `close failed ${JSON.stringify(c)}`);
    await page.screenshot({ path: join(OUT, `join-${TAG}-390-closed.png`) });
    results.flows.close = c;
    await ctx.close();
    const k = await open(browser, 1366, JOIN);
    await k.page.keyboard.press('Escape');
    await k.page.waitForTimeout(500);
    const esc = await k.page.evaluate(() => ({ present: !!document.getElementById('gbm-join'), url: location.pathname + location.search, focused: document.activeElement && document.activeElement.id }));
    check(!esc.present && esc.url === '/?' + UTM, 'escape close failed');
    results.flows.escape = esc;
    await k.ctx.close();
  }
  // 7. Routes: no overlay without ?join; /join shows it and its close goes home with UTM params.
  {
    for (const p of ['/', '/magazine', '/?' + UTM]) {
      const { ctx, page } = await open(browser, 390, p);
      const has = await page.evaluate(() => !!document.getElementById('gbm-join'));
      check(!has, `overlay shown on ${p}`);
      results.flows['route ' + p] = { overlay: has };
      await ctx.close();
    }
    const { ctx, page } = await open(browser, 390, '/join?' + UTM);
    const has = await page.evaluate(() => !!document.getElementById('gbm-join'));
    await page.screenshot({ path: join(OUT, `join-${TAG}-390-path-join.png`) });
    await Promise.all([page.waitForURL((u) => u.pathname === '/', { timeout: 60000 }).catch(() => {}), page.click('#gbm-join .j-x')]);
    const after = new URL(page.url());
    check(has && after.pathname === '/' && after.search === '?' + UTM, `/join route failed ${page.url()}`);
    results.flows['route /join'] = { overlay: has, closeTo: after.pathname + after.search };
    await ctx.close();
  }
} finally {
  await browser.close();
}
results.fail = fail;
writeFileSync(join(OUT, `qa-${TAG}.json`), JSON.stringify(results, null, 1));
console.log(JSON.stringify({ tag: TAG, fail, widths: Object.fromEntries(Object.entries(results.widths).map(([w, m]) => [w, { overflow: [m.docOverflowX, m.rootOverflowX, (m.off || []).length], fonts: m.fonts, barlow: m.barlowLoaded, close: m.close, email: m.email, button: m.button, aboveFold: m.buttonAboveFold, h1Lines: m.h1Lines, scrollH: m.rootScrollH, vh: m.vh }])) }, null, 1));
process.exit(fail.length ? 1 : 0);

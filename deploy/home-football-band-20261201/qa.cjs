/* QA for the "On the football beat" homepage band (Dec. 1, 2026). Read-only against production: loads the real
 * https://www.gatorbaitmedia.com/, intercepts the loader's jsDelivr request for sports-live/broadcast-home-light.js and serves a
 * local file, and serves a saved copy of the real /blog-feed.xml (fixtures/blog-feed-20261201.xml, captured Dec. 1 22:10 UTC).
 * No Wix write, no publish.   node deploy/home-football-band-20261201/qa.cjs [--widths 320,390,430,1366]
 * Scenarios: live (band from the feed), slow (feed delayed 2.5 s: baked first paint then live, no height change), down (feed fails),
 * old (clock moved to Dec. 20: baked stories expired, football posts old: band hides), next (synthetic newer football column Dec. 2),
 * lead (synthetic: a football column is the lead; band must not repeat it), base (original file, for lead/CLS comparison).
 * Exit code 1 on any failed check. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const WIDTHS = opt('--widths', '320,390,430,1366').split(',').map(Number);
const DIR = __dirname, REPO = path.resolve(DIR, '../..');
const CAND = path.join(REPO, 'sports-live/broadcast-home-light.js');
const BASE = path.join(DIR, 'fixtures/broadcast-home-light.baseline.js');
const FEED = fs.readFileSync(path.join(DIR, 'fixtures/blog-feed-20261201.xml'), 'utf8');
const LOADER = /^https:\/\/(cdn\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}|rawcdn\.githack\.com\/Presidente49\/gatorbait-media-redesign\/[0-9a-f]{40})\/sports-live\/broadcast-home-light\.js/;
const results = []; let fails = 0;
function check(sc, w, name, ok, detail) { results.push({ sc, w, name, ok, detail }); if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${sc.padEnd(5)} ${String(w).padStart(4)}  ${name}${detail ? '  ' + detail : ''}`); }

function item(title, slug, by, cats, pub, img) {
  return `<item><title><![CDATA[${title}]]></title><description><![CDATA[${by}: synthetic QA item.]]></description><link>https://www.gatorbaitmedia.com/post/${slug}</link><guid isPermaLink="false">qa-${slug}</guid>${cats.map((c) => `<category><![CDATA[${c}]]></category>`).join('')}<pubDate>${pub}</pubDate><enclosure url="${img}" length="0" type="image/jpeg"/><dc:creator>${by}</dc:creator></item>`;
}
const IMG = 'https://static.wixstatic.com/media/d3cfa5_4ff092c13d4745269b278ab6f1d0f3f5~mv2.jpg';
const IMG2 = 'https://static.wixstatic.com/media/d3cfa5_8f6068c1d05b491493525cc02f4852bd~mv2.jpg';
function inject(xml, itemXml, first) { const i = xml.indexOf('<item>'); return first ? xml.slice(0, i) + itemXml + xml.slice(i) : xml.replace('</channel>', itemXml + '</channel>'); }
const SC = {
  live: { file: CAND, feed: FEED },
  slow: { file: CAND, feed: FEED, delay: 2500 },
  down: { file: CAND, feed: null },
  old: { file: CAND, feed: FEED, clockDays: 19 },
  next: { file: CAND, feed: inject(FEED, item('Gators open spring with a new quarterback race', 'qa-spring-qb', 'Franz Beard', ['Gator Football'], 'Tue, 01 Dec 2026 11:25:00 GMT', IMG), true) },
  lead: { file: CAND, feed: inject(FEED, item('Lead test: a football column leads the page', 'qa-football-lead', 'Franz Beard', ['Gator Football'], 'Wed, 02 Dec 2026 21:00:00 GMT', IMG2), true), future: true },
  base: { file: BASE, feed: FEED },
};

async function run(browser, name, sc, w) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 800 : 900 }, deviceScaleFactor: 1, hasTouch: w < 600, isMobile: w < 600 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => { const m = String(e).slice(0, 200); if (!/wixTagManager/.test(m)) errs.push(m); }); // wixTagManager is Wix's own script, present on production without our file
  const off = (sc.clockDays || 0) * 864e5;
  await page.addInitScript((o) => {
    window.__cls = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
    if (o) { const RD = Date; class D2 extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + o); } static now() { return RD.now() + o; } } window.Date = D2; }
  }, off);
  await page.route(LOADER, async (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(sc.file, 'utf8') }));
  await page.route(/\/blog-feed\.xml/, async (r) => {
    if (sc.feed === null) return r.abort();
    if (sc.delay) await new Promise((x) => setTimeout(x, sc.delay));
    return r.fulfill({ status: 200, contentType: 'application/rss+xml', body: sc.feed });
  });
  const probes = [];
  const t0 = Date.now();
  await page.goto('https://www.gatorbaitmedia.com/?qa=' + Date.now(), { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('#gbm-live.gbm-gazette[data-bc]', { timeout: 30000 }).catch(() => {});
  const snap = () => page.evaluate(() => {
    const b = document.querySelector('.gl-fbb'), f = document.querySelector('.gl-follow'), lead = document.querySelector('.bc-hero .sh-lead a[href]');
    const r = (e) => { if (!e) return null; const x = e.getBoundingClientRect(); return { top: Math.round(x.top + scrollY), h: Math.round(x.height), w: Math.round(x.width) }; };
    return { band: r(b), follow: r(f), lead: lead && new URL(lead.href).pathname, leadRect: r(document.querySelector('.bc-hero')), cards: b ? [...b.querySelectorAll('.gl-fbc')].map((a) => ({ href: new URL(a.href).pathname, head: a.querySelector('.gl-fbh').textContent, meta: a.querySelector('.gl-fbm').textContent, img: (a.querySelector('img') || {}).src || '', imgLoaded: (a.querySelector('img') || {}).naturalWidth > 0, r: { w: Math.round(a.getBoundingClientRect().width), h: Math.round(a.getBoundingClientRect().height) } })) : [], rows: [...document.querySelectorAll('.bc-rows .bc-row a')].map((a) => new URL(a.href).pathname), more: [...document.querySelectorAll('.gl-srow .gl-sc')].map((a) => new URL(a.href).pathname), h2: b && b.querySelector('h2').textContent, font: b && getComputedStyle(b.querySelector('.gl-fbh')).fontFamily, sw: document.documentElement.scrollWidth, iw: innerWidth };
  });
  await page.waitForTimeout(sc.delay ? 1200 : 3500);
  const early = await snap();
  if (sc.delay) await page.waitForTimeout(sc.delay + 2500);
  await page.waitForTimeout(1500);
  const s = await snap();
  const cls = await page.evaluate(() => window.__cls);
  let shot = null;
  if (s.band) { await page.evaluate((t) => scrollTo(0, Math.max(0, t - 80)), s.band.top); await page.waitForTimeout(700); shot = `shots/${name}-${w}-band.png`; await page.screenshot({ path: path.join(DIR, shot) }); }
  if (name === 'live') { await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400); await page.screenshot({ path: path.join(DIR, `shots/live-${w}-top.png`) }); await page.screenshot({ path: path.join(DIR, `shots/live-${w}-full.png`), fullPage: true }); }
  await ctx.close();
  return { early, s, cls, errs };
}

(async () => {
  const browser = await chromium.launch();
  const base = {}, baseSc = {};
  for (const w of WIDTHS) base[w] = await run(browser, 'base', SC.base, w);
  const baseFor = async (name, w) => { const k = name + w; if (!baseSc[k]) baseSc[k] = name === 'live' ? base[w] : await run(browser, 'base', Object.assign({}, SC[name], { file: BASE }), w); return baseSc[k]; };
  const DUKE = '/post/the-wait-is-over-no-3-gators-host-duke-tonight';
  const EDDIE = '/post/2026-gator-football-predictions-exit-interview', FRANZ = '/post/signing-day-eve-florida-poised-for-its-highest-ranked-class-since-2013';
  for (const w of WIDTHS) {
    const B0 = base[w], B = B0;
    check('base', w, 'baseline renders, no band, lead is Duke column', !B0.s.band && B0.s.lead === DUKE, 'lead=' + B0.s.lead);
    for (const name of ['live', 'slow', 'down', 'old', 'next', 'lead']) {
      const R = name === 'live' ? await run(browser, name, SC[name], w) : await run(browser, name, SC[name], w);
      const s = R.s, B = await baseFor(name, w);
      check(name, w, 'no page errors', R.errs.length === 0, R.errs.join(' | '));
      check(name, w, 'no horizontal overflow', s.sw <= s.iw, `scrollWidth ${s.sw} <= ${s.iw}`);
      if (name === 'lead') { check(name, w, 'lead is the football column, band does not repeat it', s.lead === '/post/qa-football-lead' && (!s.band || !s.cards.some((c) => c.href === s.lead))); continue; }
      check(name, w, 'lead identical to the same scenario without the band' + (name === 'live' || name === 'old' || name === 'next' || name === 'slow' ? ' (Duke column)' : ''), s.lead === B.s.lead && (name === 'down' || s.lead === DUKE), s.lead);
      if (name === 'old') { check(name, w, 'band hidden when stories are 14+ days old', !s.band); check(name, w, 'rundown unchanged vs baseline when band hidden', JSON.stringify(s.rows) === JSON.stringify(B.s.rows)); continue; }
      if (name === 'next') { check(name, w, 'newest two football picks: spring QB column then Eddie', s.cards.length === 2 && s.cards[0].href === '/post/qa-spring-qb' && s.cards[1].href === EDDIE, s.cards.map((c) => c.href).join(' , ')); continue; }
      check(name, w, 'band present with two cards', !!s.band && s.cards.length === 2, s.cards.length + ' cards');
      if (name === 'down') { check(name, w, 'feed down: band shows the saved stories, nothing else changes', s.rows.length === B.s.rows.length && s.lead === B.s.lead); }
      check(name, w, 'cards are Eddie Gilley then Franz Beard (newest first)', s.cards[0] && s.cards[0].href === EDDIE && s.cards[1] && s.cards[1].href === FRANZ);
      check(name, w, 'bylines verified', s.cards[0].meta === 'By Eddie Gilley · Dec. 1' && s.cards[1].meta === 'By Franz Beard · Dec. 1', s.cards.map((c) => c.meta).join(' | '));
      check(name, w, 'heading text and Barlow', s.h2 === 'On the football beat' && /Barlow/.test(s.font || ''), s.h2 + ' / ' + s.font);
      check(name, w, 'thumbnails loaded', s.cards.every((c) => c.imgLoaded), s.cards.map((c) => c.imgLoaded).join());
      check(name, w, 'two different photos', s.cards[0].img.split('/v1/')[0] !== s.cards[1].img.split('/v1/')[0]);
      check(name, w, 'no story repeated in rundown or More stories', ![EDDIE, FRANZ].some((p) => s.rows.includes(p) || s.more.includes(p)), `rows=${s.rows.length} more=${s.more.length}`);
      check(name, w, 'rundown keeps the same row count as the same scenario without the band (backfilled)', s.rows.length === B.s.rows.length, `${s.rows.length} vs baseline ${B.s.rows.length}`);
      check(name, w, 'band sits directly under the lead', s.band.top >= s.leadRect.top + s.leadRect.h - 4, `band top ${s.band.top}, hero bottom ${s.leadRect.top + s.leadRect.h}`);
      check(name, w, 'lead rect identical to baseline', Math.abs(s.leadRect.top - B.s.leadRect.top) <= 2 && Math.abs(s.leadRect.h - B.s.leadRect.h) <= 2, `${s.leadRect.top}/${s.leadRect.h} vs ${B.s.leadRect.top}/${B.s.leadRect.h}`);
      check(name, w, 'band fits the width and stays compact', s.band.w <= s.iw && s.band.h <= (w >= 821 ? 260 : 380), `band ${s.band.w}x${s.band.h}`);
      // CLS is informational: production's own shifts vary run to run (0.0003 to 0.15 for the same file), so the jump tests are the band-height and Follow-position checks below.
      check(name, w, 'layout shift recorded (informational, band is height-stable first paint vs final)', R.cls < 0.25, `cls ${R.cls.toFixed(4)}, same scenario without the band ${B.cls.toFixed(4)}`);
      if (name === 'slow' || name === 'down') {
        const L = (await run(browser, 'live', SC.live, w)).s; // same width live for height compare
        check(name, w, 'first paint (baked) and final band heights match the live band', !!R.early.band && Math.abs(R.early.band.h - L.band.h) <= 2 && Math.abs(s.band.h - L.band.h) <= 2, `early ${R.early.band && R.early.band.h}, final ${s.band.h}, live ${L.band.h}`);
        check(name, w, 'Follow module moves no more than it does without the band when the feed arrives', !R.early.follow || Math.abs((R.early.follow.top - s.follow.top) - (B.early.follow.top - B.s.follow.top)) <= 2, `moved ${R.early.follow && R.early.follow.top - s.follow.top}px vs ${B.early.follow.top - B.s.follow.top}px without the band (site's own lead refresh)`);
      }
    }
  }
  fs.writeFileSync(path.join(DIR, 'results.json'), JSON.stringify({ ranAt: new Date().toISOString(), fails, results }, null, 1));
  console.log(`\n${results.length - fails}/${results.length} passed`);
  await browser.close();
  process.exit(fails ? 1 : 0);
})();

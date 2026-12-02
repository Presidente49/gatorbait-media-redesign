#!/usr/bin/env node
// Browser check of the built tracker in deploy/recruiting-20261129/harness.html at 320, 390, 430, 1366 and 1920 px.
// Usage (repo root): PLAYWRIGHT=/path/to/playwright node tools/recruiting/qa-recruiting.mjs [screenshotDir]
// Height budgets come from the live Recruiting section page measured Nov. 29, 2026: the site header ends at 94 px (phone)
// and 124 px (desktop), and the section's lead story starts 336 px and 350 px below where the tracker ends.
// The first budgets, 1,170 px (phone) and 626 px (desktop), kept the first story within 1,600 and 1,100 px. The Transfer Portal
// section (Nov. 29) measured 248 px at 390: a 14 px gap, the heading, the summary line, two lines of window dates and three 44 px
// groups. At 1366 it shares the left column with the class summary and makes that column the taller one: the tracker went from
// 530 to 663 px. The budgets rise to the measured heights plus a little room, 1,400 and 670, so the first story now starts within
// about 1,830 px (phone) and 1,144 px (desktop). Overflow, fonts, closed groups and the no-jump rule are checked at every width.
// Basketball (Nov. 30): one more closed 45 px group before Sources and method. The basketball portal windows moved from the
// Transfer Portal section into that group, and 20 px of padding and margins came off (page bottom 16 to 10, portal top 14 to 10,
// list heading top 12 to 8, lower groups top 10 to 6, hero bottom 8 to 6, counts top 10 to 8); the budgets are unchanged.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const WIDTHS = [320, 390, 430, 1024, 1366, 1920];
// Dec. 2: the desktop budget rises from 670 to 705 (measured 698). Once the page date moved to Dec. 2 for the signings, each class-rank tile and
// rating read Nov. 29-30 prints its own read date, which adds one line on desktop.
// The confirmed signing-period line ("opens Dec. 2, per ...") wraps to one more line: phone 1,460 to 1,480 (measured 1,477), desktop to 720 (718).
const BUDGET = { 390: 1480, 1366: 720 };
const SHOTS = [390, 1366];
const shots = process.argv[2];
if (shots) fs.mkdirSync(shots, { recursive: true });
const harness = pathToFileURL(path.resolve('deploy/recruiting-20261129/harness.html')).href;
const FIXTURE_URL = 'https://fixture.invalid/portal.json';
const fixture = JSON.parse(fs.readFileSync('tools/recruiting/fixtures/portal-sample.json', 'utf8'));
delete fixture.meta.fixture; // the page refuses flagged fixtures; QA serves an unflagged copy to draw its fictional rows
const FIRST_FOOTBALL = fixture.leaving.filter((r) => r.sport === 'football').sort((a, b) => (a.statusDate === b.statusDate ? (a.name < b.name ? -1 : 1) : (a.statusDate || '') < (b.statusDate || '') ? 1 : -1))[0].name;
const fails = [];
const check = (w, ok, msg) => { if (!ok) fails.push(`${w}: ${msg}`); };
const SEL = '#gbm-recruit summary, #gbm-recruit .rt-top, #gbm-recruit .rt-lh, #gbm-recruit .rt-ps, #gbm-recruit .rt-pw, #SITE_PAGES';
const rects = (p) => p.evaluate((sel) => [...document.querySelectorAll(sel)].map((e) => { const r = e.getBoundingClientRect(); return { k: e.tagName === 'SUMMARY' ? e.parentElement.id : (e.id || e.className), x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; }), SEL);
const fontsOf = (p) => p.evaluate(() => [...new Set([...document.querySelectorAll('#gbm-recruit *')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim()))]);

// Opening a group may move only what is under it in its own stack: straight down, by no more than its own list, and only
// elements that start below its summary and overlap it horizontally. Closing it puts everything back.
async function toggleAll(p, w, cw, ids, shot) {
  for (const id of ids) {
    const before = await rects(p), s = before.find((r) => r.k === id);
    await p.focus(`#${id} > summary`); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    const st = await p.evaluate((i) => { const d = document.getElementById(i), s = d.querySelector('summary'); return { open: d.open, panel: Math.round(d.querySelector('.rt-pn').getBoundingClientRect().height), ring: getComputedStyle(s).outlineStyle !== 'none' && parseFloat(getComputedStyle(s).outlineWidth) >= 2, sw: document.documentElement.scrollWidth }; }, id);
    const after = await rects(p);
    check(w, st.open && st.panel > 40, `${id} opens with Enter`);
    check(w, st.ring, `${id} shows a focus ring`);
    check(w, st.sw === cw, `${id} open causes overflow (${st.sw} > ${cw})`);
    const moved = after.map((a, i) => ({ k: a.k, b: before[i], dx: a.x - before[i].x, dy: a.y - before[i].y, dw: a.w - before[i].w, dh: a.h - before[i].h })).filter((d) => d.dx || d.dy || d.dw || d.dh);
    // +1: both positions are rounded to whole pixels, so a move by exactly the list's height can read 1 px more.
    check(w, moved.every((d) => !d.dx && !d.dw && !d.dh && d.dy > 0 && d.dy <= st.panel + 1), `${id} shifted something other than straight down by at most its list (${st.panel}px): ${JSON.stringify(moved.slice(0, 3).map((d) => [d.k, d.dx, d.dy, d.dw, d.dh]))}`);
    check(w, moved.every((d) => d.b.y >= s.y + s.h - 1 && d.b.x < s.x + s.w && d.b.x + d.b.w > s.x), `${id} moved something that is not under it: ${moved.filter((d) => !(d.b.y >= s.y + s.h - 1 && d.b.x < s.x + s.w && d.b.x + d.b.w > s.x)).map((d) => d.k).join(', ')}`);
    check(w, !moved.some((d) => d.k === id || d.k === 'rt-top'), `${id} moved itself or the class summary`);
    if (shot) await shot(id);
    await p.keyboard.press('Space'); await p.waitForTimeout(60);
    const back = await rects(p);
    check(w, JSON.stringify(back) === JSON.stringify(before) && !(await p.evaluate((i) => document.getElementById(i).open, id)), `${id} closes with Space and everything returns`);
  }
}

const browser = await chromium.launch();
for (const w of WIDTHS) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(harness); await p.waitForSelector('#gbm-recruit h1'); await p.waitForTimeout(1200);
  const m = await p.evaluate(() => {
    const de = document.documentElement, r = document.getElementById('gbm-recruit'), t = r.innerText, P = document.getElementById('portal');
    return { height: r.offsetHeight, storyTop: Math.round(document.getElementById('SITE_PAGES').getBoundingClientRect().top + scrollY), details: r.querySelectorAll('details').length, open: r.querySelectorAll('details[open]').length,
      scrollW: de.scrollWidth, clientW: de.clientWidth,
      media: r.querySelectorAll('img,svg,video,table').length, bad: /\b(null|undefined|NaN)\b|★|☆/.test(r.textContent), dec: /sign(ing)? period[^.]*Dec\.\s*\d/i.test(r.textContent),
      names: [...r.querySelectorAll('summary')].map((s) => s.textContent.replace(/\s+/g, ' ').trim()), title: document.title, mode: r.className, t: t.length,
      c27y: Math.round(r.querySelector('.rt-c27').getBoundingClientRect().top + scrollY), listX: Math.round(r.querySelector('.rt-c27').getBoundingClientRect().left),
      small: Math.min(...[...r.querySelectorAll('summary, .rt-all')].map((e) => e.getBoundingClientRect().height)),
      verified: /\bVerified\b/.test(t), readSame: /Read Dec\. 2, 2026/.test(t), intro: (r.querySelector('.rt-intro') || {}).textContent || '', kicker: !!r.querySelector('.rt-k'),
      tiles: [...r.querySelectorAll('.rt-svc')].map((e) => e.textContent), lm: (r.querySelector('.rt-lm') || {}).textContent || '', gbLabels: [...r.querySelectorAll('dd a')].map((a) => a.textContent).filter((x) => /^GatorBait/.test(x)),
      portal: P && { tag: P.tagName, x: Math.round(P.getBoundingClientRect().left), h2: P.querySelector('h2').textContent, sum: P.querySelector('.rt-ps').textContent, win: (P.querySelector('.rt-pw') || { textContent: '' }).textContent.replace(/\s+/g, ' ').trim(), ncaa: !!P.querySelector('.rt-ps a[href*="ncaaorg.s3.amazonaws.com"]'),
        groups: [...P.querySelectorAll('details')].map((d) => d.id), openG: P.querySelectorAll('details[open]').length, h: Math.round(P.getBoundingClientRect().height), y: Math.round(P.getBoundingClientRect().top + scrollY) },
      bb: ((B) => B && { open: B.open, sum: B.querySelector('summary').textContent.replace(/\s+/g, ' ').trim(), next: (B.nextElementSibling || {}).id, prev: (B.previousElementSibling || {}).id, inMore: !!B.closest('.rt-more'),
        teams: [...B.querySelectorAll('h3.rt-sub')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()), names: [...B.querySelectorAll('.rt-nm')].map((e) => e.textContent), signed: B.querySelectorAll('.rt-b.ok').length,
        portal: [...B.querySelectorAll('.rt-pq')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()), ncaa: B.querySelectorAll('.rt-pq a[href*="ncaaorg.s3.amazonaws.com"]').length, ranks: [...B.querySelectorAll('.rt-sub + .rt-pi')].map((e) => e.textContent),
        cardFont: getComputedStyle(B.querySelector('.rt-card')).borderLeftWidth, footballCard: getComputedStyle(r.querySelector('.rt-cols .rt-card')).borderLeftWidth })(document.getElementById('rt-g-basketball')),
      footballNames: [...r.querySelectorAll('.rt-cols .rt-nm, #rt-g-2028 .rt-nm, #rt-g-targets .rt-nm, #rt-g-departures .rt-nm')].map((e) => e.textContent) };
  });
  const fonts = await fontsOf(p);
  if (BUDGET[w]) check(w, m.height <= BUDGET[w], `tracker is ${m.height}px tall, budget ${BUDGET[w]}`);
  check(w, m.details >= 9 && m.open === 0, `every disclosure starts closed (${m.open} of ${m.details} open)`);
  check(w, m.scrollW === m.clientW, `horizontal overflow ${m.scrollW} > ${m.clientW}`);
  check(w, fonts.every((f) => f === 'Barlow' || f === 'Barlow Condensed'), `fonts ${fonts}`);
  check(w, m.media === 0 && !m.bad && !m.dec, 'no images, tables, nulls, stars or unconfirmed December dates');
  check(w, m.names.every((n) => /\d+ (players?|stor(y|ies)|reports?)$/.test(n) || n === 'Sources and method'), `summary names carry their counts: ${m.names.join(' | ')}`);
  check(w, m.names.some((n) => /^High school targets ?\d+ players$/.test(n)), 'the recruit target group is "High school targets"');
  // Customer QC, Nov. 29: tap targets, no Verified badge, no repeated read date, plain intro, tile labels, sourced latest moves, dated GatorBait labels.
  check(w, m.small >= 44, `every summary and Open all is at least 44 px tall (smallest ${m.small})`);
  check(w, !m.verified && !m.readSame, 'no "Verified" badge and no per-card "Read" date equal to the page date');
  check(w, !m.kicker && m.intro === 'Every Florida football commitment and target for 2027 and 2028, with the source for each.', `plain intro: ${m.intro}`);
  check(w, m.tiles.join('|') === '247Sports Composite (blend of all services)|247Sports’ own ranking', `rank tile labels: ${m.tiles.join('|')}`);
  check(w, /^Latest moves\. .+, (Nov|Dec)\. \d+ \((WRUF|SI|FloridaGators\.com)\)/.test(m.lm), `latest moves line: ${m.lm}`);
  check(w, m.gbLabels.length > 0 && m.gbLabels.every((x) => /^GatorBait, Nov\. \d+$/.test(x)), `GatorBait source labels carry the story date: ${[...new Set(m.gbLabels)].join(', ')}`);
  // Under 1180 px the Transfer Portal follows the 2027 commitments; on desktop it stays in the left column beside them.
  check(w, w < 1180 ? m.portal && m.portal.y > m.c27y : m.portal && m.portal.x < m.listX, `portal placement at ${w}: portal y ${m.portal && m.portal.y}, 2027 y ${m.c27y}, portal x ${m.portal && m.portal.x}, list x ${m.listX}`);
  check(w, m.mode === 'rt-keep' && m.title === 'Recruiting tracker harness', 'keep mode leaves the page title alone');
  check(w, errs.length === 0, `console errors: ${errs.join(' | ')}`);
  // Transfer Portal: a section anchored #portal, its heading, the one-line summary with counts, the window line, three closed groups.
  const P = m.portal;
  check(w, P && P.tag === 'SECTION' && P.h2 === 'Transfer Portal', 'Transfer Portal section with id portal');
  // No portal rows yet: one line with the football window, the basketball windows on a smaller line, empty groups hidden,
  // and Florida's stated plan in one closed group.
  check(w, P && P.groups.join() === 'rt-p-plan' && P.openG === 0, `portal shows only the closed plan group while no group has rows: ${P && P.groups}`);
  // With a Basketball group on the page the Transfer Portal section is football's: its window, credited to the NCAA, on one line.
  check(w, P && P.sum === 'Football portal window: Jan. 4-13, per the NCAA. No Florida moves yet; every entry and commitment will be listed here.' && P.ncaa && P.win === '', `portal summary line: ${P && P.sum} | ${P && P.win}`);
  // Basketball: one closed group after the football groups and stories and right before Sources and method, same cards, a count,
  // and each team's signees followed by that team's transfer portal window.
  const B = m.bb;
  check(w, B && !B.open && B.inMore && B.next === 'rt-g-sources' && B.prev === 'rt-g-stories' && /^Basketball ?6 players$/.test(B.sum), `Basketball group: closed, before Sources and method, with its count: ${JSON.stringify(B && [B.open, B.prev, B.next, B.sum])}`);
  check(w, B && B.teams.join('|') === "Men's basketball, 2027 class 2 players|Women's basketball, 2027 class 4 players", `basketball teams: ${B && B.teams.join('|')}`);
  check(w, B && B.names.join('|') === 'Kamsi Awaka|Ian Condon|Bella Owumi|Madi Mignery|Aila Courtenay|Anna Moser' && B.signed === 6 && B.cardFont === B.footballCard, `basketball cards: ${B && B.names.join('|')}, ${B && B.signed} signed`);
  check(w, B && B.ranks.length === 2 && /^Class rank: 247Sports Composite No\. 29(, read Nov\. 30, 2026)? · 247Sports No\. 30(, read Nov\. 30, 2026)? · Rivals No\. 21, reported by SI, Nov\. 13\.$/.test(B.ranks[0]) && /^Class rank: ESPN No\. 8(, read Nov\. 30, 2026)?\.$/.test(B.ranks[1]), `basketball class ranks name their service: ${B && B.ranks.join(' | ')}`);
  check(w, B && B.portal.join('|') === "Men's basketball portal window: April 6-20. No Florida moves yet.Dates per the NCAA.|Women's basketball portal window: April 5-19. No Florida moves yet.Dates per the NCAA." && B.ncaa === 2, `basketball portal lines: ${B && B.portal.join('|')}`);
  check(w, m.footballNames.length === 43 && !m.footballNames.some((n) => B && B.names.includes(n)), `football lists hold the 43 football rows and no basketball player (${m.footballNames.length})`);
  if (shots && SHOTS.includes(w)) {
    await p.screenshot({ path: path.join(shots, `tracker-${w}-top.png`) });
    await (await p.$('#gbm-recruit')).screenshot({ path: path.join(shots, `tracker-${w}-full.png`) });
  }
  const ids = await p.evaluate(() => [...document.querySelectorAll('#gbm-recruit details')].map((d) => d.id));
  await toggleAll(p, w, m.clientW, ids, shots && SHOTS.includes(w) ? async (id) => {
    if (id === 'rt-p-plan') await (await p.$('#portal')).screenshot({ path: path.join(shots, `portal-${w}-open.png`) });
    if (id === 'rt-g-basketball') await (await p.$('#rt-g-basketball')).screenshot({ path: path.join(shots, `basketball-${w}-open.png`) });
  } : null);
  await p.click('#gbm-recruit .rt-all'); await p.waitForTimeout(100);
  const all = await p.evaluate(() => ({ open: document.querySelectorAll('#gbm-recruit .rt-cols details[open]').length, n: document.querySelectorAll('#gbm-recruit .rt-cols details').length, label: document.querySelector('#gbm-recruit .rt-all').textContent, cards: document.querySelectorAll('#gbm-recruit .rt-cols .rt-card').length, sw: document.documentElement.scrollWidth, portalOpen: document.querySelectorAll('#portal details[open]').length }));
  check(w, all.open === all.n && /^Close all/.test(all.label) && all.sw === m.clientW && all.portalOpen === 0, `Open all opens ${all.open} of ${all.n} position groups and no portal group, label "${all.label}"`);
  console.log(w, JSON.stringify({ height: m.height, budget: BUDGET[w] || null, portal: P && { y: P.y, h: P.h }, storyTopInHarness: m.storyTop, disclosures: m.details, positionCards: all.cards, fonts }));
  await p.close();

  // /recruiting#portal: lands on the section once, after the tracker is drawn, with every group still closed, and stays put.
  const q = await browser.newPage({ viewport: { width: w, height: 900 } });
  await q.goto(harness + '#portal'); await q.waitForSelector('#portal'); await q.waitForTimeout(1800);
  const a = await q.evaluate(() => ({ top: Math.round(document.getElementById('portal').getBoundingClientRect().top), y: Math.round(scrollY), open: document.querySelectorAll('#gbm-recruit details[open]').length }));
  await q.waitForTimeout(1200);
  const y2 = await q.evaluate(() => Math.round(scrollY));
  check(w, a.y > 0 && a.top >= 4 && a.top <= 12, `#portal deep link lands on the section, 8 px under the top (top ${a.top}px, scrollY ${a.y})`);
  check(w, a.open === 0 && y2 === a.y, `the deep link opens nothing and scrolls once (${a.open} open, scrollY ${a.y} then ${y2})`);
  if (shots && SHOTS.includes(w)) await q.screenshot({ path: path.join(shots, `portal-${w}.png`) });
  console.log(w, 'deep link', JSON.stringify(a));
  await q.close();

  // The live page scrolls the body, not the window. The deep link must move the body's scrollTop the same way.
  const bq = await browser.newPage({ viewport: { width: w, height: 900 } });
  await bq.goto(harness + '?bodyscroll=1#portal'); await bq.waitForSelector('#portal'); await bq.waitForTimeout(1800);
  const ba = await bq.evaluate(() => ({ top: Math.round(document.getElementById('portal').getBoundingClientRect().top), body: Math.round(document.body.scrollTop), win: Math.round(scrollY), bodyScrolls: getComputedStyle(document.body).overflowY, open: document.querySelectorAll('#gbm-recruit details[open]').length }));
  check(w, ba.bodyScrolls === 'scroll' && ba.win === 0 && ba.body > 0 && ba.top >= 4 && ba.top <= 12 && ba.open === 0, `body-scroller deep link lands on the section (top ${ba.top}px, body.scrollTop ${ba.body}, scrollY ${ba.win}, ${ba.open} open)`);
  console.log(w, 'body-scroller deep link', JSON.stringify(ba));
  await bq.close();
}

// Portal rows, from the fictional fixture: cards draw in each group, nothing overflows, nothing jumps, and empty-list notes hide beside rows.
for (const w of [320, 390, 1366]) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.route('https://fixture.invalid/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(fixture) }));
  await p.goto(harness + '?pfeed=' + encodeURIComponent(FIXTURE_URL)); await p.waitForSelector('#portal'); await p.waitForTimeout(1200);
  const f = await p.evaluate(() => {
    const P = document.getElementById('portal'), n = (g) => P.querySelectorAll(`#rt-p-${g} .rt-card`).length;
    const BB = document.getElementById('rt-g-basketball');
    return { bbNames: [...BB.querySelectorAll('.rt-nm')].map((e) => e.textContent).filter((n) => /^Fixture/.test(n)), bbPortal: [...BB.querySelectorAll('.rt-pq')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()), sum: P.querySelector('.rt-ps').textContent, win: P.querySelector('.rt-pw').textContent.replace(/\s+/g, ' ').trim(), cards: [n('leaving'), n('coming'), n('targets')],
      un: P.querySelectorAll('.rt-b.un').length, ver: [...P.querySelectorAll('.rt-b.ok')].map((b) => b.textContent).join(','), empties: [...P.querySelectorAll('.rt-pi')].map((e) => e.textContent),
      notes: [...P.querySelectorAll('.rt-pq')].map((e) => e.closest('details').id), first: P.querySelector('#rt-p-leaving .rt-nm').textContent, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  check(`fixture ${w}`, f.sum === 'As of Jan. 12: 2 leaving · 2 coming in · 1 target', `summary line: ${f.sum}`);
  check(`fixture ${w}`, /^Windows\. Football Jan\. 4-13, 2027, per the NCAA\.$/.test(f.win), `window line: ${f.win}`);
  check(`fixture ${w}`, f.cards.join() === '2,2,1' && f.un === 2 && f.ver === 'Signed', `cards ${f.cards}, unconfirmed ${f.un}, badges ${f.ver}`);
  check(`fixture ${w}`, f.empties.length === 0 && f.notes.join() === 'rt-p-targets', `empty-list lines ${f.empties.length}, notes in ${f.notes}`);
  check(`fixture ${w}`, f.first === FIRST_FOOTBALL, `newest football move first: ${f.first}`);
  // The men's basketball move is listed with men's basketball, under its window; the women's window is still unconfirmed in the fixture.
  check(`fixture ${w}`, f.bbNames.join() === 'Fixture Player C' && /^Men's basketball portal window: April 6-20\.Dates per/.test(f.bbPortal[0]) && f.bbPortal[1] === "Women's basketball portal window: dates not yet confirmed. No Florida moves yet.", `basketball portal rows ${f.bbNames}; lines ${f.bbPortal.join(' | ')}`);
  check(`fixture ${w}`, f.sw === f.cw && errs.length === 0, `overflow ${f.sw} > ${f.cw} or errors ${errs.join(' | ')}`);
  await toggleAll(p, `fixture ${w}`, f.cw, ['rt-p-leaving', 'rt-p-coming', 'rt-p-targets', 'rt-g-basketball'], null);
  const fonts = await fontsOf(p);
  check(`fixture ${w}`, fonts.every((x) => x === 'Barlow' || x === 'Barlow Condensed'), `fonts ${fonts}`);
  console.log('fixture', w, JSON.stringify({ cards: f.cards, notes: f.notes }));
  await p.close();
}
await browser.close();
if (fails.length) { console.error('FAIL\n- ' + fails.join('\n- ')); process.exit(1); }
console.log('recruiting tracker QA: ok');

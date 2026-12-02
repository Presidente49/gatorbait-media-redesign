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
// Signee Board (Dec. 2): the hero (the page's one h1) now sits above a full-width board of 27 photo cards, then the old tracker. The old budgets below
// apply to the tracker without the board (its measured height minus the board's); the board has its own, set from its measured height at each width.
// Board checks (boardQA below) run at 320, 390, 430, 768, 1024, 1366 and 1920 px: 27 cards in the right order, every photo loaded with real alt text and a
// fixed 4:5 box, columns per width, filter chips and the live count, the facts panel by mouse and keyboard, no overflow, Barlow only, WCAG AA contrast
// measured against the worst case behind each piece of text, nothing blank.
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
const BUDGET = { 390: 1480, 1366: 720 }; // the tracker without the Signee Board (hero, class summary, portal, lists), as before
const SHOTS = [390, 1366, 1920];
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

// ================= Signee Board (Dec. 2) =================
// The expected class, worked out here from recruits.json and not from the page's own code: five-stars first, then four, then three, then the rest;
// inside a tier by ESPN national rank where known, otherwise by last name. Specialists whose bios give no mainstream star count come last.
const DATA = JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
const SIGNED = DATA.recruits.filter((r) => r.classYear === 2027 && r.status === 'Signed');
const nameOf = (r) => r.display || r.name;
const starsOf = (r) => (r.bio.stars && r.bio.stars.value) || 0;
const espnNat = (r) => { const b = r.bio.ranks.find((x) => x.scope === 'national' && /ESPN/.test(x.service)); if (b) return b.n; const e = r.ratings.find((x) => x.service === 'ESPN'); return (e && e.nationalRank) || 99999; };
const lastOf = (n) => { const t = n.split(' '); if (t.length > 2 && /^(Jr\.?|II|III|IV)$/.test(t[t.length - 1])) t.pop(); return t[t.length - 1]; };
const ORDER = SIGNED.slice().sort((a, b) => starsOf(b) - starsOf(a) || espnNat(a) - espnNat(b) || (lastOf(nameOf(a)) < lastOf(nameOf(b)) ? -1 : lastOf(nameOf(a)) > lastOf(nameOf(b)) ? 1 : 0));
const EXPECT = ORDER.map(nameOf);
const sideOf = (r) => r.bio.side;
const CNT = { offense: SIGNED.filter((r) => sideOf(r) === 'offense').length, defense: SIGNED.filter((r) => sideOf(r) === 'defense').length, specialist: SIGNED.filter((r) => sideOf(r) === 'specialist').length };
const FIVE = SIGNED.filter((r) => starsOf(r) === 5).length;
const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const ESPN_RANK = DATA.meta.classRanks.find((c) => c.service === 'ESPN'), COMP_RANK = DATA.meta.classRanks.find((c) => c.service === '247Sports Composite');
const CHIPS = [`ESPN: No. ${ESPN_RANK.rank} (per Florida's release, Dec. 2)`, `247Sports Composite: No. ${COMP_RANK.rank}, read Dec. 2`, `${WORDS[FIVE]} five-star${FIVE === 1 ? '' : 's'}`, `${CNT.offense} offense, ${CNT.defense} defense, ${CNT.specialist} specialists`, 'Signed Dec. 2'];
const COLS = { 320: 2, 390: 2, 430: 2, 768: 3, 1024: 4, 1366: 5, 1920: 6 };
const BOARD_WIDTHS = [320, 390, 430, 768, 1024, 1366, 1920];
const FILTERS = [['all', null], ['offense', (r) => sideOf(r) === 'offense'], ['defense', (r) => sideOf(r) === 'defense'], ['specialist', (r) => sideOf(r) === 'specialist'], ...['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB'].map((g) => [g, (r) => r.bio.position === g])];
// Honest board budgets (px) for the Signee Board section alone, set from the measured height at each width (Dec. 2: 5464, 5731, 5903, 4337, 3374, 3043,
// 2725) plus about 2 to 4 percent of room. Twenty-seven photo cards are the point of the change, so these are taller than any list budget: the tracker's own
// budgets (1480 at 390, 720 at 1366, the page without the board) are unchanged and still enforced as the page height minus the board's.
const BOARD_BUDGET = { 320: 5600, 390: 5850, 430: 6050, 768: 4450, 1024: 3500, 1366: 3150, 1920: 2850 };

// In the page: WCAG AA contrast of every piece of text in the board against the worst case behind it. The backdrop is built from the text's own ancestors
// up to the board: translucent fills are composited over white (for light text) or black (for dark text) wherever the owner's background image or a photo
// could show through; an opaque fill ends the search. Gradient-filled display type is checked at every stop of its gradient.
const contrastAudit = () => {
  const lum = (r, g, b) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const L1 = lum(...a), L2 = lum(...b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); };
  const cols = (s) => [...String(s).matchAll(/rgba?\(([^)]+)\)/g)].map((m) => { const c = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [c[0], c[1], c[2], c.length > 3 && !Number.isNaN(c[3]) ? c[3] : 1]; });
  const over = (top, base) => [0, 1, 2].map((i) => top[i] * top[3] + base[i] * (1 - top[3]));
  const sb = document.querySelector('#gbm-recruit .sb');
  const bad = []; let measured = 0, worst = 99;
  for (const e of sb.querySelectorAll('*')) {
    if (e.closest('svg') || e.closest('.rt-sr')) continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const cs = getComputedStyle(e), r = e.getBoundingClientRect();
    if (cs.visibility === 'hidden' || cs.display === 'none' || !r.width || !r.height) continue;
    let clipEl = null;
    for (let el = e; el && el !== sb; el = el.parentElement) { const q = getComputedStyle(el); if (/text/.test(q.webkitBackgroundClip || q.backgroundClip || '')) { clipEl = el; break; } }
    const clip = !!clipEl;
    const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700, need = size >= 24 || (bold && size >= 18.66) || (clip && size >= 14 && bold) ? 3 : 4.5;
    const fgs = clip ? cols(getComputedStyle(clipEl).backgroundImage).filter((c) => c[3] >= 0.9) : [cols(cs.color)[0]];
    // the backdrop: layers from the text outward, each with the colors it can be at its worst
    const layers = []; let unknown = false;
    for (let el = e; el; el = el.parentElement) {
      const s = getComputedStyle(el), own = el === clipEl;
      if (!own) {
        const img = s.backgroundImage, bg = cols(s.backgroundColor)[0];
        if (/url\(/.test(img)) { unknown = true; break; }
        const stops = /gradient/.test(img) ? cols(img).filter((c) => c[3] > 0.05) : [];
        if (stops.length) layers.push(stops);
        else if (bg && bg[3] > 0.01) layers.push([bg]);
        const fills = stops.length ? stops : bg ? [bg] : [];
        if (fills.length && fills.every((c) => c[3] >= 0.99)) break;
      }
      if (el === sb) { unknown = true; break; }
    }
    let min = 99;
    for (const fg of fgs) {
      for (const base of unknown ? [[255, 255, 255, 1], [0, 0, 0, 1]] : [[255, 255, 255, 1]]) {
        let combos = [base];
        for (let i = layers.length - 1; i >= 0; i--) combos = combos.flatMap((b) => layers[i].map((c) => [...over(c, b), 1]));
        for (const bgc of combos) { const f = fg[3] < 1 ? [...over(fg, bgc), 1] : fg; min = Math.min(min, ratio(f, bgc)); }
      }
    }
    measured++; worst = Math.min(worst, min);
    if (min < need) bad.push(`${e.className || e.tagName} "${e.textContent.trim().slice(0, 28)}" ${min.toFixed(2)} < ${need}`);
  }
  return { measured, bad: [...new Set(bad)].slice(0, 8), worst: +worst.toFixed(2) };
};

async function boardQA(browser, w) {
  const tag = `board ${w}`;
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(harness); await p.waitForSelector('#gbm-recruit .sb');
  await p.evaluate(async () => { await document.fonts.ready; });
  // layout shifts inside the board from here on (fonts are in): the photos have fixed boxes, so lazy loading must move nothing
  await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput && (e.sources || []).some((s) => s.node && s.node.parentElement && s.node.parentElement.closest('.sb'))) window.__cls += e.value; }).observe({ type: 'layout-shift' }); });
  const boxes = () => p.evaluate(() => [...document.querySelectorAll('.sb-card')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height)].join(); }));
  const first = await boxes();
  // scroll the whole board slowly so every lazy photo is asked for, then wait for them
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 500) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await p.waitForTimeout(90); }
  await p.waitForFunction(() => [...document.querySelectorAll('.sb-card img')].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 25000 }).catch(() => {});
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); }); await p.waitForTimeout(300);
  const after = await boxes();
  const B = await p.evaluate(() => {
    const sb = document.querySelector('#gbm-recruit .sb'), t = (el, s) => ((el.querySelector(s) || {}).textContent || '').replace(/\s+/g, ' ').trim();
    const grid = sb.querySelector('.sb-grid'), de = document.documentElement;
    return {
      h1: document.querySelectorAll('h1').length, h1main: document.querySelectorAll('#gbm-recruit h1').length, h2: t(sb, 'h2'), kick: t(sb, '.sb-kick'), big: t(sb, '.sb-big'), chips: [...sb.querySelectorAll('.sb-sum li')].map((e) => e.textContent.trim()),
      cols: getComputedStyle(grid).gridTemplateColumns.split(' ').length, height: Math.round(sb.getBoundingClientRect().height), width: Math.round(sb.getBoundingClientRect().width), gridW: Math.round(grid.getBoundingClientRect().width),
      sw: de.scrollWidth, cw: de.clientWidth, credit: (sb.textContent.match(/Photo: Florida Athletics/g) || []).length, noteLink: !!sb.querySelector('.sb-foot a[href="#rt-27"]'), fullList: (document.querySelector('#rt-27') || {}).textContent || '',
      text: sb.textContent, count: t(sb, '.sb-count'),
      cards: [...sb.querySelectorAll('.sb-card')].map((c) => { const img = c.querySelector('img'), ph = c.querySelector('.sb-ph').getBoundingClientRect(), ir = img.getBoundingClientRect(), ln = c.querySelector('.sb-ln'), st = c.querySelector('.sb-stars'); return {
        name: (t(c, '.sb-fn') + ' ' + t(c, '.sb-ln')).trim(), pos: t(c, '.sb-pos'), alt: img.alt, loading: img.getAttribute('loading'), w: img.getAttribute('width'), h: img.getAttribute('height'), ok: img.complete && img.naturalWidth > 0, srcset: !!img.srcset,
        wix: img.currentSrc.indexOf('static.wixstatic.com/media/d3cfa5_') > -1, ratio: +(ph.width / ph.height).toFixed(3), fill: Math.abs(ir.width - ph.width) < 1.5 && Math.abs(ir.height - ph.height) < 1.5,
        stars: st ? st.getAttribute('aria-label') : null, starsOn: c.querySelectorAll('.sb-stars .on').length, label: t(c, '.sb-sl'), chips: c.querySelectorAll('.sb-chip').length, chip: t(c, '.sb-chip'), hw: t(c, '.sb-hw span[aria-hidden]'), hs: t(c, '.sb-hs'), ct: t(c, '.sb-ct'),
        lnFit: ln.scrollWidth <= ln.clientWidth + 1, btn: c.querySelectorAll('button.sb-open').length, btnH: Math.round(c.querySelector('.sb-open').getBoundingClientRect().height), expanded: c.querySelector('.sb-open').getAttribute('aria-expanded'), side: c.dataset.side }; }),
      filters: [...sb.querySelectorAll('.sb-fc')].map((b) => ({ f: b.dataset.f, label: b.textContent.trim(), pressed: b.getAttribute('aria-pressed'), h: Math.round(b.getBoundingClientRect().height) })),
      fonts: [...new Set([...sb.querySelectorAll('*')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim()))], cls: window.__cls || 0,
    };
  });
  const cards = B.cards, names = cards.map((c) => c.name);
  const bySigned = Object.fromEntries(SIGNED.map((r) => [nameOf(r), r]));
  const altOf = (c) => `${c.name}, ${bySigned[c.name].bio.positionName.toLowerCase()}, Florida signee`;
  const starsOk = (c) => { const s = starsOf(bySigned[c.name]); return (s ? c.stars === `${s}-star prospect` && c.starsOn === s : c.stars === null) && c.pos === bySigned[c.name].bio.position; };
  const factsOk = (c) => { const r = bySigned[c.name]; return c.hw === `${r.bio.height} · ${r.bio.weight}` && c.hs === r.bio.highSchool && c.ct.length > 3 && c.label.length > 5 && c.chips === 1 && /^No\. \d+ (overall|in [A-Za-z ]+|[A-Za-z]+), \S/.test(c.chip); };
  check(tag, cards.length === 27 && names.join('|') === EXPECT.join('|'), `27 cards in star order: got ${names.join(', ')}`);
  check(tag, B.h2 === "Florida's 2027 class" && B.big === '27signed' && /^Signing Day.*Wednesday, Dec\. 2, 2026$/.test(B.kick), `board header: ${B.h2} | ${B.big} | ${B.kick}`);
  check(tag, B.chips.join('|') === CHIPS.join('|'), `class summary chips: ${B.chips.join(' | ')}`);
  check(tag, B.h1 === 1 && B.h1main === 1, `one h1 on the page (${B.h1})`);
  check(tag, B.cols === COLS[w], `${COLS[w]} columns at ${w}, got ${B.cols}`);
  check(tag, B.sw === B.cw, `horizontal overflow ${B.sw} > ${B.cw}`);
  check(tag, B.width === B.cw && B.gridW <= 1760 && (w < 1800 || B.gridW >= 1700), `board is full width and its cards cap near 1,760 px: band ${B.width}, cards ${B.gridW}`);
  check(tag, B.credit >= 2 && B.noteLink && /^Full list with sources/.test(B.fullList.trim()), `credit line "Photo: Florida Athletics" ${B.credit}x, full-list link ${B.noteLink}, list heading "${B.fullList.trim().slice(0, 30)}"`);
  check(tag, B.fonts.every((f) => f === 'Barlow' || f === 'Barlow Condensed'), `fonts ${B.fonts}`);
  check(tag, !/\b(null|undefined|NaN)\b/.test(B.text), 'no null, undefined or NaN in the board');
  check(tag, B.count === 'Showing 27 of 27', `live count: ${B.count}`);
  // photos: every one loaded, real alt text, lazy, a fixed 4:5 box the picture fills, no layout shift as they arrive
  check(tag, cards.every((c) => c.ok), `photos not loaded: ${cards.filter((c) => !c.ok).map((c) => c.name).join(', ')}`);
  check(tag, cards.every((c) => c.alt === altOf(c)), `alt text: ${cards.filter((c) => c.alt !== altOf(c)).map((c) => c.alt).join(' | ')}`);
  check(tag, cards.every((c) => c.loading === 'lazy' && c.w === '360' && c.h === '450' && c.srcset && c.wix), 'every photo is lazy, has width and height, srcset and a Wix media URL');
  check(tag, cards.every((c) => Math.abs(c.ratio - 0.8) < 0.01 && c.fill), `photo boxes are 4:5 and filled: ${cards.filter((c) => Math.abs(c.ratio - 0.8) >= 0.01 || !c.fill).map((c) => c.name + ' ' + c.ratio).join(', ')}`);
  check(tag, B.cls < 0.005 && JSON.stringify(first) === JSON.stringify(after), `no layout shift while the photos load (CLS in the board ${B.cls.toFixed(4)}, card boxes ${JSON.stringify(first) === JSON.stringify(after) ? 'unchanged' : 'moved'})`);
  // each card: name, position, stars out of five with the aria-label, size, school, hometown, one rank chip, nothing empty
  check(tag, cards.every(starsOk), `stars, aria-labels and position badges: ${cards.filter((c) => !starsOk(c)).map((c) => c.name + ' ' + c.stars + ' ' + c.pos).join(', ')}`);
  check(tag, cards.every(factsOk), `cards carry size, school, hometown, label and one rank chip: ${cards.filter((c) => !factsOk(c)).map((c) => c.name + ' [' + c.hw + '|' + c.hs + '|' + c.label + '|' + c.chips + '|' + c.chip + ']').join('; ')}`);
  const chipOf = (n) => (cards.find((c) => c.name === n) || {}).chip;
  check(tag, chipOf('Tommy Douglas') === 'No. 17 TE, ESPN' && chipOf('Jackson Ballinger') === 'No. 21 TE, ESPN' && chipOf('Raheem Floyd') === 'No. 66 overall, ESPN', `rank chips read "No. 21 TE, ESPN" and name their service: ${chipOf('Jackson Ballinger')}`);
  check(tag, cards.every((c) => c.lnFit), `last names fit their cards: ${cards.filter((c) => !c.lnFit).map((c) => c.name).join(', ')}`);
  check(tag, cards.every((c) => c.btn === 1 && c.expanded === 'false' && c.btnH >= 20), 'one real button per card, closed');
  const sp = cards.filter((c) => c.side === 'specialist');
  check(tag, sp.length === 2 && sp.every((c) => c.stars === null && /Kohl|Rubio/.test(c.label)), `the two specialists show their own service's rating, no star row: ${sp.map((c) => c.name + ' ' + c.label).join(' | ')}`);
  check(tag, B.filters.length === 12 && B.filters.every((f) => f.h >= 40) && B.filters.filter((f) => f.pressed === 'true').length === 1 && B.filters[0].pressed === 'true', `12 filter buttons, at least 40 px tall, All pressed: ${B.filters.map((f) => f.label + f.pressed + f.h).join(' ')}`);

  // filter chips: each one narrows the board, moves the count, flips aria-pressed, and works from the keyboard
  for (const [f, test] of FILTERS) {
    const want = EXPECT.filter((n) => !test || test(bySigned[n]));
    if (f === 'DB') { await p.focus('.sb-fc[data-f="DB"]'); await p.keyboard.press('Enter'); } else if (f === 'LB') { await p.focus('.sb-fc[data-f="LB"]'); await p.keyboard.press('Space'); } else await p.click(`.sb-fc[data-f="${f}"]`);
    await p.waitForTimeout(40);
    const got = await p.evaluate(() => ({ vis: [...document.querySelectorAll('.sb-card:not([hidden])')].map((c) => (c.querySelector('.sb-fn').textContent + ' ' + c.querySelector('.sb-ln').textContent).replace(/\s+/g, ' ').trim()), count: document.querySelector('.sb-count').textContent.replace(/\s+/g, ' ').trim(), pressed: [...document.querySelectorAll('.sb-fc[aria-pressed="true"]')].map((b) => b.dataset.f), shown: [...document.querySelectorAll('.sb-card')].filter((c) => c.getBoundingClientRect().height > 0).length, sw: document.documentElement.scrollWidth }));
    check(tag, got.vis.join('|') === want.join('|') && got.shown === want.length, `filter ${f}: ${got.vis.length} cards (${got.vis.join(', ')}), wanted ${want.length}`);
    check(tag, got.count === `Showing ${want.length} of 27` && got.pressed.join() === f && got.sw === B.cw, `filter ${f}: count "${got.count}", pressed ${got.pressed}`);
  }
  await p.click('.sb-fc[data-f="all"]'); await p.waitForTimeout(40);

  // the facts panel: opens under the card's row, moves nothing, is a labelled region with the facts and both credit lines, takes focus,
  // closes with Escape or Close and returns focus; a second one can be open at once
  const rectsOf = () => p.evaluate(() => [...document.querySelectorAll('.sb-card:not([hidden])')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height)].join(); }));
  const btn = (i) => p.locator('.sb-card').nth(i).locator('.sb-open');
  const state = (i) => p.evaluate((k) => { const c = document.querySelectorAll('.sb-card')[k], d = document.getElementById(c.id + '-p'), r = d && d.getBoundingClientRect(), g = document.querySelector('.sb-grid').getBoundingClientRect();
    return { exp: c.querySelector('.sb-open').getAttribute('aria-expanded'), has: !!d, focusBtn: document.activeElement === c.querySelector('.sb-open'), top: d && Math.round(r.top + scrollY), left: d && Math.round(r.left), w: d && Math.round(r.width), gx: Math.round(g.left), gw: Math.round(g.width), right: d && Math.round(r.right),
      role: d && d.getAttribute('role'), lab: d && d.getAttribute('aria-labelledby'), facts: d ? [...d.querySelectorAll('.sb-facts li')].map((l) => l.textContent) : [], text: d ? d.textContent.replace(/\s+/g, ' ') : '', focus: d && document.activeElement === d, ring: d && getComputedStyle(d).outlineStyle !== 'none',
      closeH: d && Math.round(d.querySelector('.sb-x').getBoundingClientRect().height), sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, inGrid: d && d.parentElement.classList.contains('sb-grid'), afterCard: !!(d && d.previousElementSibling && d.previousElementSibling.classList.contains('sb-card')) }; }, i);
  for (const i of [0, 4, 26]) {
    const row = bySigned[EXPECT[i]], n = B.cols;
    await btn(i).scrollIntoViewIfNeeded(); await p.waitForTimeout(80);
    await p.mouse.move(1, 1); await p.waitForTimeout(300);
    const before = await rectsOf();
    await btn(i).click(); await p.mouse.move(1, 1); await p.waitForTimeout(450);
    const o = await state(i);
    check(tag, o.exp === 'true' && o.has && o.role === 'region' && o.lab && o.focus && o.ring && o.closeH >= 44, `card ${i + 1} opens a labelled region that takes focus: ${JSON.stringify({ exp: o.exp, role: o.role, focus: o.focus, ring: o.ring, closeH: o.closeH })}`);
    check(tag, o.facts.length === row.bio.facts.length && o.facts.every((f, j) => f === row.bio.facts[j]) && o.facts.length <= 3, `card ${i + 1} shows its ${row.bio.facts.length} facts: ${o.facts.length}`);
    check(tag, /Source: Florida Athletics class bios, Dec\. 2\./.test(o.text) && /Photo: Florida Athletics/.test(o.text) && /Stars/.test(o.text) && /Each ranking names the service/.test(o.text), `card ${i + 1} panel carries the source and photo credit`);
    check(tag, o.left === o.gx && Math.abs(o.w - o.gw) <= 1 && o.right <= o.vw && o.sw === o.vw && o.inGrid && o.afterCard, `card ${i + 1} panel spans the grid under its row: x ${o.left}/${o.gx}, w ${o.w}/${o.gw}`);
    const bb = before[Math.min(26, (Math.floor(i / n) + 1) * n - 1)].split(',').map(Number), endTop = bb[1] + bb[3];
    check(tag, o.top >= endTop - 1 && o.top <= endTop + 14, `card ${i + 1} panel sits under the end of its row (${o.top} vs ${endTop})`);
    const after2 = await rectsOf(), rowEnd = Math.min(26, (Math.floor(i / n) + 1) * n - 1);
    check(tag, before.every((b, j) => j > rowEnd || b === after2[j]), `card ${i + 1} opening moves nothing at or above its row`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(450);
    const c1 = await state(i);
    check(tag, c1.exp === 'false' && !c1.has && c1.focusBtn, `card ${i + 1} closes with Escape and focus returns to its button: ${JSON.stringify({ exp: c1.exp, has: c1.has, focusBtn: c1.focusBtn })}`);
    check(tag, JSON.stringify(await rectsOf()) === JSON.stringify(before), `card ${i + 1} closing puts everything back`);
  }
  // keyboard: Enter and Space open, the Close button closes, two panels can be open at once, a filter drops the panel of a card it hides
  await btn(1).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  await btn(11).focus(); await p.keyboard.press('Space'); await p.waitForTimeout(250);
  const two = await p.evaluate(() => ({ n: document.querySelectorAll('.sb-drawer').length, sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth }));
  check(tag, two.n === 2 && two.sw === two.vw, `two panels open together by keyboard, no overflow: ${JSON.stringify(two)}`);
  if (shots && SHOTS.includes(w)) { await p.locator('.sb-drawer').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(250); await p.screenshot({ path: path.join(shots, `board-${w}-open.png`) }); }
  await p.locator('.sb-drawer').first().locator('.sb-x').click(); await p.waitForTimeout(120);
  const one = await p.evaluate(() => document.querySelectorAll('.sb-drawer').length);
  check(tag, one === 1, `Close button closes its own panel (${one} left)`);
  await p.click('.sb-fc[data-f="defense"]'); await p.waitForTimeout(80);
  const hid = await p.evaluate(() => ({ n: document.querySelectorAll('.sb-drawer').length, exp: document.querySelectorAll('.sb-open[aria-expanded="true"]').length }));
  const keepOpen = bySigned[EXPECT[11]].bio.side === 'defense' ? 1 : 0;
  check(tag, hid.n === keepOpen && hid.exp === keepOpen, `a filter closes the panel of a card it hides: ${JSON.stringify(hid)}, wanted ${keepOpen}`);
  await p.click('.sb-fc[data-f="all"]'); await p.waitForTimeout(80);
  await p.evaluate(() => document.querySelectorAll('.sb-open[aria-expanded="true"]').forEach((b) => b.click())); await p.waitForTimeout(80);
  // focus rings: a chip, and a card reached with the keyboard (the ring is drawn on the button's overlay)
  await p.focus('.sb-fc[data-f="WR"]'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab');
  const ringChip = await p.evaluate(() => { const s = getComputedStyle(document.querySelector('.sb-fc[data-f="WR"]')); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; });
  await btn(2).focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab');
  const ringCard = await p.evaluate(() => { const b = document.activeElement, s = getComputedStyle(b, '::after'); return { is: b.classList.contains('sb-open'), ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 }; });
  check(tag, ringChip && ringCard.is && ringCard.ring, `focus rings on a chip (${ringChip}) and a card (${JSON.stringify(ringCard)})`);
  // contrast: with one panel open, so the white sheet is measured too
  await btn(0).click(); await p.waitForTimeout(300);
  const a = await p.evaluate(contrastAudit);
  await p.keyboard.press('Escape'); await p.waitForTimeout(80);
  check(tag, a.bad.length === 0 && a.measured > 200, `contrast below AA (${a.measured} text boxes measured, worst ${a.worst}): ${a.bad.join(' | ')}`);
  check(tag, B.height <= BOARD_BUDGET[w], `board is ${B.height}px tall, budget ${BOARD_BUDGET[w]}`);
  check(tag, errs.length === 0, `console errors: ${errs.join(' | ')}`);
  console.log(tag, JSON.stringify({ height: B.height, cols: B.cols, photos: cards.filter((c) => c.ok).length, cls: +B.cls.toFixed(4), contrast: { n: a.measured, worst: a.worst }, fonts: B.fonts }));
  if (shots && SHOTS.includes(w)) {
    await p.evaluate(() => { window.scrollTo(0, 0); }); await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(shots, `board-${w}-top.png`) });
    await (await p.$('#gbm-recruit')).screenshot({ path: path.join(shots, `tracker-${w}-with-board.png`) });
    await (await p.$('#gbm-recruit .sb')).screenshot({ path: path.join(shots, `board-${w}.png`) });
  }
  await p.close();
}


// The board bundle is a second file. Fast: the tracker waits for it (up to 1.5 s) and draws once, board included. Missing or late: the page still draws
// as before, and a bundle that lands later fills in once, only while the reader is still at the top.
async function lateBoardQA(browser, w) {
  const tag = `late board ${w}`;
  const run = async (query, scrollBefore) => {
    const p = await browser.newPage({ viewport: { width: w, height: 900 } });
    const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(harness + query); await p.waitForSelector('#gbm-recruit h1');
    const t0 = await p.evaluate(() => ({ sb: !!document.querySelector('#gbm-recruit .sb'), ready: window.__GBM_RECRUIT__.ready, h: document.getElementById('gbm-recruit').offsetHeight }));
    if (scrollBefore) { await p.evaluate((y) => window.scrollTo(0, y), scrollBefore); }
    await p.waitForTimeout(3600);
    const t1 = await p.evaluate(() => ({ sb: !!document.querySelector('#gbm-recruit .sb'), cards: document.querySelectorAll('#gbm-recruit .sb-card').length, ready: window.__GBM_RECRUIT__.ready, y: Math.round(scrollY), details: document.querySelectorAll('#gbm-recruit details').length }));
    await p.close();
    return { t0, t1, errs };
  };
  const fast = await run('?board=300');
  check(tag, fast.t0.sb && fast.t1.cards === 27 && fast.errs.length === 0, `a board that arrives in 300 ms is in the first draw: ${JSON.stringify(fast.t0)} then ${JSON.stringify(fast.t1)} ${fast.errs.join('|')}`);
  const none = await run('?noboard=1');
  check(tag, !none.t0.sb && !none.t1.sb && none.t1.ready && none.t1.details >= 9 && none.errs.length === 0, `with no board bundle the tracker still draws, whole and quietly: ${JSON.stringify(none.t1)} ${none.errs.join('|')}`);
  const slow = await run('?board=2600');
  check(tag, !slow.t0.sb && slow.t1.sb && slow.t1.cards === 27 && slow.t1.ready && slow.errs.length === 0, `a board that lands after the draw fills in once at the top: ${JSON.stringify(slow.t0)} then ${JSON.stringify(slow.t1)} ${slow.errs.join('|')}`);
  const away = await run('?board=2600', 400);
  check(tag, !away.t0.sb && !away.t1.sb && away.t1.ready && away.errs.length === 0, `a board that lands after the reader has scrolled away does not move the page: ${JSON.stringify(away.t1)}`);
}

const browser = await chromium.launch();
for (const w of WIDTHS) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(harness); await p.waitForSelector('#gbm-recruit h1'); await p.waitForTimeout(1200);
  const m = await p.evaluate(() => {
    const de = document.documentElement, r = document.getElementById('gbm-recruit'), t = r.innerText, P = document.getElementById('portal'), sbEl = r.querySelector('.sb');
    return { height: r.offsetHeight, board: sbEl ? Math.round(sbEl.getBoundingClientRect().height) + 8 : 0, storyTop: Math.round(document.getElementById('SITE_PAGES').getBoundingClientRect().top + scrollY), details: r.querySelectorAll('details').length, open: r.querySelectorAll('details[open]').length,
      scrollW: de.scrollWidth, clientW: de.clientWidth,
      media: [...r.querySelectorAll('img,svg,video,table')].filter((e) => !e.closest('.sb')).length, bad: /\b(null|undefined|NaN)\b|★|☆/.test(r.textContent), dec: /sign(ing)? period[^.]*Dec\.\s*\d/i.test(r.textContent),
      names: [...r.querySelectorAll('summary')].map((s) => s.textContent.replace(/\s+/g, ' ').trim()), title: document.title, mode: r.className, t: t.length,
      c27y: Math.round(r.querySelector('.rt-c27').getBoundingClientRect().top + scrollY), listX: Math.round(r.querySelector('.rt-c27').getBoundingClientRect().left),
      small: Math.min(...[...r.querySelectorAll('summary, .rt-all')].map((e) => e.getBoundingClientRect().height)),
      espnLine: [...r.querySelectorAll('.rt-p')].map((e) => e.textContent.trim()).join('|'), listHead: ((r.querySelector('#rt-27') || {}).textContent || '').trim(), verified: /\bVerified\b/.test(t), readSame: /Read Dec\. 2, 2026/.test(t), intro: (r.querySelector('.rt-intro') || {}).textContent || '', kicker: !!r.querySelector('.rt-k'),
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
  if (BUDGET[w]) check(w, m.height - m.board <= BUDGET[w], `tracker without the board is ${m.height - m.board}px tall (${m.height} with it), budget ${BUDGET[w]}`);
  check(w, m.board > 1000, `the Signee Board is on the page (${m.board}px)`);
  check(w, m.details >= 9 && m.open === 0, `every disclosure starts closed (${m.open} of ${m.details} open)`);
  check(w, m.scrollW === m.clientW, `horizontal overflow ${m.scrollW} > ${m.clientW}`);
  check(w, fonts.every((f) => f === 'Barlow' || f === 'Barlow Condensed'), `fonts ${fonts}`);
  check(w, m.media === 0 && !m.bad && !m.dec, 'outside the Signee Board: no images, tables, nulls, star glyphs or unconfirmed December dates');
  check(w, m.names.every((n) => /\d+ (players?|stor(y|ies)|reports?)$/.test(n) || n === 'Sources and method'), `summary names carry their counts: ${m.names.join(' | ')}`);
  check(w, m.names.some((n) => /^High school targets ?\d+ players$/.test(n)), 'the recruit target group is "High school targets"');
  // Customer QC, Nov. 29: tap targets, no Verified badge, no repeated read date, plain intro, tile labels, sourced latest moves, dated GatorBait labels.
  check(w, m.small >= 44, `every summary and Open all is at least 44 px tall (smallest ${m.small})`);
  check(w, !m.verified && !m.readSame, 'no "Verified" badge and no per-card "Read" date equal to the page date');
  check(w, m.espnLine === "ESPN: No. 5, per Florida's release, Dec. 2.", `ESPN class-rank line: ${m.espnLine}`);
  check(w, /^Full list with sources\s*27 players$/.test(m.listHead), `2027 list heading: ${m.listHead}`);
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
  check(w, P && P.sum === 'Football portal window: Jan. 4-13, per the NCAA. No Florida entry is confirmed yet; reports are below.' && P.ncaa && P.win === '', `portal summary line: ${P && P.sum} | ${P && P.win}`);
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
  console.log(w, JSON.stringify({ height: m.height, board: m.board, budget: BUDGET[w] || null, portal: P && { y: P.y, h: P.h }, storyTopInHarness: m.storyTop, disclosures: m.details, positionCards: all.cards, fonts }));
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

for (const w of BOARD_WIDTHS) await boardQA(browser, w);
await lateBoardQA(browser, 390);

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

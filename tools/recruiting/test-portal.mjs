// Transfer Portal section of the recruiting tracker. Run from the repo root: node --test tools/recruiting/test-portal.mjs
// The committed recruiting/portal.json has no moves yet (the football window opens Jan. 4, 2027), so the failure cases mutate
// tools/recruiting/fixtures/portal-sample.json: fictional rows shaped like real ones, which the build refuses as data.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validatePortal, PORTAL, SPORTS } from './validate-portal.mjs';
import { build, checkPortal, OUT } from './build-recruiting.mjs';

const FIXTURE = 'tools/recruiting/fixtures/portal-sample.json';
const real = () => JSON.parse(fs.readFileSync(PORTAL, 'utf8'));
const sample = () => JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
const fails = (mutate, pattern, load = sample) => { const d = load(); mutate(d); const e = validatePortal(d); assert.ok(e.some((x) => pattern.test(x)), `expected ${pattern}, got: ${e.join(' | ') || 'no errors'}`); };

test('the committed portal data passes, and the fixture passes the same rules', () => {
  assert.deepEqual(validatePortal(real()), []);
  assert.deepEqual(validatePortal(sample()), []);
});

test('portal.json covers football and both basketball programs, with NCAA window dates or a note', () => {
  const m = real().meta;
  assert.deepEqual([...m.sports].sort(), [...SPORTS].sort());
  for (const w of m.windows) {
    if (w.start == null) { assert.ok(w.note, `${w.sport}: an unconfirmed window carries a note`); continue; }
    assert.match(w.sourceUrl, /^https:\/\/(ncaaorg\.s3\.amazonaws\.com|([a-z0-9-]+\.)*ncaa\.org|(www\.)?floridagators\.com)\//, `${w.sport}: primary source`);
    assert.ok(w.readDate <= m.asOf, `${w.sport}: read on or before the as-of date`);
  }
});

test('every row and note carries a source URL and the date it was read', () => {
  fails((d) => { d.leaving[0].sources = []; }, /row lacks a source URL/);
  fails((d) => { delete d.coming[1].sources; }, /row lacks a source URL/);
  fails((d) => { d.targets[0].sources = ['example.com/portal/f']; }, /not an https URL/);
  fails((d) => { delete d.leaving[1].readDate; }, /row lacks the date it was read/);
  fails((d) => { delete d.meta.status[0].sourceUrl; }, /note needs an https source URL/);
  fails((d) => { d.meta.status[1].readDate = null; }, /note needs the date it was read/, real);
  fails((d) => { d.meta.sourcesRead[0].readDate = '2026-11-31'; }, /needs the date it was read/, real);
});

test('dates are real calendar dates, never after the as-of date', () => {
  fails((d) => { d.leaving[0].statusDate = '2027-02-30'; }, /statusDate must be a real ISO date/);
  fails((d) => { d.coming[0].commitDate = '01/06/2027'; }, /commitDate must be a real ISO date/);
  fails((d) => { d.targets[0].enteredDate = '2027-01-20'; }, /after meta\.asOf/);
  fails((d) => { d.meta.asOf = '2027-13-01'; }, /meta\.asOf/);
  fails((d) => { d.meta.windows[0].end = '2027-01-01'; }, /end is before start/, real);
});

test('window dates come only from a primary source, or stay null with a note', () => {
  fails((d) => { d.meta.windows[0].sourceUrl = 'https://www.example.com/portal-dates'; }, /primary source URL/, real);
  fails((d) => { d.meta.windows[1].end = null; }, /both null until confirmed/, real);
  fails((d) => { d.meta.windows[2].start = null; d.meta.windows[2].end = null; delete d.meta.windows[2].note; }, /null with a note/, real);
  fails((d) => { d.meta.windows.pop(); }, /no window entry for womens-basketball/, real);
});

test('desk rules: the player, the school or two named outlets verify a move; one outlet is unconfirmed', () => {
  fails((d) => { d.leaving[1].verified = true; }, /verified must be false/);
  fails((d) => { d.leaving[2].sources = ['https://example.com/portal/c', 'https://example.com/portal/c2']; }, /two different outlets/);
  fails((d) => { d.leaving[0].sources = ['https://example.com/portal/a']; }, /player's own post/);
  fails((d) => { d.coming[0].sources = ['https://example.com/portal/d']; }, /FloridaGators\.com source/);
  fails((d) => { d.coming[0].basis = 'two-outlets'; d.coming[0].sources = ['https://example.com/d', 'https://example.org/d']; }, /a commitment is not a signing/);
  fails((d) => { d.targets[0].basis = 'school'; d.targets[0].verified = true; }, /not confirmed by a school/);
  fails((d) => { d.leaving[0].destination = ''; }, /needs the destination school/);
  fails((d) => { delete d.targets[0].floridaInterest; }, /floridaInterest/);
  fails((d) => { d.leaving[0].status = 'Transferred'; }, /status must be one of/);
  fails((d) => { d.leaving[0].sport = 'baseball'; }, /sport must be one of/);
});

test('desk rules: no Gator Country, no private detail, no ranking hidden in a note, credit the outlet read', () => {
  fails((d) => { d.leaving[0].sources.push('https://www.gatorcountry.com/x'); }, /Gator Country/);
  fails((d) => { d.meta.status[0].text = 'Per Gator Country, none.'; }, /Gator Country/, real);
  fails((d) => { d.leaving[0].gpa = 3.1; }, /private detail/);
  fails((d) => { d.coming[1].phone = '555-0100'; }, /private detail/);
  fails((d) => { d.targets[0].photo = 'https://example.com/f.jpg'; }, /photo/);
  fails((d) => { d.leaving[1].publicNote = 'He is the No. 3 transfer.'; }, /publicNote carries a ranking/);
  fails((d) => { d.leaving[1].publicNote = 'Entered, per SI, citing On3.'; }, /name only the outlet read/);
  fails((d) => { d.coming[0].ratings[0].readDate = null; }, /ranking lacks the date it was read/);
});

test('counts match the rows, and a note that says a list is empty cannot sit beside its rows', () => {
  fails((d) => { d.leaving.pop(); }, /meta\.counts\.leaving/);
  fails((d) => { d.meta.status.push({ group: 'leaving', sport: 'football', empty: true, text: 'None listed.', source: 'Example Outlet', sourceUrl: 'https://example.com/x', readDate: '2027-01-12' }); }, /update or remove the note/);
  fails((d) => { d.leaving.push({ ...d.leaving[0] }); d.meta.counts.leaving += 1; }, /duplicate row/);
});

test('the build refuses a test fixture as portal data', () => {
  assert.throws(() => checkPortal(sample()), /test fixture/);
  assert.doesNotThrow(() => checkPortal(real()));
});

test('the bundle carries the current portal snapshot, slimmed like the recruits snapshot', () => {
  const b = build(), text = fs.readFileSync(OUT, 'utf8');
  assert.equal(text, b.text, `${OUT} is stale: run node tools/recruiting/build-recruiting.mjs`);
  const snap = text.slice(text.indexOf('/*PORTAL*/') + 10, text.indexOf('/*PORTAL-END*/'));
  const p = JSON.parse(snap), d = real();
  assert.equal(p.meta.asOf, d.meta.asOf);
  for (const g of ['leaving', 'coming', 'targets']) assert.equal(p[g].length, d[g].length);
  assert.ok(!/:null\b/.test(snap), 'no null travels to the page');
  assert.ok(!/"note"|"result"/.test(snap), 'no working notes travel to the page');
  assert.deepEqual(p.meta.windows.map((w) => [w.sport, w.start, w.end]), d.meta.windows.filter((w) => w.start).map((w) => [w.sport, w.start, w.end]));
});

test('the page draws the portal as a deep-linkable section of closed groups, Barlow only', () => {
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  assert.match(src, /<section id="portal"/, 'anchor id portal');
  assert.match(src, /\['leaving', 'Leaving'\], \['coming', 'Coming in'\], \['targets', 'Portal targets'\]/, 'the three groups');
  assert.match(src, /fold\('rt-p-' \+ g/, 'each portal group is a fold');
  assert.ok(src.includes('>Window dates not yet confirmed.</p>'), 'the unconfirmed-window line');
  assert.ok(src.includes('No Florida entry is confirmed yet'), 'the empty-state line');
  assert.match(src, /if \(rows\[x\[0\]\]\.length\) groups \+= pgroup/, 'a portal group is drawn only once it has rows');
  assert.match(src, /function scroller\(\)/, 'the deep link scrolls the element that actually scrolls');
  assert.ok(!/<details[^>]*\bopen\b/.test(src), 'no <details> may start open');
  assert.match(src, /#portal\$\/i\.test\(location\.hash/, '/recruiting#portal deep link');
  const css = fs.readFileSync('sports-live/src/recruiting-tracker.css', 'utf8');
  const decl = [...css.matchAll(/(?:^|[;{])\s*font(?:-family)?\s*:([^;}]*)/gm)].map((m) => m[1].trim());
  assert.ok(decl.length > 20, `found ${decl.length} font declarations`);
  assert.deepEqual(decl.filter((v) => !/var\(--[cf]\)$/.test(v)), [], 'every font declaration uses a Barlow stack');
  assert.match(css, /--c:"Barlow Condensed",Barlow,/); assert.match(css, /--f:Barlow,/);
});

test('Recruiting and the Transfer Portal are separate pages from one bundle', () => {
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  const route = new RegExp(/ROUTE = CFG\.route \? new RegExp\(CFG\.route\) : \/(.+)\/;/.exec(src)[1]);
  for (const p of ['/recruiting', '/gatorbait-media-blogs/categories/gator-recruiting', '/gatorbait-media-blogs/categories/transfer-portal/']) assert.ok(route.test(p), p);
  for (const p of ['/', '/transfer-portal', '/gatorbait-media-blogs/categories/gator-football']) assert.ok(!route.test(p), p);
  const at = src.indexOf('function html(D, P)'), page = src.slice(at, src.indexOf("var CSS = '__CSS__'"));
  assert.match(page, /if \(isP\(\)\) return portal\(D, P\);/, 'the portal page returns before any recruiting list');
  assert.ok(!/pgroup|pmethod|pwindow|pback/.test(page), 'no portal list, window or method text on Recruiting');
  assert.equal(page.split('href="/transfer-portal"').length - 1, 1, 'one link to the portal page');
  const roster = new RegExp(/var ROSTER = \/(.+)\/i;/.exec(src)[1], 'i');
  const m = JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8')).meta;
  assert.ok(m.latestMoves.filter((x) => !roster.test(x.text)).length >= 2, 'Recruiting still has latest moves');
  assert.ok(roster.test('Recruiting Notebook: Linebackers Ty Jackson, Aaron Chiles re-sign with Florida for 2027') && !roster.test('27 commits signed') && !roster.test("Florida's 2027 recruiting class sits No. 6"));
});

test('the Wix loader is unchanged, so moving embed 334a3a8d to the new commit is a SHA-only swap', () => {
  const html = fs.readFileSync('deploy/recruiting-20261129/loader.template.html', 'utf8');
  assert.equal(html.split('__SHA__').length - 1, 2);
  assert.ok(!/portal/i.test(html), 'the bundle fetches portal.json itself; the loader needs no change');
});

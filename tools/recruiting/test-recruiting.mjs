// Run from the repo root: node --test tools/recruiting/test-recruiting.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validate, RULES } from './validate.mjs';
import { build, OUT, MAX_BUNDLE_CHARS } from './build-recruiting.mjs';

const load = () => JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
const fails = (mutate, pattern) => { const d = load(); mutate(d); const e = validate(d); assert.ok(e.some((x) => pattern.test(x)), `expected ${pattern}, got: ${e.join(' | ') || 'no errors'}`); };

test('the committed data passes', () => { assert.deepEqual(validate(load()), []); });

test('the desk rules the validator enforces are in the repo where it says', () => {
  assert.ok(fs.existsSync(RULES), `${RULES} is missing`);
  assert.match(fs.readFileSync(RULES, 'utf8'), /A ranking always names the service and the date it was read/);
});

test('a row without a source URL fails', () => {
  fails((d) => { d.recruits[0].sources = []; }, /row lacks a source URL/);
  fails((d) => { delete d.recruits[3].sources; }, /row lacks a source URL/);
  fails((d) => { d.recruits[5].sources = ['247sports.com/commits']; }, /not an https URL/);
});

test('a ranking without a service or a read date fails', () => {
  fails((d) => { delete d.recruits[0].ratings[0].service; }, /ranking lacks a service/);
  fails((d) => { d.recruits[1].ratings[1].readDate = null; }, /ranking lacks the date it was read/);
  fails((d) => { d.meta.classRanks[0].service = ''; }, /ranking lacks a service/);
  fails((d) => { delete d.meta.classRanks[1].readDate; }, /ranking lacks the date it was read/);
  fails((d) => { d.meta.classRanks[2].secondhand = { by: 'SI' }; }, /secondhand rank needs/);
  fails((d) => { delete d.meta.classRanks[0].classYear; }, /needs the class year/);
});

test('a logged source names its service, its read date and a URL that is also in sources', () => {
  fails((d) => { delete d.recruits[0].sourceLog[0].service; }, /needs the service named/);
  fails((d) => { d.recruits[0].sourceLog[1].readDate = null; }, /needs the date it was read/);
  fails((d) => { d.recruits[0].sourceLog[2].url = 'https://example.com/not-listed'; }, /must also be in sources/);
  fails((d) => { d.recruits[0].sourceLog[0].readDate = '2099-01-01'; }, /after meta\.asOf/);
  fails((d) => { d.recruits[0].sourceLog = 'x'; }, /sourceLog must be a list/);
  const d = load(); d.recruits.forEach((r) => { delete r.sourceLog; }); assert.deepEqual(validate(d), [], 'rows without sourceLog stay valid (backward compatible)');
});

test('every 2027 commitment carries two or more non-ESPN outlets', () => {
  const host = (u) => new URL(u).hostname.replace(/^www\./, '');
  load().recruits.filter((r) => r.classYear === 2027 && r.status === 'Committed').forEach((r) => {
    const n = new Set(r.sources.filter((u) => !/espn\.com|gatorbaitmedia\.com/.test(u)).map(host)).size;
    assert.ok(n >= 2, `${r.name} has ${n} non-ESPN outlet(s)`);
  });
});

test('desk rules: no Gator Country, no private detail, no ranking hidden in a note, verbal is not signed', () => {
  fails((d) => { d.recruits[2].sources.push('https://www.gatorcountry.com/x'); }, /Gator Country/);
  fails((d) => { d.recruits[2].publicNote = 'Per Gator Country.'; }, /Gator Country/);
  fails((d) => { d.recruits[2].bubble = 'Nov. 30'; }, /bubble needs an ISO date/);
  fails((d) => { d.recruits[4].gpa = 3.9; }, /private detail/);
  fails((d) => { d.recruits[4].photo = 'https://example.com/a.jpg'; }, /photo/);
  fails((d) => { d.recruits[6].publicNote = 'He is the No. 5 player in the country.'; }, /publicNote carries a ranking/);
  fails((d) => { d.recruits[1].publicNote = "Flipped from Texas on Oct. 11, per SI, citing Rivals' Hayes Fawcett."; }, /name only the outlet read/);
  fails((d) => { d.recruits.find((r) => r.status === 'Committed').status = 'Signed'; d.meta.counts = {}; }, /verbal commitment is not a signing/);
  fails((d) => { d.meta.signingPeriod.start = '2026-12-02'; d.meta.signingPeriod.sourceUrl = null; }, /leave them null until confirmed/);
  fails((d) => { d.recruits.pop(); }, /meta\.counts/);
});

test('every list on the page is a closed disclosure, so the section\'s stories stay near the top', () => {
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  assert.ok(!/<details[^>]*\bopen\b/.test(src), 'no <details> may start open');
  assert.ok(!/<table|<nav/.test(src), 'the compact page has no always-open table or jump bar');
  for (const id of ['rt-g-2028', 'rt-g-targets', 'rt-g-departures', 'rt-g-stories', 'rt-g-sources']) assert.ok(src.includes(`fold('${id}'`), `${id} is a fold`);
  assert.match(src, /fold\('rt-g-' \+ g\[0\]/, 'each position group is a fold');
});

test('the bundle is current, small, ASCII, and shows nothing unverified', () => {
  const b = build(), text = fs.readFileSync(OUT, 'utf8');
  assert.equal(text, b.text, `${OUT} is stale: run node tools/recruiting/build-recruiting.mjs`);
  assert.ok(text.length < MAX_BUNDLE_CHARS, `bundle ${text.length} chars`);
  assert.ok(!/[^\x00-\x7f]/.test(text), 'bundle must be ASCII');
  const snap = text.slice(text.indexOf('/*RECRUITS*/') + 12, text.indexOf('/*RECRUITS-END*/'));
  const data = JSON.parse(snap);
  assert.equal(data.recruits.length, load().recruits.length);
  assert.ok(!/:null\b/.test(snap), 'no null travels to the page');
  assert.ok(!/"stars"|"note"|reportedUnverified/.test(snap), 'no stars, working notes or unconfirmed signing dates in the bundle');
  // Signed rows carry their own signedDate from Dec. 2 on; the signing PERIOD dates still travel only once confirmed.
  if (load().meta.signingPeriod.start == null) assert.ok(!/"start"|"end"/.test(JSON.stringify((data.meta || {}).signingPeriod || {})), 'no unconfirmed signing-period dates in the bundle');
  assert.ok(!/gator\s*country/i.test(text.replace(/gator\\s\*country\|gatorcountry/g, '')), 'Gator Country appears only as the block pattern');
  assert.ok(!/<img|\\u2605|\\u2606|background-image/.test(text), 'no photos and no star icons');
  const families = [...text.matchAll(/family=([A-Za-z+]+)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(families)].sort(), ['Barlow', 'Barlow+Condensed']);
});

test('the Wix loader fits the 15,000-character embed limit and pins one commit', () => {
  const html = fs.readFileSync('deploy/recruiting-20261129/loader.template.html', 'utf8');
  assert.ok(html.length < 15000, `loader ${html.length} chars`);
  assert.equal(html.split('__SHA__').length - 1, 2);
  assert.ok(html.includes('/sports-live/recruiting-tracker.js'));
  assert.ok(html.includes('keep:true'), 'the section keeps its story list under the tracker');
});

// Basketball, added Nov. 30, 2026: its own block in recruits.json, so the football rows and a bundle pinned earlier are untouched.
test('basketball sits in its own block under the same desk rules, and football is unchanged', () => {
  const d = load(), bb = d.basketball;
  assert.deepEqual(bb.teams.map((t) => t.sport), ['mens-basketball', 'womens-basketball']);
  assert.equal(d.recruits.length, 43, 'no basketball row was added to the football list');
  assert.ok(!d.recruits.some((r) => bb.teams.some((t) => t.recruits.some((x) => x.name === r.name))));
  assert.equal(d.meta.asOf, '2026-12-02', 'the football "as of" date is the last football read (Dec. 2 signings), not moved by a basketball read');
  for (const t of bb.teams) for (const r of t.recruits) {
    assert.ok(r.sourceLog.length >= 2 && new Set(r.sources.map((u) => new URL(u).hostname)).size >= 2, `${r.name}: two or more sources`);
    assert.ok(r.status !== 'Signed' || (r.sources.some((u) => /floridagators\.com/.test(u)) && r.sources.filter((u) => !/floridagators\.com/.test(u)).length >= 2), `${r.name}: Signed stands on the school and two outlets`);
    assert.ok(r.ratings.every((x) => x.service && x.readDate), `${r.name}: ratings credited by service`);
  }
  const noBlock = load(); delete noBlock.basketball; assert.deepEqual(validate(noBlock), [], 'a file without the block stays valid');
  fails((x) => { x.basketball.teams[0].sport = 'baseball'; }, /sport must be one of/);
  fails((x) => { const r = x.basketball.teams[0].recruits[0]; r.sources = r.sources.filter((u) => !/floridagators/.test(u)); r.sourceLog = []; }, /verbal commitment is not a signing/);
  fails((x) => { x.basketball.teams[0].recruits[0].signedDate = null; }, /Signed needs signedDate/);
  fails((x) => { delete x.basketball.teams[1].recruits[0].ratings[0].service; }, /ranking lacks a service/);
  fails((x) => { x.basketball.teams[1].classRanks[0].readDate = null; }, /ranking lacks the date it was read/);
  fails((x) => { x.basketball.teams[1].recruits[2].gpa = 3.8; }, /private detail/);
  fails((x) => { x.basketball.teams[1].recruits[1].publicNote = 'Per Gator Country.'; }, /Gator Country/);
  fails((x) => { x.basketball.teams[0].recruits[1].sourceLog[0].readDate = '2099-01-01'; }, /after (its|meta\.)asOf/);
  fails((x) => { x.basketball.asOf = '2026-11-01'; }, /before meta\.asOf/);
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  assert.ok(src.includes("fold('rt-g-basketball'"), 'Basketball is a closed fold');
  const at = src.indexOf('more += bball(D, P)');
  assert.ok(at > src.indexOf("fold('rt-g-departures'") && at < src.indexOf("fold('rt-g-sources'"), 'after the football groups, before Sources and method');
});

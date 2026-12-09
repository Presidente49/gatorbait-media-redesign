// Run from the repo root: node --test tools/recruiting/test-recruiting.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validate, RULES } from './validate.mjs';
import { build, OUT, OUT_BOARD, MAX_BUNDLE_CHARS, MAX_BOARD_CHARS, boardSnapshot } from './build-recruiting.mjs';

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
  assert.ok(!/"note"|reportedUnverified|"bio"|"photo"|"sourceLog"/.test(snap), 'no working notes, unconfirmed signing dates, or the Signee Board\'s portraits and bios in the tracker bundle');
  const starred = data.recruits.flatMap((r) => r.ratings || []).filter((x) => 'stars' in x);
  assert.ok(starred.length > 0 && starred.every((x) => Number.isInteger(x.stars) && x.stars >= 1 && x.stars <= 5), 'a star count travels only as a whole number from 1 to 5 inside a service\'s rating, never null');
  // Signed rows carry their own signedDate from Dec. 2 on; the signing PERIOD dates still travel only once confirmed.
  if (load().meta.signingPeriod.start == null) assert.ok(!/"start"|"end"/.test(JSON.stringify((data.meta || {}).signingPeriod || {})), 'no unconfirmed signing-period dates in the bundle');
  assert.ok(!/gator\s*country/i.test(text.replace(/gator\\s\*country\|gatorcountry/g, '')), 'Gator Country appears only as the block pattern');
  assert.ok(!/<img|\\u2605|\\u2606|background-image/.test(text), 'no photos and no star glyphs in the tracker bundle (the Signee Board is its own bundle)');
  const families = [...text.matchAll(/family=([A-Za-z+]+)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(families)].sort(), ['Barlow', 'Barlow+Condensed']);
});

test('the Wix loader fits the 15,000-character embed limit and pins one commit', () => {
  const html = fs.readFileSync('deploy/recruiting-20261129/loader.template.html', 'utf8');
  assert.ok(html.length < 15000, `loader ${html.length} chars`);
  assert.equal(html.split('__SHA__').length - 1, 2);
  assert.ok(html.includes("+'recruiting-tracker.js'") && html.includes("+'recruiting-board.js'") && html.includes('/sports-live/'), 'the loader starts the tracker and the Signee Board from the same pinned commit');
  assert.ok(html.includes('__GBM_BOARD_P__'), 'the tracker can wait briefly for the board bundle');
  assert.ok(html.includes('keep:true'), 'the section keeps its story list under the tracker');
});

// Basketball, added Nov. 30, 2026: its own block in recruits.json, so the football rows and a bundle pinned earlier are untouched.
test('basketball sits in its own block under the same desk rules, and football is unchanged', () => {
  const d = load(), bb = d.basketball;
  assert.deepEqual(bb.teams.map((t) => t.sport), ['mens-basketball', 'womens-basketball']);
  assert.equal(d.recruits.length, 40, 'no basketball row was added to the football list (43 rows until Dec. 3, when three targets who signed elsewhere came off)');
  assert.ok(!d.recruits.some((r) => bb.teams.some((t) => t.recruits.some((x) => x.name === r.name))));
  assert.equal(d.meta.asOf, '2026-12-03', 'the football "as of" date is the last football read (Dec. 3, targets who signed elsewhere), not moved by a basketball read');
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
  fails((x) => { x.basketball.teams[0].recruits[1].sourceLog[0].readDate = '2099-01-01'; }, /after (its |meta\.)asOf/);
  { const x = load(); x.meta.asOf = '2099-01-01'; assert.ok(!validate(x).some((e) => /basketball\.asOf/.test(e)), 'a football-only read may move meta.asOf past basketball.asOf: basketball keeps the date its own rows were read'); }
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  assert.ok(src.includes("fold('rt-g-basketball'"), 'Basketball is a closed fold');
  const at = src.indexOf('more += bball(D, P)');
  assert.ok(at > src.indexOf("fold('rt-g-departures'") && at < src.indexOf("fold('rt-g-sources'"), 'after the football groups, before Sources and method');
});

// ---- Signee Board (Dec. 2, 2026): portraits, class bios, stars with the service named, and the second bundle ----
const signed = () => load().recruits.filter((r) => r.status === 'Signed');
const bad = (mutate, pattern) => fails((d) => { mutate(d.recruits.find((r) => r.name === 'Maxwell Hiller')); }, pattern);

test('every Signed row carries Florida Athletics\' portrait, credited, on our Wix media', () => {
  const rows = signed();
  assert.equal(rows.length, 27);
  for (const r of rows) {
    assert.equal(r.photo.credit, 'Photo: Florida Athletics', r.name);
    assert.match(r.photo.url, /^https:\/\/static\.wixstatic\.com\/media\/d3cfa5_[0-9a-f]{32}~mv2\.jpg$/, r.name);
    assert.match(r.photo.sourceUrl, /^https:\/\/nsd\.floridagators\.com\/content\/player-photos\/2027\/[A-Za-z]+_\d+_\d+\.jpg$/, r.name);
    assert.equal(r.photo.readDate, '2026-12-02');
  }
  assert.equal(new Set(rows.map((r) => r.photo.url)).size, 27, 'no portrait is used twice');
  bad((r) => { r.photo.credit = 'Photo: Someone Else'; }, /credit must read exactly/);
  bad((r) => { r.photo.url = 'http://static.wixstatic.com/media/x.jpg'; }, /photo: url must be an https URL/);
  bad((r) => { r.photo.url = 'https://example.com/hiller.jpg'; }, /static\.wixstatic\.com or nsd\.floridagators\.com/);
  bad((r) => { r.photo.sourceUrl = 'https://example.com/hiller.jpg'; }, /sourceUrl must be the nsd\.floridagators\.com image/);
  bad((r) => { r.photo.readDate = null; }, /photo: needs the date it was read/);
  bad((r) => { r.photo.extra = 1; }, /unexpected field/);
  bad((r) => { delete r.photo; }, /needs its photo/);
  fails((d) => { d.recruits.find((r) => r.status !== 'Signed').photo = d.recruits[0].photo; }, /allowed only on a Signed football row/);
  fails((d) => { d.recruits[3].headshot = 'https://x.test/a.jpg'; }, /private detail or a photo/);
});

test('every Signed row carries Florida\'s class bio: stars and ranks with the service named, up to three football facts', () => {
  for (const r of signed()) {
    const b = r.bio;
    assert.ok(b.facts.length >= 1 && b.facts.length <= 3, `${r.name}: ${b.facts.length} facts`);
    assert.ok(b.ranks.every((x) => x.service), `${r.name}: a ranking without its service`);
    assert.ok(b.stars.value === null || (b.stars.by && [3, 4, 5].includes(b.stars.value)), `${r.name}: stars name their service`);
    assert.ok(!/gator\s*country/i.test(JSON.stringify(b)));
  }
  bad((r) => { r.bio.facts.push('A fourth fact that is long enough to count.'); }, /facts must be a list of one to three/);
  bad((r) => { r.bio.facts[0] = 'He is the No. 3 recruit in the country.'; }, /carries a ranking/);
  bad((r) => { r.bio.facts[0] = 'A consensus four-star who plays tight end well.'; }, /carries a ranking/);
  bad((r) => { r.bio.facts[0] = 'Lives with his mother and brother in town.'; }, /private detail/);
  bad((r) => { r.bio.ranks[0].service = null; }, /names its service/);
  bad((r) => { r.bio.ranks[0].scope = 'galaxy'; }, /scope must be one of/);
  bad((r) => { r.bio.stars = { value: 2, by: 'ESPN' }; }, /stars\.value must be 3, 4, 5 or null/);
  bad((r) => { r.bio.stars = { value: 5 }; }, /stars need the service named/);
  bad((r) => { r.bio.height = '6 feet'; }, /height must look like/);
  bad((r) => { r.bio.side = 'both'; }, /side must be one of/);
  bad((r) => { delete r.bio; }, /needs its class bio object/);
  bad((r) => { r.ratings[0].stars = 6; }, /stars must be a whole number from 1 to 5/);
});

test('the table of stars: two five-stars, 13 offense, 12 defense, two specialists, 15 states', () => {
  const rows = signed(), by = (f) => rows.filter(f).length;
  assert.equal(by((r) => r.bio.stars.value === 5), 2);
  assert.equal(by((r) => r.bio.stars.value === 4), 17);
  assert.equal(by((r) => r.bio.stars.value === 3), 6, 'five bio 3-stars plus Whitfield, whose stars come from two services\' Dec. 2 reads');
  assert.equal(by((r) => r.bio.stars.value === null), 2, 'the kicker and the long snapper carry a specialist service\'s rating instead');
  assert.deepEqual(rows.filter((r) => r.bio.stars.value === 5).map((r) => r.name).sort(), ['Easton Royal', 'Maxwell Hiller']);
  assert.deepEqual([by((r) => r.bio.side === 'offense'), by((r) => r.bio.side === 'defense'), by((r) => r.bio.side === 'specialist')], [13, 12, 2]);
  assert.equal(new Set(rows.map((r) => r.bio.state)).size, 15);
  const w = rows.find((r) => r.name === 'Kamauri Whitfield');
  assert.deepEqual([w.display, w.bio.stars.value, w.bio.stars.by, w.bio.stars.readDate], ['Bam Whitfield', 3, 'ESPN and 247Sports', '2026-12-02']);
  assert.ok(/gives no star rating/.test(w.bio.stars.note), 'Whitfield\'s bio gives no stars, and the page says where his come from');
  for (const n of ['Aaron McWilliams', 'Jaydee Lane']) assert.ok(rows.find((r) => r.name === n).bio.stars.specialty.by, `${n}: specialist rating names its service`);
  assert.equal(rows.find((r) => r.name === 'Aamaury Fountain').display, undefined, 'Florida\'s spelling Aamaury is the row name');
});

test('ESPN\'s class rank is Florida\'s Dec. 2 figure, said so, and no longer "not re-read since Oct. 16"', () => {
  const e = load().meta.classRanks.find((c) => c.service === 'ESPN');
  assert.equal(e.rank, 5);
  assert.equal(e.readDate, '2026-12-02');
  assert.deepEqual(e.secondhand, { by: 'Florida Athletics', date: '2026-12-02', release: true });
  const src = fs.readFileSync('sports-live/src/recruiting-tracker.js', 'utf8');
  assert.ok(src.includes("x.secondhand.release ?"), 'the tracker words a release-sourced rank "No. 5, per Florida\'s release, Dec. 2"');
});

test('the Signee Board bundle is current, small, ASCII, lazy, credited and carries no third-party code', () => {
  const b = build(), text = fs.readFileSync(OUT_BOARD, 'utf8');
  assert.equal(text, b.board.text, `${OUT_BOARD} is stale: run node tools/recruiting/build-recruiting.mjs`);
  assert.ok(text.length < MAX_BOARD_CHARS, `board bundle ${text.length} chars`);
  assert.ok(!/[^\x00-\x7f]/.test(text), 'board bundle must be ASCII');
  assert.ok(text.includes('loading="lazy"') && text.includes('Florida signee') && text.includes('Photo: Florida Athletics') && text.includes('-star prospect'));
  assert.ok(!/<script|@import|fonts\.googleapis|<iframe|\bfetch\(|XMLHttpRequest|\beval\(/.test(text), 'no third-party code, no fonts, no network of its own');
  const hosts = new Set([...text.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]));
  assert.deepEqual([...hosts].sort(), ['nsd.floridagators.com', 'static.wixstatic.com'].filter((h) => hosts.has(h)).sort(), `only Wix media and Florida Athletics hosts: ${[...hosts]}`);
  const snap = JSON.parse(text.slice(text.indexOf('/*BOARD*/') + 9, text.indexOf('/*BOARD-END*/')));
  assert.equal(snap.recruits.length, 27);
  assert.ok(snap.recruits.every((r) => r.status === 'Signed' && r.photo.credit === 'Photo: Florida Athletics' && r.bio.facts.length <= 3));
  assert.ok(!/:null\b|"sourceLog"|"sources"|"verified"/.test(JSON.stringify(snap)), 'no nulls, source logs or source lists in the board snapshot');
  assert.deepEqual(boardSnapshot(load()).recruits.map((r) => r.name), snap.recruits.map((r) => r.name));
  const families = [...text.matchAll(/family=([A-Za-z+]+)/g)];
  assert.equal(families.length, 0, 'the tracker loads Barlow; the board adds no font');
});

test('the Signee Board builds from recruits.json alone: the same file drives the cards, the order and the header chips', () => {
  const snap = boardSnapshot(load());
  assert.deepEqual(snap.meta.classRanks.map((c) => [c.service, c.rank]), [['247Sports Composite', 6], ['247Sports', 11], ['ESPN', 5]]);
  const src = fs.readFileSync('sports-live/src/recruiting-board.js', 'utf8');
  assert.ok(/aria-label="' \+ n \+ '-star prospect"/.test(src), 'stars carry an aria-label like "4-star prospect"');
  assert.ok(/aria-pressed/.test(src) && /aria-expanded/.test(src) && /role="status" aria-live="polite"/.test(src), 'chips, cards and the count are accessible');
  assert.ok(/'Escape'/.test(src), 'Escape closes a panel');
  assert.ok(!/<details[^>]*\bopen\b/.test(src));
});

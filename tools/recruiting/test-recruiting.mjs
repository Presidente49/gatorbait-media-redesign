// Run from the repo root: node --test tools/recruiting/test-recruiting.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validate } from './validate.mjs';
import { build, OUT, MAX_BUNDLE_CHARS } from './build-recruiting.mjs';

const load = () => JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
const fails = (mutate, pattern) => { const d = load(); mutate(d); const e = validate(d); assert.ok(e.some((x) => pattern.test(x)), `expected ${pattern}, got: ${e.join(' | ') || 'no errors'}`); };

test('the committed data passes', () => { assert.deepEqual(validate(load()), []); });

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
});

test('desk rules: no Gator Country, no private detail, no ranking hidden in a note, verbal is not signed', () => {
  fails((d) => { d.recruits[2].sources.push('https://www.gatorcountry.com/x'); }, /Gator Country/);
  fails((d) => { d.recruits[2].publicNote = 'Per Gator Country.'; }, /Gator Country/);
  fails((d) => { d.recruits[4].gpa = 3.9; }, /private detail/);
  fails((d) => { d.recruits[4].photo = 'https://example.com/a.jpg'; }, /photo/);
  fails((d) => { d.recruits[6].publicNote = 'He is the No. 5 player in the country.'; }, /publicNote carries a ranking/);
  fails((d) => { d.recruits[0].status = 'Signed'; d.meta.counts = {}; }, /verbal commitment is not a signing/);
  fails((d) => { d.meta.signingPeriod.start = '2026-12-02'; d.meta.signingPeriod.sourceUrl = null; }, /leave them null until confirmed/);
  fails((d) => { d.recruits.pop(); }, /meta\.counts/);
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
  assert.ok(!/"stars"|"note"|reportedUnverified|2026-12-0[2-9]/.test(snap), 'no stars, working notes or unconfirmed signing dates in the bundle');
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
});

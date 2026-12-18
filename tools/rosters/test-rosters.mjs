// node --test tools/rosters/test-rosters.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SPORTS } from './refresh-rosters.mjs';
import { loaderHtml, sri, ROUTES } from './make-loader.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SHA = '0123456789abcdef0123456789abcdef01234567';

for (const key of Object.keys(SPORTS)) {
  test(`${key}: data shape, credits, no links, photos exist`, () => {
    const raw = read(`sports-live/rosters/${key}.json`);
    const d = JSON.parse(raw);
    assert.ok(d.players.length >= (key === 'football' ? 100 : 8), 'enough players');
    assert.equal(d.count, d.players.length);
    assert.match(d.credit, /^Roster: ESPN \/ FloridaGators\.com, updated [A-Z][a-z]+\.? \d{1,2}, 20\d\d$/);
    assert.equal(d.photoCredit, 'Photo: Florida Athletics');
    assert.ok(!/https?:\/\//i.test(raw), 'data holds no URLs at all');
    const seen = new Set();
    for (const p of d.players) {
      assert.ok(p.name && p.pos && d.groups.includes(p.g), `${p.name} has name, position and a known group`);
      const id = p.no + '|' + p.name; assert.ok(!seen.has(id), 'no duplicate ' + id); seen.add(id);
      if (p.img) assert.ok(fs.existsSync(path.join(ROOT, 'sports-live/rosters/img', key, p.img)), 'headshot file ' + p.img);
      if (p.story) assert.match(p.story, /^\/post\/[a-z0-9-]+$/, 'story links are internal paths');
      if (p.st) assert.ok(['return', 'portal'].includes(p.st.k) && p.st.date, 'status has kind and date');
    }
    assert.ok(d.players.filter((p) => p.img).length / d.players.length > 0.9, 'at least 90% have headshots');
  });
}

test('status chips come only from verified repo data', () => {
  const d = JSON.parse(read('sports-live/rosters/football.json'));
  const portal = JSON.parse(read('recruiting/portal.json')).leaving.filter((p) => p.verified).map((p) => p.name);
  for (const p of d.players.filter((x) => x.st && x.st.k === 'portal')) assert.ok(portal.includes(p.name), p.name + ' is a verified portal entry');
  const moves = JSON.parse(read('recruiting/recruits.json')).meta.latestMoves.map((m) => m.text).join('\n');
  for (const p of d.players.filter((x) => x.st && x.st.k === 'return')) assert.ok(moves.includes(p.name), p.name + ' is in latestMoves');
});

test('loader embed is small, pinned, and carries SRI', () => {
  const html = loaderHtml(SHA);
  assert.ok(html.length < 15000, 'under the Wix embed cap: ' + html.length);
  assert.ok(html.includes(sri('sports-live/rosters/roster-section.js')));
  assert.ok(html.includes(sri('sports-live/rosters/football.json')));
  assert.ok(html.includes('"sha":"' + SHA + '"') && html.includes('gatorbait-media-redesign@'), 'commit pin');
  assert.ok(/fastly\.jsdelivr\.net/.test(html) && /gcore\.jsdelivr\.net/.test(html));
  assert.ok(new RegExp(ROUTES[0].re).test('/florida-football-roster') && !new RegExp(ROUTES[0].re).test('/roster'), 'route is the football roster page only');
  assert.throws(() => loaderHtml('main'), /40-hex/);
});

test('module is ASCII, Barlow-only, draws no external anchors', () => {
  const js = read('sports-live/rosters/roster-section.js');
  assert.ok(!/[^\x00-\x7f]/.test(js), 'ASCII only');
  assert.ok(!/href="https?:/i.test(js) && !/target="_blank"/.test(js), 'no external anchors');
  assert.ok(js.includes('MEMBER49') && js.includes('All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.'));
  assert.ok(!/Georgia|Times New|Roboto|Inter,|Montserrat|Oswald/.test(js), 'Barlow and Barlow Condensed only');
});

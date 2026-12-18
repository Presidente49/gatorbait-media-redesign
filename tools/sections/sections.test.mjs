// node --test tools/sections/sections.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { nameKey, joinRoster, boxLine, aggregate, perGame, parseSitemap, matchStories, espnAthlete } from './lib.mjs';
import { SPORTS, PROMO } from './sports.mjs';

test('nameKey folds accents, suffixes and punctuation', () => {
  assert.equal(nameKey('Aurora Almón'), nameKey('Aurora Almon'));
  assert.equal(nameKey("Ja'Niya Broome"), 'ja niya broome');
  assert.equal(nameKey('Cam Newton Jr.'), 'cam newton');
});

test('joinRoster: a player missing from ESPN becomes former, an ESPN-only player is added, diffs are reported', () => {
  const uf = [{ no: '1', name: 'A One', pos: 'G', cls: 'Jr.', ht: '6\'3"', img: 'x' }, { no: '2', name: 'B Two', pos: 'F', cls: 'Sr.', ht: '6\'8"' }, { no: '3', name: 'C Three', pos: 'C', cls: 'So.', ht: '6\'10"' },
    { no: '4', name: 'D Four', pos: 'G', cls: 'Fr.', ht: '6\'0"' }, { no: '5', name: 'E Five', pos: 'G', cls: 'Fr.', ht: '6\'1"' }];
  const espn = [{ id: '1', name: 'A One', no: '1', pos: 'G', ht: '6\' 3"' }, { id: '3', name: 'C Three', no: '3', pos: 'C', ht: '6\' 11"' }, { id: '4', name: 'D Four', no: '4', pos: 'G', ht: '6\' 0"' }, { id: '5', name: 'E Five', no: '5', pos: 'G', ht: '6\' 1"' }, { id: '9', name: 'New Guy', no: '9', pos: 'F', ht: '6\' 7"' }];
  const j = joinRoster(uf, espn);
  assert.deepEqual(j.former.map((r) => r.name), ['B Two']);
  assert.equal(j.rows.length, 5);
  assert.ok(j.rows.some((r) => r.name === 'New Guy'));
  assert.ok(j.diffs.some((d) => /C Three: height/.test(d)));
  assert.equal(j.rows.find((r) => r.name === 'A One').espnId, '1');
});

test('box score lines add up and per-game math is right', () => {
  const labels = ['MIN', 'PTS', 'FG', '3PT', 'FT', 'REB', 'AST', 'TO', 'STL', 'BLK', 'OREB', 'DREB', 'PF'];
  assert.equal(boxLine(labels, { didNotPlay: true, stats: [] }), null);
  const mk = (id, pts, fg) => ({ id, name: id, no: '1', didNotPlay: false, starter: true, stats: ['30', String(pts), fg, '1-2', '2-2', '5', '3', '1', '1', '0', '1', '4', '2'] });
  const g = [{ id: 'g1', fl: 20, labels, athletes: [mk('a', 12, '5-9'), mk('b', 8, '3-6')] }, { id: 'g2', fl: 10, labels, athletes: [mk('a', 10, '4-8')] }];
  const agg = aggregate(g);
  assert.ok(agg.check.every((c) => c.scored === c.summed));
  const a = perGame(agg.players.get('a'));
  assert.equal(a.gp, 2); assert.equal(a.ppg, 11); assert.equal(a.fgp, 52.9); assert.equal(a.mpg, 30); assert.equal(a.hi, 12);
  assert.equal(perGame({ gp: 1, gs: 0, min: 5, pts: 0, fgm: 0, fga: 0, tpm: 0, tpa: 0, ftm: 0, fta: 0, reb: 0, ast: 0, to: 0, stl: 0, blk: 0, hi: 0 }).ftp, null);
});

test('espnAthlete maps class and height', () => {
  const a = espnAthlete({ id: 7, fullName: 'X Y', jersey: '5', position: { abbreviation: 'G' }, experience: { abbreviation: 'JR' }, displayHeight: '6\' 1"', birthPlace: { displayText: 'Ocala, FL' } });
  assert.deepEqual([a.id, a.no, a.pos, a.cls, a.home], ['7', '5', 'G', 'Jr.', 'Ocala, FL']);
});

test('story matching needs the full name as adjacent slug words and returns internal paths only', () => {
  const xml = '<url><loc>https://www.gatorbaitmedia.com/post/no-1-florida-beats-wvu-as-thomas-haugh-scores-22</loc><lastmod>2026-12-06</lastmod></url><url><loc>https://www.gatorbaitmedia.com/post/haugh-and-thomas-split</loc><lastmod>2026-12-07</lastmod></url>';
  const idx = parseSitemap(xml); const m = matchStories('Thomas Haugh', idx);
  assert.equal(m.length, 1); assert.equal(m[0].href, '/post/no-1-florida-beats-wvu-as-thomas-haugh-scores-22'); assert.equal(m[0].text, 'Dec. 6, 2026');
  assert.deepEqual(matchStories('Haugh', idx), []);
});

for (const [k, cfg] of Object.entries(SPORTS)) {
  const f = `sports-live/section-data/${k}.json`;
  if (!fs.existsSync(f)) continue;
  test(`data ${k}: shape, no outbound URLs, photos exist, stats consistent`, () => {
    const D = JSON.parse(fs.readFileSync(f, 'utf8'));
    assert.equal(D.sport, k); assert.ok(D.players.length >= 8, 'too few players');
    const txt = JSON.stringify(D); assert.ok(!/https?:\/\//.test(txt), 'outbound URL in data');
    for (const p of D.players) {
      assert.ok(p.name && p.pos !== undefined, 'name/pos'); if (p.img) assert.ok(fs.existsSync('sports-live/section-data/' + p.img), 'photo missing ' + p.img);
      for (const s of p.stories || []) assert.match(s.href, /^\/post\/[a-z0-9-]+$/);
    }
    assert.equal(new Set(D.players.map((p) => p.slug)).size, D.players.length);
    if (cfg.hasStats) {
      assert.ok(D.stats && D.players.some((p) => p.stats));
      for (const p of D.players.concat(D.former || [])) if (p.stats) { assert.ok(p.stats.gp > 0 && p.stats.ppg >= 0 && p.stats.mpg <= 45); if (p.stats.fgp != null) assert.ok(p.stats.fgp <= 100); }
    }
  });
}

test('bundle is current, ASCII only, has no outbound hosts except the font stylesheet and jsDelivr', () => {
  execFileSync('node', ['tools/sections/build-section.mjs', '--check']);
  const b = fs.readFileSync('sports-live/section-module.js', 'utf8');
  assert.ok(!/[^\x00-\x7f]/.test(b)); assert.ok(b.includes(PROMO));
  const hosts = new Set((b.match(/https?:\/\/[a-z0-9.\-]+/gi) || []).map((u) => u.replace(/^https?:\/\//, '')));
  assert.deepEqual([...hosts].sort(), ['fonts.googleapis.com']);
  assert.ok(!/<a [^>]*href="http/.test(b));
});

test('loader stays under 15,000 chars and pins the sha', () => {
  const sha = 'a'.repeat(40);
  const html = execFileSync('node', ['tools/sections/make-loader.mjs', sha], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  assert.ok(html.length < 15000); assert.match(html, /integrity='sha384-|s\.integrity='sha384-/); assert.equal(html.split(sha).length - 1, 5);
});

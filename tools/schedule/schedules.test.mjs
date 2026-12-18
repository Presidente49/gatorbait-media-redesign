// Run: node --test tools/schedule/schedules.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { normalizeEvent, apDate, SPORTS } from './refresh-schedules.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dataDir = join(repo, 'sports-live/schedule-data');
const files = readdirSync(dataDir).filter((f) => f.endsWith('.json') && f !== 'index.json');
const load = (f) => JSON.parse(readFileSync(join(dataDir, f), 'utf8'));
// the widget source exports its pure helpers when there is no document
const T = (() => { const m = { exports: {} }; vm.runInNewContext(readFileSync(join(repo, 'sports-live/src/schedule.js'), 'utf8'), { module: m, Intl, Date, JSON, Math, parseInt }); return m.exports; })();

test('every configured sport has a data file', () => { for (const k of Object.keys(SPORTS)) assert.ok(files.includes(k + '.json'), k); });

test('AP style dates and times (Eastern)', () => {
  assert.equal(T.apTime('2026-12-31T17:00:00Z'), 'noon ET');
  assert.equal(T.apTime('2026-11-27T20:30:00Z'), '3:30 p.m. ET');
  assert.equal(T.apTime('2026-09-05T23:45:00Z'), '7:45 p.m. ET');
  assert.equal(T.apTime('2027-02-19T05:00:00Z'), 'midnight ET');
  assert.equal(T.apTime('2026-10-17T16:00:00Z'), 'noon ET');
  assert.equal(T.apDate('2026-12-31T17:00:00Z'), 'Dec. 31');
  assert.equal(T.apDate('2026-09-05T23:45:00Z'), 'Sept. 5');
  assert.equal(T.apDate('2027-03-06T18:00:00Z'), 'March 6');
  assert.equal(apDate('2026-11-08T00:45:00Z'), 'Nov. 7'); // 7:45 p.m. ET the night before in UTC terms
});

test('countdown text', () => {
  assert.equal(T.countdown(0), 'Game time');
  assert.equal(T.countdown(13 * 864e5 + 5 * 36e5 + 7 * 6e4), '13d 5h 7m');
  assert.equal(T.countdown(90 * 6e4), '1h 30m');
});

test('ESPN event normalizer', () => {
  const ev = { id: '1', date: '2026-12-31T17:00Z', competitions: [{ date: '2026-12-31T17:00Z', neutralSite: true, timeValid: true, status: { type: { name: 'STATUS_SCHEDULED' } }, venue: { fullName: 'Raymond James Stadium', address: { city: 'Tampa', state: 'FL' } }, broadcasts: [{ media: { shortName: 'ESPN' } }, { media: { shortName: 'ERADM' } }], competitors: [{ homeAway: 'home', team: { id: '158', location: 'Nebraska', shortDisplayName: 'Nebraska' }, curatedRank: { current: 99 } }, { homeAway: 'away', team: { id: '57', location: 'Florida' } }] }] };
  const g = normalizeEvent(ev, 57);
  assert.deepEqual({ d: g.d, loc: g.loc, opp: g.opp, tv: g.tv, site: g.site, st: g.st }, { d: '2026-12-31T17:00:00Z', loc: 'N', opp: 'Nebraska', tv: 'ESPN', site: 'Raymond James Stadium, Tampa, Fla.', st: 'pre' });
  assert.equal(g.rk, undefined);
  const fin = JSON.parse(JSON.stringify(ev)); fin.competitions[0].status.type.name = 'STATUS_FINAL'; fin.competitions[0].neutralSite = false; fin.competitions[0].competitors[0].score = { displayValue: '10' }; fin.competitions[0].competitors[1].score = { displayValue: '26' }; fin.competitions[0].competitors[0].curatedRank = { current: 4 };
  const f = normalizeEvent(fin, 57); assert.equal(f.wl, 'W'); assert.equal(f.fs, 26); assert.equal(f.os, 10); assert.equal(f.rk, 4); assert.equal(f.loc, 'A');
});

for (const f of files) {
  test(`${f}: shape, order and results are consistent`, () => {
    const j = load(f); assert.equal(j.v, 1); assert.ok(j.seasons.length >= 1); assert.match(j.asOf, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
    const ids = new Set();
    for (const s of j.seasons) {
      assert.ok(s.games.length > 0, s.label);
      let last = '';
      for (const g of s.games) {
        assert.ok(!ids.has(g.id), 'duplicate id ' + g.id); ids.add(g.id);
        assert.match(g.d, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/); assert.ok(g.d >= last, 'out of order at ' + g.id); last = g.d;
        assert.ok(['H', 'A', 'N'].includes(g.loc)); assert.ok(['pre', 'in', 'post', 'off'].includes(g.st)); assert.ok(g.opp);
        if (g.st === 'post') { assert.ok(Number.isInteger(g.fs) && Number.isInteger(g.os), 'score ' + g.id); assert.equal(g.wl, g.fs > g.os ? 'W' : g.fs < g.os ? 'L' : 'T'); } else assert.equal(g.wl, undefined);
        if (g.recap) assert.match(g.recap, /^\/post\/[a-z0-9-]+$/, 'recap must be our own /post/ path');
        if (g.site) assert.ok(!/, [A-Z]{2}$/.test(g.site), 'state not in AP style: ' + g.site);
      }
    }
  });
  test(`${f}: no link and no outside address anywhere`, () => { assert.ok(!/https?:|www\.|\.com\//i.test(readFileSync(join(dataDir, f), 'utf8'))); });
}

test('football: the bowl game and the announced 2027 schedule are present', () => {
  const j = load('football.json'); const all = j.seasons.flatMap((s) => s.games);
  const bowl = all.find((g) => g.d.startsWith('2026-12-31')); assert.equal(bowl.opp, 'Nebraska'); assert.equal(bowl.loc, 'N'); assert.equal(bowl.apTime, undefined);
  assert.equal(T.apTime(bowl.d), 'noon ET'); assert.match(bowl.site, /Tampa/);
  const s27 = j.seasons.find((s) => /2027/.test(s.label)); assert.ok(s27); assert.equal(s27.games.filter((g) => !g.bye).length, 12); assert.equal(s27.games.filter((g) => g.bye).length, 2);
  const rec = T.record(j.seasons[0].games); assert.equal(rec.w + rec.l, all.filter((g) => g.st === 'post').length);
});

test('bundle is current, ASCII and has no outside link but the font host', () => {
  execFileSync('node', [join(repo, 'tools/schedule/build-schedule.mjs'), '--check'], { stdio: 'pipe' });
  const b = readFileSync(join(repo, 'sports-live/schedule-widget.js'), 'utf8'); assert.ok(!/[^\x00-\x7f]/.test(b));
  const urls = b.match(/https?:\/\/[^\s'"\\)]+/g) || []; for (const u of urls) assert.ok(/^https:\/\/fonts\.googleapis\.com\//.test(u), 'outside link in bundle: ' + u);
  assert.ok(!/espn\.com|floridagators\.com/i.test(b.replace(/FloridaGators\.com data/g, '')), 'no ESPN or school address in the bundle');
  assert.ok(/MEMBER49/.test(b) && /\$49/.test(b));
});

test('loader (when built) is under the cap and its SRI matches the files', () => {
  const lp = join(repo, 'deploy/schedules-20261218/loader.html'); if (!existsSync(lp)) return;
  const l = readFileSync(lp, 'utf8'); assert.ok(l.length <= 15000, 'loader too long ' + l.length); assert.match(l, /SHA='[0-9a-f]{40}'/);
  const sri = (p) => 'sha384-' + createHash('sha384').update(readFileSync(p)).digest('base64');
  assert.ok(l.includes(sri(join(repo, 'sports-live/schedule-widget.js'))), 'bundle SRI is stale; rerun build-schedule.mjs --pin');
  for (const f of files) assert.ok(l.includes(sri(join(dataDir, f))), f + ' SRI is stale; rerun build-schedule.mjs --pin');
  for (const h of ['cdn', 'fastly', 'gcore']) assert.ok(l.includes("'" + h + "'"));
});

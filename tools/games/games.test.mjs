// node --test tools/games/games.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { normalizeGame, checkGame } from './lib.mjs';
import { pickGames, indexRow } from './refresh-games.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const fx = (n) => J('tools/games/fixtures/' + n + '.json');
const sri = (buf) => 'sha384-' + createHash('sha384').update(buf).digest('base64');
const SCHED = { loc: 'A', site: 'Doak Campbell Stadium, Tallahassee, Fla.', tv: 'ABC', st: 'post', fs: 26, os: 10, recap: '/post/flower-power-no-20-florida-beats-florida-state-26-10' };

test('football final normalizes: line score, venue, TV, attendance, leaders tables, scoring summary', () => {
  const g = normalizeGame(fx('football-401856759'), 'football', SCHED, '2026-12-18T00:00:00Z');
  assert.equal(g.st, 'post'); assert.equal(g.fl.s, 26); assert.equal(g.op.s, 10); assert.deepEqual(g.fl.ls, ['7', '3', '7', '9']); assert.deepEqual(g.pl, ['Q1', 'Q2', 'Q3', 'Q4']);
  assert.equal(g.fl.rk, 20); assert.equal(g.op.rk, undefined); assert.equal(g.att, 67277); assert.equal(g.tv, 'ABC'); assert.equal(g.site, SCHED.site); assert.equal(g.loc, 'A'); assert.equal(g.recap, SCHED.recap);
  assert.deepEqual(g.grp.map((x) => x.k), ['passing', 'rushing', 'receiving', 'defensive', 'interceptions', 'kicking', 'punting', 'kickReturns', 'puntReturns']);
  assert.equal(g.sc.length, 8); assert.deepEqual([g.sc.at(-1).f, g.sc.at(-1).o], [26, 10]); assert.equal(g.ts[0][0], '1st downs');
  assert.deepEqual(checkGame(g, SCHED), []);
});
test('women\'s basketball final: quarters, player box, points reconcile', () => {
  const g = normalizeGame(fx('womens-basketball-401906899'), 'womens-basketball', { loc: 'H', st: 'post', fs: 88, os: 53 }, '2026-12-18T00:00:00Z');
  assert.deepEqual(g.pl, ['Q1', 'Q2', 'Q3', 'Q4']); assert.equal(g.box.l[1], 'PTS'); assert.equal(g.box.fl.filter((r) => r[3]).length, 5); assert.deepEqual(checkGame(g, { st: 'post', fs: 88, os: 53 }), []);
  const dnp = g.box.fl.filter((r) => !r[4].length); assert.ok(dnp.every((r) => r[4].length === 0));
});
test('pre-game placeholder has no box score and passes checks', () => {
  const g = normalizeGame(fx('football-401874429-pre'), 'football', { loc: 'N', site: 'Raymond James Stadium, Tampa, Fla.', note: 'ReliaQuest Bowl' }, 'x');
  assert.equal(g.st, 'pre'); assert.equal(g.note, 'ReliaQuest Bowl'); assert.equal(g.ts, undefined); assert.equal(g.grp, undefined); assert.deepEqual(checkGame(g, null), []);
});
test('checks catch bad data: line score, schedule mismatch, rushing yards, final of scoring summary, player points', () => {
  const mk = () => normalizeGame(fx('football-401856759'), 'football', SCHED, 'x');
  let g = mk(); g.fl.ls[0] = '8'; assert.match(checkGame(g, SCHED).join(), /Florida line score/);
  g = mk(); assert.match(checkGame(g, { ...SCHED, fs: 27 }).join(), /schedule feed says/);
  g = mk(); g.grp[1].fl[0][3] = '99'; assert.match(checkGame(g, SCHED).join(), /rushing yards/);
  g = mk(); g.sc.pop(); assert.match(checkGame(g, SCHED).join(), /scoring summary ends/);
  const b = normalizeGame(fx('womens-basketball-401906899'), 'womens-basketball', { loc: 'H', st: 'post', fs: 88, os: 53 }, 'x'); b.box.fl[0][4][1] = '40'; assert.match(checkGame(b, null).join(), /player points/);
});
test('pickGames takes finals, live games and only the next scheduled game', () => {
  const s = { seasons: [{ games: [{ id: '1', st: 'post' }, { id: '2', st: 'in' }, { id: '3', st: 'pre' }, { id: '4', st: 'pre' }, { id: '5', bye: 1, st: 'pre' }] }] };
  assert.deepEqual(pickGames(s).map((g) => g.id), ['1', '2', '3']);
});

const idx = J('sports-live/game-data/index.json');
test('index: every row matches its file, SRI is the file hash, scores match the schedule feed', () => {
  assert.ok(idx.games.length >= 35);
  for (const r of idx.games) {
    const f = join(repo, 'sports-live/game-data', r.sp, r.id + '.json'); assert.ok(existsSync(f), 'missing ' + f); const buf = readFileSync(f); assert.equal(r.int, sri(buf), 'SRI ' + r.id);
    const g = JSON.parse(buf); assert.equal(g.id, r.id); assert.deepEqual(indexRow(g, buf), r);
    const sched = J('sports-live/schedule-data/' + r.sp + '.json').seasons.flatMap((s) => s.games).find((x) => x.id === r.id); assert.ok(sched, 'not on the schedule: ' + r.id);
    if (g.st === 'post') { assert.equal(sched.fs, g.fl.s); assert.equal(sched.os, g.op.s); } assert.deepEqual(checkGame(g, sched), [], r.id);
  }
});
test('game counts: football 12 finals plus the Dec. 31 bowl placeholder; basketball finals all present', () => {
  const by = (sp, st) => idx.games.filter((r) => r.sp === sp && (!st || r.st === st)).length;
  assert.equal(by('football', 'post'), 12); assert.equal(by('football', 'pre'), 1);
  const bowl = idx.games.find((r) => r.sp === 'football' && r.st === 'pre'); assert.equal(bowl.opp, 'Nebraska'); assert.equal(bowl.note, 'ReliaQuest Bowl'); assert.ok(bowl.d.startsWith('2026-12-31'));
  for (const sp of ['mens-basketball', 'womens-basketball']) { const n = J('sports-live/schedule-data/' + sp + '.json').seasons.flatMap((s) => s.games).filter((g) => g.st === 'post').length; assert.equal(by(sp, 'post'), n, sp); }
});
test('no outside link anywhere in the game data, widget source or loader; recap links are our own /post/ paths', () => {
  const files = [];
  for (const sp of readdirSync(join(repo, 'sports-live/game-data')).filter((n) => !n.endsWith('.json'))) for (const f of readdirSync(join(repo, 'sports-live/game-data', sp))) files.push(`sports-live/game-data/${sp}/${f}`);
  for (const f of files) { const t = readFileSync(join(repo, f), 'utf8'); assert.ok(!/https?:\/\//i.test(t), 'URL in ' + f); const g = JSON.parse(t); if (g.recap) assert.match(g.recap, /^\/post\/[a-z0-9-]+$/); }
  for (const f of ['sports-live/src/game.js', 'sports-live/src/game.css', 'sports-live/game-widget.js', 'deploy/game-pages-20261218/loader.template.html']) {
    const t = readFileSync(join(repo, f), 'utf8'); const urls = (t.match(/https?:\/\/[^\s"'`)\\]+/g) || []).filter((u) => !/^https:\/\/(fonts\.googleapis\.com\/css2|schema\.org|'\+HOSTS)/.test(u) && !/jsdelivr\.net/.test(u)); assert.deepEqual(urls, [], f);
    assert.ok(!/target=["']?_blank|window\.open/.test(t), 'new-window link in ' + f);
  }
});
test('widget: built bundle is current, ASCII, Barlow only, MEMBER49 line, headline and escaping helpers', async () => {
  const { bundle } = await import('./build-games.mjs');
  assert.equal(readFileSync(join(repo, 'sports-live/game-widget.js'), 'utf8'), bundle); assert.ok(/^[\x00-\x7f]*$/.test(bundle));
  const css = readFileSync(join(repo, 'sports-live/src/game.css'), 'utf8'); const fams = [...css.matchAll(/font(?:-family)?:[^;}]*/g)].map((m) => m[0]); assert.ok(fams.every((x) => !/font-family/.test(x) || /Barlow/.test(x)));
  for (const m of css.matchAll(/font(?:-family)?:([^;}]*)/g)) { const fam = m[1].match(/(?:^|\s)((?:Barlow|Arial)[^;]*)$/); assert.ok(fam && /^Barlow,Arial,sans-serif$/.test(fam[1].trim()), 'font stack: ' + m[1]); }
  assert.ok(readFileSync(join(repo, 'sports-live/src/game.js'), 'utf8').includes('All Access Annual is $49 with code <b>MEMBER49</b> at GatorBaitMedia.com through Dec. 31.'));
  const T = createRequire(import.meta.url)(join(repo, 'sports-live/src/game.js'));
  assert.equal(T.esc('<a href="x">&\''), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;'); assert.equal(T.safePost('/post/ok-1'), '/post/ok-1'); assert.equal(T.safePost('https://x.com/post/a'), ''); assert.equal(T.safePost('//x.com'), ''); assert.equal(T.safeId('401856759'), '401856759'); assert.equal(T.safeId('1 or 1'), '');
  const g = normalizeGame(fx('football-401856759'), 'football', SCHED, 'x'); assert.equal(T.headline(g), 'Florida 26, Florida State 10');
  const loss = JSON.parse(JSON.stringify(g)); loss.fl.s = 17; loss.op.s = 45; assert.equal(T.headline(loss), 'Florida State 45, Florida 17');
});
test('loader template: under 15,000 characters after pinning, route and preview switch, SRI on bundle and index', async () => {
  const tpl = readFileSync(join(repo, 'deploy/game-pages-20261218/loader.template.html'), 'utf8'); const sha = 'a'.repeat(40);
  const loader = tpl.replace(/__SHA__/g, sha).replace('__BUNDLE_INT__', sri('b')).replace('__INDEX_INT__', sri('i')); assert.ok(loader.length < 15000); assert.match(loader, /ROUTE='\/florida-game'/); assert.match(loader, /PV='gbmgame'/);
  assert.ok(loader.includes(sri('b')) && loader.includes(sri('i'))); assert.ok(!/__(SHA|BUNDLE_INT|INDEX_INT)__/.test(loader));
  if (existsSync(join(repo, 'deploy/game-pages-20261218/loader.html'))) { const live = readFileSync(join(repo, 'deploy/game-pages-20261218/loader.html'), 'utf8'); assert.ok(live.length < 15000); assert.match(live, /pin=[0-9a-f]{40}/); assert.ok(live.includes(idx ? sri(readFileSync(join(repo, 'sports-live/game-data/index.json'))) : '')); }
});

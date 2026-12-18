#!/usr/bin/env node
// Refresh the per-game box score JSON that the Florida game page reads.
//   node tools/games/refresh-games.mjs [--sport football,mens-basketball,womens-basketball] [--game <espn id>] [--raw <dir>] [--out sports-live/game-data] [--partial]
//
// Source (primary only, never memory): ESPN's JSON summary API, https://site.api.espn.com/apis/site/v2/sports/<path>/summary?event=<id>.
// Which games: every game in sports-live/schedule-data/<sport>.json that is final or live, plus the next scheduled game (the bowl or tip-off placeholder).
// Run tools/schedule/refresh-schedules.mjs first so scores, TV and recap links are current. Recap links are only our own /post/<slug> paths.
// Safety: each game is checked against the schedule feed and against its own box score (line score adds up, player points and yards add up to the team,
// scoring summary ends on the final). If any check fails nothing is written (use --partial to write the games that passed and still exit 1).
// --raw <dir> reads <dir>/<sport>-<id>.json instead of the network (tests and offline re-runs).
// Each file keeps its previous asOf when nothing else changed, so a no-change refresh leaves the repo clean and the pinned SRI hashes valid.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SPORTS, normalizeGame, checkGame } from './lib.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const sri = (buf) => 'sha384-' + createHash('sha384').update(buf).digest('base64');

async function getJson(url, tries = 4) {
  let err;
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 GatorBaitGames/1' } }); if (r.ok) return await r.json(); err = new Error(r.status + ' ' + url); } catch (e) { err = e; }
    await new Promise((r) => setTimeout(r, 900 * (i + 1)));
  }
  throw err;
}

export function pickGames(schedule) {
  const all = schedule.seasons.flatMap((s) => s.games).filter((g) => !g.bye);
  const done = all.filter((g) => g.st === 'post' || g.st === 'in');
  const next = all.find((g) => g.st === 'pre' || g.st === 'off');
  return next && next.st === 'pre' ? [...done, next] : done;
}

async function main() {
  const a = process.argv.slice(2); const arg = (n, d) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : d; };
  const out = resolve(repo, arg('--out', 'sports-live/game-data')); const raw = arg('--raw', ''); const only = arg('--game', ''); const partial = a.includes('--partial');
  const keys = arg('--sport', Object.keys(SPORTS).join(',')).split(',').filter(Boolean); const asOf = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  mkdirSync(out, { recursive: true }); const fails = []; const index = []; let wrote = 0, kept = 0;
  for (const sport of Object.keys(SPORTS)) {
    const schedPath = join(repo, 'sports-live/schedule-data', sport + '.json'); const schedule = JSON.parse(readFileSync(schedPath, 'utf8'));
    const wanted = pickGames(schedule); const dir = join(out, sport); mkdirSync(dir, { recursive: true });
    if (!keys.includes(sport)) { // untouched sport: keep its files in the index
      for (const g of wanted) { const f = join(dir, g.id + '.json'); if (existsSync(f)) index.push(indexRow(JSON.parse(readFileSync(f, 'utf8')), readFileSync(f))); }
      continue;
    }
    const results = [];
    for (const sg of wanted) {
      if (only && sg.id !== only) { const f = join(dir, sg.id + '.json'); if (existsSync(f)) results.push({ file: f, buf: readFileSync(f), g: JSON.parse(readFileSync(f, 'utf8')), same: true }); continue; }
      let sum; try { sum = raw ? JSON.parse(readFileSync(join(raw, `${sport}-${sg.id}.json`), 'utf8')) : await getJson(`https://site.api.espn.com/apis/site/v2/sports/${SPORTS[sport].path}/summary?event=${sg.id}`); } catch (e) { fails.push(`${sport} ${sg.id}: fetch ${e.message}`); continue; }
      let g; try { g = normalizeGame(sum, sport, sg, asOf); } catch (e) { fails.push(`${sport} ${sg.id}: ${e.message}`); continue; }
      const bad = checkGame(g, sg); if (bad.length) { fails.push(`${sport} ${sg.id} (${g.op.nm}): ${bad.join('; ')}`); continue; }
      const f = join(dir, sg.id + '.json'); const prev = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
      if (prev) { const p2 = { ...prev, asOf: g.asOf }; if (JSON.stringify(p2) === JSON.stringify(g)) g.asOf = prev.asOf; }
      results.push({ file: f, g, buf: Buffer.from(JSON.stringify(g) + '\n'), same: false });
    }
    if (fails.length && !partial) continue;
    for (const r of results) { if (!r.same) { const had = existsSync(r.file) && readFileSync(r.file).equals(r.buf); if (!had) { writeFileSync(r.file, r.buf); wrote++; } else kept++; } index.push(indexRow(r.g, r.buf)); }
    for (const f of readdirSync(dir)) if (f.endsWith('.json') && !wanted.some((g) => g.id + '.json' === f)) rmSync(join(dir, f)); // game dropped from the schedule
  }
  if (fails.length) { console.error('FAIL ' + fails.length + ' game(s):\n  ' + fails.join('\n  ')); if (!partial) { console.error('nothing written for the failing sport(s); fix or rerun, or pass --partial'); } }
  if (!fails.length || partial) {
    index.sort((x, y) => x.sp.localeCompare(y.sp) || x.d.localeCompare(y.d));
    const prevIdx = existsSync(join(out, 'index.json')) ? JSON.parse(readFileSync(join(out, 'index.json'), 'utf8')) : null; const body = { v: 1, asOf, games: index };
    if (prevIdx && JSON.stringify({ ...prevIdx, asOf }) === JSON.stringify(body)) body.asOf = prevIdx.asOf;
    writeFileSync(join(out, 'index.json'), JSON.stringify(body) + '\n');
    const by = {}; for (const r of index) by[r.sp] = (by[r.sp] || 0) + 1; console.log(`game data: ${index.length} games (${Object.entries(by).map(([k, v]) => k + ' ' + v).join('; ')}); ${wrote} file(s) changed, ${kept} unchanged`);
  }
  process.exit(fails.length ? 1 : 0);
}
export function indexRow(g, buf) {
  const r = { id: g.id, sp: g.sp, d: g.d, st: g.st, loc: g.loc, opp: g.op.nm, int: sri(buf) };
  if (g.op.rk) r.rk = g.op.rk; if (g.st !== 'pre') { r.fs = g.fl.s; r.os = g.op.s; r.wl = g.fl.w ? 'W' : 'L'; } if (g.tag) r.tag = g.tag; if (g.note) r.note = g.note; if (g.recap) r.recap = g.recap;
  return r;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main().catch((e) => { console.error('FAIL', e.message); process.exit(1); });

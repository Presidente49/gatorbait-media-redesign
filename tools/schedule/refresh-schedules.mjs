#!/usr/bin/env node
// Refresh the per-sport Florida schedule and results JSON that the schedule module reads.
//   node tools/schedule/refresh-schedules.mjs [--sport football,mens-basketball] [--posts path/to/posts.json] [--out sports-live/schedule-data]
//
// Sources (primary only, never memory): ESPN's JSON schedule API (site.api.espn.com) for results, TV and times, plus
// FloridaGators.com rows kept by hand in tools/schedule/manual/<key>.json where ESPN has no data yet (for example the
// announced 2027 football schedule). A manual row is dropped automatically the moment ESPN lists a game on that date.
// Recap links: pass --posts with rows [firstPublishedDateIso, slug, title] from the Wix blog (Jarvis session query).
// Links are written only as our own "/post/<slug>" paths. Without --posts, links already in the JSON are kept.
// Manual recap fixes: tools/schedule/recap-overrides.json  { "<espn game id>": "/post/slug" | null }
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');

export const SPORTS = {
  football: { label: 'Football', team: 57, path: 'football/college-football', seasons: [{ year: 2026, label: '2026 season', types: [2, 3] }], manual: ['football-2027'], conf: 'SEC' },
  'mens-basketball': { label: 'Men\u2019s basketball', team: 57, path: 'basketball/mens-college-basketball', seasons: [{ year: 2027, label: '2026-27 season', types: [2, 3] }], conf: 'SEC' },
  'womens-basketball': { label: 'Women\u2019s basketball', team: 57, path: 'basketball/womens-college-basketball', seasons: [{ year: 2027, label: '2026-27 season', types: [2, 3] }], conf: 'SEC' },
  baseball: { label: 'Baseball', team: 75, path: 'baseball/college-baseball', seasons: [{ year: 2027, label: '2027 season', types: [2, 3] }], conf: 'SEC' },
};

const MONTHS_AP = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
export const apDate = (iso) => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'numeric', day: 'numeric' }).formatToParts(new Date(iso)); const m = +p.find((x) => x.type === 'month').value, d = +p.find((x) => x.type === 'day').value; return MONTHS_AP[m - 1] + ' ' + d; };

async function getJson(url, tries = 3) {
  let err;
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 GatorBaitSchedule/1' } }); if (r.ok) return await r.json(); err = new Error(r.status + ' ' + url); } catch (e) { err = e; }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  throw err;
}

const AP = { AL: 'Ala.', AZ: 'Ariz.', AR: 'Ark.', CA: 'Calif.', CO: 'Colo.', CT: 'Conn.', DE: 'Del.', FL: 'Fla.', GA: 'Ga.', IL: 'Ill.', IN: 'Ind.', KS: 'Kan.', KY: 'Ky.', LA: 'La.', MD: 'Md.', MA: 'Mass.', MI: 'Mich.', MN: 'Minn.', MS: 'Miss.', MO: 'Mo.', MT: 'Mont.', NE: 'Neb.', NV: 'Nev.', NH: 'N.H.', NJ: 'N.J.', NM: 'N.M.', NY: 'N.Y.', NC: 'N.C.', ND: 'N.D.', OK: 'Okla.', OR: 'Ore.', PA: 'Pa.', RI: 'R.I.', SC: 'S.C.', SD: 'S.D.', TN: 'Tenn.', TX: 'Texas', VT: 'Vt.', VA: 'Va.', WA: 'Wash.', WV: 'W.Va.', WI: 'Wis.', WY: 'Wyo.', DC: 'D.C.', HI: 'Hawaii', ID: 'Idaho', IA: 'Iowa', ME: 'Maine', OH: 'Ohio', UT: 'Utah', AK: 'Alaska' };
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const siteOf = (v) => { if (!v) return ''; const a = v.address || {}; const st = a.state ? (AP[a.state] || a.state) : ''; return clean([v.fullName, [a.city, st].filter(Boolean).join(', ')].filter(Boolean).join(', ')); };
const tvOf = (c) => { const seen = []; for (const b of (c.broadcasts || [])) { const n = clean(b.media && b.media.shortName); if (n && !seen.includes(n) && !/^ERADM$/i.test(n)) seen.push(n); } return seen.join(', '); };

export function normalizeEvent(e, team) {
  const c = (e.competitions || [])[0]; if (!c) return null;
  const me = c.competitors.find((x) => String(x.team.id) === String(team)); const op = c.competitors.find((x) => String(x.team.id) !== String(team)); if (!me || !op) return null;
  const t = (c.status && c.status.type) || {}; const name = t.name || '';
  let st = 'pre'; if (/FINAL/.test(name)) st = 'post'; else if (/IN_PROGRESS|HALFTIME|END_PERIOD|DELAYED/.test(name)) st = 'in'; else if (/POSTPONED|CANCELED|SUSPENDED|FORFEIT/.test(name)) st = 'off';
  const rk = op.curatedRank && op.curatedRank.current && op.curatedRank.current <= 25 ? op.curatedRank.current : null;
  const g = { id: String(e.id), d: new Date(c.date || e.date).toISOString().replace('.000Z', 'Z'), loc: c.neutralSite ? 'N' : (me.homeAway === 'home' ? 'H' : 'A'), opp: clean(op.team.location || op.team.shortDisplayName || op.team.displayName), oid: String(op.team.id), st };
  if (c.timeValid === false || e.timeValid === false) g.tbd = 1;
  if (rk) g.rk = rk;
  const site = siteOf(c.venue); if (site) g.site = site;
  const tv = tvOf(c); if (tv) g.tv = tv;
  if (c.conferenceCompetition) g.conf = 1;
  g.ty = Number((e.seasonType && e.seasonType.type) || 2);
  const notes = (c.notes || []).map((n) => clean(n.headline)).filter(Boolean); if (notes.length) g.note = notes[0];
  if (st === 'post' || st === 'in') {
    const fs = me.score && (me.score.displayValue != null ? me.score.displayValue : me.score), os = op.score && (op.score.displayValue != null ? op.score.displayValue : op.score);
    if (fs != null && os != null && fs !== '' && os !== '') { g.fs = +fs; g.os = +os; if (st === 'post') g.wl = g.fs > g.os ? 'W' : (g.fs < g.os ? 'L' : 'T'); }
    if (st === 'in') g.live = clean(t.shortDetail || t.detail);
  }
  if (st === 'post' && /OT/i.test(name + ' ' + clean(t.detail))) g.ot = clean(t.detail).replace(/^Final\/?/i, '') || 'OT';
  if (st === 'off') g.off = clean(t.description || t.detail || 'Postponed');
  return g;
}

const ALIAS = { 'florida state': ['fsu'], 'texas a m': ['texas a m', 'a m'], 'ole miss': ['ole miss', 'mississippi'], 'miami': ['miami'], 'georgia tech': ['georgia tech'] };
function matchRecaps(games, posts) {
  const norm = (s) => String(s || '').toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const skip = /(preview|pregame|how to watch|what to watch|keys to|big question|where is the defense|recruiting notebook|thoughts of the day|live now|buddy martin show|magazine|schedule)/;
  for (const g of games) {
    if (g.st !== 'post') continue;
    const kick = Date.parse(g.d); const base = norm(g.opp); const keys = [base].concat(ALIAS[base] || []).filter((k) => k.length > 2);
    const hit = posts.filter(([iso, slug, title]) => { const ts = Date.parse(iso); if (!(ts >= kick && ts <= kick + 5 * 864e5)) return false; const hay = ' ' + norm(title) + ' ' + norm(slug) + ' '; if (skip.test(hay)) return false; return keys.some((k) => hay.includes(' ' + k + ' ')); }).sort((x, y) => Date.parse(x[0]) - Date.parse(y[0]));
    if (hit.length) g.recap = '/post/' + hit[0][1];
  }
}

export async function build(key, opts = {}) {
  const S = SPORTS[key]; const seasons = []; const confCache = new Map(); const asOf = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const prev = existsSync(join(opts.out, key + '.json')) ? JSON.parse(readFileSync(join(opts.out, key + '.json'), 'utf8')) : null;
  const prevRecap = {}; if (prev) for (const s of prev.seasons) for (const g of s.games) if (g.recap) prevRecap[g.id] = g.recap;
  const overrides = existsSync(join(here, 'recap-overrides.json')) ? JSON.parse(readFileSync(join(here, 'recap-overrides.json'), 'utf8')) : {};
  for (const se of S.seasons) {
    const byId = new Map();
    for (const ty of se.types) {
      let d; try { d = await getJson(`https://site.api.espn.com/apis/site/v2/sports/${S.path}/teams/${S.team}/schedule?season=${se.year}&seasontype=${ty}`); } catch (e) { if (ty === se.types[0]) throw e; continue; }
      if (d.team && !/Florida Gators/.test(d.team.displayName || '')) throw new Error(key + ': ESPN team ' + S.team + ' is ' + d.team.displayName);
      for (const e of (d.events || [])) { const g = normalizeEvent(e, S.team); if (g) byId.set(g.id, g); }
    }
    const games = [...byId.values()].sort((a, b) => a.d.localeCompare(b.d));
    // ESPN's schedule feed has no conference flag, so compare each opponent's conference id with Florida's own.
    const grp = async (id) => { if (!confCache.has(id)) { try { const t = await getJson(`https://site.api.espn.com/apis/site/v2/sports/${S.path}/teams/${id}`); confCache.set(id, String(t.team && t.team.groups && t.team.groups.id || '')); } catch (e) { confCache.set(id, ''); } } return confCache.get(id); };
    const mine = await grp(S.team);
    for (const g of games) { if (mine && g.ty === 2 && !g.conf && (await grp(g.oid)) === mine) g.conf = 1; delete g.ty; delete g.oid; }
    seasons.push({ label: se.label, games });
  }
  for (const m of (S.manual || [])) {
    const f = join(here, 'manual', m + '.json'); if (!existsSync(f)) continue; const M = JSON.parse(readFileSync(f, 'utf8'));
    const have = new Set(seasons.flatMap((s) => s.games.map((g) => g.d.slice(0, 10))));
    const rows = M.games.filter((g) => !have.has(g.d.slice(0, 10))); if (rows.length) seasons.push({ label: M.label, source: M.source, games: rows });
  }
  // bowl and event names that ESPN leaves out
  const names = existsSync(join(here, 'manual', 'notes.json')) ? JSON.parse(readFileSync(join(here, 'manual', 'notes.json'), 'utf8')) : {};
  for (const s of seasons) for (const g of s.games) { if (names[g.id]) g.note = names[g.id]; }
  const all = seasons.flatMap((s) => s.games);
  if (opts.posts) matchRecaps(all, opts.posts);
  for (const g of all) { if (!g.recap && prevRecap[g.id]) g.recap = prevRecap[g.id]; if (Object.prototype.hasOwnProperty.call(overrides, g.id)) { if (overrides[g.id]) g.recap = overrides[g.id]; else delete g.recap; } }
  return { v: 1, key, title: S.label, asOf, conf: S.conf, source: 'ESPN schedule data and FloridaGators.com', seasons };
}

async function main() {
  const a = process.argv.slice(2); const arg = (n, d) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : d; };
  const out = join(repo, arg('--out', 'sports-live/schedule-data')); mkdirSync(out, { recursive: true });
  const keys = (arg('--sport', Object.keys(SPORTS).join(','))).split(',').filter(Boolean);
  const postsFile = arg('--posts', ''); const posts = postsFile ? JSON.parse(readFileSync(postsFile, 'utf8')) : null;
  const index = existsSync(join(out, 'index.json')) ? JSON.parse(readFileSync(join(out, 'index.json'), 'utf8')) : { v: 1, sports: {} };
  for (const k of keys) {
    if (!SPORTS[k]) throw new Error('unknown sport ' + k);
    const J = await build(k, { out, posts }); const n = J.seasons.reduce((t, s) => t + s.games.length, 0);
    if (!n) throw new Error(k + ': no games came back; refusing to overwrite');
    writeFileSync(join(out, k + '.json'), JSON.stringify(J) + '\n');
    index.sports[k] = { games: n, asOf: J.asOf }; console.log(`${k}: ${n} games (${J.seasons.map((s) => s.label + ' ' + s.games.length).join('; ')})`);
  }
  index.asOf = new Date().toISOString().replace(/\.\d+Z$/, 'Z'); writeFileSync(join(out, 'index.json'), JSON.stringify(index) + '\n');
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main().catch((e) => { console.error('FAIL', e.message); process.exit(1); });

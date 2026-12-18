#!/usr/bin/env node
// Refresh the section-module data (roster + season stats) for one or more sports.
//   node tools/sections/refresh.mjs                  every sport that has data
//   node tools/sections/refresh.mjs mens-basketball  one sport
//   node tools/sections/refresh.mjs --offline        rebuild from the saved ESPN snapshot in sports-live/section-data/raw (no network)
//   node tools/sections/refresh.mjs --no-images --no-stories
// Writes sports-live/section-data/<sport>.json and square headshots in sports-live/section-data/img/<sport>/.
// Sources: ESPN JSON API (roster, box scores, record, AP rank) and the cached FloridaGators.com roster (sports-live/hub-data/). Nothing is read from memory.
// Network goes through curl, which honours the environment's proxy and CA bundle.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { SPORTS, ESPN_SITE } from './sports.mjs';
import { espnAthlete, joinRoster, aggregate, perGame, nameKey, slugify, parseSitemap, matchStories } from './lib.mjs';

const OUT = 'sports-live/section-data', RAW = process.env.SECTIONS_RAW || 'tools/sections/.raw';
const args = process.argv.slice(2), flags = new Set(args.filter((a) => a.startsWith('--'))), want = args.filter((a) => !a.startsWith('--'));
const UA = 'Mozilla/5.0 (compatible; GatorBaitSectionRefresh/1.0)';
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const label = (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;

function curl(url, bin) {
  const a = ['-sSL', '--fail', '--retry', '2', '-m', '60', '-A', UA, url];
  return execFileSync('curl', a, { encoding: bin ? 'buffer' : 'utf8', maxBuffer: 80 * 1024 * 1024 });
}
function rawCache(name, url) {
  const f = `${RAW}/${name}.json`;
  if (flags.has('--offline')) return JSON.parse(fs.readFileSync(f, 'utf8'));
  const txt = curl(url); fs.mkdirSync(RAW, { recursive: true }); fs.writeFileSync(f, txt); return JSON.parse(txt);
}

async function espnSport(cfg) {
  const e = cfg.espn, base = `${ESPN_SITE}${e.sport}/${e.league}`, id = e.teamId, k = cfg.key;
  const roster = rawCache(`${k}-roster`, `${base}/teams/${id}/roster`);
  const sched = rawCache(`${k}-schedule`, `${base}/teams/${id}/schedule`);
  const team = rawCache(`${k}-team`, `${base}/teams/${id}`);
  let ranks = null; try { ranks = rawCache(`${k}-rankings`, `${base}/rankings`); } catch { /* optional */ }
  const finals = (sched.events || []).filter((ev) => ev.competitions[0].status.type.completed).sort((a, b) => (a.date < b.date ? -1 : 1));
  const games = [];
  for (const ev of finals) {
    const sum = rawCache(`${k}-box-${ev.id}`, `${base}/summary?event=${ev.id}`);
    const c = ev.competitions[0]; const fl = c.competitors.find((x) => x.team.id === id), op = c.competitors.find((x) => x.team.id !== id);
    const side = (sum.boxscore.players || []).find((p) => p.team.id === id); if (!side) continue;
    const st = side.statistics[0];
    games.push({ id: ev.id, date: ev.date, opp: op.team.displayName, fl: +(fl.score.value ?? fl.score.displayValue ?? fl.score), op: +(op.score.value ?? op.score.displayValue ?? op.score), labels: st.labels || st.names,
      athletes: st.athletes.map((a) => ({ id: String(a.athlete.id), name: a.athlete.displayName, no: String(a.athlete.jersey ?? ''), didNotPlay: !!a.didNotPlay, starter: !!a.starter, stats: a.stats })) });
  }
  return { roster, sched, team, ranks, games };
}

function teamBlock(cfg, x) {
  const t = x.team.team || x.team, rec = (t.record && t.record.items && t.record.items[0]) || {};
  const out = { record: rec.summary || '', standing: t.standingSummary || '', coach: ((x.roster.coach || [])[0] && `${x.roster.coach[0].firstName} ${x.roster.coach[0].lastName}`) || '' };
  const stat = (n) => { const s = (rec.stats || []).find((y) => y.name === n); return s ? s.value : null; };
  out.ppg = stat('avgPointsFor') != null ? Math.round(stat('avgPointsFor') * 10) / 10 : null; out.oppg = stat('avgPointsAgainst') != null ? Math.round(stat('avgPointsAgainst') * 10) / 10 : null;
  const ap = x.ranks && (x.ranks.rankings || []).find((r) => /^AP Top 25$/.test(r.name || r.shortName || ''));
  const me = ap && ap.ranks.find((r) => String(r.team.id) === cfg.espn.teamId);
  out.apRank = me ? me.current : null; out.apDate = ap && ap.date ? ap.date.slice(0, 10) : '';
  return out;
}

function squareImage(srcUrl, dest) {
  const buf = curl(srcUrl, true); const tmp = dest + '.src';
  fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(tmp, buf);
  try {
    const dim = execFileSync('identify', ['-format', '%w %h', tmp + '[0]'], { encoding: 'utf8' }).split(' ').map(Number);
    const side = Math.min(dim[0], dim[1]);
    // Portraits: keep the top of the frame (faces sit high). Landscape: centre crop.
    execFileSync('convert', [tmp + '[0]', '-auto-orient', '-gravity', dim[1] > dim[0] ? 'north' : 'center', '-crop', `${side}x${side}+0+0`, '+repage', '-resize', '240x240', '-strip', '-interlace', 'Plane', '-quality', '78', dest]);
  } finally { fs.rmSync(tmp, { force: true }); }
}

function loadUf(cfg) {
  if (!cfg.ufCache || !fs.existsSync(cfg.ufCache)) return null;
  return JSON.parse(fs.readFileSync(cfg.ufCache, 'utf8'));
}

async function build(cfg, ctx) {
  const uf = loadUf(cfg);
  let espn = null, rosterRows = [], formerRows = [], diffs = [], teamInfo = {}, games = [], statsLine = null;
  if (cfg.espn) {
    espn = await espnSport(cfg);
    const athletes = []; for (const a of espn.roster.athletes || []) (a.items ? a.items : [a]).forEach((x) => athletes.push(espnAthlete(x)));
    const j = joinRoster(uf ? uf.players : [], athletes); rosterRows = j.rows; formerRows = j.former; diffs = j.diffs;
    teamInfo = teamBlock(cfg, espn); games = espn.games;
  } else if (uf) {
    rosterRows = joinRoster(uf.players, []).rows.map((r) => r); diffs = [];
  } else return { cfg, gap: `no roster source: ${cfg.ufCache} missing and ESPN has no usable ${cfg.short} roster` };
  if (cfg.espn && !rosterRows.length) return { cfg, gap: 'ESPN roster empty and no cached roster' };

  // season stats from box scores; every box-score athlete is matched to a roster row by id, then name, then number
  const unmatched = [];
  if (cfg.hasStats && games.length) {
    const agg = aggregate(games); const everyone = rosterRows.concat(formerRows); const byId = new Map(everyone.filter((r) => r.espnId).map((r) => [r.espnId, r])), byName = new Map(everyone.map((r) => [nameKey(r.name), r]));
    for (const [id, t] of agg.players) {
      const r = byId.get(id) || byName.get(nameKey(t.name));
      if (!r) { unmatched.push(`${t.name} (#${t.no}) has box-score minutes but is not on either roster`); continue; }
      if (!r.espnId) r.espnId = id;
      r.stats = perGame(t);
    }
    const bad = agg.check.filter((c) => c.scored !== c.summed);
    if (bad.length) throw new Error(`${cfg.key}: player points do not add up to the final score in game(s) ${bad.map((b) => `${b.id} (${b.summed} vs ${b.scored})`).join(', ')}`);
    statsLine = { through: games[games.length - 1].date.slice(0, 10), games: games.length, source: 'ESPN box scores, final games only' };
  }

  // headshots: official Florida Athletics portraits only, cropped square and kept in the repo
  const used = new Set();
  for (const r of rosterRows) {
    let slug = slugify(r.name) || 'player'; while (used.has(slug)) slug += '-2'; used.add(slug);
    r.slug = slug;
    if (r.imgSrc && !ctx.noImages) {
      const dest = `${OUT}/img/${cfg.key}/${slug}.jpg`;
      if (!fs.existsSync(dest) || ctx.forceImages) { try { squareImage(r.imgSrc, dest); } catch (e) { console.error(`  image skipped for ${r.name}: ${String(e.message).split('\n')[0]}`); } }
      if (fs.existsSync(dest)) r.img = `img/${cfg.key}/${slug}.jpg`;
    } else if (r.imgSrc && fs.existsSync(`${OUT}/img/${cfg.key}/${slug}.jpg`)) r.img = `img/${cfg.key}/${slug}.jpg`;
    delete r.imgSrc; delete r.uf;
    if (ctx.stories) { const s = matchStories(r.name, ctx.stories, 1); if (s.length) r.stories = s; }
  }
  const keep = new Set(rosterRows.map((r) => r.img && path.basename(r.img)).filter(Boolean)); // drop photos of players who left
  if (fs.existsSync(`${OUT}/img/${cfg.key}`)) for (const f of fs.readdirSync(`${OUT}/img/${cfg.key}`)) if (!keep.has(f)) fs.rmSync(`${OUT}/img/${cfg.key}/${f}`);
  formerRows = formerRows.filter((r) => r.stats).map((r) => { const o = { no: r.no, name: r.name, pos: r.pos, cls: r.cls, stats: r.stats }; if (ctx.stories) { const s = matchStories(r.name, ctx.stories, 1); if (s.length) o.stories = s; } return o; });
  const order = (r) => (r.no === '' ? 9999 : parseInt(r.no, 10) || 0);
  rosterRows.sort((a, b) => order(a) - order(b) || a.name.localeCompare(b.name));

  const now = new Date(); const day = now.toISOString().slice(0, 10);
  const data = {
    schema: 1, sport: cfg.key, title: cfg.title, kind: cfg.kind, season: cfg.season, asOf: day, updatedLabel: label(now), hasStats: !!(statsLine),
    team: teamInfo, stats: statsLine, posNames: cfg.posNames, category: cfg.category || '', related: cfg.related,
    sources: { roster: cfg.espn ? `FloridaGators.com roster (copied ${cfg.ufDate || 'earlier'}), checked against ESPN on ${label(now)}` : `FloridaGators.com roster (copied ${cfg.ufDate || 'earlier'})`, stats: statsLine ? 'ESPN box scores' : '', photos: 'Florida Athletics' },
    coaches: uf && uf.coaches ? uf.coaches.slice(0, 6) : [], players: rosterRows, former: formerRows,
  };
  return { cfg, data, diffs, unmatched };
}

async function main() {
  const keys = want.length ? want : Object.keys(SPORTS);
  const ctx = { noImages: flags.has('--no-images'), forceImages: flags.has('--force-images'), stories: null };
  if (!flags.has('--no-stories')) {
    try { ctx.stories = parseSitemap(flags.has('--offline') ? fs.readFileSync(`${RAW}/blog-posts-sitemap.xml`, 'utf8') : (() => { const x = curl('https://www.gatorbaitmedia.com/blog-posts-sitemap.xml'); fs.mkdirSync(RAW, { recursive: true }); fs.writeFileSync(`${RAW}/blog-posts-sitemap.xml`, x); return x; })()); }
    catch (e) { console.error('stories skipped: ' + String(e.message).split('\n')[0]); }
  }
  const report = []; fs.mkdirSync(OUT, { recursive: true });
  for (const k of keys) {
    const cfg = SPORTS[k]; if (!cfg) { console.error('unknown sport ' + k); process.exitCode = 1; continue; }
    const r = await build(cfg, ctx);
    if (r.gap) { console.log(`GAP ${k}: ${r.gap}`); report.push({ sport: k, gap: r.gap }); continue; }
    fs.writeFileSync(`${OUT}/${k}.json`, JSON.stringify(r.data, null, 1) + '\n');
    const withStats = r.data.players.filter((p) => p.stats).length, withImg = r.data.players.filter((p) => p.img).length, withStory = r.data.players.filter((p) => p.stories).length;
    console.log(`OK ${k}: ${r.data.players.length} players, ${withStats} with stats, ${withImg} photos, ${withStory} with stories; record ${r.data.team.record || 'n/a'}; as of ${r.data.asOf}`);
    r.diffs.forEach((d) => console.log('   diff: ' + d)); r.unmatched.forEach((d) => console.log('   UNMATCHED: ' + d));
    report.push({ sport: k, players: r.data.players.length, stats: withStats, photos: withImg, stories: withStory, diffs: r.diffs.length, unmatched: r.unmatched.length });
  }
  fs.writeFileSync(`${OUT}/refresh-report.json`, JSON.stringify({ ranAt: new Date().toISOString(), report }, null, 1) + '\n');
}
main().catch((e) => { console.error(e); process.exit(1); });

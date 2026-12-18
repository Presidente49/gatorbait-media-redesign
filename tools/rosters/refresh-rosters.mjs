#!/usr/bin/env node
// Builds GatorBait's own roster data: sports-live/rosters/<sport>.json plus square headshots in sports-live/rosters/img/<sport>/.
//
//   node tools/rosters/refresh-rosters.mjs [--sport football|mens-basketball|womens-basketball|all] [--offline] [--no-images] [--out DIR]
//
// Sources (primary, credited as plain text on the page, never linked):
//   1. FloridaGators.com roster pages, cached in sports-live/rosters/src/uf-<sport>.json. Refresh a cache with a Firecrawl scrape of
//      https://floridagators.com/sports/<sport>/roster, then `node tools/sport-hub/parse-roster-md.mjs <scrape.json> <key> sports-live/rosters/src/uf-<sport>.json`.
//      The site sits behind a bot wall, so plain curl cannot read it; this script warns when a cache is older than 8 days.
//   2. ESPN JSON (site.api.espn.com .../teams/57/roster), fetched here with curl (the container proxy applies). Used to cross-check
//      numbers and fill gaps; a player on the official page is never dropped because ESPN lags.
// Status chips come only from recruiting/portal.json (verified, two outlets) and recruiting/recruits.json latestMoves (announced returns).
// Internal story links come only from sports-live/rosters/src/story-links.json (curated); new candidates are written to
// sports-live/rosters/src/story-suggestions.json from the site's own blog sitemap for a person to review.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes('--' + n);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i > -1 ? args[i + 1] : d; };
const OUT = path.resolve(ROOT, opt('out', 'sports-live/rosters'));
const SRC = path.join(ROOT, 'sports-live/rosters/src');

export const SPORTS = {
  football: {
    label: 'Florida football', season: '2026 Roster', espn: 'football/college-football', groups: ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'ST'],
    group(pos) {
      const p = pos.toUpperCase();
      if (p === 'QB') return 'QB'; if (/^(RB|FB|HB)$/.test(p)) return 'RB'; if (p === 'WR') return 'WR'; if (p === 'TE') return 'TE';
      if (/^(OL|OT|OG|C)$/.test(p)) return 'OL'; if (/^(DL|DE|DT|NT|EDGE|JACK)$/.test(p)) return 'DL'; if (/^(LB|ILB|OLB|MLB)$/.test(p)) return 'LB';
      if (/^(CB|S|DB|FS|SS|NB|STAR)$/.test(p)) return 'DB'; return 'ST';
    },
  },
  'mens-basketball': {
    label: "Florida men's basketball", season: '2026-27 Roster', espn: 'basketball/mens-college-basketball', groups: ['G', 'F', 'C'],
    group(pos) { const p = pos.toUpperCase(); return p.startsWith('C') ? 'C' : p.startsWith('F') ? 'F' : 'G'; },
  },
  'womens-basketball': {
    label: "Florida women's basketball", season: '2026-27 Roster', espn: 'basketball/womens-college-basketball', groups: ['G', 'F', 'C'],
    group(pos) { const p = pos.toUpperCase(); return p.startsWith('C') ? 'C' : p.startsWith('F') ? 'F' : 'G'; },
  },
};

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.'’`]/g, '').replace(/\b(jr|sr|ii|iii|iv)\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slugOf = (s) => norm(s).replace(/ /g, '-');
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
const ET = (d) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(d).map((x) => [x.type, x.value])); return `${MONTHS[p.month - 1]} ${p.day}, ${p.year}`; };
const curl = (url) => execFileSync('curl', ['-sS', '-L', '--max-time', '40', '--retry', '2', '-A', 'GatorBaitRosterRefresh/1.0', url], { maxBuffer: 64 * 1024 * 1024 });

function loadJson(f, d) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } }

function espnPlayers(key) {
  const d = JSON.parse(curl(`https://site.api.espn.com/apis/site/v2/sports/${SPORTS[key].espn}/teams/57/roster`).toString('utf8'));
  const raw = Array.isArray(d.athletes) && d.athletes[0] && d.athletes[0].items ? d.athletes.flatMap((g) => g.items || []) : d.athletes || [];
  return raw.map((a) => ({ name: a.fullName || a.displayName, no: a.jersey || '', pos: (a.position && a.position.abbreviation) || '', ht: a.displayHeight || '', wt: a.weight ? String(Math.round(a.weight)) : '', home: (a.birthPlace && a.birthPlace.displayText) || '', cls: (a.experience && a.experience.abbreviation) || '' }));
}

function statuses() {
  const st = {};
  const portal = loadJson(path.join(ROOT, 'recruiting/portal.json'), {});
  for (const p of portal.leaving || []) {
    if (p.verified && (p.basis === 'two-outlets' || p.basis === 'own-announcement' || p.basis === 'school') && p.sport === 'football') {
      st[norm(p.name)] = { k: 'portal', label: 'Plans to enter the portal', date: p.statusDate };
    }
  }
  const rec = loadJson(path.join(ROOT, 'recruiting/recruits.json'), {});
  for (const m of ((rec.meta || {}).latestMoves) || []) {
    const x = /^Roster retention: (?:[A-Z]{1,4}) (.+?) announced (?:his|her) return for 2027/.exec(m.text || '');
    if (x && !st[norm(x[1])]) st[norm(x[1])] = { k: 'return', label: 'Returning for 2027', date: m.date };
  }
  return st;
}

function suggestStories(rows) {
  let xml = '';
  try { xml = curl('https://www.gatorbaitmedia.com/blog-posts-sitemap.xml').toString('utf8'); } catch { return {}; }
  const slugs = [...xml.matchAll(/<loc>https:\/\/www\.gatorbaitmedia\.com\/post\/([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out = {};
  for (const r of rows) {
    const n = slugOf(r.name); if (n.split('-').length < 2) continue;
    const hit = slugs.filter((s) => ('-' + s + '-').includes('-' + n + '-')).slice(0, 3);
    if (hit.length) out[r.name] = hit.map((s) => '/post/' + s);
  }
  return out;
}

function headshot(sport, row, manifest) {
  const dir = path.join(OUT, 'img', sport); fs.mkdirSync(dir, { recursive: true });
  const file = `${(row.no || 'x').toString().padStart(2, '0')}-${slugOf(row.name)}.webp`;
  const full = path.join(dir, file);
  if (manifest[file] === row.imgSrc && fs.existsSync(full)) return file;
  const tmp = path.join(dir, '.dl'); fs.writeFileSync(tmp, curl(row.imgSrc));
  // Square crop from the top (faces sit high in the official portraits), 128 px, WebP.
  execFileSync('convert', [tmp + '[0]', '-background', 'none', '-resize', '128x128^', '-gravity', 'north', '-crop', '128x128+0+0', '+repage', '-strip', '-quality', '72', '-define', 'webp:method=6', full]);
  fs.rmSync(tmp, { force: true }); manifest[file] = row.imgSrc; return file;
}

export function build(sport, o = {}) {
  const S = SPORTS[sport];
  const ufFile = path.join(SRC, `uf-${sport}.json`);
  const uf = loadJson(ufFile, null);
  if (!uf || !uf.players || !uf.players.length) throw new Error('missing FloridaGators.com cache ' + ufFile);
  const ufAge = (Date.now() - fs.statSync(ufFile).mtimeMs) / 864e5;
  if (ufAge > 8) console.warn(`WARN ${sport}: FloridaGators.com cache is ${ufAge.toFixed(0)} days old; re-scrape it`);
  const espn = o.offline ? [] : espnPlayers(sport);
  const em = new Map(espn.map((e) => [norm(e.name), e]));
  const st = statuses();
  const links = loadJson(path.join(SRC, 'story-links.json'), {});
  const manifestFile = path.join(OUT, 'img', sport, 'manifest.json');
  const manifest = loadJson(manifestFile, {});
  const notes = { espnOnly: [], ufOnly: [], numberMismatch: [] };
  const rows = uf.players.map((p) => {
    const e = em.get(norm(p.name));
    if (!e && espn.length) notes.ufOnly.push(p.name);
    if (e && e.no && p.no && String(e.no) !== String(p.no)) notes.numberMismatch.push(`${p.name}: UF ${p.no}, ESPN ${e.no}`);
    const r = { no: String(p.no || (e && e.no) || ''), name: p.name, pos: p.pos || (e && e.pos) || '', cls: p.cls || (e && e.cls) || '', ht: p.ht || (e && e.ht) || '', wt: p.wt || (e && e.wt) || '', home: p.home || (e && e.home) || '', hs: p.school || '', prev: p.prev || '' };
    r.g = S.group(r.pos);
    const s = st[norm(p.name)]; if (s) r.st = s;
    const l = links[p.name]; if (l) r.story = l;
    r.imgSrc = p.img || '';
    return r;
  });
  const names = new Set(uf.players.map((p) => norm(p.name)));
  notes.espnOnly = espn.filter((e) => !names.has(norm(e.name))).map((e) => e.name);
  if (!o.noImages) for (const r of rows) if (r.imgSrc) { try { r.img = headshot(sport, r, manifest); } catch (err) { console.warn('photo failed', r.name, String(err.message).split('\n')[0]); } }
  fs.mkdirSync(path.dirname(manifestFile), { recursive: true }); fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 1) + '\n');
  for (const r of rows) delete r.imgSrc;
  const now = new Date();
  const data = {
    sport, label: S.label, season: S.season, groups: S.groups, updated: now.toISOString(), updatedLabel: ET(now),
    credit: `Roster: ESPN / FloridaGators.com, updated ${ET(now)}`, photoCredit: 'Photo: Florida Athletics',
    count: rows.length, players: rows,
  };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${sport}.json`), JSON.stringify(data) + '\n');
  return { data, notes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  const pick = opt('sport', 'all');
  const keys = pick === 'all' ? Object.keys(SPORTS) : [pick];
  const sug = {};
  for (const k of keys) {
    const { data, notes } = build(k, { offline: flag('offline'), noImages: flag('no-images') });
    console.log(`${k}: ${data.count} players, ${data.players.filter((p) => p.img).length} headshots, ${data.players.filter((p) => p.st).length} status chips, ${data.players.filter((p) => p.story).length} story links`);
    if (notes.ufOnly.length) console.log(`  on FloridaGators.com but not ESPN (${notes.ufOnly.length}): ${notes.ufOnly.join(', ')}`);
    if (notes.espnOnly.length) console.log(`  on ESPN but not FloridaGators.com (${notes.espnOnly.length}): ${notes.espnOnly.join(', ')}`);
    if (notes.numberMismatch.length) console.log(`  number mismatch: ${notes.numberMismatch.join('; ')}`);
    if (!flag('offline')) Object.assign(sug, suggestStories(data.players));
  }
  if (!flag('offline')) { fs.writeFileSync(path.join(SRC, 'story-suggestions.json'), JSON.stringify(sug, null, 1) + '\n'); console.log(`story suggestions for review: ${Object.keys(sug).length} players (sports-live/rosters/src/story-suggestions.json)`); }
}

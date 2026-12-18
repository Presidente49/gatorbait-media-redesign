// Pure helpers for the section-module refresh (roster join, box-score season stats, story matching). No network here, so tests can run offline.

/** Lower-case ASCII name key: accents, punctuation and generational suffixes removed. "Aurora Almón" and "Aurora Almon" match. */
export function nameKey(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv)\b\.?/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
export const slugify = (s) => nameKey(s).replace(/ /g, '-');

/** ESPN "6' 5\"" or UF "6'5\"" to inches (0 when unknown). */
export function heightInches(h) {
  const m = /^(\d+)\D+(\d+)/.exec(String(h || '')); return m ? +m[1] * 12 + +m[2] : 0;
}
export const tidyHeight = (h) => { const m = /^(\d+)\D+(\d+)/.exec(String(h || '')); return m ? `${m[1]}'${m[2]}"` : ''; };

const CLASS = { FR: 'Fr.', SO: 'So.', JR: 'Jr.', SR: 'Sr.', GR: 'Gr.', RFR: 'R-Fr.', RSO: 'R-So.', RJR: 'R-Jr.', RSR: 'R-Sr.' };
export const classLabel = (abbr) => CLASS[String(abbr || '').toUpperCase()] || '';
export const CLASS_ORDER = ['Fr.', 'R-Fr.', 'So.', 'R-So.', 'Jr.', 'R-Jr.', '3rd', '4th', 'Sr.', 'R-Sr.', '5th', 'Gr.', 'Grad.'];

/**
 * Join the official roster (FloridaGators.com cache) with the ESPN roster. UF is the row source (class labels, hometown, headshot);
 * ESPN adds the athlete id and fills any player UF lacks. Rows only ESPN has are marked source "espn". Differences are returned, not hidden.
 */
export function joinRoster(uf, espn) {
  const rows = [], diffs = [], former = [];
  // When ESPN lists a current roster, a player on the older FloridaGators.com copy but missing from ESPN has left the team since: he or she goes to `former`, not the roster.
  const espnLive = (espn || []).length >= 5;
  const byKey = new Map(); const byNo = new Map();
  for (const a of espn || []) { byKey.set(nameKey(a.name), a); if (a.no !== '') byNo.set(String(a.no), a); }
  const used = new Set();
  for (const p of uf || []) {
    const k = nameKey(p.name); let e = byKey.get(k);
    if (!e && p.no !== '' && byNo.has(String(p.no)) && lastKey(byNo.get(String(p.no)).name) === lastKey(p.name)) e = byNo.get(String(p.no));
    const row = { no: String(p.no ?? ''), name: p.name, pos: p.pos || '', cls: p.cls || '', ht: tidyHeight(p.ht), wt: p.wt || '', home: p.home || '', school: p.school || '', prev: p.prev || '', uf: true, espnId: e ? e.id : '', imgSrc: p.img || '' };
    if (e) {
      used.add(e.id);
      if (e.no !== '' && row.no !== '' && e.no !== row.no) diffs.push(`${p.name}: number UF ${row.no}, ESPN ${e.no}`);
      if (e.pos && row.pos && e.pos !== row.pos && !String(row.pos).includes(e.pos)) diffs.push(`${p.name}: position UF ${row.pos}, ESPN ${e.pos}`);
      if (e.ht && row.ht && heightInches(e.ht) !== heightInches(row.ht)) diffs.push(`${p.name}: height UF ${row.ht}, ESPN ${tidyHeight(e.ht)}`);
    } else if (espnLive) { former.push(row); diffs.push(`${p.name}: on the cached FloridaGators.com roster, not on ESPN's current roster (listed as former)`); continue; }
    else diffs.push(`${p.name}: on FloridaGators.com roster, not on ESPN roster`);
    rows.push(row);
  }
  for (const e of espn || []) if (!used.has(e.id)) {
    rows.push({ no: e.no, name: e.name, pos: e.pos, cls: e.cls, ht: tidyHeight(e.ht), wt: e.wt, home: e.home, school: '', prev: '', uf: false, espnId: e.id, imgSrc: '' });
    diffs.push(`${e.name}: on ESPN roster, not on cached FloridaGators.com roster`);
  }
  return { rows, former, diffs };
}
const lastKey = (n) => { const t = nameKey(n).split(' '); return t[t.length - 1]; };

/** Normalise one ESPN roster athlete. */
export function espnAthlete(a) {
  return {
    id: String(a.id), name: a.fullName || a.displayName, no: a.jersey != null ? String(a.jersey) : '', pos: (a.position && a.position.abbreviation) || '',
    cls: classLabel(a.experience && a.experience.abbreviation), ht: a.displayHeight || '', wt: a.weight ? String(Math.round(a.weight)) : '',
    home: (a.birthPlace && (a.birthPlace.displayText || [a.birthPlace.city, a.birthPlace.state || a.birthPlace.country].filter(Boolean).join(', '))) || '',
  };
}

const made = (s) => { const m = /^(\d+)-(\d+)$/.exec(String(s || '').trim()); return m ? [+m[1], +m[2]] : [0, 0]; };
const num = (s) => { const n = parseFloat(s); return Number.isFinite(n) ? n : 0; };

/** One player's line from an ESPN summary box score (labels give the column order). Returns null for a DNP. */
export function boxLine(labels, a) {
  if (a.didNotPlay || !a.stats || !a.stats.length) return null;
  const v = {}; labels.forEach((l, i) => { v[l] = a.stats[i]; });
  const [fgm, fga] = made(v.FG), [tpm, tpa] = made(v['3PT']), [ftm, fta] = made(v.FT);
  const min = num(v.MIN);
  if (!min && !num(v.PTS) && !fga && !num(v.REB) && !num(v.AST)) return null; // listed, never played
  return { min, pts: num(v.PTS), fgm, fga, tpm, tpa, ftm, fta, reb: num(v.REB), ast: num(v.AST), to: num(v.TO), stl: num(v.STL), blk: num(v.BLK), pf: num(v.PF), start: !!a.starter };
}

/**
 * Season totals from final box scores. games: [{id, date, fl, op, labels, athletes:[{id,name,no,didNotPlay,starter,stats}]}] (Florida's side only).
 * Returns {players: Map(espnId -> totals), games, teamPts, check: [{id, scored, summed}]} so callers can prove the lines add up to the final score.
 */
export function aggregate(games) {
  const players = new Map(), check = [];
  for (const g of games) {
    let sum = 0;
    for (const a of g.athletes) {
      const l = boxLine(g.labels, a); if (!l) continue;
      let p = players.get(a.id); if (!p) { p = { id: a.id, name: a.name, no: a.no, gp: 0, gs: 0, min: 0, pts: 0, fgm: 0, fga: 0, tpm: 0, tpa: 0, ftm: 0, fta: 0, reb: 0, ast: 0, to: 0, stl: 0, blk: 0, pf: 0, hi: 0 }; players.set(a.id, p); }
      p.gp++; if (l.start) p.gs++;
      for (const k of ['min', 'pts', 'fgm', 'fga', 'tpm', 'tpa', 'ftm', 'fta', 'reb', 'ast', 'to', 'stl', 'blk', 'pf']) p[k] += l[k];
      p.hi = Math.max(p.hi, l.pts); sum += l.pts;
    }
    check.push({ id: g.id, scored: g.fl, summed: sum });
  }
  return { players, check };
}

const r1 = (n) => Math.round(n * 10) / 10;
const pct = (m, a) => (a ? Math.round((m / a) * 1000) / 10 : null);
/** Totals to the per-game line the page shows. Percentages are null with zero attempts (shown as a dash). */
export function perGame(t) {
  const g = t.gp || 1;
  return { gp: t.gp, gs: t.gs, mpg: r1(t.min / g), ppg: r1(t.pts / g), rpg: r1(t.reb / g), apg: r1(t.ast / g), spg: r1(t.stl / g), bpg: r1(t.blk / g), topg: r1(t.to / g),
    fgp: pct(t.fgm, t.fga), tpp: pct(t.tpm, t.tpa), ftp: pct(t.ftm, t.fta), fg: `${t.fgm}-${t.fga}`, tp: `${t.tpm}-${t.tpa}`, ft: `${t.ftm}-${t.fta}`, pts: t.pts, reb: t.reb, ast: t.ast, hi: t.hi };
}

/** Story index from a Wix blog sitemap: [{slug, lastmod}] newest first. Slugs only; titles are never invented. */
export function parseSitemap(xml) {
  const out = []; const re = /<url>\s*<loc>https:\/\/www\.gatorbaitmedia\.com\/post\/([a-z0-9-]+)<\/loc>\s*<lastmod>([^<]*)<\/lastmod>/g; let m;
  while ((m = re.exec(xml))) out.push({ slug: m[1], lastmod: m[2] });
  return out.sort((a, b) => (a.lastmod < b.lastmod ? 1 : -1));
}
const MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
// Link text is the story's date, never a title rebuilt from a slug (titles are not in the sitemap, and rebuilt ones read wrong).
const humanize = (lastmod) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(lastmod || ''); return m ? `${MON[+m[2] - 1]} ${+m[3]}, ${m[1]}` : ''; };
/** Up to `max` of our own stories whose slug contains the player's full name as adjacent words. Internal paths only. */
export function matchStories(name, index, max = 1) {
  const parts = nameKey(name).split(' ').filter(Boolean); if (parts.length < 2) return [];
  const needle = '-' + parts.join('-') + '-', bare = parts.join('-');
  return index.filter((s) => (`-${s.slug}-`).includes(needle) || s.slug === bare).slice(0, max).map((s) => ({ href: '/post/' + s.slug, text: humanize(s.lastmod) }));
}

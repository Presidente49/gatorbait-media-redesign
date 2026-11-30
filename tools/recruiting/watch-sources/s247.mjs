// 247Sports pages for Florida, read as HTML. 247Sports often answers scripts with a JavaScript "Client Challenge"; the
// HTTP client reports that as blocked and stops asking 247Sports for the rest of the run. Nothing here solves it.
//  - Commits page and 247Sports' own team rankings: parsed from markup read on Nov. 29, 2026 (fixtures
//    247-commits-2027.html and 247-teamrankings-2027.html). The Composite rankings page is assumed to share the
//    rankings template; it answered with a bot check that day.
//  - Targets and transfer-portal pages answered with a bot check on Nov. 29, so their parsers are tolerant and
//    conservative: a layout that is not recognized is reported as "layout unrecognized" and yields no rows and no
//    events, never a guess.
// Kept per player: football facts only (name, position, school, city, state, size, stars, rating, ranks, status, date).
// Photos are never read (the page carries them; the parser skips every <img>).
import { stripTags, usDateToIso, intOrNull, numOrNull } from './text.mjs';

export const SLUG = 'florida';
const BASE = 'https://247sports.com';
export const commitsUrl = (year) => `${BASE}/college/${SLUG}/season/${year}-football/commits/`;
export const targetsUrl = (year) => `${BASE}/college/${SLUG}/season/${year}-football/targets/`;
export const portalUrl = (year) => `${BASE}/college/${SLUG}/season/${year}-football/transferportal/`;
export const compositeRankUrl = (year) => `${BASE}/season/${year}-football/compositeteamrankings/`;
export const teamRankUrl = (year) => `${BASE}/season/${year}-football/teamrankings/`;

const abs = (href) => (String(href || '').startsWith('//') ? 'https:' + href : String(href || ''));
const playerId = (href) => (/\/player\/[^/]*?-(\d+)\/?/i.exec(String(href || '')) || [])[1] || null;
const items = (html, cls) => {
  const re = new RegExp(`<li class="${cls}(?:\\s[^"]*)?">`, 'g');
  const starts = [...String(html).matchAll(re)].map((m) => ({ at: m.index, header: /list-header/.test(m[0]) }));
  return starts.map((s, i) => ({ header: s.header, html: String(html).slice(s.at, i + 1 < starts.length ? starts[i + 1].at : undefined) }));
};

// Status line, e.g. "Commit 4/8/2026", "Signed 12/3/2026", "Enroll 1/12/2027".
export function statusFrom(text) {
  const t = stripTags(text);
  const date = usDateToIso(t);
  if (/\bsign/i.test(t)) return { status: 'Signed', statusDate: date };
  if (/\benrol/i.test(t)) return { status: 'Enrolled', statusDate: date };
  if (/\bcommit/i.test(t)) return { status: 'Committed', statusDate: date };
  return { status: t || null, statusDate: date };
}

function playerRow(h) {
  const link = /<a class="ri-page__name-link" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/.exec(h);
  if (!link) return null;
  const meta = stripTags((/<span class="meta">([\s\S]*?)<\/span>/.exec(h) || [])[1]);
  const ms = /^(.*?)\s*\(([^,()]+),\s*([A-Z]{2})\)\s*$/.exec(meta);
  const metrics = stripTags((/<div class="metrics">([\s\S]*?)<\/div>/.exec(h) || [])[1]);
  const hw = /^(\d-\d{1,2}(?:\.5)?)\s*\/\s*(\d{2,3})/.exec(metrics);
  const st = statusFrom((/<div class="status">([\s\S]*?)<\/div>/.exec(h) || [])[1]);
  return {
    id: playerId(link[1]),
    name: stripTags(link[2]) || null,
    position: stripTags((/<div class="position">([\s\S]*?)<\/div>/.exec(h) || [])[1]) || null,
    highSchool: ms ? ms[1] : (meta || null),
    city: ms ? ms[2].trim() : null,
    state: ms ? ms[3] : null,
    height: hw ? hw[1] : null,
    weight: hw ? +hw[2] : null,
    stars: (h.match(/icon-starsolid yellow/g) || []).length || null,
    rating: numOrNull((/<span class="score">([\s\S]*?)<\/span>/.exec(h) || [])[1]),
    nationalRank: intOrNull((/class="natrank"[^>]*>([^<]*)</.exec(h) || [])[1]),
    positionRank: intOrNull((/class="posrank"[^>]*>([^<]*)</.exec(h) || [])[1]),
    stateRank: intOrNull((/class="sttrank"[^>]*>([^<]*)</.exec(h) || [])[1]),
    ...st,
    url: abs(link[1]).replace(/^http:/, 'https:'),
  };
}

// Commits page. Returns { rows, count, label } or { error }.
export function parseCommits(html) {
  const text = String(html || '');
  if (!/class="ri-page__list"/.test(text)) return { error: 'layout unrecognized (no ri-page__list on the page)' };
  const list = items(text, 'ri-page__list-item');
  const header = list.find((x) => x.header);
  const label = header ? stripTags((/<b class="name">([\s\S]*?)<\/b>/.exec(header.html) || [])[1]) : null;
  const headCount = intOrNull((/\((\d+)\)/.exec(label || '') || [])[1]);
  const rows = list.filter((x) => !x.header).map((x) => playerRow(x.html)).filter((r) => r && r.name);
  const heading = intOrNull((/<h1 class="ri-page__heading">[\s\S]*?<span>\((\d+)\)<\/span>/.exec(text) || [])[1]);
  if (!rows.length && (heading || headCount)) return { error: 'commits page loaded but no player rows were recognized' };
  return { rows, count: heading ?? headCount ?? rows.length, label };
}

// Targets page: same row markup as commits, with the player's current status (for flip detection). Best effort.
export function parseTargets(html) {
  const text = String(html || '');
  if (!/class="ri-page__list"/.test(text)) return { error: 'layout unrecognized (no ri-page__list on the page)' };
  const rows = items(text, 'ri-page__list-item').filter((x) => !x.header).map((x) => {
    const r = playerRow(x.html);
    if (!r) return null;
    // A committed target shows the school he is committed to as a logo; keep only the school's name.
    const alts = [...x.html.matchAll(/<img[^>]*\balt="([^"]+)"/g)].map((m) => stripTags(m[1])).filter((a) => a && a !== r.name);
    return { ...r, committedTo: /commit|sign|enrol/i.test(r.status || '') ? (alts.find((a) => !/^florida$/i.test(a)) || null) : null };
  }).filter((r) => r && r.name);
  return { rows };
}

// Team rankings (Composite or 247Sports' own), markup read on Nov. 29, 2026 (fixture 247-teamrankings-2027.html):
// rank in div.primary, points in a.number. Florida's rank, points and commit count, or { error } when not recognized.
export function parseTeamRankings(html, year) {
  const text = String(html || '');
  const parts = text.split(/<li class="rankings-page__list-item[^"]*">/).slice(1);
  const teams = parts.map((p) => {
    const link = new RegExp(`href="[^"]*/college/([a-z0-9-]+)/season/${year}-football/[^"]*"`, 'i').exec(p);
    const rank = intOrNull((/<div class="primary">\s*([^<]+?)\s*<\/div>/.exec(p) || [])[1]);
    const points = numOrNull((/class="number"[^>]*>\s*([\d.]+)\s*</.exec(p) || [])[1]);
    const commits = intOrNull((/>\s*(\d+)\s+Commits?\s*</.exec(p) || [])[1]);
    return link && rank ? { slug: link[1].toLowerCase(), rank, points, commits } : null;
  }).filter(Boolean);
  if (teams.length < 20) return { error: `layout unrecognized (${teams.length} ranked teams found)` };
  const fl = teams.find((t) => t.slug === SLUG);
  if (!fl) return { error: 'Florida not found on the rankings page' };
  return { rank: fl.rank, points: fl.points, commits: fl.commits, teams: teams.length };
}

// Team transfer-portal page: players leaving Florida (outgoing) and transfers committed to Florida (incoming).
// Rows are grouped by the nearest heading that names the direction; a row with no direction is dropped.
export function parsePortal(html) {
  const text = String(html || '');
  const heads = [...text.matchAll(/<(h[1-6]|div|span|b)[^>]*>\s*([^<]{0,60}?\b(Incoming|Outgoing|Transfers In|Transfers Out|Additions|Departures|Arrivals)\b[^<]{0,40})<\/\1>/gi)]
    .map((m) => ({ at: m.index, dir: /incoming|transfers in|additions|arrivals/i.test(m[3]) ? 'incoming' : 'outgoing' }));
  const rows = [...text.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => {
    const h = m[1];
    const link = /<a[^>]+href="([^"]*\/player\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/i.exec(h);
    if (!link) return null;
    const dirHead = heads.filter((x) => x.at < m.index).pop();
    if (!dirHead) return null;
    const name = stripTags(link[2]);
    const status = (/\b(Entered|Committed|Enrolled|Signed|Withdrawn|Transferred)\b/i.exec(stripTags(h)) || [])[1] || null;
    const schools = [...h.matchAll(/<img[^>]*\balt="([^"]+)"/g)].map((x) => stripTags(x[1])).filter((a) => a && a !== name && !/^florida$/i.test(a));
    const pos = (/<[^>]*class="[^"]*position[^"]*"[^>]*>\s*([A-Z]{1,4})\s*</.exec(h) || [])[1] || null;
    return name ? { id: playerId(link[1]), name, position: pos, direction: dirHead.dir, status: status && status[0].toUpperCase() + status.slice(1).toLowerCase(), otherSchool: schools[0] || null, url: abs(link[1]) } : null;
  }).filter(Boolean);
  if (!rows.length) return { error: 'layout unrecognized (no portal rows with a direction)' };
  return { outgoing: rows.filter((r) => r.direction === 'outgoing'), incoming: rows.filter((r) => r.direction === 'incoming') };
}

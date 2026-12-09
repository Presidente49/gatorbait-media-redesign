// ESPN recruiting for Florida (ESPN team id 57). Two reads per class, cheapest first:
//  1. sports.core.api.espn.com: the list of Florida's commits for a class (one request, about 3 KB) plus each recruit's
//     record (about 5 KB each; status Verbal or Signed, ranks, size). This JSON API answers from GitHub Actions runners.
//  2. www.espn.com's school class page (one request, about 140 KB): the same players with commit dates. It answers curl
//     and browsers but often returns HTTP 202 to scripts, so it only adds dates; when the API fails it stands in for it.
// The full recruiting database (about 2,900 athletes, 3.9 MB per 1,000) is never paged.
// Only football facts are kept: no photos, street addresses, ZIP codes, visit dates or hometown details beyond city and state.
import { stripTags, usDateToIso, inchesToHeight, normHeight, intOrNull, numOrNull } from './text.mjs';

export const ESPN_TEAM_ID = 57;
const CORE = 'https://sports.core.api.espn.com/v2/sports/football/leagues/college-football';
export const coreClassUrl = (year) => `${CORE}/seasons/${year}/teams/${ESPN_TEAM_ID}/recruits?limit=200`;
export const coreRecruitUrl = (id) => `${CORE}/recruits/${id}`;
export const coreTeamUrl = (id) => `${CORE}/teams/${id}`;
export const classPageUrl = (year) => `https://www.espn.com/college-sports/football/recruiting/school/_/id/${ESPN_TEAM_ID}/class/${year}`;
export const playerUrl = (id) => `https://www.espn.com/college-sports/football/recruiting/player/_/id/${id}`;

// Recruit ids from the team's class list.
export function parseCoreClass(json) {
  if (!json || !Array.isArray(json.items)) return { error: 'no items list in the response' };
  const ids = json.items.map((i) => (/\/recruits\/(\d+)/.exec(i && i.$ref || '') || [])[1]).filter(Boolean);
  return { ids: [...new Set(ids)], count: Number.isInteger(json.count) ? json.count : ids.length };
}

// ESPN status words -> the desk's words. "Verbal" is a commitment, not a signing.
export function espnStatus(desc) {
  const d = String(desc || '');
  if (/sign/i.test(d)) return 'Signed';
  if (/enroll/i.test(d)) return 'Enrolled';
  if (/verbal|commit/i.test(d)) return 'Committed';
  if (/undecided/i.test(d)) return 'Undecided';
  return d || null;
}

const teamIdOf = (ref) => (/\/teams\/(\d+)/.exec(String(ref || '')) || [])[1] || null;

// One recruit record. Returns the football facts plus where he stands: the team ESPN shows him committed or signed to.
export function parseCoreRecruit(json) {
  if (!json || !json.athlete || !json.athlete.id) return { error: 'no athlete in the response' };
  const a = json.athlete;
  const attr = (n) => { const x = (json.attributes || []).find((y) => y && y.name === n); return x && x.value > 0 ? Math.round(x.value) : null; };
  const pledged = (json.schools || []).filter((s) => s && s.status && s.status.id > 0)
    .map((s) => ({ teamId: teamIdOf(s.team && s.team.$ref), status: espnStatus(s.status.description) }));
  const florida = pledged.find((p) => p.teamId === String(ESPN_TEAM_ID));
  const elsewhere = pledged.find((p) => p.teamId !== String(ESPN_TEAM_ID));
  return {
    id: String(a.id),
    name: a.fullName || a.displayName || null,
    position: (a.position && a.position.abbreviation) || null,
    highSchool: ((a.highSchool && (a.highSchool.properName || a.highSchool.name)) || '').replace(/\s+High School$/, '') || null,
    city: (a.hometown && a.hometown.city) || null,
    state: (a.hometown && a.hometown.stateAbbreviation) || null,
    height: inchesToHeight(a.height),
    weight: typeof a.weight === 'number' ? Math.round(a.weight) : null,
    rating: typeof json.grade === 'number' && json.grade > 0 ? json.grade : null,
    nationalRank: attr('rank'),
    positionRank: attr('positionRank'),
    stateRank: attr('stateRank'),
    status: espnStatus(json.status && json.status.description),
    classYear: Number.isInteger(json.recruitingClass) ? json.recruitingClass : null,
    floridaStatus: florida ? florida.status : null,
    elsewhereTeamId: elsewhere ? elsewhere.teamId : null,
    elsewhereStatus: elsewhere ? elsewhere.status : null,
    url: playerUrl(a.id),
  };
}

export function parseCoreTeam(json) {
  return json && (json.displayName || json.location) ? { id: String(json.id), name: json.location || json.displayName } : null;
}

// www.espn.com school class page: a legacy table, one <tr class="oddrow player-xxxx-ID"> per commit.
export function parseClassPage(html) {
  const text = String(html || '');
  const rows = [...text.matchAll(/<tr class="(?:odd|even)row player-\d+-(\d+)">([\s\S]*?)<\/tr>/g)];
  const summary = /Player Commits[\s\S]*?<tbody><tr><td>(\d+)<\/td>/.exec(text);
  if (!rows.length) {
    if (summary && summary[1] === '0') return { rows: [], count: 0 };
    return { error: /Player Commits/.test(text) ? 'class page loaded but no player rows were recognized' : 'not an ESPN class page (layout unrecognized)' };
  }
  const out = rows.map(([, id, r]) => {
    const cells = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
    const name = stripTags((/<strong>([\s\S]*?)<\/strong>/.exec(r) || [])[1]);
    const pos = stripTags(cells[1] || '');
    const pm = /^#(\d+)\s+(.+)$/.exec(pos);
    const loc = String(cells[2] || '').split(/<br\s*\/?>/i).map(stripTags);
    const cityState = /^(.*),\s*([A-Z]{2})$/.exec(loc[0] || '');
    const status = /<div class="school-status">([\s\S]*?)<\/div>/.exec(r);
    const statusText = status ? stripTags(status[1].replace(/<span class="school-name">[\s\S]*?<\/span>/, '')) : '';
    const school = status ? stripTags((/<span class="school-name">([\s\S]*?)<\/span>/.exec(status[1]) || [])[1]).replace(/\s*\|\s*$/, '') : '';
    const rank = /SMR: rank is (\d+)/.exec(r);
    const stars = /class="star ([a-z]+)-star"/.exec(r);
    return {
      id: String(id),
      name: name || null,
      position: pm ? pm[2] : (pos || null),
      positionRank: pm ? intOrNull(pm[1]) : null,
      city: cityState ? cityState[1] : null,
      state: cityState ? cityState[2] : null,
      highSchool: loc[1] ? loc[1].replace(/\s+High School$/, '') : null,
      height: normHeight(stripTags(cells[3] || '')),
      weight: intOrNull(stripTags(cells[4] || '')),
      stars: stars ? ({ two: 2, three: 3, four: 4, five: 5 }[stars[1]] || null) : null,
      rating: numOrNull(stripTags(cells[6] || '')),
      nationalRank: rank ? intOrNull(rank[1]) : null,
      school: school || null,
      status: espnStatus(statusText.split('|')[0]),
      statusDate: usDateToIso(statusText),
      url: playerUrl(id),
    };
  }).filter((p) => p.name);
  return { rows: out, count: summary ? +summary[1] : out.length };
}

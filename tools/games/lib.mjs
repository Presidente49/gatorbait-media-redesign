// Normalizes one ESPN summary (site.api.espn.com .../summary?event=<id>) into the compact per-game JSON the game page reads.
// Pure functions only (no network, no files) so tests can run them on fixtures. Primary source only: nothing here is typed in by hand.
const clean = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const num = (v) => { const n = Number(String(v).replace(/[^0-9.\-]/g, '')); return Number.isFinite(n) ? n : NaN; };
export const FLORIDA = '57';

export const SPORTS = {
  football: { path: 'football/college-football', title: 'Football', unit: 'quarter' },
  'mens-basketball': { path: 'basketball/mens-college-basketball', title: 'Men\u2019s basketball', unit: 'half' },
  'womens-basketball': { path: 'basketball/womens-college-basketball', title: 'Women\u2019s basketball', unit: 'quarter' },
};

const FB_TEAM = [['firstDowns', '1st downs'], ['thirdDownEff', '3rd down'], ['fourthDownEff', '4th down'], ['totalYards', 'Total yards'], ['netPassingYards', 'Passing yards'],
  ['completionAttempts', 'Comp-att'], ['yardsPerPass', 'Yards per pass'], ['rushingYards', 'Rushing yards'], ['rushingAttempts', 'Rushing attempts'], ['yardsPerRushAttempt', 'Yards per rush'],
  ['totalPenaltiesYards', 'Penalties-yards'], ['turnovers', 'Turnovers'], ['possessionTime', 'Time of possession']];
const BB_TEAM = [['fieldGoalsMade-fieldGoalsAttempted', 'Field goals'], ['fieldGoalPct', 'FG%', '%'], ['threePointFieldGoalsMade-threePointFieldGoalsAttempted', '3-pointers'], ['threePointFieldGoalPct', '3PT%', '%'],
  ['freeThrowsMade-freeThrowsAttempted', 'Free throws'], ['freeThrowPct', 'FT%', '%'], ['totalRebounds', 'Rebounds'], ['offensiveRebounds', 'Offensive rebounds'], ['assists', 'Assists'], ['steals', 'Steals'],
  ['blocks', 'Blocks'], ['totalTurnovers', 'Turnovers'], ['turnoverPoints', 'Points off turnovers'], ['fastBreakPoints', 'Fast-break points'], ['pointsInPaint', 'Points in the paint'], ['fouls', 'Fouls'],
  ['largestLead', 'Largest lead'], ['leadChanges', 'Lead changes']];
// football player groups kept, in page order: [espn name, our title]
export const FB_GROUPS = [['passing', 'Passing'], ['rushing', 'Rushing'], ['receiving', 'Receiving'], ['defensive', 'Defense'], ['interceptions', 'Interceptions'], ['kicking', 'Kicking'], ['punting', 'Punting'], ['kickReturns', 'Kick returns'], ['puntReturns', 'Punt returns']];

function periodLabels(sport, n) {
  const base = sport === 'mens-basketball' ? 2 : 4; const out = [];
  for (let i = 0; i < n; i++) out.push(i < base ? (base === 2 ? ['1st half', '2nd half'][i] : 'Q' + (i + 1)) : (i - base === 0 ? 'OT' : (i - base + 1) + 'OT'));
  return out;
}
const lines = (c) => (c.linescores || []).map((x) => clean(x.displayValue));
const rec = (c) => { const r = (c.record || []).find((x) => x.type === 'total'); return r ? clean(r.displayValue || r.summary) : ''; };
const rank = (c) => (c.rank && c.rank <= 25 ? c.rank : (c.curatedRank && c.curatedRank.current && c.curatedRank.current <= 25 ? c.curatedRank.current : 0));

function teamStats(sport, teams, flId) {
  const map = sport === 'football' ? FB_TEAM : BB_TEAM;
  const by = (t) => { const o = {}; for (const s of (t.statistics || [])) o[s.name] = s; return o; };
  const f = by(teams.find((t) => String(t.team.id) === flId) || { statistics: [] }), p = by(teams.find((t) => String(t.team.id) !== flId) || { statistics: [] });
  const out = [];
  for (const [k, label, suf] of map) { if (!f[k] || !p[k]) continue; out.push([label, clean(f[k].displayValue) + (suf || ''), clean(p[k].displayValue) + (suf || '')]); }
  return out;
}

function footballGroups(playersBlock) {
  const out = []; const by = (t) => { const o = {}; for (const s of (t.statistics || [])) o[s.name] = s; return o; };
  const f = by(playersBlock.fl), p = by(playersBlock.op);
  for (const [k, title] of FB_GROUPS) {
    const a = f[k], b = p[k]; if (!a && !b) continue; const ref = a || b;
    const rows = (s) => (s ? s.athletes.map((x) => [clean(x.athlete.displayName), clean(x.athlete.jersey || ''), ...x.stats.map(clean)]) : []);
    out.push({ k, t: title, l: ref.labels.map(clean), fl: rows(a), op: rows(b), ft: a ? a.totals.map(clean) : [], ot: b ? b.totals.map(clean) : [] });
  }
  return out;
}
function basketballBox(playersBlock) {
  const one = (t) => {
    const s = (t.statistics || [])[0]; if (!s) return { rows: [], tot: [] };
    return { rows: s.athletes.map((x) => { const dnp = x.didNotPlay || !(x.stats && x.stats.length); return [clean(x.athlete.displayName), clean(x.athlete.jersey || ''), clean((x.athlete.position && x.athlete.position.abbreviation) || ''), x.starter ? 1 : 0, dnp ? [] : x.stats.map(clean)]; }), tot: (s.totals || []).map(clean), labels: (s.labels || []).map(clean) };
  };
  const a = one(playersBlock.fl), b = one(playersBlock.op); return { l: a.labels || b.labels || [], fl: a.rows, op: b.rows, ft: a.tot, ot: b.tot };
}

export function normalizeGame(sum, sport, sched, asOf) {
  const hdr = sum.header, comp = hdr.competitions[0]; const st = comp.status.type; const state = /FINAL/.test(st.name) ? 'post' : (st.state === 'in' ? 'in' : 'pre');
  const fc = comp.competitors.find((c) => String(c.id) === FLORIDA), oc = comp.competitors.find((c) => String(c.id) !== FLORIDA);
  if (!fc || !oc) throw new Error('Florida is not in game ' + hdr.id);
  const g = { v: 1, id: String(hdr.id), sp: sport, st: state, d: new Date(comp.date).toISOString().replace(/\.000Z$/, 'Z'), asOf, src: 'ESPN' };
  g.loc = sched && sched.loc ? sched.loc : (comp.neutralSite ? 'N' : fc.homeAway === 'home' ? 'H' : 'A');
  const team = (c) => ({ nm: clean(c.team.location || c.team.shortDisplayName), full: clean(c.team.displayName), ab: clean(c.team.abbreviation), rk: rank(c) || undefined, rec: rec(c), ls: lines(c), s: c.score != null && c.score !== '' ? num(c.score) : undefined });
  g.fl = team(fc); g.op = team(oc); g.fl.nm = 'Florida'; g.fl.full = 'Florida Gators';
  g.pl = periodLabels(sport, Math.max(g.fl.ls.length, g.op.ls.length));
  const site = sched && sched.site ? sched.site : clean([sum.gameInfo && sum.gameInfo.venue && sum.gameInfo.venue.fullName].filter(Boolean).join(''));
  if (site) g.site = site;
  const att = sum.gameInfo && sum.gameInfo.attendance; if (att && att > 0) g.att = att;
  const tv = ((comp.broadcasts || []).map((b) => clean(b.media && b.media.shortName)).filter(Boolean)); const tvs = [...new Set(tv)].join(', ') || (sched && sched.tv) || ''; if (tvs) g.tv = tvs;
  if (sched && sched.note) g.note = sched.note; if (sched && sched.conf) g.conf = 1; if (sched && sched.recap) g.recap = sched.recap;
  g.tag = clean(st.detail) && state === 'post' && /OT/i.test(st.detail) ? clean(st.detail).replace(/^Final\/?/i, '') : '';
  if (!g.tag) delete g.tag;
  if (state === 'pre') { g.ko = clean(st.detail); return g; }
  g.fl.w = fc.winner ? 1 : 0; g.op.w = oc.winner ? 1 : 0;
  g.ts = teamStats(sport, sum.boxscore.teams, FLORIDA);
  const pb = { fl: (sum.boxscore.players || []).find((p) => String(p.team.id) === FLORIDA) || { statistics: [] }, op: (sum.boxscore.players || []).find((p) => String(p.team.id) !== FLORIDA) || { statistics: [] } };
  if (sport === 'football') {
    g.grp = footballGroups(pb);
    g.sc = (sum.scoringPlays || []).map((p) => { const flHome = fc.homeAway === 'home'; return { p: p.period.number, c: clean(p.clock && p.clock.displayValue), t: clean(p.team.abbreviation), ty: clean(p.scoringType && p.scoringType.abbreviation || p.type && p.type.abbreviation), x: clean(p.text), f: flHome ? p.homeScore : p.awayScore, o: flHome ? p.awayScore : p.homeScore }; });
  } else g.box = basketballBox(pb);
  return g;
}

// Self-consistency checks against the schedule feed and the box score itself. A non-empty list means do not publish this file.
export function checkGame(g, sched) {
  const bad = []; if (g.st === 'pre') return bad;
  if (g.fl.s == null || g.op.s == null) bad.push('missing final score');
  const sum = (a) => a.reduce((t, x) => t + num(x), 0);
  if (g.fl.ls.length && sum(g.fl.ls) !== g.fl.s) bad.push(`Florida line score ${g.fl.ls.join('/')} != ${g.fl.s}`);
  if (g.op.ls.length && sum(g.op.ls) !== g.op.s) bad.push(`opponent line score ${g.op.ls.join('/')} != ${g.op.s}`);
  if (sched && sched.st === 'post' && (sched.fs !== g.fl.s || sched.os !== g.op.s)) bad.push(`schedule feed says ${sched.fs}-${sched.os}, box says ${g.fl.s}-${g.op.s}`);
  if (g.fl.w === g.op.w) bad.push('winner flag not set exactly once (ties are not played)');
  if (g.sp === 'football') {
    const gr = (k) => (g.grp || []).find((x) => x.k === k);
    for (const side of ['fl', 'op']) {
      const r = gr('rushing'); if (r) { const yds = r[side].reduce((t, row) => t + num(row[3]), 0), tot = num(r[side === 'fl' ? 'ft' : 'ot'][1]); if (yds !== tot) bad.push(`${side} rushing yards ${yds} != total ${tot}`); }
      const p = gr('passing'); if (p) { const yds = p[side].reduce((t, row) => t + num(row[3]), 0), tot = num(p[side === 'fl' ? 'ft' : 'ot'][1]); if (yds !== tot) bad.push(`${side} passing yards ${yds} != total ${tot}`); }
    }
    const last = (g.sc || [])[(g.sc || []).length - 1]; if (g.sc && g.sc.length && (last.f !== g.fl.s || last.o !== g.op.s)) bad.push(`scoring summary ends ${last.f}-${last.o}, final is ${g.fl.s}-${g.op.s}`);
  } else if (g.box) {
    for (const side of ['fl', 'op']) {
      const rows = g.box[side]; const idx = g.box.l.indexOf('PTS'); const pts = rows.reduce((t, r) => t + (r[4].length ? num(r[4][idx]) : 0), 0);
      if (pts !== g[side].s) bad.push(`${side} player points ${pts} != ${g[side].s}`);
    }
  }
  return bad;
}

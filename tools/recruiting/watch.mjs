#!/usr/bin/env node
// Recruiting Watch: a frequent, read-only sweep of public Florida recruiting and transfer-portal sources that flags changes
// for the Recruiting Desk. Brenden, Nov. 29, 2026: recruiting "is really where the margin line lies for profit."
//
// Each run reads ESPN (Florida's 2027 and 2028 commits), 247Sports (commits, class rank, targets, transfer portal),
// ESPN team news JSON (football, men's and women's basketball), FloridaGators.com RSS when it loads, Google News RSS
// (tips only) and, in a Claude cloud session with the X key, X recent search (leads only). It builds a snapshot, diffs it
// against the previous snapshot and recruiting/recruits.json, and writes to --dir (default recruiting/watch):
//   latest.json    snapshot, per-source status and timestamps
//   events.ndjson  append-only change log, deduped
//   NEW.md         what the desk reads first: the last 24 hours, newest first, with sources
//   portal.json    the transfer-portal section on its own, for the portal tracker
//   x-state.json   X since_id per query and the monthly spend ledger (only after X actually ran)
// The workflow publishes these to the bot-only branch data/recruiting-watch with watch-branch.mjs, never to main.
//
// A watch event is a lead, not a publishable fact, until the desk's sourcing rule is met (RULES). Gator Country is never
// fetched, stored or linked. Recruits are often minors: only football facts are kept, never photos or personal details.
// Files are rewritten only when something material changed, or every HEARTBEAT_HOURS to show the watch is alive.
//
// Usage (repo root): node tools/recruiting/watch.mjs [--dir recruiting/watch] [--desk recruiting/recruits.json] [--no-x] [--write]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createClient, pool } from './watch-sources/http.mjs';
import * as espn from './watch-sources/espn.mjs';
import * as s247 from './watch-sources/s247.mjs';
import * as news from './watch-sources/news.mjs';
import * as xsrc from './watch-sources/x.mjs';
import { normName, normTitle, normUrl, apTime, apDate, apDateIso } from './watch-sources/text.mjs';

export const RULES = 'skills/gatorbait-writer/references/RECRUITING-DESK.md';
export const CLASSES = [2027, 2028];
export const RANK_CLASSES = [2027];
export const TARGET_CLASSES = [2027];
export const HEARTBEAT_HOURS = 3;
export const NEW_WINDOW_HOURS = 24;
export const HEADLINE_KEEP_HOURS = 48;
export const HEADLINE_EVENT_HOURS = 24;
export const PORTAL_KEEP_DAYS = 30;
export const FILES = { latest: 'latest.json', events: 'events.ndjson', md: 'NEW.md', portal: 'portal.json', x: 'x-state.json' };
const COMMITTED = new Set(['Committed', 'Signed', 'Enrolled']);
export const RECRUIT_TYPES = ['new_commit', 'flip_in', 'decommit', 'flip_out', 'signed', 'rank_change'];
export const PORTAL_TYPES = ['portal_entry_out', 'portal_commit_in', 'portal_target'];
const CONF_WORDS = { player_or_school: 'player or school', two_outlets: 'two outlets', single_outlet: 'one outlet', tip: 'tip' };
const SPORT_WORDS = { football: 'football', 'mens-basketball': "men's basketball", 'womens-basketball': "women's basketball" };
// Snapshot fields that may be stored for a player. Anything else (photos, addresses, social accounts) is dropped.
export const PLAYER_FIELDS = ['key', 'id', 'name', 'position', 'highSchool', 'city', 'state', 'height', 'weight', 'stars', 'rating', 'nationalRank', 'positionRank', 'stateRank', 'status', 'statusDate', 'url'];
const pick = (o) => Object.fromEntries(PLAYER_FIELDS.filter((k) => o[k] != null && o[k] !== '').map((k) => [k, o[k]]));
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex');
const hoursAgo = (iso, now) => (now.getTime() - Date.parse(iso || 0)) / 3600000;

// ---------- recruiting/recruits.json, the desk's canonical data ----------
export function deskIndex(desk) {
  const rows = (desk && desk.recruits) || [];
  const meta = (desk && desk.meta) || {};
  const byEspn = new Map(), byKey = new Map();
  for (const r of rows) {
    byKey.set(`${normName(r.name)}|${r.classYear}`, r);
    for (const u of [...(r.sources || []), ...(r.ratings || []).map((x) => x && x.url)]) {
      const m = /espn\.com\/college-sports\/football\/recruiting\/player\/_\/id\/(\d+)/.exec(u || '');
      if (m) byEspn.set(m[1], r);
    }
  }
  return {
    rows, byEspn, byKey,
    excluded: new Set((meta.excluded || []).map((e) => normName(e.name))),
    classRanks: meta.classRanks || [],
    asOf: meta.asOf || null,
    counts: meta.counts || {},
    statusOf(p, year, service) { const r = (service === 'ESPN' && p.id && byEspn.get(p.id)) || byKey.get(`${p.key}|${year}`); return r ? r.status : null; },
    rowOf(p, year, service) { return (service === 'ESPN' && p.id && byEspn.get(p.id)) || byKey.get(`${p.key}|${year}`) || null; },
  };
}

// ---------- small status helpers ----------
function srcStatus(prevSources, id, label, url, res, extra = {}, nowIso) {
  const prev = (prevSources && prevSources[id]) || {};
  const ok = Boolean(res && res.ok && !extra.error);
  return {
    label, url, ok,
    status: res ? res.status : 0,
    reason: ok ? null : (extra.error || (res && res.reason) || 'not read'),
    ms: res ? res.ms : 0,
    items: ok ? (extra.items ?? null) : null,
    note: extra.note || null,
    checkedAt: nowIso,
    lastOkAt: ok ? nowIso : (prev.lastOkAt || null),
  };
}
// A service that failed this run keeps its last good data, marked stale. One that never loaded stays empty.
const carry = (prevSvc, extra) => (prevSvc && prevSvc.baseline
  ? { ...prevSvc, ok: false, stale: true, ...extra }
  : { ok: false, stale: false, baseline: false, readAt: null, count: null, commits: [], ...extra });

// ---------- ESPN: core API first, class page for dates ----------
async function readEspn(client, year, prevSvc, prevSources, nowIso) {
  const sources = {};
  const prevById = new Map(((prevSvc && prevSvc.commits) || []).filter((c) => c.id).map((c) => [c.id, c]));
  const apiId = `espn-api-${year}`, pageId = `espn-page-${year}`;
  const listUrl = espn.coreClassUrl(year);
  const list = await client.getJson(listUrl);
  let apiRows = null, apiErr = null, apiNote = null, listIds = new Set();
  if (list.ok) {
    const parsed = espn.parseCoreClass(list.json);
    if (parsed.error) apiErr = parsed.error;
    else {
      listIds = new Set(parsed.ids);
      const recs = await pool(parsed.ids, 4, async (id) => {
        const r = await client.getJson(espn.coreRecruitUrl(id));
        const p = r.ok ? espn.parseCoreRecruit(r.json) : { error: r.reason };
        return p.error ? { id, failed: p.error } : p;
      });
      const failed = recs.filter((r) => r.failed);
      apiRows = recs.filter((r) => !r.failed).map((r) => pick({ ...r, key: normName(r.name), status: r.floridaStatus || r.status }));
      for (const f of failed) if (prevById.has(f.id)) apiRows.push(prevById.get(f.id));
      const lost = failed.filter((f) => !prevById.has(f.id)).length;
      if (failed.length) apiNote = `${failed.length} recruit record(s) did not load${lost ? `; ${lost} new id(s) left out until they do` : '; earlier copies kept'}`;
      if (lost) apiRows.partial = true;
      if (parsed.ids.length && !apiRows.length) { apiErr = 'no recruit record loaded'; apiRows = null; }
    }
  }
  sources[apiId] = srcStatus(prevSources, apiId, `ESPN Florida ${year} commits (core API list and recruit records)`, listUrl, list, { error: apiErr, items: apiRows && apiRows.length, note: apiNote }, nowIso);

  const pageUrl = espn.classPageUrl(year);
  const page = await client.get(pageUrl, { accept: 'text/html' });
  const parsedPage = page.ok ? espn.parseClassPage(page.text) : null;
  const pageRows = parsedPage && !parsedPage.error ? parsedPage.rows : null;
  sources[pageId] = srcStatus(prevSources, pageId, `ESPN Florida ${year} class page (commit dates)`, pageUrl, page, { error: parsedPage && parsedPage.error, items: pageRows && pageRows.length }, nowIso);

  let commits = null, via = [];
  if (apiRows) {
    const byId = new Map((pageRows || []).map((r) => [r.id, r]));
    // A recruit whose record failed to load but who is on the class page is taken from the page, so the list stays whole.
    if (apiRows.partial && pageRows) {
      const have = new Set(apiRows.map((c) => c.id));
      for (const [id, pr] of byId) if (listIds.has(id) && !have.has(id)) apiRows.push(pick({ ...pr, key: normName(pr.name) }));
      apiRows.partial = [...listIds].some((id) => !apiRows.some((c) => c.id === id));
    }
    commits = apiRows.map((c) => {
      const pr = byId.get(c.id), old = prevById.get(c.id);
      const statusDate = (pr && pr.status === c.status && pr.statusDate) || (old && old.status === c.status && old.statusDate) || null;
      return pick({ ...c, statusDate, stars: (pr && pr.stars) || c.stars || (old && old.stars), positionRank: c.positionRank || (pr && pr.positionRank) });
    });
    via.push('api');
    if (pageRows) via.push('page');
  } else if (pageRows) {
    commits = pageRows.map((r) => pick({ ...r, key: normName(r.name) }));
    via.push('page');
  }
  if (!commits) return { svc: carry(prevSvc, { via: [] }), sources, departures: [] };

  const svc = { ok: true, stale: false, baseline: true, readAt: nowIso, url: pageUrl, via, count: commits.length, commits };
  if (apiRows && apiRows.partial) svc.partial = true;
  // Players ESPN dropped since the last good read. The recruit's own record says where he stands now.
  const departures = [];
  if (prevSvc && prevSvc.baseline && via.includes('api') && !svc.partial) {
    const cur = new Set(commits.map((c) => c.id));
    const gone = (prevSvc.commits || []).filter((c) => c.id && !cur.has(c.id));
    if (gone.length > Math.max(3, Math.ceil((prevSvc.commits || []).length * 0.2))) {
      svc.commits = commits.concat(gone);
      svc.count = svc.commits.length;
      svc.suspect = `${gone.length} players vanished at once; treated as a read error and kept`;
    } else {
      for (const g of gone) {
        const r = await client.getJson(espn.coreRecruitUrl(g.id));
        const p = r.ok ? espn.parseCoreRecruit(r.json) : { error: r.reason };
        // Still a Florida commit on his own record (the list lagged), or his record did not load: keep him, look again next run.
        if (p.error || p.floridaStatus) { svc.commits.push(p.error ? g : pick({ ...g, ...p, key: g.key, status: p.floridaStatus })); continue; }
        let team = null;
        if (p.elsewhereTeamId) {
          const t = await client.getJson(espn.coreTeamUrl(p.elsewhereTeamId));
          team = (t.ok && espn.parseCoreTeam(t.json)) || { id: p.elsewhereTeamId, name: `ESPN team ${p.elsewhereTeamId}` };
        }
        departures.push({ player: g, verdict: team ? 'flip_out' : 'decommit', team, status: p.elsewhereStatus || p.status });
      }
      svc.count = svc.commits.length;
    }
  }
  return { svc, sources, departures };
}

// ---------- 247Sports ----------
async function read247Commits(client, year, prevSvc, prevSources, nowIso) {
  const id = `247-commits-${year}`, url = s247.commitsUrl(year);
  const res = await client.get(url, { accept: 'text/html' });
  const p = res.ok ? s247.parseCommits(res.text) : null;
  const sources = { [id]: srcStatus(prevSources, id, `247Sports Florida ${year} commits`, url, res, { error: p && p.error, items: p && !p.error ? p.rows.length : null }, nowIso) };
  if (!p || p.error) return { svc: carry(prevSvc, {}), sources };
  const commits = p.rows.map((r) => pick({ ...r, key: normName(r.name) }));
  const svc = { ok: true, stale: false, baseline: true, readAt: nowIso, url, count: commits.length, commits };
  const prevCommits = (prevSvc && prevSvc.baseline && prevSvc.commits) || [];
  const cur = new Set(commits.map((c) => c.key));
  const gone = prevCommits.filter((c) => !cur.has(c.key));
  if (gone.length > Math.max(3, Math.ceil(prevCommits.length * 0.2))) {
    svc.commits = commits.concat(gone);
    svc.suspect = `${gone.length} players vanished at once; treated as a read error and kept`;
    sources[id].note = svc.suspect;
  }
  return { svc, sources };
}

const RANK_PAGES = { '247Sports Composite': ['composite', s247.compositeRankUrl], '247Sports': ['rank', s247.teamRankUrl] };
async function read247Rank(client, year, service, prev, prevSources, nowIso) {
  const id = `247-${RANK_PAGES[service][0]}-${year}`, url = RANK_PAGES[service][1](year);
  const res = await client.get(url, { accept: 'text/html' });
  const p = res.ok ? s247.parseTeamRankings(res.text, year) : null;
  const sources = { [id]: srcStatus(prevSources, id, `${service} ${year} team rankings`, url, res, { error: p && p.error, items: p && !p.error ? p.teams : null }, nowIso) };
  const rank = p && !p.error
    ? { ok: true, stale: false, baseline: true, rank: p.rank, points: p.points, readAt: nowIso, url }
    : (prev && prev.baseline ? { ...prev, ok: false, stale: true } : { ok: false, stale: false, baseline: false, rank: null, readAt: null, url });
  return { rank, sources };
}

// 247Sports usually serves the first page a client asks for and challenges the next, so the page asked first rotates
// with the 20-minute tick: the 2027 commits every other run, each other page about every 3 hours. Same request volume.
export const ROTATION_247 = ['commits-2027', 'composite', 'commits-2027', 'commits-2028', 'commits-2027', 'rank', 'commits-2027', 'targets', 'commits-2027', 'portal'];
export function order247(now) {
  const first = ROTATION_247[Math.floor(new Date(now).getTime() / 1200000) % ROTATION_247.length];
  return [first, ...['commits-2027', 'composite', 'commits-2028', 'rank', 'targets', 'portal'].filter((p) => p !== first)];
}

async function read247Targets(client, year, prevTargets, prevSources, nowIso) {
  const id = `247-targets-${year}`, url = s247.targetsUrl(year);
  const res = await client.get(url, { accept: 'text/html' });
  const p = res.ok ? s247.parseTargets(res.text) : null;
  const sources = { [id]: srcStatus(prevSources, id, `247Sports Florida ${year} targets`, url, res, { error: p && p.error, items: p && !p.error ? p.rows.length : null }, nowIso) };
  if (!p || p.error) return { targets: prevTargets && prevTargets.readAt ? { ...prevTargets, ok: false, stale: true } : { ok: false, stale: false, readAt: null, url, rows: [] }, sources };
  return { targets: { ok: true, stale: false, readAt: nowIso, url, rows: p.rows.map((r) => ({ ...pick({ ...r, key: normName(r.name) }), committedTo: r.committedTo || null })) }, sources };
}

export const portalSeason = (now) => { const d = new Date(now); return d.getUTCMonth() >= 6 ? d.getUTCFullYear() + 1 : d.getUTCFullYear(); };

async function read247Portal(client, season, prevSvc, prevSources, nowIso) {
  const id = `247-portal-${season}`, url = s247.portalUrl(season);
  const res = await client.get(url, { accept: 'text/html' });
  const p = res.ok ? s247.parsePortal(res.text) : null;
  const sources = { [id]: srcStatus(prevSources, id, `247Sports Florida ${season} football transfer portal`, url, res, { error: p && p.error, items: p && !p.error ? p.outgoing.length + p.incoming.length : null }, nowIso) };
  if (!p || p.error) return { svc: prevSvc && prevSvc.baseline ? { ...prevSvc, ok: false, stale: true } : { ok: false, stale: false, baseline: false, readAt: null, url, outgoing: [], incoming: [] }, sources };
  const clean = (r) => ({ key: normName(r.name), name: r.name, position: r.position, status: r.status, otherSchool: r.otherSchool, url: r.url });
  return { svc: { ok: true, stale: false, baseline: true, readAt: nowIso, url, outgoing: p.outgoing.map(clean), incoming: p.incoming.map(clean) }, sources };
}

// ---------- headlines ----------
async function readHeadlines(client, prevSources, nowIso) {
  const items = [], sources = {};
  const espnReads = await Promise.all(news.ESPN_NEWS.map(async (f) => [f, await client.getJson(f.url)]));
  for (const [f, res] of espnReads) {
    const p = res.ok ? news.parseEspnNews(res.json, f) : null;
    sources[f.id] = srcStatus(prevSources, f.id, f.label, f.url, res, { error: p && p.error, items: p && !p.error ? p.items.length : null }, nowIso);
    if (p && !p.error) items.push(...p.items);
  }
  for (const f of news.FG_RSS) {
    const res = await client.get(f.url, { accept: 'application/rss+xml, application/xml, text/xml' });
    const p = res.ok ? news.parseSchoolRss(res.text, f) : null;
    sources[f.id] = srcStatus(prevSources, f.id, f.label, f.url, res, { error: p && p.error, items: p && !p.error ? p.items.length : null }, nowIso);
    if (p && !p.error) items.push(...p.items);
  }
  for (const f of news.GOOGLE_NEWS) {
    const res = await client.get(f.url, { accept: 'application/rss+xml, application/xml' });
    const p = res.ok ? news.parseGoogleNews(res.text, f) : null;
    sources[f.id] = srcStatus(prevSources, f.id, f.label, f.url, res, { error: p && p.error, items: p && !p.error ? p.items.length : null }, nowIso);
    if (p && !p.error) items.push(...p.items);
  }
  return { items, sources };
}

// ---------- events ----------
function makeEvent(nowIso, e) {
  return { id: 'ev_' + sha(`${e.stateKey}|${e.state}|${nowIso.slice(0, 10)}`).slice(0, 12), at: nowIso, ...e };
}
const describe = (c) => [c.position, c.highSchool ? `${c.highSchool}${c.city ? `, ${c.city}, ${c.state}` : ''}` : (c.city ? `${c.city}, ${c.state}` : null)].filter(Boolean).join(', ');
const listedBy = (svc, key) => Boolean(svc && svc.commits && svc.commits.some((c) => c.key === key && COMMITTED.has(c.status)));

export function buildEvents({ prev, cur, desk, departures, headlines, xLeads = [], prevEvents = [], now }) {
  const nowIso = now.toISOString();
  const out = [];
  for (const year of CLASSES) {
    const pc = (prev && prev.classes && prev.classes[year]) || {};
    const cc = cur.classes[year];
    for (const S of ['ESPN', '247Sports']) {
      const curSvc = cc.services[S], prevSvc = pc.services && pc.services[S];
      if (!curSvc || !curSvc.ok) continue;
      const other = cc.services[S === 'ESPN' ? '247Sports' : 'ESPN'];
      const base = prevSvc && prevSvc.baseline ? new Map(prevSvc.commits.map((c) => [c.key, c])) : null;
      for (const c of curSvc.commits) {
        if (!COMMITTED.has(c.status) || desk.excluded.has(c.key)) continue;
        const deskStatus = desk.statusOf(c, year, S);
        const deskRow = desk.rowOf(c, year, S);
        const newVsPrev = base && !base.has(c.key);
        const newVsDesk = !COMMITTED.has(deskStatus);
        const both = listedBy(other, c.key);
        if (newVsPrev || newVsDesk) {
          const target = (((cc.targets247 || {}).rows) || []).find((t) => t.key === c.key && t.committedTo);
          const flipNews = headlines.find((h) => /\bflip/i.test(h.title) && (' ' + normName(h.title) + ' ').includes(' ' + c.key + ' '));
          const flip = target ? `247Sports last listed him as committed to ${target.committedTo}` : flipNews ? `headline: "${flipNews.title}" (${flipNews.outlet})` : null;
          const deskNote = deskRow ? (newVsDesk ? ` recruits.json has him as ${deskStatus}.` : ' Already in recruits.json.') : ' Not in recruits.json yet.';
          out.push({
            type: flip ? 'flip_in' : 'new_commit', name: c.name, classYear: year, sport: 'football', service: S,
            source: { name: S, url: c.url || curSvc.url }, confirmation: both ? 'two_outlets' : 'single_outlet', basis: newVsPrev ? 'previous' : 'desk',
            position: c.position || null, highSchool: c.highSchool || null, statusDate: c.statusDate || null,
            summary: `${S} lists ${c.name} (${describe(c)}) as a Florida ${year} commitment${c.statusDate ? `, dated ${apDateIso(c.statusDate)}` : ''}.${flip ? ` Flip signal: ${flip}.` : ''}${both ? ` ${S === 'ESPN' ? '247Sports' : 'ESPN'} lists him too.` : ''}${deskNote} A verbal commitment, not a signing.`,
            stateKey: `player|${year}|${c.key}|${S}`, state: 'in',
          });
        }
        const was = base && base.get(c.key);
        if ((c.status === 'Signed' || c.status === 'Enrolled') && ((was && was.status === 'Committed') || deskStatus === 'Committed')) {
          out.push({
            type: 'signed', name: c.name, classYear: year, sport: 'football', service: S, source: { name: S, url: c.url || curSvc.url },
            confirmation: other && other.commits && other.commits.some((o) => o.key === c.key && o.status === c.status) ? 'two_outlets' : 'single_outlet', basis: was ? 'previous' : 'desk',
            summary: `${S} lists ${c.name} (${describe(c)}) as ${c.status.toLowerCase()} with Florida (${year} class)${c.statusDate ? `, dated ${apDateIso(c.statusDate)}` : ''}. The desk calls it a signing only with FloridaGators.com.`,
            stateKey: `player|${year}|${c.key}|${S}`, state: 'signed',
          });
        }
      }
      // 247Sports departures: on the last good list, not on this one.
      if (S === '247Sports' && base && !curSvc.suspect) {
        const now247 = new Set(curSvc.commits.map((c) => c.key));
        for (const [key, g] of base) {
          if (now247.has(key) || !COMMITTED.has(g.status)) continue;
          const espnHas = listedBy(other, key);
          out.push({
            type: 'decommit', name: g.name, classYear: year, sport: 'football', service: S, source: { name: S, url: curSvc.url },
            confirmation: !espnHas && other && other.ok ? 'two_outlets' : 'single_outlet', basis: 'previous',
            summary: `247Sports no longer lists ${g.name} (${describe(g)}) among Florida's ${year} commits.${espnHas ? ' ESPN still lists him.' : other && other.ok ? ' ESPN does not list him either.' : ''} Find his own post or a second outlet before reporting a decommitment.`,
            stateKey: `player|${year}|${key}|${S}`, state: 'out',
          });
        }
      }
    }
    // ESPN departures, verified against each recruit's own ESPN record.
    for (const d of (departures[year] || [])) {
      const g = d.player;
      const s247svc = cc.services['247Sports'];
      const still247 = listedBy(s247svc, g.key);
      const two = s247svc && s247svc.ok && !still247;
      const where = d.verdict === 'flip_out' ? ` ESPN's record for him now shows ${d.status === 'Signed' ? 'a signing with' : 'a commitment to'} ${d.team.name}.` : ' His ESPN record shows him uncommitted.';
      out.push({
        type: d.verdict === 'flip_out' ? 'flip_out' : 'decommit', name: g.name, classYear: year, sport: 'football', service: 'ESPN',
        source: { name: 'ESPN', url: g.url || espn.classPageUrl(year) }, confirmation: two ? 'two_outlets' : 'single_outlet', basis: 'previous',
        to: d.team ? d.team.name : null,
        summary: `ESPN no longer lists ${g.name} (${describe(g)}) among Florida's ${year} commits.${where}${still247 ? ' 247Sports still lists him.' : two ? ' 247Sports does not list him either.' : ''}`,
        stateKey: `player|${year}|${g.key}|ESPN`, state: 'out',
      });
    }
    // Class rank on a service, against the last good read and against recruits.json.
    for (const [service, r] of Object.entries(cc.classRanks || {})) {
      if (!r.ok || !r.rank) continue;
      const before = pc.classRanks && pc.classRanks[service] && pc.classRanks[service].baseline ? pc.classRanks[service].rank : null;
      const deskRank = (desk.classRanks.find((x) => x.service === service && x.classYear === year) || {}).rank ?? null;
      const from = before != null && before !== r.rank ? before : (before == null && deskRank != null && deskRank !== r.rank ? deskRank : null);
      if (from == null) continue;
      out.push({
        type: 'rank_change', name: null, classYear: year, sport: 'football', service, source: { name: service, url: r.url }, confirmation: 'single_outlet',
        basis: before != null ? 'previous' : 'desk', from, to: r.rank,
        summary: `${service} has Florida's ${year} class at No. ${r.rank}${r.points ? ` (${r.points} points)` : ''}, ${r.rank < from ? 'up' : 'down'} from No. ${from}${before != null ? ' at the last read' : ' in recruits.json'}.`,
        stateKey: `rank|${year}|${service}`, state: String(r.rank),
      });
    }
  }
  // 247Sports transfer-portal page: new names since the last good read.
  const ps = cur.portal.services['247Sports'], pps = prev && prev.portal && prev.portal.services && prev.portal.services['247Sports'];
  if (ps && ps.ok && pps && pps.baseline) {
    for (const [dir, type] of [['outgoing', 'portal_entry_out'], ['incoming', 'portal_commit_in']]) {
      const before = new Set((pps[dir] || []).map((r) => r.key));
      for (const r of ps[dir]) {
        if (before.has(r.key)) continue;
        if (type === 'portal_commit_in' && !/commit|enrol|sign/i.test(r.status || '')) continue;
        out.push({
          type, name: r.name, classYear: null, sport: 'football', service: '247Sports', source: { name: '247Sports', url: r.url || ps.url }, confirmation: 'single_outlet', basis: 'previous',
          summary: type === 'portal_entry_out' ? `247Sports lists ${r.name}${r.position ? ` (${r.position})` : ''} among Florida players in the transfer portal${r.status ? ` (${r.status.toLowerCase()})` : ''}.` : `247Sports lists ${r.name}${r.position ? ` (${r.position})` : ''}${r.otherSchool ? ` from ${r.otherSchool}` : ''} as a transfer committed to Florida.`,
          stateKey: `portal|football|${r.key}|247Sports`, state: type,
        });
      }
    }
  }
  // Headlines: new ones only, published in the last day, deduped by link and by title.
  const seenUrl = new Set(), seenTitle = new Set();
  for (const e of prevEvents) { if (e.urlKey) seenUrl.add(e.urlKey); if (e.titleKey) seenTitle.add(e.titleKey); }
  for (const h of (prev && prev.headlines) || []) { seenUrl.add(normUrl(h.url)); seenTitle.add(normTitle(h.title)); }
  for (const h of headlines) {
    const urlKey = normUrl(h.url), titleKey = normTitle(h.title);
    if (seenUrl.has(urlKey) || seenTitle.has(titleKey)) continue;
    seenUrl.add(urlKey); seenTitle.add(titleKey);
    if (!h.publishedAt || hoursAgo(h.publishedAt, now) > HEADLINE_EVENT_HOURS) continue;
    const conf = h.outlet === 'FloridaGators.com' ? 'player_or_school' : h.via === 'Google News' ? 'tip' : 'single_outlet';
    const outlet = h.via === 'Google News' ? `${h.outlet} (via Google News)` : h.outlet;
    const named = h.player;
    let type = 'new_headline';
    if (h.outlet === 'FloridaGators.com' && named && named.classYear && /\bsign/i.test(h.title)) type = 'signed';
    else if (h.portal && h.portal !== 'portal_news') type = h.portal;
    out.push({
      type, name: named ? named.name : null, classYear: named ? named.classYear : null, sport: h.sport, service: h.outlet, source: { name: outlet, url: h.url },
      confirmation: conf, basis: 'feed', title: h.title, publishedAt: h.publishedAt, topic: h.portal ? 'portal' : 'recruiting',
      summary: `${outlet}: "${h.title}"${h.publishedAt ? ` (${apTime(h.publishedAt)} ${apDate(h.publishedAt)})` : ''}.${conf === 'tip' ? ' A tip: read the story and confirm with a named source.' : ''}`,
      stateKey: type === 'signed' ? `player|${named.classYear}|${named.key}|FloridaGators.com` : `hl|${urlKey}`, state: type === 'signed' ? 'signed' : 'seen', urlKey, titleKey,
    });
  }
  // Dedupe: an event is new only if the player's (or item's) last recorded state differs.
  const last = new Map();
  for (const e of prevEvents) if (e.stateKey) last.set(e.stateKey, e.state);
  const fresh = [];
  for (const e of out) {
    if (last.get(e.stateKey) === e.state) continue;
    last.set(e.stateKey, e.state);
    fresh.push(makeEvent(nowIso, e));
  }
  for (const l of xLeads) {
    if (last.get(l.stateKey) === l.state) continue;
    last.set(l.stateKey, l.state);
    fresh.push(l);
  }
  return fresh;
}

// ---------- the run ----------
export async function runWatch({ fetchImpl = fetch, now = new Date(), prev = null, prevEvents = [], desk, xState = null, env = process.env, xRequest, noX = false, log = () => {} } = {}) {
  const t0 = Date.now();
  const nowIso = now.toISOString();
  const client = createClient({ fetchImpl });
  const idx = deskIndex(desk);
  const ps = (prev && prev.sources) || {};
  const pcl = (prev && prev.classes) || {};
  const season = portalSeason(now);

  const espnTask = (async () => {
    const r = {};
    for (const y of CLASSES) r[y] = await readEspn(client, y, pcl[y] && pcl[y].services && pcl[y].services.ESPN, ps, nowIso);
    return r;
  })();
  const s247Task = (async () => {
    const r = { commits: {}, ranks: {}, targets: {}, sources: {} };
    const svcPrev = (y) => pcl[y] && pcl[y].services && pcl[y].services['247Sports'];
    const rankPrev = (y, service) => pcl[y] && pcl[y].classRanks && pcl[y].classRanks[service];
    const tasks = {
      'commits-2027': async () => { const c = await read247Commits(client, 2027, svcPrev(2027), ps, nowIso); r.commits[2027] = c.svc; Object.assign(r.sources, c.sources); },
      'commits-2028': async () => { const c = await read247Commits(client, 2028, svcPrev(2028), ps, nowIso); r.commits[2028] = c.svc; Object.assign(r.sources, c.sources); },
      composite: async () => { for (const y of RANK_CLASSES) { const k = await read247Rank(client, y, '247Sports Composite', rankPrev(y, '247Sports Composite'), ps, nowIso); (r.ranks[y] = r.ranks[y] || {})['247Sports Composite'] = k.rank; Object.assign(r.sources, k.sources); } },
      rank: async () => { for (const y of RANK_CLASSES) { const k = await read247Rank(client, y, '247Sports', rankPrev(y, '247Sports'), ps, nowIso); (r.ranks[y] = r.ranks[y] || {})['247Sports'] = k.rank; Object.assign(r.sources, k.sources); } },
      targets: async () => { for (const y of TARGET_CLASSES) { const t = await read247Targets(client, y, pcl[y] && pcl[y].targets247, ps, nowIso); r.targets[y] = t.targets; Object.assign(r.sources, t.sources); } },
      portal: async () => { const p = await read247Portal(client, season, prev && prev.portal && prev.portal.services && prev.portal.services['247Sports'], ps, nowIso); r.portal = p.svc; Object.assign(r.sources, p.sources); },
    };
    for (const name of order247(now)) await tasks[name]();
    // Keep the rank keys in a fixed order so the snapshot does not churn with the rotation.
    for (const y of RANK_CLASSES) r.ranks[y] = { '247Sports Composite': r.ranks[y]['247Sports Composite'], '247Sports': r.ranks[y]['247Sports'] };
    return r;
  })();
  const newsTask = readHeadlines(client, ps, nowIso);
  const [E, S, N] = await Promise.all([espnTask, s247Task, newsTask]);

  const sources = {};
  const classes = {}, departures = {};
  for (const y of CLASSES) {
    Object.assign(sources, E[y].sources);
    departures[y] = E[y].departures;
    classes[y] = {
      deskCommits: idx.rows.filter((r) => r.classYear === y && COMMITTED.has(r.status)).length,
      services: { ESPN: E[y].svc, '247Sports': S.commits[y] },
      ...(S.ranks[y] ? { classRanks: S.ranks[y] } : {}),
      ...(S.targets[y] ? { targets247: S.targets[y] } : {}),
    };
  }
  Object.assign(sources, S.sources, N.sources);
  // One fixed order for the sources, whatever order they were read in, so the files do not churn.
  const ORDER = ['espn-api', 'espn-page', '247-commits', '247-composite', '247-rank', '247-targets', '247-portal', 'espn-news', 'floridagators', 'google', 'x'];
  const rankOf = (id) => { const i = ORDER.findIndex((p) => id === p || id.startsWith(p + '-')); return i < 0 ? ORDER.length : i; };
  const sortedIds = Object.keys(sources).sort((a, b) => rankOf(a) - rankOf(b) || a.localeCompare(b));
  for (const id of sortedIds) { const v = sources[id]; delete sources[id]; sources[id] = v; }

  // Names the watch can recognize in headlines and posts: current commits on either service plus every desk row.
  const known = [];
  const addKnown = (name, classYear) => { const key = normName(name); if (key && !known.some((k) => k.key === key)) known.push({ key, name, classYear }); };
  for (const y of CLASSES) for (const s of Object.values(classes[y].services)) for (const c of s.commits || []) addKnown(c.name, y);
  for (const r of idx.rows) addKnown(r.name, r.classYear);

  const seen = new Set();
  const headlines = N.items.filter((h) => news.keepHeadline(h, known)).map((h) => {
    const player = news.headlineName(h.title, known);
    return { ...h, portal: news.portalKind(`${h.title} ${h.description || ''}`), player: player || null };
  }).sort((a, b) => (a.via === 'Google News') - (b.via === 'Google News') || (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0))
    .filter((h) => { const k1 = normUrl(h.url), k2 = normTitle(h.title); if (seen.has(k1) || seen.has(k2)) return false; seen.add(k1); seen.add(k2); return true; });

  // X: leads only, and only where the proxy injects the key (never in GitHub Actions).
  let xResult = { status: 'off', reason: 'not run', leads: [], state: xState, changed: false, lines: [] };
  if (!noX) xResult = await xsrc.runX({ state: xState, now, env, request: xRequest, log, known });
  else log('x: off (--no-x)');
  const xMonth = nowIso.slice(0, 7);
  sources.x = {
    label: 'X recent search (leads only; Claude cloud session with the X key)', url: xsrc.X_SEARCH,
    ok: xResult.status === 'ok', status: 0, reason: xResult.status === 'ok' ? null : `${xResult.status}${xResult.reason ? ` (${xResult.reason})` : ''}`,
    ms: 0, items: xResult.status === 'ok' ? xResult.leads.length : null, note: null, checkedAt: nowIso,
    lastOkAt: xResult.status === 'ok' ? nowIso : ((ps.x && ps.x.lastOkAt) || null),
  };

  const portalSvc = S.portal;
  const cur = { classes, portal: { services: { '247Sports': portalSvc } } };
  const fresh = buildEvents({ prev, cur, desk: idx, departures, headlines, xLeads: xResult.leads, prevEvents, now });
  const allEvents = prevEvents.concat(fresh);

  // Headlines from a feed that failed this run are carried from the last snapshot, so a bad run wipes nothing.
  const failedFeeds = new Set(Object.entries(N.sources).filter(([, s]) => !s.ok).map(([id]) => id));
  const keptNow = headlines.map((h) => ({ title: h.title, outlet: h.outlet, via: h.via || null, url: h.url, publishedAt: h.publishedAt, sport: h.sport, feed: h.feed, topic: h.portal ? 'portal' : 'recruiting', portalKind: h.portal && h.portal !== 'portal_news' ? h.portal : null, player: h.player ? h.player.name : null, confirmation: h.outlet === 'FloridaGators.com' ? 'player_or_school' : h.via === 'Google News' ? 'tip' : 'single_outlet' }));
  const carried = ((prev && prev.headlines) || []).filter((h) => failedFeeds.has(h.feed) && !keptNow.some((k) => normUrl(k.url) === normUrl(h.url) || normTitle(k.title) === normTitle(h.title)));
  const keptHeadlines = keptNow.concat(carried).filter((h) => h.publishedAt && hoursAgo(h.publishedAt, now) <= HEADLINE_KEEP_HOURS)
    .sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0)).slice(0, 60);

  const portal = {
    schema: 1,
    about: "Transfer-portal leads for Florida football and men's and women's basketball, from the Recruiting Watch. Leads, not facts: confirm under the Recruiting Desk sourcing rule before reporting.",
    generatedAt: nowIso,
    season,
    services: { '247Sports': portalSvc },
    leads: allEvents.filter((e) => PORTAL_TYPES.includes(e.type) && hoursAgo(e.at, now) <= PORTAL_KEEP_DAYS * 24)
      .sort((a, b) => (a.at < b.at ? 1 : -1))
      .map((e) => ({ type: e.type, sport: e.sport, name: e.name, title: e.title || null, outlet: e.source.name, url: e.source.url, publishedAt: e.publishedAt || null, firstSeenAt: e.at, confirmation: e.confirmation, summary: e.summary })),
    headlines: keptHeadlines.filter((h) => h.topic === 'portal'),
  };
  portal.counts = Object.fromEntries(PORTAL_TYPES.map((t) => [t, portal.leads.filter((l) => l.type === t).length]));

  // Desk check: where each service that has data disagrees with recruits.json.
  for (const y of CLASSES) {
    const deskRows = idx.rows.filter((r) => r.classYear === y && COMMITTED.has(r.status));
    const a = {};
    for (const [S2, svc] of Object.entries(classes[y].services)) {
      if (!svc.commits || !svc.commits.length || (!svc.ok && !svc.stale)) continue;
      const listed = svc.commits.filter((c) => COMMITTED.has(c.status));
      const onService = (r) => listed.some((c) => c.key === normName(r.name) || (S2 === 'ESPN' && c.id && idx.byEspn.get(c.id) === r));
      a[S2] = {
        asOf: svc.readAt,
        notOnService: deskRows.filter((r) => !onService(r)).map((r) => r.name),
        notInDesk: svc.commits.filter((c) => COMMITTED.has(c.status) && !COMMITTED.has(idx.statusOf(c, y, S2)) && !idx.excluded.has(c.key)).map((c) => c.name),
        signedOnService: svc.commits.filter((c) => c.status === 'Signed' && idx.statusOf(c, y, S2) === 'Committed').map((c) => c.name),
      };
    }
    classes[y].agreement = a;
  }

  const xm = xResult.state && xResult.state.ledger && xResult.state.ledger[xMonth];
  const latest = {
    schema: 1,
    about: 'Recruiting Watch snapshot for the GatorBait Recruiting Desk. Leads, not facts: see the rules file before reporting anything.',
    rules: RULES,
    generatedAt: nowIso,
    writtenAt: nowIso,
    runMs: Date.now() - t0,
    desk: { file: 'recruiting/recruits.json', asOf: idx.asOf, counts: idx.counts },
    classes,
    headlines: keptHeadlines,
    portal: { ...portal, schema: undefined, about: undefined, generatedAt: undefined },
    x: { status: xResult.status, reason: xResult.reason || null, month: xMonth, postsThisMonth: xm ? xm.posts : 0, dollarsThisMonth: xsrc.dollars(xm ? xm.posts : 0), guardPosts: xsrc.MONTHLY_POST_GUARD, consoleCapDollars: xsrc.CONSOLE_CAP_DOLLARS },
    sources,
  };
  return { latest, portal, fresh, allEvents, xResult, md: renderNew(latest, allEvents, now), requests: client.requests.length };
}

// ---------- NEW.md ----------
function eventLine(e, now) {
  const when = `**${apTime(e.at)}**${apDate(e.at) !== apDate(now) ? ` ${apDate(e.at)}` : ''}`;
  const label = e.type.replace(/_/g, ' ').toUpperCase();
  const who = e.name ? ` · **${e.name}**${e.classYear ? ` (${e.classYear})` : ''}` : '';
  const link = e.source && e.source.url ? ` [${e.source.name}](${e.source.url})` : '';
  return `- ${when} · ${label}${who} · ${CONF_WORDS[e.confirmation] || e.confirmation}: ${e.summary}${link}`;
}

export function renderNew(latest, events, now) {
  const recent = events.filter((e) => hoursAgo(e.at, now) <= NEW_WINDOW_HOURS && hoursAgo(e.at, now) >= -1)
    .sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
  const sect = (types) => recent.filter((e) => types.includes(e.type));
  const lines = [];
  lines.push('# Recruiting Watch: new in the last 24 hours', '');
  lines.push(`Checked ${apDate(now)} at ${apTime(now)} ET. The watch runs about every 20 minutes and rewrites this file when something changes, and at least every ${HEARTBEAT_HOURS} hours. Data: [latest.json](latest.json), [events.ndjson](events.ndjson), [portal.json](portal.json).`, '');
  lines.push(`> **A watch event is a lead, not a publishable fact.** Nothing runs until the desk's sourcing rule is met: the player's own announcement or the school, or two named outlets (one outlet only as that outlet's report, not yet confirmed). Credit the service by name with the date read. A verbal commitment is not a signing. Recruits are often minors: football facts only. The outlet the desk bans stays out (${RULES}).`, '');
  const block = (title, evs, empty) => { lines.push(`## ${title}`, ''); if (evs.length) evs.forEach((e) => lines.push(eventLine(e, now))); else lines.push(`_${empty}_`); lines.push(''); };
  block('Recruiting: football, 2027 and 2028 classes', sect(RECRUIT_TYPES), 'No commitment, flip, decommitment, signing or class-rank change in the last 24 hours.');
  block("Transfer portal: football, men's and women's basketball", sect(PORTAL_TYPES), 'No portal lead in the last 24 hours.');
  block('X leads (unverified posts; confirm the account and a second source)', sect(['x_lead']), `No X lead in the last 24 hours (X: ${latest.x.status}${latest.x.reason ? `, ${latest.x.reason}` : ''}).`);
  block('Headlines (read the story; Google News items are tips)', sect(['new_headline']), 'No new recruiting headline in the last 24 hours.');

  lines.push('## Desk check: the services against recruits.json', '');
  lines.push('| Class | recruits.json | ESPN | 247Sports |', '|---|---|---|---|');
  for (const [y, c] of Object.entries(latest.classes)) {
    const cell = (s) => {
      if (!s || (!s.ok && !s.stale)) return 'not read yet';
      const n = (s.commits || []).filter((x) => COMMITTED.has(x.status)).length;
      return s.ok ? `${n} commits (read ${apTime(s.readAt)})` : `${n} commits at the last good read, ${apDate(s.readAt)} ${apTime(s.readAt)}; not loading now`;
    };
    lines.push(`| ${y} | ${c.deskCommits} committed | ${cell(c.services.ESPN)} | ${cell(c.services['247Sports'])} |`);
  }
  const mism = [];
  for (const [y, c] of Object.entries(latest.classes)) for (const [S, a] of Object.entries(c.agreement || {})) {
    if (a.notInDesk.length) mism.push(`${S} lists ${a.notInDesk.join(', ')} (${y}), not committed in recruits.json.`);
    if (a.notOnService.length) mism.push(`${S} does not list ${a.notOnService.join(', ')} (${y}), committed in recruits.json.`);
    if (a.signedOnService.length) mism.push(`${S} shows ${a.signedOnService.join(', ')} (${y}) as signed; recruits.json says committed.`);
  }
  for (const [y, c] of Object.entries(latest.classes)) for (const [service, r] of Object.entries(c.classRanks || {})) if (r.rank) mism.push(`${service} class rank (${y}): No. ${r.rank}${r.ok ? '' : ' at the last good read'}.`);
  lines.push('', mism.length ? mism.map((m) => `- ${m}`).join('\n') : '- No disagreement between the services that loaded and recruits.json.', '');

  lines.push('## Sources this run', '');
  lines.push('| Source | Status | Rows | Last good read |', '|---|---|---|---|');
  for (const s of Object.values(latest.sources)) {
    lines.push(`| ${s.label} | ${s.ok ? 'loaded' : `not loaded: ${s.reason}`}${s.note ? ` (${s.note})` : ''} | ${s.items ?? ''} | ${s.lastOkAt ? `${apDate(s.lastOkAt)} ${apTime(s.lastOkAt)}` : 'never'} |`);
  }
  lines.push('', `X spend this month: ${latest.x.postsThisMonth.toLocaleString('en-US')} posts, ${latest.x.dollarsThisMonth} (guard ${latest.x.guardPosts.toLocaleString('en-US')} posts; console cap $${latest.x.consoleCapDollars}).`, '');
  return lines.join('\n');
}

// ---------- files ----------
// Fields that move on every run without anything new happening. Commit counts live in classes[*].services, not here.
const VOLATILE = new Set(['generatedAt', 'writtenAt', 'runMs', 'ms', 'checkedAt', 'lastOkAt', 'readAt', 'asOf', 'items']);
export const fingerprint = (o) => JSON.stringify(o || null, (k, v) => (VOLATILE.has(k) ? undefined : v));
const mdBody = (s) => String(s || '').split('\n').filter((l) => !/^Checked /.test(l) && !/\(read \d|^\| .* \| (loaded|not loaded)/.test(l)).join('\n');

export function readJson(file, fallback = null) { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } }
export function readEvents(file) {
  try { return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean); } catch { return []; }
}

// Decide what to write. Returns the list of files written.
export function writeOutputs(dir, res, { prev, prevPortal, prevMd, force = false, now }) {
  fs.mkdirSync(dir, { recursive: true });
  const written = [];
  if (res.fresh.length) {
    const evFile = path.join(dir, FILES.events);
    const lines = res.fresh.map((e) => JSON.stringify(e)).join('\n') + '\n';
    let head = '';
    try { const cur = fs.readFileSync(evFile, 'utf8'); if (cur && !cur.endsWith('\n')) head = '\n'; } catch {}
    fs.appendFileSync(evFile, head + lines);
    written.push(FILES.events);
  }
  if (res.xResult && res.xResult.changed) { fs.writeFileSync(path.join(dir, FILES.x), JSON.stringify(res.xResult.state, null, 1) + '\n'); written.push(FILES.x); }
  const stale = !prev || hoursAgo(prev.writtenAt || prev.generatedAt, now) >= HEARTBEAT_HOURS;
  const changed = force || stale || res.fresh.length > 0 || fingerprint(prev) !== fingerprint(res.latest) || fingerprint(prevPortal) !== fingerprint(res.portal) || mdBody(prevMd) !== mdBody(res.md);
  if (changed) {
    fs.writeFileSync(path.join(dir, FILES.latest), JSON.stringify(res.latest, null, 1) + '\n');
    fs.writeFileSync(path.join(dir, FILES.portal), JSON.stringify(res.portal, null, 1) + '\n');
    fs.writeFileSync(path.join(dir, FILES.md), res.md);
    written.push(FILES.latest, FILES.portal, FILES.md);
  }
  return written;
}

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : d; };

async function main() {
  const dir = arg('dir', 'recruiting/watch');
  const desk = readJson(arg('desk', 'recruiting/recruits.json'));
  if (!desk) throw new Error('recruits.json could not be read');
  const now = new Date();
  const prev = readJson(path.join(dir, FILES.latest));
  const prevPortal = readJson(path.join(dir, FILES.portal));
  let prevMd = null;
  try { prevMd = fs.readFileSync(path.join(dir, FILES.md), 'utf8'); } catch {}
  const res = await runWatch({ now, prev, prevEvents: readEvents(path.join(dir, FILES.events)), desk, xState: readJson(path.join(dir, FILES.x)), noX: process.argv.includes('--no-x'), log: (s) => console.log(s) });
  const written = writeOutputs(dir, res, { prev, prevPortal, prevMd, force: process.argv.includes('--write'), now });
  const S = res.latest.sources;
  console.log(`recruiting watch: ${res.requests} requests in ${res.latest.runMs} ms`);
  for (const [id, s] of Object.entries(S)) console.log(`  ${s.ok ? 'loaded ' : 'BLOCKED'} ${id.padEnd(28)} ${s.ok ? `${s.items ?? ''} rows, ${s.ms} ms` : s.reason}${s.note ? ` (${s.note})` : ''}`);
  const said = (s) => (s.ok ? String(s.count) : s.stale ? `${s.count} (stale, last read ${s.readAt})` : 'not loaded');
  for (const [y, c] of Object.entries(res.latest.classes)) console.log(`  class ${y}: recruits.json ${c.deskCommits}, ESPN ${said(c.services.ESPN)}, 247Sports ${said(c.services['247Sports'])}`);
  console.log(`  new events: ${res.fresh.length}`);
  for (const e of res.fresh) console.log(`    ${e.type}: ${e.summary}`);
  console.log(written.length ? `  wrote ${written.join(', ')} in ${dir}` : `  nothing material changed; files left as they were`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `wrote=${written.length > 0}\nevents=${res.fresh.length}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e); process.exit(1); });

// Recruiting Watch tests. No network: every request goes to a mocked fetch.
// Run from the repo root: node --test tools/recruiting/watch.test.mjs tools/recruiting/watch-sources/x.test.mjs
// Real-page fixtures (trimmed captures, Nov. 29, 2026) prove the parsers; scenario tests use fictional players only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { runWatch, buildEvents, renderNew, writeOutputs, fingerprint, deskIndex, readEvents, order247, FILES, RULES } from './watch.mjs';
import * as espn from './watch-sources/espn.mjs';
import * as s247 from './watch-sources/s247.mjs';
import * as news from './watch-sources/news.mjs';
import { detectBlock, createClient, BLOCKED_PUBLISHER } from './watch-sources/http.mjs';
import { normName } from './watch-sources/text.mjs';
import { restore, publish, mergeEvents, mergeFiles } from './watch-branch.mjs';

const FX = 'tools/recruiting/fixtures/watch/';
const fx = (n) => fs.readFileSync(FX + n, 'utf8');
const NOW = new Date('2026-11-29T17:20:00Z');
const later = (min) => new Date(NOW.getTime() + min * 60000);

// ---------- fictional world ----------
const CORE = 'https://sports.core.api.espn.com/v2/sports/football/leagues/college-football';
const P = (id, name, pos, extra = {}) => ({ id, name, pos, ...extra });
const BASE_PLAYERS = [P(900001, 'Avery Sample', 'WR'), P(900002, 'Blake Testwell', 'OT'), P(900003, 'Casey Fixture', 'CB')];
const NEWBIE = P(900004, 'Jordan Testcase', 'RB', { date: '11/28/2026' });

function coreRecord({ id, name, pos, status = 'Verbal', team = 57, cls = 2027 }) {
  const code = { Verbal: 1, Signed: 3, Undecided: 0 }[status];
  return {
    $ref: `${CORE}/recruits/${id}?lang=en&region=us`,
    athlete: { id: String(id), fullName: name, displayName: name, weight: 200, height: 73, position: { abbreviation: pos },
      highSchool: { name: 'Sample High School', properName: 'Sample High School', address: { city: 'Gainesville', stateAbbreviation: 'FL', address1: '1 School Way', zipCode: '32601' } },
      hometown: { city: 'Gainesville', state: 'Florida', stateAbbreviation: 'FL' } },
    recruitingClass: cls, status: { id: code, description: status }, grade: 80,
    attributes: [{ name: 'rank', value: 0 }, { name: 'positionRank', value: 12 }],
    schools: [{ status: { id: 0, description: 'Undecided' }, team: { $ref: `${CORE}/teams/30?lang=en&region=us` } }]
      .concat(team ? [{ status: { id: code || 1, description: status === 'Undecided' ? 'Verbal' : status }, team: { $ref: `${CORE}/teams/${team}?lang=en&region=us` } }] : []),
  };
}
const coreList = (players) => ({ count: players.length, pageIndex: 1, pageSize: 200, pageCount: 1, items: players.map((p) => ({ $ref: `${CORE}/recruits/${p.id}?lang=en&region=us` })) });
function page247(players, year = 2027) {
  const li = (p) => ` <li class="ri-page__list-item"> <div class="wrapper"> <div class="circle-image-block"><img alt="${p.name}" src="https://s3media.247sports.com/Uploads/x.jpg"></div> <div class="recruit"> <a class="ri-page__name-link" href="//247sports.com/Player/${p.name.toLowerCase().replace(/ /g, '-')}-${p.id + 46000000}/" target="_blank">${p.name}</a> <span class="meta"> Sample (Gainesville, FL) </span> </div> <div class="metrics"> 6-1 / 200 </div> <div class="rating"> <div class="ri-page__star-and-score"> <span class="icon-starsolid yellow"></span><span class="icon-starsolid yellow"></span><span class="icon-starsolid yellow"></span> <span class="score">88</span> </div> <div class="rank"> <a class="natrank" href="#">NA</a> <a class="posrank" href="#">40</a> <a class="sttrank" href="#">60</a> </div> </div> <div class="status"> <p class="commit-date withDate"> ${p.signed ? 'Signed' : 'Commit'} ${p.date || '6/1/2026'} </p> </div> <div class="position"> ${p.pos} </div> </div> </li>`;
  return `<html><body><section class="ri-page__main"><h1 class="ri-page__heading"> Florida ${year} Football Commits <span>(${players.length})</span> </h1><ul class="ri-page__list"> <li class="ri-page__list-item list-header"> <b class="name">Hard Commits (${players.length})</b> </li>${players.map(li).join('')}</ul></section></body></html>`;
}
const DESK = {
  meta: { asOf: '2026-11-29', schema: 1, counts: { '2027:Committed': 3 }, excluded: [],
    classRanks: [{ service: '247Sports Composite', rank: 5, readDate: '2026-11-29', url: 'https://247sports.com/season/2027-football/compositeteamrankings/', classYear: 2027 }] },
  recruits: BASE_PLAYERS.map((p) => ({ name: p.name, position: p.pos, classYear: 2027, status: 'Committed', sources: [`https://www.espn.com/college-sports/football/recruiting/player/_/id/${p.id}`], ratings: [], verified: true })),
};
const espnNews = (articles) => ({ header: 'NCAAF News', articles: articles.map((a, i) => ({ id: 1000 + i, type: 'HeadlineNews', headline: a.title, description: a.description || '', published: a.published || '2026-11-29T15:00:00Z', links: { web: { href: a.url } }, categories: a.categories || [{ type: 'league', description: 'NCAA Football' }] })) });
const rss = (items) => `<?xml version="1.0"?><rss version="2.0"><channel><title>t</title>${items.map((i) => `<item><title>${i.title}</title><link>${i.link}</link><pubDate>${i.date || 'Sun, 29 Nov 2026 15:30:00 GMT'}</pubDate>${i.source ? `<source url="${i.sourceUrl}">${i.source}</source>` : ''}</item>`).join('')}</channel></rss>`;

// URL router -> fetch(). Unknown URLs answer 404, which blocks nothing else.
function router(routes) {
  const calls = [];
  const f = async (url) => {
    calls.push(url);
    for (const [m, r] of routes) {
      if (typeof m === 'string' ? url === m : m.test(url)) {
        const v = typeof r === 'function' ? r(url) : r;
        if (v instanceof Error) throw v;
        return { status: v.status ?? 200, text: async () => (typeof v.body === 'string' ? v.body : JSON.stringify(v.body)) };
      }
    }
    return { status: 404, text: async () => 'not found' };
  };
  f.calls = calls;
  return f;
}
function world({ espn2027 = BASE_PLAYERS, records = {}, on247 = BASE_PLAYERS, espnArticles = [], google = [], teams = {}, extra = [] } = {}) {
  const recs = new Map(espn2027.map((p) => [String(p.id), coreRecord(p)]));
  for (const [id, r] of Object.entries(records)) recs.set(String(id), r);
  return router([
    ...extra,
    [espn.coreClassUrl(2027), { body: coreList(espn2027) }],
    [espn.coreClassUrl(2028), { body: coreList([]) }],
    [/\/recruits\/\d+$/, (u) => { const id = /\/recruits\/(\d+)$/.exec(u)[1]; return recs.has(id) ? { body: recs.get(id) } : { status: 404, body: '{}' }; }],
    [/\/teams\/\d+$/, (u) => { const id = /\/teams\/(\d+)$/.exec(u)[1]; return { body: { id, location: teams[id] || `Team ${id}` } }; }],
    [/www\.espn\.com\/college-sports\/football\/recruiting\/school/, { status: 202, body: '' }],
    [s247.commitsUrl(2027), { body: page247(on247) }],
    [/247sports\.com/, { status: 404, body: 'not found' }], // other 247Sports pages: absent, so the rotation never trips the breaker here
    [news.ESPN_NEWS[0].url, { body: espnNews(espnArticles) }],
    [/site\.api\.espn\.com/, { body: espnNews([]) }],
    [/floridagators\.com/, { status: 403, body: fx('floridagators-incapsula.html') }],
    [news.GOOGLE_NEWS[0].url, { body: rss(google) }],
    [/news\.google\.com/, { body: rss([]) }],
  ]);
}
const run = (fetchImpl, opts = {}) => runWatch({ fetchImpl, now: opts.now || NOW, prev: opts.prev || null, prevEvents: opts.prevEvents || [], desk: opts.desk || DESK, noX: true, ...opts });

// ---------- parsers on the real pages ----------
test('ESPN class page and 247Sports commits page (real captures) both give the 27 Florida 2027 commits in recruits.json', () => {
  const desk = JSON.parse(fs.readFileSync('recruiting/recruits.json', 'utf8'));
  const deskNames = desk.recruits.filter((r) => r.classYear === 2027 && (r.status === 'Committed' || r.status === 'Signed')).map((r) => normName(r.name)).sort();
  assert.equal(deskNames.length, 27);
  const e = espn.parseClassPage(fx('espn-class-2027.html'));
  const s = s247.parseCommits(fx('247-commits-2027.html'));
  assert.equal(e.rows.length, 27); assert.equal(e.count, 27);
  assert.equal(s.rows.length, 27); assert.equal(s.count, 27); assert.equal(s.label, 'Hard Commits (27)');
  assert.deepEqual(e.rows.map((r) => normName(r.name)).sort(), deskNames);
  assert.deepEqual(s.rows.map((r) => normName(r.name)).sort(), deskNames);
  const hiller = s.rows.find((r) => r.name === 'Maxwell Hiller');
  assert.deepEqual({ id: hiller.id, position: hiller.position, height: hiller.height, weight: hiller.weight, stars: hiller.stars, rating: hiller.rating, nationalRank: hiller.nationalRank, status: hiller.status, statusDate: hiller.statusDate }, { id: '46148811', position: 'OT', height: '6-5', weight: 300, stars: 5, rating: 98, nationalRank: 3, status: 'Committed', statusDate: '2026-04-08' });
  const eh = e.rows.find((r) => r.id === '260457');
  assert.deepEqual({ name: eh.name, position: eh.position, positionRank: eh.positionRank, city: eh.city, state: eh.state, height: eh.height, weight: eh.weight, nationalRank: eh.nationalRank, status: eh.status, statusDate: eh.statusDate }, { name: 'Maxwell Hiller', position: 'OT', positionRank: 1, city: 'Coatesville', state: 'PA', height: '6-5', weight: 305, nationalRank: 3, status: 'Committed', statusDate: '2026-04-08' });
});

test('ESPN core API: the class list gives ids, a recruit record gives football facts and drops the school address', () => {
  const list = espn.parseCoreClass(JSON.parse(fx('espn-core-recruits-2027.json')));
  assert.equal(list.ids.length, 27);
  const r = espn.parseCoreRecruit(JSON.parse(fx('espn-core-recruit-260457.json')));
  assert.equal(r.name, 'Maxwell Hiller'); assert.equal(r.floridaStatus, 'Committed'); assert.equal(r.height, '6-5'); assert.equal(r.nationalRank, 3);
  assert.ok(!/1445|19320|address|zip/i.test(JSON.stringify(r)), 'no street address or ZIP');
  assert.equal(espn.espnStatus('Signed'), 'Signed'); assert.equal(espn.espnStatus('Verbal'), 'Committed');
});

test('a signing reads as Signed on both services (ESPN markup from the signed 2026 class, 247Sports status line)', () => {
  const row = '<table><tr class="oddrow player-3540-900009"><td><div class="name"><a href="#"><strong>Riley Example</strong></a></div></td><td>#4 S</td><td>Ocala, FL<br>Sample High School</td><td>6\'1\'\'</td><td>190</td><td></td><td class="sortcell">82</td><td><div class="school-logo"><div class="school-status"><span class="school-name">Florida<br /></span>Signed<br /></div></div></td></tr></table><h4>2027 Player Commits</h4>';
  const e = espn.parseClassPage(row);
  assert.equal(e.rows[0].status, 'Signed'); assert.equal(e.rows[0].statusDate, null); assert.equal(e.rows[0].school, 'Florida');
  assert.deepEqual(s247.statusFrom('<p class="commit-date withDate"> Signed 12/2/2026 </p>'), { status: 'Signed', statusDate: '2026-12-02' });
});

test('bot checks and refusals are recognized, and a refused host is not asked again in the same run', async () => {
  assert.match(detectBlock(200, fx('247-challenge.html')).reason, /Client Challenge/);
  assert.equal(detectBlock(403, fx('floridagators-incapsula.html')).host, true);
  assert.match(detectBlock(200, '').reason, /empty/);
  assert.match(detectBlock(202, '').reason, /202/);
  assert.equal(detectBlock(200, '<rss></rss>'), null);
  const f = router([[/247sports/, { body: fx('247-challenge.html') }]]);
  const c = createClient({ fetchImpl: f });
  const a = await c.get(s247.commitsUrl(2027)); const b = await c.get(s247.commitsUrl(2028));
  assert.equal(a.ok, false); assert.equal(b.ok, false); assert.equal(b.skipped, true);
  assert.equal(f.calls.length, 1, 'the second 247Sports page was not requested');
  await assert.rejects(() => c.get('https://www.gatorcountry.com/feed/'), /blocked publisher/);
});

test('247Sports rotation: the 2027 commits go first every other run, every other page gets a turn, the order of sources never churns', async () => {
  const firsts = Array.from({ length: 10 }, (_, i) => order247(new Date(NOW.getTime() + i * 1200000))[0]);
  assert.equal(firsts.filter((f) => f === 'commits-2027').length, 5);
  assert.deepEqual([...new Set(firsts)].sort(), ['commits-2027', 'commits-2028', 'composite', 'portal', 'rank', 'targets']);
  for (const f of firsts) assert.equal(order247(new Date(0)).length, 6);
  const a = await run(world(), { now: NOW }), b = await run(world(), { now: later(20) });
  assert.deepEqual(Object.keys(a.latest.sources), Object.keys(b.latest.sources));
});

test('no configured source is a blocked publisher, and the parsers never keep photos', () => {
  const urls = [espn.coreClassUrl(2027), espn.classPageUrl(2027), s247.commitsUrl(2027), s247.portalUrl(2027), ...news.ESPN_NEWS.map((f) => f.url), ...news.FG_RSS.map((f) => f.url), ...news.GOOGLE_NEWS.map((f) => f.url)];
  for (const u of urls) assert.ok(!BLOCKED_PUBLISHER.test(decodeURIComponent(u)), u);
  const s = s247.parseCommits(page247(BASE_PLAYERS));
  assert.ok(!/img|jpg|photo|s3media/i.test(JSON.stringify(s)), 'no photo reference in parsed rows');
});

// ---------- change detection ----------
test('baseline: services that match recruits.json produce no events', async () => {
  const r = await run(world());
  assert.equal(r.fresh.length, 0);
  const c = r.latest.classes['2027'];
  assert.equal(c.services.ESPN.count, 3); assert.equal(c.services['247Sports'].count, 3); assert.equal(c.deskCommits, 3);
  assert.equal(c.services.ESPN.ok, true); assert.equal(r.latest.sources['espn-page-2027'].ok, false);
  assert.match(r.md, /No commitment, flip, decommitment, signing or class-rank change/);
});

test('a new commit on both services becomes two events, each confirmed by two outlets, with time, class, source and summary', async () => {
  const base = await run(world());
  const r = await run(world({ espn2027: [...BASE_PLAYERS, NEWBIE], on247: [...BASE_PLAYERS, NEWBIE] }), { now: later(20), prev: base.latest });
  assert.deepEqual(r.fresh.map((e) => [e.type, e.service, e.confirmation]).sort(), [['new_commit', '247Sports', 'two_outlets'], ['new_commit', 'ESPN', 'two_outlets']]);
  const e = r.fresh.find((x) => x.service === 'ESPN');
  assert.equal(e.name, 'Jordan Testcase'); assert.equal(e.classYear, 2027); assert.equal(e.at, later(20).toISOString());
  assert.equal(e.source.url, 'https://www.espn.com/college-sports/football/recruiting/player/_/id/900004');
  assert.match(e.summary, /ESPN lists Jordan Testcase \(RB, Sample, Gainesville, FL\) as a Florida 2027 commitment.*Not in recruits\.json yet\. A verbal commitment, not a signing\./);
  const e247 = r.fresh.find((x) => x.service === '247Sports');
  assert.equal(e247.statusDate, '2026-11-28');
  assert.match(r.md, /NEW COMMIT · \*\*Jordan Testcase\*\* \(2027\) · two outlets/);
});

test('a decommit: gone from both lists, and ESPN\'s own record shows him uncommitted', async () => {
  const base = await run(world());
  const gone = BASE_PLAYERS.slice(0, 2);
  const r = await run(world({ espn2027: gone, on247: gone, records: { 900003: coreRecord({ ...BASE_PLAYERS[2], status: 'Undecided', team: null }) } }), { now: later(20), prev: base.latest });
  assert.deepEqual(r.fresh.map((e) => [e.type, e.service, e.confirmation]).sort(), [['decommit', '247Sports', 'two_outlets'], ['decommit', 'ESPN', 'two_outlets']]);
  assert.match(r.fresh.find((e) => e.service === 'ESPN').summary, /no longer lists Casey Fixture .*uncommitted/);
  assert.equal(r.latest.classes['2027'].services.ESPN.count, 2);
});

test('a flip out: ESPN\'s record shows the player committed elsewhere, named from ESPN\'s team record', async () => {
  const base = await run(world());
  const gone = BASE_PLAYERS.slice(0, 2);
  const r = await run(world({ espn2027: gone, records: { 900003: coreRecord({ ...BASE_PLAYERS[2], team: 61 }) }, teams: { 61: 'Georgia' } }), { now: later(20), prev: base.latest });
  const e = r.fresh.find((x) => x.type === 'flip_out');
  assert.ok(e, JSON.stringify(r.fresh)); assert.equal(e.to, 'Georgia'); assert.match(e.summary, /commitment to Georgia/);
  assert.equal(e.confirmation, 'single_outlet', '247Sports still lists him');
});

test('a list that drops a player while his own record still says Florida is a lag, not a decommit', async () => {
  const base = await run(world());
  const r = await run(world({ espn2027: BASE_PLAYERS.slice(0, 2), records: { 900003: coreRecord(BASE_PLAYERS[2]) } }), { now: later(20), prev: base.latest });
  assert.equal(r.fresh.length, 0);
  assert.equal(r.latest.classes['2027'].services.ESPN.count, 3);
});

test('a signing: ESPN and 247Sports both show signed; the summary keeps the FloridaGators.com rule', async () => {
  const base = await run(world());
  const signed = [BASE_PLAYERS[0], BASE_PLAYERS[1], { ...BASE_PLAYERS[2], status: 'Signed', signed: true, date: '12/2/2026' }];
  const r = await run(world({ espn2027: signed, on247: signed }), { now: later(20), prev: base.latest });
  const types = r.fresh.map((e) => [e.type, e.service, e.confirmation]).sort();
  assert.deepEqual(types, [['signed', '247Sports', 'two_outlets'], ['signed', 'ESPN', 'two_outlets']]);
  assert.match(r.fresh[0].summary, /signed with Florida .*only with FloridaGators\.com/);
});

test('a source failure keeps the last good data and raises nothing; all sources failing wipes nothing', async () => {
  const base = await run(world());
  const down = router([[/.*/, () => new Error('network down')]]);
  const r = await run(down, { now: later(20), prev: base.latest });
  assert.equal(r.fresh.length, 0);
  const c = r.latest.classes['2027'];
  assert.equal(c.services.ESPN.stale, true); assert.equal(c.services.ESPN.count, 3); assert.equal(c.services['247Sports'].commits.length, 3);
  assert.ok(Object.values(r.latest.sources).every((s) => !s.ok));
  assert.equal(r.latest.sources['espn-api-2027'].lastOkAt, NOW.toISOString(), 'last good read is remembered');
  // The run after the outage diffs against the last good data: still nothing new.
  const back = await run(world(), { now: later(40), prev: r.latest });
  assert.equal(back.fresh.length, 0);
});

test('a page that suddenly loses most of its players is treated as a read error, not a wave of decommitments', async () => {
  const ten = Array.from({ length: 10 }, (_, i) => P(900100 + i, `Prospect ${['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliet'][i]}`, 'WR'));
  const desk = { ...DESK, recruits: ten.map((p) => ({ name: p.name, position: 'WR', classYear: 2027, status: 'Committed', sources: ['https://example.com'], ratings: [], verified: true })) };
  const base = await run(world({ espn2027: ten, on247: ten }), { desk });
  const r = await run(world({ espn2027: ten, on247: ten.slice(0, 2) }), { desk, now: later(20), prev: base.latest });
  assert.equal(r.fresh.length, 0);
  assert.match(r.latest.classes['2027'].services['247Sports'].suspect, /vanished at once/);
});

test('dedup: the same change seen again, or the same story under two links, is reported once', async () => {
  const article = { title: 'Florida lands commitment from four-star Jordan Testcase', url: 'https://www.espn.com/college-football/story/_/id/1/x', published: '2026-11-29T16:00:00Z' };
  const google = [{ title: 'Florida lands commitment from four-star Jordan Testcase - ESPN', link: 'https://news.google.com/rss/articles/abc?oc=5', source: 'ESPN', sourceUrl: 'https://www.espn.com' }];
  const w = () => world({ espn2027: [...BASE_PLAYERS, NEWBIE], espnArticles: [article], google });
  const first = await run(w());
  assert.deepEqual(first.fresh.map((e) => e.type).sort(), ['new_commit', 'new_headline'], 'ESPN and Google carried one story; 247Sports does not list him');
  assert.equal(first.fresh.find((e) => e.type === 'new_headline').confirmation, 'single_outlet', 'the ESPN copy wins over the Google tip');
  const second = await run(w(), { now: later(20), prev: first.latest, prevEvents: first.allEvents });
  assert.equal(second.fresh.length, 0);
  // Recommitting after a decommitment is a new event, not a duplicate.
  const outRecords = { 900004: coreRecord({ ...NEWBIE, status: 'Undecided', team: null }) };
  const third = await run(world({ records: outRecords }), { now: later(40), prev: second.latest, prevEvents: second.allEvents });
  assert.ok(third.fresh.some((e) => e.type === 'decommit' && e.name === 'Jordan Testcase'));
  const fourth = await run(w(), { now: later(60), prev: third.latest, prevEvents: third.allEvents });
  assert.ok(fourth.fresh.some((e) => e.type === 'new_commit' && e.service === 'ESPN' && e.name === 'Jordan Testcase'));
});

test('Gator Country is dropped everywhere: by link, by outlet and by title', async () => {
  const google = [
    { title: 'Florida flips four-star target', link: 'https://www.gatorcountry.com/story/1', source: 'Gator Country', sourceUrl: 'https://www.gatorcountry.com' },
    { title: 'Gators recruiting: what Gator Country is hearing on a commitment', link: 'https://news.google.com/rss/articles/zzz', source: 'Some Site', sourceUrl: 'https://example.com' },
    { title: 'Florida lands commitment from three-star safety', link: 'https://news.google.com/rss/articles/ok1', source: 'On3', sourceUrl: 'https://www.on3.com' },
  ];
  const r = await run(world({ google }));
  const all = JSON.stringify(r.latest) + r.md + JSON.stringify(r.fresh) + JSON.stringify(r.portal);
  assert.ok(!/gator\s*country|gatorcountry/i.test(all));
  const h = r.fresh.find((e) => e.type === 'new_headline');
  assert.equal(h.confirmation, 'tip'); assert.equal(h.source.name, 'On3 (via Google News)');
});

test('transfer-portal headlines become portal events in their own section and in portal.json', async () => {
  const espnArticles = [{ title: 'Florida QB Taylor Placeholder enters transfer portal', url: 'https://www.espn.com/college-football/story/_/id/2/y', published: '2026-11-29T14:00:00Z' }];
  const google = [{ title: 'Gators land commitment from Texas transfer WR Morgan Mockup', link: 'https://news.google.com/rss/articles/p2', source: 'On3', sourceUrl: 'https://www.on3.com' }];
  const r = await run(world({ espnArticles, google }));
  const out = r.fresh.find((e) => e.type === 'portal_entry_out'), inn = r.fresh.find((e) => e.type === 'portal_commit_in');
  assert.equal(out.confirmation, 'single_outlet'); assert.equal(out.name, 'Taylor Placeholder');
  assert.equal(inn.confirmation, 'tip'); assert.equal(inn.name, 'Morgan Mockup');
  assert.equal(r.portal.leads.length, 2); assert.equal(r.portal.counts.portal_entry_out, 1);
  assert.ok(r.latest.portal.leads.length === 2 && !r.latest.portal.schema);
  const md = r.md.split('## Transfer portal')[1].split('## X leads')[0];
  assert.match(md, /PORTAL ENTRY OUT · \*\*Taylor Placeholder\*\*/); assert.match(md, /PORTAL COMMIT IN · \*\*Morgan Mockup\*\*/);
  assert.equal(news.portalKind('Florida State lands transfer QB'), null);
  assert.equal(news.headlineName("'He just seems to amaze me': Avery Sample's mother on his path to Florida", [{ key: 'avery sample', name: 'Avery Sample', classYear: 2027 }]).name, 'Avery Sample', 'a possessive still names the player');
  assert.equal(news.headlineName('Ex-Florida QB DJ Lagway Has Transfer Decision at Baylor').name, 'DJ Lagway', 'a Title Case verb ends the name');
  assert.equal(news.portalKind('Florida hosting Oregon transfer DL on visit'), 'portal_target');
});

test('class rank: a change against recruits.json and against the last read is one event each, never repeated', () => {
  const desk = deskIndex(DESK);
  const cls = (rank) => ({ classes: { 2027: { services: {}, classRanks: { '247Sports Composite': { ok: true, baseline: true, rank, url: 'https://247sports.com/season/2027-football/compositeteamrankings/' } } }, 2028: { services: {} } }, portal: { services: {} } });
  const ev1 = buildEvents({ prev: null, cur: cls(4), desk, departures: {}, headlines: [], now: NOW });
  assert.equal(ev1.length, 1); assert.equal(ev1[0].type, 'rank_change'); assert.equal(ev1[0].from, 5); assert.equal(ev1[0].to, 4); assert.match(ev1[0].summary, /up from No\. 5 in recruits\.json/);
  assert.equal(buildEvents({ prev: cls(4), cur: cls(4), desk, departures: {}, headlines: [], prevEvents: ev1, now: later(20) }).length, 0);
  const ev3 = buildEvents({ prev: cls(4), cur: cls(6), desk, departures: {}, headlines: [], prevEvents: ev1, now: later(40) });
  assert.equal(ev3.length, 1); assert.match(ev3[0].summary, /No\. 6.*down from No\. 4 at the last read/);
  // The real 247Sports team-rankings page (trimmed capture): Florida No. 10, 261.24 points, 27 commits, as in recruits.json.
  assert.deepEqual(s247.parseTeamRankings(fx('247-teamrankings-2027.html'), 2027), { rank: 10, points: 261.24, commits: 27, teams: 25 });
  const three = '<ul>' + fx('247-teamrankings-2027.html').split('<li class="rankings-page__list-item').slice(1, 4).map((x) => '<li class="rankings-page__list-item' + x).join('') + '</ul>';
  assert.match(s247.parseTeamRankings(three, 2027).error, /layout unrecognized/);
});

test('NEW.md lists the last 24 hours newest first, with the lead-not-fact rule and every source', async () => {
  const mk = (at, type, name) => ({ id: at, at, type, name, classYear: 2027, confirmation: 'single_outlet', summary: `${name} test.`, source: { name: 'ESPN', url: 'https://www.espn.com/x' } });
  const base = await run(world());
  const md = renderNew(base.latest, [mk('2026-11-28T10:00:00Z', 'new_commit', 'Old News'), mk('2026-11-29T12:00:00Z', 'new_commit', 'Earlier Today'), mk('2026-11-29T17:00:00Z', 'decommit', 'Latest One')], NOW);
  assert.ok(!md.includes('Old News'), 'older than 24 hours');
  assert.ok(md.indexOf('Latest One') < md.indexOf('Earlier Today'), 'newest first');
  assert.match(md, /A watch event is a lead, not a publishable fact/);
  assert.match(md, /\*\*12 p\.m\.\*\* · DECOMMIT · \*\*Latest One\*\*/);
  for (const s of Object.values(base.latest.sources)) assert.ok(md.includes(s.label), s.label);
  assert.match(md, /\| 2027 \| 3 committed \| 3 commits/);
});

test('files are rewritten only for a material change or the heartbeat; events append; nothing private is stored', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-out-'));
  const a = await run(world({ espn2027: [...BASE_PLAYERS, NEWBIE] }));
  assert.deepEqual(writeOutputs(dir, a, { prev: null, now: NOW }).sort(), [FILES.events, FILES.latest, FILES.md, FILES.portal].sort());
  const prev = JSON.parse(fs.readFileSync(path.join(dir, FILES.latest), 'utf8'));
  const b = await run(world({ espn2027: [...BASE_PLAYERS, NEWBIE] }), { now: later(20), prev, prevEvents: readEvents(path.join(dir, FILES.events)) });
  assert.equal(b.fresh.length, 0);
  assert.equal(fingerprint(prev), fingerprint(b.latest), 'only timestamps moved');
  assert.deepEqual(writeOutputs(dir, b, { prev, prevPortal: JSON.parse(fs.readFileSync(path.join(dir, FILES.portal), 'utf8')), prevMd: fs.readFileSync(path.join(dir, FILES.md), 'utf8'), now: later(20) }), []);
  const hb = await run(world({ espn2027: [...BASE_PLAYERS, NEWBIE] }), { now: later(200), prev, prevEvents: readEvents(path.join(dir, FILES.events)) });
  assert.ok(writeOutputs(dir, hb, { prev, now: later(200) }).includes(FILES.latest), 'heartbeat after 3 hours');
  assert.equal(readEvents(path.join(dir, FILES.events)).length, a.fresh.length);
  const stored = fs.readdirSync(dir).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  assert.ok(!/address|zipCode|32601|School Way|<img|s3media|photo|headshot|twitter\.com|instagram/i.test(stored), 'no private detail or photo stored');
  assert.ok(/"rules": "skills\/gatorbait-writer\/references\/RECRUITING-DESK\.md"/.test(stored) && fs.existsSync(RULES));
});

// ---------- the data branch ----------
test('branch merge: events union by id in time order; a file only one side changed takes that side', () => {
  const ev = (id, at) => JSON.stringify({ id, at });
  assert.equal(mergeEvents([ev('a', '1'), ev('c', '3')].join('\n') + '\n', [ev('b', '2'), ev('a', '1')].join('\n') + '\n'), [ev('a', '1'), ev('b', '2'), ev('c', '3')].join('\n') + '\n');
  const base = { 'latest.json': 'L0', 'events.ndjson': ev('a', '1') + '\n' };
  const ours = { 'latest.json': 'L0', 'events.ndjson': ev('a', '1') + '\n' + ev('o', '5') + '\n' };
  const theirs = { 'latest.json': 'L1', 'events.ndjson': ev('a', '1') + '\n' + ev('t', '4') + '\n', 'x-state.json': '{}' };
  const m = mergeFiles(base, ours, theirs);
  assert.equal(m['latest.json'], 'L1', 'we did not change it, so theirs stands');
  assert.equal(m['x-state.json'], '{}', 'a file only they have is kept');
  assert.equal(m['events.ndjson'], [ev('a', '1'), ev('t', '4'), ev('o', '5')].join('\n') + '\n');
});

test('branch publish: creates data/recruiting-watch on first use, skips unchanged output, never touches main, merges a newer tip', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-git-'));
  const g = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const ident = ['-c', 'user.name=t', '-c', 'user.email=t@example.com'];
  g(tmp, 'init', '--quiet', '--bare', 'remote.git');
  for (const w of ['a', 'b']) { g(tmp, 'clone', '--quiet', path.join(tmp, 'remote.git'), w); g(path.join(tmp, w), 'config', 'user.name', 'bot'); g(path.join(tmp, w), 'config', 'user.email', 'bot@example.com'); }
  const A = path.join(tmp, 'a'), B = path.join(tmp, 'b');
  fs.writeFileSync(path.join(A, 'README'), 'main');
  g(A, ...ident, 'add', 'README'); g(A, ...ident, 'commit', '--quiet', '-m', 'main'); g(A, 'push', '--quiet', 'origin', 'HEAD:refs/heads/main');
  const mainBefore = g(A, 'rev-parse', 'origin/main');
  const quiet = () => {};
  assert.equal(restore({ cwd: A, dir: 'recruiting/watch', log: quiet }).base, null);
  fs.writeFileSync(path.join(A, 'recruiting/watch/latest.json'), '{"n":1}\n');
  fs.writeFileSync(path.join(A, 'recruiting/watch/events.ndjson'), '{"id":"e1","at":"2026-11-29T17:00:00Z"}\n');
  const first = publish({ cwd: A, dir: 'recruiting/watch', log: quiet });
  assert.equal(first.pushed, true);
  assert.deepEqual(g(A, 'ls-tree', '-r', '--name-only', first.commit).split('\n').sort(), ['recruiting/watch/events.ndjson', 'recruiting/watch/latest.json']);
  assert.equal(publish({ cwd: A, dir: 'recruiting/watch', log: quiet }).pushed, false, 'unchanged output is not pushed');
  // Writer B restores, writer A publishes again, then B publishes: B's commit lands on A's tip with both events.
  restore({ cwd: B, dir: 'recruiting/watch', log: quiet });
  fs.appendFileSync(path.join(A, 'recruiting/watch/events.ndjson'), '{"id":"e2","at":"2026-11-29T17:20:00Z"}\n');
  assert.equal(publish({ cwd: A, dir: 'recruiting/watch', log: quiet }).pushed, true);
  fs.appendFileSync(path.join(B, 'recruiting/watch/events.ndjson'), '{"id":"e3","at":"2026-11-29T17:25:00Z"}\n');
  fs.writeFileSync(path.join(B, 'recruiting/watch/x-state.json'), '{"schema":1}\n');
  const pb = publish({ cwd: B, dir: 'recruiting/watch', log: quiet });
  assert.equal(pb.pushed, true); assert.equal(pb.merged, true);
  const events = g(B, 'show', `${pb.commit}:recruiting/watch/events.ndjson`).split('\n').map((l) => JSON.parse(l).id);
  assert.deepEqual(events, ['e1', 'e2', 'e3']);
  assert.equal(g(B, 'show', `${pb.commit}:recruiting/watch/x-state.json`), '{"schema":1}');
  assert.equal(g(A, 'ls-remote', 'origin', 'refs/heads/main').split(/\s+/)[0], mainBefore, 'main is untouched');
});

test('the workflow runs every 20 minutes without overlap, keeps X off, and publishes only to the data branch', () => {
  const y = fs.readFileSync('.github/workflows/recruiting-watch.yml', 'utf8');
  assert.match(y, /cron: '\*\/20 \* \* \* \*'/); assert.match(y, /workflow_dispatch/);
  assert.match(y, /concurrency:\s*\n\s*group: recruiting-watch\s*\n\s*cancel-in-progress: false/);
  assert.match(y, /contents: write/); assert.ok(!/pages: write/.test(y));
  assert.match(y, /RECRUITING_WATCH_X: 'off'/);
  assert.match(y, /node-version: '22'/);
  assert.match(y, /watch-branch\.mjs restore/); assert.match(y, /watch-branch\.mjs publish/);
  assert.match(y, /node --test tools\/recruiting\/watch\.test\.mjs tools\/recruiting\/watch-sources\/x\.test\.mjs/);
  assert.ok(!/git push(?! --quiet)/.test(y) && !/refs\/heads\/main|branches: \[main\]\s*\n\s*paths:[\s\S]*recruiting\/watch\//.test(y));
});

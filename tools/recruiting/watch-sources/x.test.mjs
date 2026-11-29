// X source tests. Every request goes to a mocked transport: no live X call is ever made here or in CI.
// Run from the repo root: node --test tools/recruiting/watch-sources/x.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildQueries, runX, formatLead, mergeXState, emptyState, monthPosts, QUERY_MAX, OFFICIAL, HASHTAGS, REPORTERS, MONTHLY_POST_GUARD, EXCERPT_MAX } from './x.mjs';
import { runWatch, writeOutputs, FILES } from '../watch.mjs';

const NOW = new Date('2026-11-29T17:20:00Z');
const PROXY = { HTTPS_PROXY: 'http://127.0.0.1:9' }; // only has to exist; the mocked transport never connects
const post = (id, text, author = 'a' + id) => ({ id: String(id), text, author_id: author, created_at: '2026-11-29T16:00:00.000Z' });
const ok = (posts, { next = null, users } = {}) => ({ status: 200, text: JSON.stringify({ data: posts.length ? posts : undefined, includes: { users: users || posts.map((p) => ({ id: p.author_id, username: 'u' + String(p.author_id).slice(-6) })) }, meta: { result_count: posts.length, ...(posts.length ? { newest_id: posts[0].id, oldest_id: posts[posts.length - 1].id } : {}), ...(next ? { next_token: next } : {}) } }) });
function transport(fn) { const calls = []; const f = async (url) => { calls.push(new URL(url)); return fn(calls.length, new URL(url)); }; f.calls = calls; return f; }
const quiet = () => {};

test('queries: each is under 512 characters, leaves out retweets and replies, and uses only handles read from their sources', () => {
  const qs = buildQueries();
  assert.ok(qs.length >= 3);
  for (const q of qs) {
    assert.ok(q.query.length < QUERY_MAX, `${q.id} is ${q.query.length} characters`);
    assert.match(q.query, /-is:retweet -is:reply$/);
    assert.ok(!/gator\s*country|gatorcountry/i.test(q.query));
  }
  const official = qs.find((q) => q.id === 'official').query;
  for (const h of ['@GatorsFB', '@GatorsMBK', '@GatorsWBK', '#GoGators']) assert.ok(official.includes(h), h);
  assert.match(official, /committed/); assert.match(official, /decommit/); assert.match(official, /flip/); assert.match(official, /"transfer portal"/);
  assert.match(official, /-offer -offers -offered -visit -visits -visiting/, 'offer and visit posts are left out');
  const from = qs.flatMap((q) => [...q.query.matchAll(/from:(\w+)/g)].map((m) => m[1]));
  assert.deepEqual(from.sort(), REPORTERS.map((r) => r.handle).sort());
  for (const r of REPORTERS) assert.match(r.bio, /^https:\/\/www\.(on3\.com|si\.com)\//, `${r.handle} comes from the reporter's own bio page`);
  for (const a of [...OFFICIAL, ...HASHTAGS]) assert.ok(a.seen.every((u) => u.startsWith('https://floridagators.com/')), 'official accounts come from FloridaGators.com');
  assert.match(qs.find((q) => q.id.startsWith('national')).query, /\(Florida OR Gators OR Gator OR UF OR #GoGators\)/);
});

test('since_id: the first run looks back with start_time, saves the newest id, and the next run asks only for newer posts', async () => {
  const t1 = transport(() => ok([post('1862000000000000005', 'Committed to @GatorsFB'), post('1862000000000000003', 'Florida commit')]));
  const r1 = await runX({ state: null, now: NOW, env: PROXY, request: t1, log: quiet });
  assert.equal(r1.status, 'ok');
  for (const u of t1.calls) { assert.ok(u.searchParams.get('start_time')); assert.equal(u.searchParams.get('since_id'), null); assert.equal(u.searchParams.get('max_results'), '25'); assert.equal(u.hostname, 'api.x.com'); }
  assert.equal(t1.calls[0].searchParams.get('start_time'), '2026-11-29T11:20:00Z');
  for (const q of buildQueries()) assert.equal(r1.state.queries[q.id].sinceId, '1862000000000000005');
  const saved = JSON.parse(JSON.stringify(r1.state)); // what x-state.json holds
  const t2 = transport(() => ok([]));
  const r2 = await runX({ state: saved, now: new Date(NOW.getTime() + 3600000), env: PROXY, request: t2, log: quiet });
  for (const u of t2.calls) { assert.equal(u.searchParams.get('since_id'), '1862000000000000005'); assert.equal(u.searchParams.get('start_time'), null, 'since_id is never combined with start_time'); }
  assert.equal(r2.state.queries.official.sinceId, '1862000000000000005', 'no newer post keeps the old since_id');
});

test('pages: at most two per query per run, even when X offers more', async () => {
  const t = transport((n) => ok([post(1000 + n, 'Gators commit news')], { next: 'more' }));
  const r = await runX({ state: null, now: NOW, env: PROXY, request: t, log: quiet });
  assert.equal(t.calls.length, buildQueries().length * 2);
  assert.ok(t.calls.filter((u) => u.searchParams.get('pagination_token') === 'more').length === buildQueries().length);
  assert.equal(r.state.ledger['2026-11'].posts, t.calls.length);
});

test('budget guard: stops at 8,000 posts in a calendar month, never above, and logs posts and dollars every run', async () => {
  const at = (posts) => ({ ...emptyState(), ledger: { '2026-11': { runs: [{ id: 'earlier', at: '2026-11-02T00:00:00Z', posts, requests: 300 }] } } });
  const full = transport(() => ok([]));
  const r = await runX({ state: at(7990), now: NOW, env: PROXY, request: full, log: quiet });
  assert.equal(r.status, 'budget'); assert.equal(full.calls.length, 0);
  assert.ok(r.lines.some((l) => /x: month-to-date 7,990 posts \(\$39\.95\) of the 8,000-post guard \(\$40\.00\); console cap \$50/.test(l)));
  const posts25 = Array.from({ length: 25 }, (_, i) => post(5000 + i, 'Florida commitment'));
  const near = transport(() => ok(posts25, { next: 'n' }));
  const r2 = await runX({ state: at(7950), now: NOW, env: PROXY, request: near, log: quiet });
  assert.equal(near.calls.length, 2, '7,950 + 25 + 25 = 8,000, then stop');
  assert.equal(monthPosts(r2.state, '2026-11'), MONTHLY_POST_GUARD);
  assert.equal(r2.status, 'budget');
  const dec = transport(() => ok([]));
  const r3 = await runX({ state: r2.state, now: new Date('2026-12-01T05:00:00Z'), env: PROXY, request: dec, log: quiet });
  assert.equal(r3.status, 'ok', 'a new month starts at zero'); assert.ok(dec.calls.length > 0);
});

test('skip paths: 401, 402, 403, a network error, no proxy and the off switch end X quietly with one line', async () => {
  for (const status of [401, 402, 403]) {
    const t = transport(() => ({ status, text: '{"title":"Unauthorized"}' }));
    const r = await runX({ state: null, now: NOW, env: PROXY, request: t, log: quiet });
    assert.equal(r.status, 'unavailable'); assert.equal(r.reason, String(status)); assert.equal(t.calls.length, 1);
    assert.ok(r.lines.includes(`x: unavailable (${status})`)); assert.equal(r.changed, false); assert.deepEqual(r.leads, []);
  }
  const boom = await runX({ state: null, now: NOW, env: PROXY, request: async () => { throw new Error('reset'); }, log: quiet });
  assert.equal(boom.status, 'unavailable'); assert.ok(boom.lines.includes('x: unavailable (network error)'));
  const never = transport(() => { throw new Error('must not be called'); });
  const noProxy = await runX({ state: null, now: NOW, env: {}, request: never, log: quiet });
  assert.equal(noProxy.status, 'unavailable'); assert.ok(noProxy.lines.includes('x: unavailable (no proxy)'));
  const off = await runX({ state: null, now: NOW, env: { ...PROXY, RECRUITING_WATCH_X: 'off' }, request: never, log: quiet });
  assert.equal(off.status, 'off'); assert.ok(off.lines.includes('x: off (RECRUITING_WATCH_X=off)'));
  assert.equal(never.calls.length, 0);
});

test('leads: URL, author, time, query, an excerpt of at most 280 characters, needs_verification, and nothing personal', async () => {
  const long = 'Blessed to announce I am 100% committed to the University of Florida @GatorsFB. '.repeat(6);
  const users = [{ id: 'a9', username: 'Sample_Recruit', name: 'Sample Recruit', location: 'Somewhere, FL', public_metrics: { followers_count: 1234 }, profile_image_url: 'https://pbs.twimg.com/x.jpg', description: 'bio' }];
  const t = transport((n) => (n === 1 ? ok([post('1862000000000000009', long, 'a9')], { users }) : ok([])));
  const r = await runX({ state: null, now: NOW, env: PROXY, request: t, log: quiet, known: [{ key: 'sample recruit', name: 'Sample Recruit', classYear: 2028 }] });
  assert.equal(r.leads.length, 1);
  const l = r.leads[0];
  assert.equal(l.type, 'x_lead'); assert.equal(l.url, 'https://x.com/Sample_Recruit/status/1862000000000000009'); assert.equal(l.author, '@Sample_Recruit');
  assert.equal(l.createdAt, '2026-11-29T16:00:00.000Z'); assert.equal(l.query, 'official'); assert.equal(l.needs_verification, true); assert.equal(l.confirmation, 'tip');
  assert.ok(l.excerpt.length <= EXCERPT_MAX && l.excerpt.endsWith('…'));
  assert.ok(!/1234|Somewhere|pbs\.twimg|followers|location|profile_image|"bio"/.test(JSON.stringify(l)), 'no follower count, location, photo or bio');
  const fields = new URL(t.calls[0]).searchParams;
  assert.equal(fields.get('user.fields'), 'username'); assert.equal(fields.get('tweet.fields'), 'created_at,author_id');
  assert.equal(fields.get('expansions'), 'author_id');
  const f = formatLead(post(7, 'short'), null, { id: 'q', label: 'Q' }, NOW);
  assert.equal(f.url, 'https://x.com/i/web/status/7'); assert.equal(f.author, null);
});

test('posts not about Florida from national reporters, and any Gator Country post, are dropped (still counted as billed)', async () => {
  const t = transport((n, u) => (/from:Hayesfawcett3/.test(u.searchParams.get('query')) && n <= 4
    ? ok([post(301, 'BREAKING: Four-star WR commits to Florida State'), post(302, 'Florida lands a commitment from a four-star edge'), post(303, 'Per Gator Country, a flip is coming')])
    : ok([])));
  const r = await runX({ state: null, now: NOW, env: PROXY, request: t, log: quiet });
  assert.deepEqual(r.leads.map((l) => l.excerpt), ['Florida lands a commitment from a four-star edge']);
  assert.equal(r.state.ledger['2026-11'].posts, 3);
});

test('two copies of the state merge without losing a run or moving since_id backward', () => {
  const a = { ...emptyState(), queries: { official: { sinceId: '100', lastRunAt: '2026-11-29T10:00:00Z' } }, ledger: { '2026-11': { runs: [{ id: 'r1', at: '1', posts: 10, requests: 1 }] } } };
  const b = { ...emptyState(), queries: { official: { sinceId: '250', lastRunAt: '2026-11-29T11:00:00Z' } }, ledger: { '2026-11': { runs: [{ id: 'r1', at: '1', posts: 10, requests: 1 }, { id: 'r2', at: '2', posts: 5, requests: 1 }] } } };
  const m = mergeXState(a, b);
  assert.equal(m.queries.official.sinceId, '250'); assert.equal(m.ledger['2026-11'].posts, 15); assert.equal(m.ledger['2026-11'].runs.length, 2);
});

test('in the watch, X leads become x_lead events and a NEW.md section, and x-state.json is written only after X ran', async () => {
  const desk = { meta: { asOf: '2026-11-29', schema: 1, classRanks: [], counts: {} }, recruits: [] };
  const offline = async () => ({ status: 404, text: async () => '' });
  const t = transport((n) => (n === 1 ? ok([post('1862000000000000011', 'Committed!! @GatorsFB')]) : ok([])));
  const res = await runWatch({ fetchImpl: offline, now: NOW, desk, env: PROXY, xRequest: t });
  const x = res.fresh.filter((e) => e.type === 'x_lead');
  assert.equal(x.length, 1);
  assert.match(res.md.split('## X leads')[1].split('## Headlines')[0], /X LEAD · tip: @u000011 posted: Committed!! @GatorsFB/);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-x-'));
  assert.ok(writeOutputs(dir, res, { prev: null, now: NOW }).includes(FILES.x));
  const skipped = await runWatch({ fetchImpl: offline, now: NOW, desk, env: {}, xRequest: t });
  assert.equal(skipped.latest.x.status, 'unavailable');
  assert.ok(!writeOutputs(fs.mkdtempSync(path.join(os.tmpdir(), 'watch-x-')), skipped, { prev: null, now: NOW }).includes(FILES.x));
  const again = await runWatch({ fetchImpl: offline, now: NOW, desk, env: PROXY, xRequest: transport(() => ok([post('1862000000000000011', 'Committed!! @GatorsFB')])), prevEvents: res.allEvents, xState: res.xResult.state });
  assert.equal(again.fresh.filter((e) => e.type === 'x_lead').length, 0, 'a post already logged is not a new lead');
});

// X (Twitter) recent search for Florida recruiting and transfer-portal leads. Approved by Brenden on Nov. 29, 2026,
// capped at $50 a month in the X console; this module stops itself at 8,000 posts a month (about $40).
//
// Auth: no key lives in code, config or tests. The adapter runs in a Claude cloud session whose HTTPS proxy injects the
// Authorization header for api.x.com; requests carry "Bearer proxy-injected" as a placeholder the proxy replaces.
// Node's fetch ignores HTTPS_PROXY, so requests go through curl, which honors it and the proxy's CA bundle.
// GitHub Actions has no proxy and no key, so X is always skipped there (the workflow also sets RECRUITING_WATCH_X=off).
//
// Docs read Nov. 29, 2026 (docs.x.com): GET /2/tweets/search/recent covers the last 7 days; max_results 10-100;
// since_id is supported and is not combined with start_time; self-serve queries up to 512 characters; $0.005 per post
// returned, only successful responses are billed, and one post is not billed twice in a UTC day.
//
// Every hit is an x_lead event: a lead, never a fact (RECRUITING-DESK.md). A post from a player's own account counts as
// his own announcement only after the desk confirms the account is his. Stored per post: URL, author handle, time,
// matched query and an excerpt of up to 280 characters. No follower counts, locations, photos or profile details are
// requested or stored.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { UA, BLOCKED_PUBLISHER } from './http.mjs';
import { normName } from './text.mjs';
import { FLORIDA, guessSport } from './news.mjs';

export const X_SEARCH = 'https://api.x.com/2/tweets/search/recent';
export const PRICE_PER_POST = 0.005;
export const MONTHLY_POST_GUARD = 8000;
export const CONSOLE_CAP_DOLLARS = 50;
export const MAX_RESULTS = 25;
export const MAX_PAGES = 2;
export const QUERY_MAX = 512;
export const FIRST_LOOKBACK_HOURS = 6;
export const EXCERPT_MAX = 280;

// Florida's official accounts, taken from FloridaGators.com, not guessed. The site's Incapsula wall blocks direct reads
// (curl, scripts and WebFetch get a challenge or a bare title), so the text was read through the search index of the
// pages below on Nov. 29, 2026. Re-check them in a browser when convenient.
export const OFFICIAL = [
  { handle: 'GatorsFB', sport: 'football', seen: ['https://floridagators.com/documents/download/2026/8/12/2026_Football_Media_Guide.pdf', 'https://floridagators.com/news/2024/12/3/football-gators-on-roll-with-national-signing-day-here-floridagators-com-has-you-covered'] },
  { handle: 'GatorsMBK', sport: 'mens-basketball', seen: ['https://floridagators.com/news/2026/11/19/mens-basketball-gators-en-mass-lay-it-on-line-in-win-over-wvu-nov-19-2026'] },
  { handle: 'GatorsWBK', sport: 'womens-basketball', seen: ['https://floridagators.com/documents/2026/1/16/2026_01_18_Gators_WBK_Game_Notes.pdf', 'https://floridagators.com/news/2015/7/28/30994'] },
];
export const HASHTAGS = [
  { tag: 'GoGators', seen: ['https://floridagators.com/documents/download/2026/8/12/2026_Football_Media_Guide.pdf', 'https://floridagators.com/news/2026/11/14/womens-basketball-gators-travel-to-tallahassee-for-sunday-showdown-with-florida-state'] },
];
// Reporters at outlets the desk already cites. Each handle was read from the reporter's own bio page on Nov. 29, 2026.
// beat: covers Florida, so posts need only a recruiting or portal term. National reporters also need a Florida term.
export const REPORTERS = [
  { handle: 'Corey_Bender', name: 'Corey Bender', outlet: 'On3 Gators Online', bio: 'https://www.on3.com/user/coreybender/', beat: true },
  { handle: 'Blake_Alderman', name: 'Blake Alderman', outlet: 'On3 Gators Online', bio: 'https://www.on3.com/user/blake-alderman/', beat: true },
  { handle: 'NiebuhrOn3', name: 'Keith Niebuhr', outlet: 'On3 Gators Online', bio: 'https://www.on3.com/user/keith-niebuhr/', beat: true },
  { handle: 'ZachAbolverdi', name: 'Zach Abolverdi', outlet: 'On3 Gators Online', bio: 'https://www.on3.com/user/zachabolverdi/', beat: true },
  { handle: 'delatorre', name: 'Nick de la Torre', outlet: 'On3 Gators Online', bio: 'https://www.on3.com/user/nickdelatorre/', beat: true },
  { handle: 'camparker25', name: 'Cam Parker', outlet: 'Florida Gators On SI (All Gators)', bio: 'https://www.si.com/college/florida/author/cam-parker', beat: true },
  { handle: 'Hayesfawcett3', name: 'Hayes Fawcett', outlet: 'On3/Rivals (national)', bio: 'https://www.on3.com/user/hayes-fawcett/', beat: false },
  { handle: 'swiltfong_', name: 'Steve Wiltfong', outlet: 'On3/Rivals (national)', bio: 'https://www.on3.com/user/stevewiltfong/', beat: false },
];
// Outlets whose reporters are not in the queries yet, and why. Add a handle only from the reporter's own bio page.
export const PENDING = [
  { outlet: '247Sports (Swamp247)', why: 'reporter bio pages answered with a bot check on Nov. 29, 2026; Swamp247 bylines include Zach Goodall, Graham Hall and Jacob Rudner' },
  { outlet: 'ESPN', why: 'contributor pages (for example espn.com/contributor/pete-thamel) do not link an X account' },
];

const TAIL = '-is:retweet -is:reply';
const COMMIT_TERMS = '(commit OR commits OR committed OR commitment OR "100% committed" OR decommit OR decommits OR decommitted OR flip OR flips OR flipped OR "transfer portal" OR portal)';
const NO_OFFERS_OR_VISITS = '-offer -offers -offered -visit -visits -visiting';
const BEAT_TERMS = '(commit OR commits OR committed OR commitment OR decommit OR decommitted OR flip OR flipped OR portal OR transfer OR signs OR signed OR signing)';
const FLORIDA_TERMS = '(Florida OR Gators OR Gator OR UF OR #GoGators)';
const NATIONAL_TERMS = '(commit OR commits OR committed OR commitment OR decommit OR decommitted OR flip OR flipped OR portal OR transfer)';

// Pack from:handles into as few queries as fit under 512 characters.
function packFrom(handles, build, idPrefix, label) {
  const out = [];
  let group = [];
  const make = (g) => build(`(${g.map((h) => 'from:' + h).join(' OR ')})`);
  for (const h of handles) {
    if (group.length && make([...group, h]).length > QUERY_MAX) { out.push(group); group = []; }
    group.push(h);
  }
  if (group.length) out.push(group);
  return out.map((g, i) => ({ id: `${idPrefix}-${i + 1}`, label: `${label} (${g.map((h) => '@' + h).join(', ')})`, query: make(g), sport: null }));
}

export function buildQueries() {
  const tags = OFFICIAL.map((a) => '@' + a.handle).concat(HASHTAGS.map((h) => '#' + h.tag));
  const queries = [{
    id: 'official',
    label: "Posts tagging Florida's official accounts or #GoGators with commitment, flip, decommit or portal terms (offers and visits left out)",
    query: `(${tags.join(' OR ')}) ${COMMIT_TERMS} ${NO_OFFERS_OR_VISITS} ${TAIL}`,
    sport: null,
  }];
  queries.push(...packFrom(REPORTERS.filter((r) => r.beat).map((r) => r.handle), (from) => `${from} ${BEAT_TERMS} ${TAIL}`, 'beat', 'Florida beat reporters on recruiting or the portal'));
  queries.push(...packFrom(REPORTERS.filter((r) => !r.beat).map((r) => r.handle), (from) => `${from} ${FLORIDA_TERMS} ${NATIONAL_TERMS} ${TAIL}`, 'national', 'National recruiting reporters on Florida'));
  return queries;
}

export function emptyState() { return { schema: 1, about: 'X source state for the Recruiting Watch: since_id per query and the monthly ledger of posts returned (billed).', updatedAt: null, queries: {}, ledger: {} }; }

const monthOf = (d) => new Date(d).toISOString().slice(0, 7);
export const dollars = (posts) => '$' + (posts * PRICE_PER_POST).toFixed(2);
export function monthPosts(state, month) { const m = state && state.ledger && state.ledger[month]; return m ? m.runs.reduce((n, r) => n + (r.posts || 0), 0) : 0; }
const maxId = (a, b) => { if (!a) return b || null; if (!b) return a; return BigInt(a) >= BigInt(b) ? a : b; };

// Combine two copies of the state (two runs raced to publish): runs are unioned by id, since_id keeps the newer post.
export function mergeXState(a, b) {
  const out = emptyState();
  for (const s of [a, b]) {
    if (!s) continue;
    for (const [qid, q] of Object.entries(s.queries || {})) {
      const cur = out.queries[qid] || {};
      out.queries[qid] = { sinceId: maxId(cur.sinceId, q.sinceId), lastRunAt: [cur.lastRunAt, q.lastRunAt].filter(Boolean).sort().pop() || null };
    }
    for (const [m, l] of Object.entries(s.ledger || {})) {
      const cur = out.ledger[m] || (out.ledger[m] = { runs: [] });
      for (const r of l.runs || []) if (!cur.runs.some((x) => x.id === r.id)) cur.runs.push(r);
    }
    if (s.updatedAt && (!out.updatedAt || s.updatedAt > out.updatedAt)) out.updatedAt = s.updatedAt;
  }
  for (const l of Object.values(out.ledger)) { l.runs.sort((p, q) => (p.at < q.at ? -1 : 1)); l.posts = l.runs.reduce((n, r) => n + r.posts, 0); l.requests = l.runs.reduce((n, r) => n + r.requests, 0); }
  return out;
}

// One post -> one x_lead event. Only the fields listed in the header are kept.
export function formatLead(post, username, q, now, known = []) {
  const text = String(post && post.text || '').replace(/\s+/g, ' ').trim();
  const excerpt = text.length > EXCERPT_MAX ? text.slice(0, EXCERPT_MAX - 1).trimEnd() + '…' : text;
  const handle = username && /^[A-Za-z0-9_]{1,15}$/.test(username) ? username : null;
  const url = handle ? `https://x.com/${handle}/status/${post.id}` : `https://x.com/i/web/status/${post.id}`;
  const low = ' ' + normName(text.replace(/['’]s\b/gi, '')) + ' ';
  const named = known.find((k) => k.key && k.key.length > 6 && low.includes(' ' + k.key + ' '));
  const who = handle ? '@' + handle : 'An X account';
  return {
    id: 'x_' + post.id,
    at: new Date(now).toISOString(),
    type: 'x_lead',
    name: named ? named.name : null,
    classYear: named ? named.classYear ?? null : null,
    sport: q.sport || guessSport(text),
    service: 'X',
    source: { name: handle ? `@${handle} on X` : 'X', url },
    url,
    author: handle ? '@' + handle : null,
    createdAt: post.created_at || null,
    query: q.id,
    queryLabel: q.label,
    excerpt,
    needs_verification: true,
    confirmation: 'tip',
    basis: 'feed',
    summary: `${who} posted: ${excerpt.length > 160 ? excerpt.slice(0, 159).trimEnd() + '…' : excerpt}`,
    stateKey: 'x|' + post.id,
    state: 'seen',
  };
}

const execFileP = promisify(execFile);
// Default transport: curl through the session's HTTPS proxy. The placeholder header is replaced by the proxy.
export async function curlRequest(url, { timeoutSec = 20 } = {}) {
  const args = ['-sS', '--max-time', String(timeoutSec), '-A', UA, '-H', 'Accept: application/json', '-H', 'Authorization: Bearer proxy-injected', '-w', '\n%{http_code} %{http_connect}', url];
  const read = (stdout) => {
    const i = String(stdout || '').lastIndexOf('\n');
    const [code, connect] = String(stdout || '').slice(i + 1).trim().split(/\s+/).map(Number);
    return { status: code || (connect >= 400 ? connect : 0), text: String(stdout || '').slice(0, i) };
  };
  try { return read((await execFileP('curl', args, { maxBuffer: 4 * 1024 * 1024 })).stdout); }
  catch (e) { const r = read(e && e.stdout); return r.status ? r : { status: 0, text: '', error: 'network error' }; }
}

// Run every query once. Never throws and never fails the watch: any problem ends the X source for this run with one line.
export async function runX({ state, now = new Date(), env = process.env, request = curlRequest, log = (s) => console.log(s), known = [], maxResults = MAX_RESULTS, maxPages = MAX_PAGES, guard = MONTHLY_POST_GUARD } = {}) {
  const st = mergeXState(state || emptyState(), null);
  const month = monthOf(now);
  const lines = [];
  const say = (s) => { lines.push(s); log(s); };
  const used = () => monthPosts(st, month);
  const tally = () => say(`x: month-to-date ${used().toLocaleString('en-US')} posts (${dollars(used())}) of the ${guard.toLocaleString('en-US')}-post guard (${dollars(guard)}); console cap $${CONSOLE_CAP_DOLLARS}`);
  const done = (status, reason, leads = [], changed = false) => { tally(); return { status, reason, leads, state: st, changed, lines }; };
  if (String(env.RECRUITING_WATCH_X || '').toLowerCase() === 'off') { say('x: off (RECRUITING_WATCH_X=off)'); return done('off', 'RECRUITING_WATCH_X=off'); }
  if (!env.HTTPS_PROXY && !env.https_proxy) { say('x: unavailable (no proxy)'); return done('unavailable', 'no proxy'); }
  if (used() + maxResults > guard) { say(`x: monthly guard reached (${used()} posts); no X calls until ${nextMonth(now)}`); return done('budget', 'monthly guard reached'); }

  const leads = [];
  const run = { id: `${now.toISOString()}-${Math.random().toString(36).slice(2, 8)}`, at: now.toISOString(), posts: 0, requests: 0 };
  let status = 'ok', reason = null;
  outer: for (const q of buildQueries()) {
    const prev = st.queries[q.id] || {};
    let token = null, newest = null;
    for (let page = 0; page < maxPages; page++) {
      if (used() + run.posts + maxResults > guard) { status = 'budget'; reason = 'monthly guard reached'; say(`x: monthly guard reached (${used() + run.posts} posts); stopping until ${nextMonth(now)}`); break outer; }
      const p = new URLSearchParams({ query: q.query, max_results: String(maxResults), 'tweet.fields': 'created_at,author_id', expansions: 'author_id', 'user.fields': 'username' });
      if (prev.sinceId) p.set('since_id', prev.sinceId);
      else p.set('start_time', new Date(now.getTime() - FIRST_LOOKBACK_HOURS * 3600000).toISOString().replace(/\.\d{3}Z$/, 'Z'));
      if (token) p.set('pagination_token', token);
      let res;
      try { res = await request(`${X_SEARCH}?${p}`); } catch { res = { status: 0, error: 'network error' }; }
      if (!res || res.status !== 200) { status = 'unavailable'; reason = String(res && (res.status || res.error) || 'network error'); say(`x: unavailable (${reason})`); break outer; }
      let body;
      try { body = JSON.parse(res.text); } catch { status = 'unavailable'; reason = 'response was not JSON'; say('x: unavailable (response was not JSON)'); break outer; }
      const data = Array.isArray(body.data) ? body.data : [];
      const billed = body.meta && Number.isInteger(body.meta.result_count) ? body.meta.result_count : data.length;
      run.posts += billed;
      run.requests += 1;
      if (page === 0 && body.meta && body.meta.newest_id) newest = body.meta.newest_id;
      const users = new Map(((body.includes && body.includes.users) || []).map((u) => [u.id, u.username]));
      for (const post of data) {
        const username = users.get(post.author_id) || null;
        if (BLOCKED_PUBLISHER.test(`${post.text || ''} ${username || ''}`)) continue;
        if (q.id.startsWith('national') && !FLORIDA.test(post.text || '')) continue; // billed, but not about the University of Florida
        leads.push(formatLead(post, username, q, now, known));
      }
      token = body.meta && body.meta.next_token;
      if (!token) break;
    }
    st.queries[q.id] = { sinceId: maxId(prev.sinceId, newest), lastRunAt: now.toISOString() };
  }
  const changed = run.requests > 0;
  if (changed) {
    const m = st.ledger[month] || (st.ledger[month] = { runs: [] });
    m.runs.push(run);
    Object.assign(st, mergeXState(st, null));
    st.updatedAt = now.toISOString();
    // Keep three months of ledger; older months do not affect the guard.
    for (const k of Object.keys(st.ledger).sort().slice(0, -3)) delete st.ledger[k];
  }
  say(`x: ${run.requests} request(s), ${run.posts} post(s) returned this run, ${leads.length} lead(s) kept`);
  return done(status, reason, leads, changed);
}

function nextMonth(now) {
  const d = new Date(now);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)).toISOString().slice(0, 10);
}

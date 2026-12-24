// Shared fixtures: a small recruits.json, a synthetic RSS feed, a Map-backed KV and a routing fetch mock
// that stands in for jsDelivr, the blog feed and the Anthropic Messages API. No network in any test.
import type { RecruitsFile } from '../src/grounding.ts';
import type { KVLike } from '../src/limits.ts';

export const SHA = '0123456789abcdef0123456789abcdef01234567';
export const NOW = Date.parse('2026-11-29T18:00:00Z');

export function recruitsFixture(): RecruitsFile {
  return {
    meta: {
      asOf: '2026-11-29',
      signingPeriod: { start: null, end: null, sourceUrl: 'https://ncaaorg.s3.amazonaws.com/compliance/recruiting/calendar/2026-27/cal.pdf', note: 'x',
        // reportedUnverified must never reach the model.
        ...({ reportedUnverified: { start: '2026-12-02', end: '2026-12-04' } } as object) },
      classRanks: [
        { service: '247Sports Composite', rank: 5, readDate: '2026-11-29', url: 'https://247sports.com/season/2027-football/compositeteamrankings/', note: '27 commits.', classYear: 2027 },
        { service: 'On3', rank: null, readDate: '2026-11-29', url: null, note: 'GatorBait post said No. 6; not re-read.', classYear: 2027 },
      ],
      counts: { '2027:Committed': 2, '2027:Target': 1 },
      stories: [{ title: 'Florida class sits No. 6', date: '2026-11-16', url: 'https://www.gatorbaitmedia.com/post/florida-class-no-6' }],
    },
    recruits: [
      {
        name: 'Maxwell Hiller', position: 'OT', highSchool: 'Coatesville', city: 'Coatesville', state: 'PA', classYear: 2027, height: '6-5', weight: 300,
        status: 'Committed', commitDate: '2026-04-08', verified: true, publicNote: 'ESPN lists him at 305 pounds.',
        ratings: [{ service: '247Sports', rating: 98, nationalRank: 3, positionRank: 1, stateRank: 1, readDate: '2026-11-29', url: 'https://247sports.com/college/florida/season/2027-football/commits/' }],
        sources: ['https://247sports.com/college/florida/season/2027-football/commits/', 'https://www.espn.com/college-sports/football/recruiting/player/_/id/260457', 'https://www.gatorcountry.com/should-never-appear'],
        ...({ note: 'WORKING NOTE: do not leak', stars: 5 } as object),
      },
      {
        name: 'Easton Royal', position: 'WR', highSchool: 'Brother Martin', city: 'New Orleans', state: 'LA', classYear: 2027, height: '5-11.5', weight: 214,
        status: 'Committed', commitDate: '2026-10-11', verified: true, ratings: [], sources: ['https://www.si.com/college/florida/football/gators-shock-the-country'],
      },
      {
        name: 'Brysen Wright', position: 'WR', highSchool: 'Mandarin', city: null, state: null, classYear: 2028, status: 'Target', verified: false, ratings: [],
        sources: ['https://www.gatorbaitmedia.com/post/florida-class-no-6'], publicNote: 'Named as a Florida target.',
      },
    ],
  };
}

export const FEED = `<?xml version="1.0"?><rss><channel>
<item><title><![CDATA[Ink Pending: Where Florida's 2027 Class Stands]]></title><description><![CDATA[Florida's 27 verbal commitments head into signing week.]]></description><link>https://www.gatorbaitmedia.com/post/ink-pending</link><category><![CDATA[Gator Recruiting]]></category><pubDate>Sun, 29 Nov 2026 12:00:00 GMT</pubDate></item>
<item><title><![CDATA[Pregame Analysis: Florida vs. FSU]]></title><description><![CDATA[Matchups and a prediction.]]></description><link>https://www.gatorbaitmedia.com/post/pregame</link><category><![CDATA[Gator Football]]></category><pubDate>Fri, 27 Nov 2026 12:38:00 GMT</pubDate></item>
<item><title><![CDATA[Gators land portal QB]]></title><description><![CDATA[A transfer portal quarterback commits.]]></description><link>https://www.gatorbaitmedia.com/post/portal-qb</link><category><![CDATA[Gator Football]]></category><pubDate>Sat, 28 Nov 2026 12:00:00 GMT</pubDate></item>
</channel></rss>`;

export class MemoryKV implements KVLike {
  data = new Map<string, string>();
  fail = false;
  async get(k: string) { if (this.fail) throw new Error('kv down'); return this.data.get(k) ?? null; }
  async put(k: string, v: string) { if (this.fail) throw new Error('kv down'); this.data.set(k, v); }
}

export interface MockCall { url: string; init?: RequestInit; body?: Record<string, unknown> }

export function anthropicMessage(payload: unknown, extra: Record<string, unknown> = {}) {
  return {
    id: 'msg_test', type: 'message', role: 'assistant', model: 'claude-sonnet-5-5',
    content: [{ type: 'text', text: typeof payload === 'string' ? payload : JSON.stringify(payload) }],
    stop_reason: 'end_turn', stop_sequence: null,
    usage: { input_tokens: 60, output_tokens: 140, cache_read_input_tokens: 6400, cache_creation_input_tokens: 0 },
    ...extra,
  };
}

/** Routing fetch mock. `model` is the canned Anthropic response (or a function of the request body). */
export function mockFetch(opts: { recruits?: unknown; portal?: unknown | 404; feed?: string | 500; model?: unknown | ((body: Record<string, unknown>) => unknown); modelStatus?: number } = {}) {
  const calls: MockCall[] = [];
  const fn = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    let body: Record<string, unknown> | undefined;
    if (init?.body && typeof init.body === 'string') { try { body = JSON.parse(init.body); } catch { /* not json */ } }
    calls.push({ url, init, body });
    if (url.includes(`@${SHA}/recruiting/recruits.json`)) return Response.json(opts.recruits ?? recruitsFixture());
    if (url.includes(`@${SHA}/recruiting/portal.json`)) return opts.portal === undefined || opts.portal === 404 ? new Response('nope', { status: 404 }) : Response.json(opts.portal);
    if (url === 'https://www.gatorbaitmedia.com/blog-feed.xml') return opts.feed === 500 ? new Response('err', { status: 500 }) : new Response(opts.feed ?? FEED, { headers: { 'content-type': 'application/rss+xml' } });
    if (url.startsWith('https://api.anthropic.com/v1/messages')) {
      if (opts.modelStatus && opts.modelStatus !== 200) return Response.json({ type: 'error', error: { type: 'rate_limit_error', message: 'x' } }, { status: opts.modelStatus });
      const m = typeof opts.model === 'function' ? (opts.model as (b: Record<string, unknown>) => unknown)(body || {}) : opts.model;
      return Response.json(m ?? anthropicMessage({ status: 'answered', answer: 'Maxwell Hiller is committed [S2].', citations: ['S2'] }), { headers: { 'request-id': 'req_test' } });
    }
    return new Response('unexpected ' + url, { status: 599 });
  };
  return { fn, calls, modelCalls: () => calls.filter((c) => c.url.startsWith('https://api.anthropic.com/')) };
}

export function env(kv: MemoryKV, over: Record<string, string | undefined> = {}) {
  return {
    ANTHROPIC_API_KEY: 'test-key-not-real', ASK_KV: kv, ASK_ENABLED: 'true', MODEL: 'claude-sonnet-5-5', MAX_OUTPUT_TOKENS: '400',
    RATE_LIMIT_PER_HOUR: '10', DAILY_QUESTION_CEILING: '200', DATA_REPO: 'Presidente49/gatorbait-media-redesign', DATA_SHA: SHA,
    RSS_URL: 'https://www.gatorbaitmedia.com/blog-feed.xml', ALLOWED_ORIGINS: 'https://www.gatorbaitmedia.com', ...over,
  };
}

export function ask(question: unknown, headers: Record<string, string> = {}) {
  return new Request('https://ask.example/ask', {
    method: 'POST', body: JSON.stringify({ question }),
    headers: { 'Content-Type': 'application/json', Origin: 'https://www.gatorbaitmedia.com', 'CF-Connecting-IP': '203.0.113.9', ...headers },
  });
}

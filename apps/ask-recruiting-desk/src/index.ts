// Ask the Recruiting Desk: POST /ask {question} -> {answer, sources:[{label,url}], asOf, status}.
// Grounded only in recruiting/recruits.json (+ portal.json once it exists) at a pinned commit, and the newest
// GatorBait recruiting stories from the blog RSS feed. Prototype; not deployed.

import { GroundingLoader } from './grounding.ts';
import { guard, REFUSALS } from './guard.ts';
import { checkDailyCeiling, checkRateLimit, hashIp, LIMIT_MESSAGES, type KVLike } from './limits.ts';
import { askModel, DEFAULT_MODEL, estimateCost } from './answer.ts';

export interface Env {
  ANTHROPIC_API_KEY?: string; // Worker secret: `wrangler secret put ANTHROPIC_API_KEY`
  ASK_KV?: KVLike;
  ASK_ENABLED?: string; // "true" to answer; anything else closes the desk
  MODEL?: string; // claude-sonnet-5-5 (default) or claude-haiku-5-5 (low-cost switch)
  MAX_OUTPUT_TOKENS?: string;
  RATE_LIMIT_PER_HOUR?: string;
  DAILY_QUESTION_CEILING?: string;
  DATA_REPO?: string;
  DATA_SHA?: string;
  RSS_URL?: string;
  ALLOWED_ORIGINS?: string; // comma-separated
  IP_HASH_SALT?: string;
}

type FetchFn = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
export interface Deps { fetch: FetchFn; now: () => number; log: (line: string) => void }

const MAX_BODY_BYTES = 2_048;

function num(v: string | undefined, d: number): number {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : d;
}

function cors(req: Request, env: Env): { allowed: boolean; headers: Record<string, string> } {
  const origin = req.headers.get('Origin');
  const list = (env.ALLOWED_ORIGINS || 'https://www.gatorbaitmedia.com,https://gatorbaitmedia.com').split(',').map((s) => s.trim()).filter(Boolean);
  const base: Record<string, string> = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (!origin) return { allowed: true, headers: base };
  if (!list.includes(origin)) return { allowed: false, headers: base };
  return { allowed: true, headers: { ...base, 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } };
}

function json(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

export function createApp(deps: Deps) {
  let loader: GroundingLoader | null = null;
  let loaderKey = '';
  const getLoader = (env: Env) => {
    const cfg = { repo: env.DATA_REPO || 'Presidente49/gatorbait-media-redesign', sha: env.DATA_SHA || 'main', rssUrl: env.RSS_URL || 'https://www.gatorbaitmedia.com/blog-feed.xml' };
    const key = JSON.stringify(cfg);
    if (!loader || key !== loaderKey) { loader = new GroundingLoader(cfg, deps.fetch, deps.now); loaderKey = key; }
    return loader;
  };

  return async function handle(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const c = cors(req, env);
    const model = env.MODEL || DEFAULT_MODEL;
    if (req.method === 'OPTIONS') return new Response(null, { status: c.allowed ? 204 : 403, headers: c.headers });
    if (req.method === 'GET' && url.pathname === '/health') return json({ ok: true, model, dataSha: env.DATA_SHA || null, enabled: env.ASK_ENABLED === 'true' }, 200, c.headers);
    if (url.pathname !== '/ask') return json({ error: 'not found' }, 404, c.headers);
    if (req.method !== 'POST') return json({ error: 'use POST' }, 405, { ...c.headers, Allow: 'POST, OPTIONS' });
    if (!c.allowed) return json({ error: 'origin not allowed' }, 403, c.headers);

    const started = deps.now();
    const reply = (status: number, body: Record<string, unknown>, logExtra: Record<string, unknown> = {}) => {
      deps.log(JSON.stringify({ evt: 'ask', status: body.status, http: status, ms: deps.now() - started, ...logExtra }));
      return json(body, status, c.headers);
    };
    const closed = (msg: string, http: number, status: string, extra: Record<string, unknown> = {}) =>
      reply(http, { status, answer: msg, sources: [{ label: 'GatorBait Recruiting Desk tracker', url: 'https://www.gatorbaitmedia.com/recruiting' }], asOf: null }, extra);

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return reply(413, { status: 'error', answer: REFUSALS.too_long, sources: [], asOf: null });
    let body: { question?: unknown };
    try { body = JSON.parse(raw); } catch { return reply(400, { status: 'error', answer: REFUSALS.empty, sources: [], asOf: null }); }

    if (env.ASK_ENABLED !== 'true' || !env.ANTHROPIC_API_KEY || !env.ASK_KV) return closed(LIMIT_MESSAGES.closed, 503, 'closed', { why: env.ASK_ENABLED !== 'true' ? 'disabled' : !env.ANTHROPIC_API_KEY ? 'no-key' : 'no-kv' });

    const now = deps.now();
    try {
      const ip = req.headers.get('CF-Connecting-IP') || '0.0.0.0';
      const rl = await checkRateLimit(env.ASK_KV, await hashIp(ip, env.IP_HASH_SALT || 'gbm-ask-recruiting'), num(env.RATE_LIMIT_PER_HOUR, 10), now);
      if (!rl.ok) return reply(429, { status: 'rate_limited', answer: LIMIT_MESSAGES.rate, sources: [], asOf: null, retryAfter: rl.retryAfter });
    } catch {
      return closed(LIMIT_MESSAGES.closed, 503, 'closed', { why: 'kv-error' });
    }

    const g = guard(body.question);
    if (!g.ok) return reply(g.reason === 'empty' || g.reason === 'too_long' ? 400 : 200, { status: 'refused', answer: REFUSALS[g.reason], sources: [], asOf: null }, { guard: g.reason });

    try {
      const day = await checkDailyCeiling(env.ASK_KV, num(env.DAILY_QUESTION_CEILING, 150), now);
      if (!day.ok) return closed(LIMIT_MESSAGES.daily, 200, 'daily_limit', { why: 'ceiling' });
    } catch {
      return closed(LIMIT_MESSAGES.closed, 503, 'closed', { why: 'kv-error' });
    }

    let grounding;
    try { grounding = await getLoader(env).load(); } catch { return closed(LIMIT_MESSAGES.closed, 503, 'closed', { why: 'grounding' }); }

    try {
      const today = new Date(now).toISOString().slice(0, 10);
      const call = await askModel({ apiKey: env.ANTHROPIC_API_KEY, model, maxTokens: num(env.MAX_OUTPUT_TOKENS, 400), grounding, question: g.question, today, fetch: deps.fetch });
      // Token usage only: no IP, no question text.
      return reply(200, { ...call.result, asOf: grounding.asOf }, {
        model, servedBy: call.servedBy, stop: call.stopReason, qChars: g.question.length, ...call.usage,
        usd: estimateCost(call.servedBy in { 'claude-sonnet-5-5': 1, 'claude-haiku-5-5': 1 } ? call.servedBy : model, call.usage), sources: call.result.sources.length,
      });
    } catch (err) {
      const e = err as { status?: number; name?: string };
      // 429 from Anthropic covers a spent credit balance as well as rate limits: fail closed, friendly.
      return closed(LIMIT_MESSAGES.closed, 503, 'closed', { why: 'model', apiStatus: e.status || null, err: e.name || 'Error' });
    }
  };
}

const app = createApp({ fetch: (i, init) => fetch(i, init), now: () => Date.now(), log: (l) => console.log(l) });

export default {
  fetch(req: Request, env: Env): Promise<Response> {
    return app(req, env);
  },
};

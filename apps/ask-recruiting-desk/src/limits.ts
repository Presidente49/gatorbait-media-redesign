// Per-IP hourly rate limit and a global daily ceiling, both in Workers KV.
// KV is eventually consistent, so a burst from one IP across edge locations can slip a question or two past
// the limit; the daily ceiling is the hard money stop and is checked before every model call. Any KV failure
// fails closed (no model call).

export interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

export interface LimitResult { ok: boolean; count: number; limit: number; retryAfter?: number }

export async function hashIp(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function bump(kv: KVLike, key: string, limit: number, ttl: number): Promise<{ ok: boolean; count: number }> {
  const current = Number((await kv.get(key)) || '0') || 0;
  if (current >= limit) return { ok: false, count: current };
  await kv.put(key, String(current + 1), { expirationTtl: ttl });
  return { ok: true, count: current + 1 };
}

/** Fixed one-hour window per hashed IP. */
export async function checkRateLimit(kv: KVLike, ipHash: string, limit: number, now: number): Promise<LimitResult> {
  const hour = Math.floor(now / 3_600_000);
  const r = await bump(kv, `rl:${ipHash}:${hour}`, limit, 3_900);
  return { ...r, limit, retryAfter: r.ok ? undefined : Math.ceil(((hour + 1) * 3_600_000 - now) / 1000) };
}

/** UTC day; counts questions that reach the model. */
export async function checkDailyCeiling(kv: KVLike, ceiling: number, now: number): Promise<LimitResult> {
  if (!(ceiling > 0)) return { ok: false, count: 0, limit: ceiling };
  const day = new Date(now).toISOString().slice(0, 10);
  const r = await bump(kv, `day:${day}`, ceiling, 2 * 86_400);
  return { ...r, limit: ceiling };
}

export const LIMIT_MESSAGES = {
  rate: "You've asked the Recruiting Desk a lot of questions this hour. Try again later, or browse the tracker at /recruiting.",
  daily: 'The Recruiting Desk has answered all the questions it can today. The tracker at /recruiting has everything we know, and the desk reopens tomorrow.',
  closed: 'The Recruiting Desk is closed right now. The tracker at /recruiting has everything we know.',
};

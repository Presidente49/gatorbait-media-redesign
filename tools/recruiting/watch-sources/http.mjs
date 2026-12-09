// Plain HTTPS GETs for the Recruiting Watch: one generic User-Agent, a timeout on every request, and the failure captured
// per source instead of thrown. A host that answers with a bot check, a refusal or a rate limit is not asked again in the
// same run. Nothing here solves a challenge, logs in or retries around a block: the source is reported blocked and the
// watch moves on (RECRUITING-DESK.md: "Read what loads; do not fight a block or a login wall").

export const UA = 'Mozilla/5.0 (compatible; RecruitingWatch/1.0)';
export const TIMEOUT_MS = 20000;
// Never fetched, never stored, never linked (desk rule). Matched against URLs, outlet names and titles.
export const BLOCKED_PUBLISHER = /gator\s*-?\s*country|gatorcountry/i;

// Classify a response that is not usable content. host:true means the whole host refused us for this run.
export function detectBlock(status, text = '') {
  if (status === 202) return { reason: 'HTTP 202 with no content (bot manager)', host: true };
  if (status === 401 || status === 403) return { reason: `HTTP ${status} (refused)`, host: true };
  if (status === 429) return { reason: 'HTTP 429 (rate limited)', host: true };
  if (status < 200 || status >= 300) return { reason: `HTTP ${status}`, host: false };
  const head = String(text).slice(0, 6000);
  if (!head.trim()) return { reason: 'empty response (bot protection)', host: true };
  if (/<title>\s*Client Challenge\s*<\/title>/i.test(head)) return { reason: 'bot check (JavaScript "Client Challenge" page)', host: true };
  if (/_Incapsula_Resource|Incapsula incident/i.test(head)) return { reason: 'bot check (Incapsula)', host: true };
  if (/<title>[^<]*(Just a moment|Attention Required|Access Denied|Pardon Our Interruption)/i.test(head)) return { reason: 'bot check', host: true };
  return null;
}

// fetchImpl is injectable so tests never touch the network.
export function createClient({ fetchImpl = fetch, now = () => Date.now(), timeoutMs = TIMEOUT_MS } = {}) {
  const refused = new Map(); // host -> reason, for the rest of this run
  const requests = [];
  async function get(url, { accept = '*/*', timeout = timeoutMs } = {}) {
    if (BLOCKED_PUBLISHER.test(url)) throw new Error(`refusing to fetch a blocked publisher: ${url}`);
    const host = new URL(url).hostname;
    if (refused.has(host)) {
      const r = { url, ok: false, status: 0, ms: 0, text: '', skipped: true, reason: `not requested: ${host} answered "${refused.get(host)}" earlier this run` };
      requests.push(r);
      return r;
    }
    const t0 = now();
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeout);
    let r;
    try {
      const res = await fetchImpl(url, { headers: { 'user-agent': UA, accept }, redirect: 'follow', signal: ctl.signal });
      const text = await res.text();
      const ms = Math.max(0, Math.round(now() - t0));
      const block = detectBlock(res.status, text);
      if (block) {
        if (block.host) refused.set(host, block.reason);
        r = { url, ok: false, status: res.status, ms, text: '', reason: block.reason };
      } else r = { url, ok: true, status: res.status, ms, text };
    } catch (e) {
      r = { url, ok: false, status: 0, ms: Math.max(0, Math.round(now() - t0)), text: '', reason: e && e.name === 'AbortError' ? `timeout after ${Math.round(timeout / 1000)} s` : 'network error' };
    } finally {
      clearTimeout(timer);
    }
    requests.push({ url, ok: r.ok, status: r.status, ms: r.ms, reason: r.reason });
    return r;
  }
  async function getJson(url) {
    const r = await get(url, { accept: 'application/json' });
    if (!r.ok) return r;
    try { return { ...r, json: JSON.parse(r.text) }; } catch { return { ...r, ok: false, reason: 'response was not JSON' }; }
  }
  return { get, getJson, refused, requests };
}

// Run tasks with a small concurrency limit (per host, so a source is polite).
export async function pool(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  });
  await Promise.all(workers);
  return out;
}

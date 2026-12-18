// Grounding: fetch the tracker data (pinned commit on jsDelivr) and the newest GatorBait recruiting stories,
// cache them for 10 minutes, and render one deterministic text block the model answers from.
// Deterministic matters: the block sits behind a prompt-cache breakpoint, so identical inputs must give identical bytes.

import { SourceRegistry, isBlocked, serviceFor } from './sources.ts';
import { parseFeed, recruitingStories, type Story } from './rss.ts';

export const TRACKER_URL = 'https://www.gatorbaitmedia.com/recruiting';
export const CACHE_TTL_MS = 10 * 60 * 1000;
const STALE_MAX_MS = 6 * 60 * 60 * 1000; // serve the last good copy for up to 6 hours if a refresh fails

type FetchFn = (input: string, init?: RequestInit) => Promise<Response>;

export interface GroundingConfig {
  repo: string; // e.g. Presidente49/gatorbait-media-redesign
  sha: string; // pinned commit
  rssUrl: string;
}

export interface Grounding {
  asOf: string; // meta.asOf of recruits.json
  text: string; // the data block for the system prompt
  registry: SourceRegistry;
  counts: { recruits: number; portal: number; stories: number };
}

export function dataUrl(cfg: GroundingConfig, path: string): string {
  return `https://cdn.jsdelivr.net/gh/${cfg.repo}@${cfg.sha}/${path}`;
}

interface CacheEntry { at: number; value: unknown }

/** Per-isolate cache with a 10-minute TTL; one in-flight refresh per URL. */
export class GroundingLoader {
  private cache = new Map<string, CacheEntry>();
  private inflight = new Map<string, Promise<unknown>>();
  private built: { key: string; value: Grounding } | null = null;
  private cfg: GroundingConfig;
  private fetchFn: FetchFn;
  private now: () => number;

  constructor(cfg: GroundingConfig, fetchFn: FetchFn, now: () => number = Date.now) {
    this.cfg = cfg;
    this.fetchFn = fetchFn;
    this.now = now;
  }

  /** kind: json (throws on failure), json404 (null on 404), text. */
  private async get(url: string, kind: 'json' | 'json404' | 'text'): Promise<unknown> {
    const hit = this.cache.get(url);
    const t = this.now();
    if (hit && t - hit.at < CACHE_TTL_MS) return hit.value;
    const running = this.inflight.get(url);
    if (running) return running;
    const p = (async () => {
      try {
        // cf.cacheTtl adds the Cloudflare edge cache on top of the isolate cache (ignored outside Workers).
        const res = await this.fetchFn(url, { cf: { cacheTtl: 600, cacheEverything: true } } as RequestInit);
        let value: unknown;
        if (kind === 'json404' && res.status === 404) value = null;
        else if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
        else value = kind === 'text' ? await res.text() : await res.json();
        this.cache.set(url, { at: this.now(), value });
        return value;
      } catch (err) {
        if (hit && t - hit.at < STALE_MAX_MS) return hit.value;
        throw err;
      } finally {
        this.inflight.delete(url);
      }
    })();
    this.inflight.set(url, p);
    return p;
  }

  async load(): Promise<Grounding> {
    const recruits = await this.get(dataUrl(this.cfg, 'recruiting/recruits.json'), 'json');
    const portal = await this.get(dataUrl(this.cfg, 'recruiting/portal.json'), 'json404').catch(() => null);
    const feed = (await this.get(this.cfg.rssUrl, 'text').catch(() => '')) as string;
    const stories = feed ? recruitingStories(parseFeed(feed)) : [];
    const key = JSON.stringify([recruits, portal, stories]);
    if (this.built && this.built.key === key) return this.built.value;
    const value = buildGrounding(recruits as RecruitsFile, portal, stories);
    this.built = { key, value };
    return value;
  }
}

/* ---------- rendering ---------- */

interface Rating { service: string; rating?: number | null; nationalRank?: number | null; positionRank?: number | null; stateRank?: number | null; readDate?: string | null; url?: string | null }
interface Recruit {
  name: string; position?: string | null; highSchool?: string | null; city?: string | null; state?: string | null;
  classYear: number; height?: string | null; weight?: number | null; status: string; commitDate?: string | null;
  statusDate?: string | null; flippedTo?: string | null; ratings?: Rating[]; sources?: string[]; verified?: boolean; publicNote?: string | null;
}
interface ClassRank { service: string; rank: number | null; readDate: string; url: string | null; note?: string; classYear: number; secondhand?: { by: string; date: string } }
export interface RecruitsFile {
  meta: {
    asOf: string;
    signingPeriod?: { start: string | null; end: string | null; sourceUrl?: string | null; note?: string };
    classRanks?: ClassRank[];
    counts?: Record<string, number>;
    excluded?: Array<{ name: string; reason: string; urls?: string[] }>;
    stories?: Array<{ title: string; date: string; url: string }>;
  };
  recruits: Recruit[];
}

const STATUS: Record<string, string> = {
  Committed: 'Verbally committed to Florida (a verbal commitment is not binding; not signed)',
  Signed: 'Signed with Florida',
  Target: 'Florida target (not committed to Florida)',
  Decommitted: 'Decommitted from Florida',
  Flipped: 'Was committed to Florida, then flipped',
};

function ord(n: number | null | undefined, what: string): string | null {
  return n == null ? null : `No. ${n} ${what}`;
}

function cite(ids: Array<string | null>): string {
  const u = [...new Set(ids.filter((x): x is string => !!x))];
  return u.length ? ` [${u.join('] [')}]` : '';
}

function renderRecruit(r: Recruit, reg: SourceRegistry, titles: Map<string, string>): string {
  const label = (u: string) => titles.get(u) || (/\/player\//.test(u) ? `${serviceFor(u)}: ${r.name} profile` : undefined);
  const rowIds = (r.sources || []).map((u) => reg.add(u, label(u)));
  const parts: string[] = [r.name];
  if (r.position) parts.push(r.position);
  parts.push(`class of ${r.classYear}`);
  let status = STATUS[r.status] || r.status;
  if (r.status === 'Flipped' && r.flippedTo) status += ` to ${r.flippedTo}`;
  if (r.commitDate) status += `; committed ${r.commitDate}`;
  if (r.statusDate) status += `; status changed ${r.statusDate}`;
  parts.push(status);
  const school = [r.highSchool, [r.city, r.state].filter(Boolean).join(', ')].filter(Boolean).join(', ');
  if (school) parts.push(school);
  const size = [r.height, r.weight ? String(r.weight) : null].filter(Boolean).join(', ');
  if (size) parts.push(size);
  for (const g of r.ratings || []) {
    if (isBlocked(g.url) && g.url) continue;
    const bits = [g.rating != null ? `rating ${g.rating}` : null, ord(g.nationalRank, 'nationally'), ord(g.positionRank, `at ${r.position || 'his position'}`), ord(g.stateRank, 'in his state')].filter(Boolean);
    if (!bits.length) continue;
    const id = g.url ? reg.add(g.url, label(g.url)) : null;
    parts.push(`${g.service} (read ${g.readDate || 'date not recorded'}): ${bits.join(', ')}${cite([id])}`);
  }
  if (r.publicNote) parts.push(`Note: ${r.publicNote}`);
  parts.push(r.verified ? 'Confirmed by the tracker' : 'Not fully confirmed by the tracker; say so if you use it');
  return `- ${parts.join(' | ')} | Row sources:${cite(rowIds) || ' none'}`;
}

const PORTAL_SECTIONS: Array<[string, string]> = [
  ['leaving', 'Florida player leaving (transfer portal)'],
  ['coming', 'Transfer coming to Florida'],
  ['targets', 'Florida portal target (not committed to Florida)'],
];

// How much the tracker trusts a portal row. One-outlet and unverified rows are reports, never facts.
function portalTrust(row: Record<string, unknown>): string {
  const basis = String(row.basis ?? '');
  if (row.verified === true && basis !== 'one-outlet') {
    return basis === 'two-outlets' ? 'Confirmed by the tracker (two named outlets)' : `Confirmed by the tracker${basis ? ` (${basis})` : ''}`;
  }
  if (basis === 'one-outlet') return 'UNCONFIRMED: a report from one outlet only, not confirmed by the tracker; describe it as an unconfirmed report, never as fact';
  return 'UNCONFIRMED: not fully confirmed by the tracker; describe it as an unconfirmed report, never as fact';
}

function renderPortal(portal: unknown, reg: SourceRegistry, titles: Map<string, string>): { lines: string[]; n: number } {
  if (!portal || typeof portal !== 'object') return { lines: [], n: 0 };
  const p = portal as Record<string, unknown>;
  const groups: Array<{ label: string | null; rows: unknown[] }> = [];
  for (const [key, label] of PORTAL_SECTIONS) if (Array.isArray(p[key])) groups.push({ label, rows: p[key] as unknown[] });
  if (!groups.length) {
    const legacy = (Array.isArray(portal) ? portal : (p.players || p.entries || p.portal || p.transfers || [])) as unknown[];
    if (Array.isArray(legacy)) groups.push({ label: null, rows: legacy });
  }
  const PRIVATE = /address|phone|email|parent|family|gpa|grade|medical|health|injur|note$/i;
  const SKIP = new Set(['publicNote', 'verified', 'basis', 'readDate', 'statusDate', 'sport']);
  const lines: string[] = [];
  for (const g of groups) {
    for (const row of g.rows.slice(0, 80)) {
      if (!row || typeof row !== 'object') continue;
      const r = row as Record<string, unknown>;
      const urls: string[] = [];
      const fields: string[] = [];
      for (const [k, v] of Object.entries(r)) {
        if (v == null || v === '' || PRIVATE.test(k) || SKIP.has(k)) continue;
        if (typeof v === 'string' && /^https?:\/\//.test(v)) { urls.push(v); continue; }
        if (Array.isArray(v) && v.every((x) => typeof x === 'string' && /^https?:\/\//.test(x))) { urls.push(...(v as string[])); continue; }
        if (typeof v === 'object') continue;
        fields.push(k === 'status' && r.statusDate ? `status: ${String(v)} (${String(r.statusDate)})` : `${k}: ${String(v)}`);
      }
      if (!fields.length) continue;
      if (g.label) fields.unshift(g.label);
      if (r.sport) fields.push(`sport: ${String(r.sport)}`);
      if (g.label || 'basis' in r || 'verified' in r) fields.push(portalTrust(r));
      if (r.readDate) fields.push(`sources read ${String(r.readDate)}`);
      const note = r.publicNote;
      if (typeof note === 'string' && note) fields.push(`Note: ${note}`);
      const ids = urls.filter((u) => !isBlocked(u)).map((u) => reg.add(u, titles.get(u)));
      lines.push(`- ${fields.join(' | ')} | Row sources:${cite(ids) || ' none'}`);
    }
  }
  const asOf = typeof p.meta === 'object' && p.meta && (p.meta as Record<string, unknown>).asOf;
  const n = lines.length;
  if (asOf && n) lines.unshift(`Portal data as of ${String(asOf)}. A portal entry listed as a plan means the player has not entered yet unless the row says he has.`);
  return { lines, n };
}

export function buildGrounding(file: RecruitsFile, portal: unknown, rssStories: Story[]): Grounding {
  if (!file || !file.meta || !Array.isArray(file.recruits)) throw new Error('recruits.json has no meta or recruits');
  const reg = new SourceRegistry();
  const trackerId = reg.add(TRACKER_URL, 'GatorBait Recruiting Desk tracker');
  const m = file.meta;
  const stories = new Map<string, { title: string; date: string; summary: string }>();
  for (const s of rssStories) if (!isBlocked(s.url)) stories.set(s.url, { title: s.title, date: s.date, summary: s.summary });
  for (const s of m.stories || []) if (!isBlocked(s.url) && !stories.has(s.url)) stories.set(s.url, { title: s.title, date: s.date, summary: '' });
  const titles = new Map([...stories].map(([u, s]) => [u, `GatorBait: ${s.title}${s.date ? ` (${s.date})` : ''}`]));
  const out: string[] = [];
  out.push(`TRACKER DATA (GatorBait Recruiting Desk, as of ${m.asOf}). Florida Gators football recruiting.`);
  out.push('', '## Team class rankings');
  for (const c of m.classRanks || []) {
    if (c.rank == null) { out.push(`- ${c.service}, class of ${c.classYear}: not read on ${c.readDate} (page did not load). Do not give a class rank from ${c.service}.`); continue; }
    const host = c.url ? serviceFor(c.url) : c.service;
    const id = reg.add(c.url, host === c.service || c.service.startsWith(host) ? `${c.service}: ${c.classYear} team rankings` : `${host}: report on ${c.service} ${c.classYear} team rankings`);
    const when = c.secondhand
      ? `as reported by ${c.secondhand.by} on ${c.secondhand.date} (secondhand: the ${c.service} page itself was not read; current rank unverified)`
      : `(read ${c.readDate})`;
    out.push(`- ${c.service}, class of ${c.classYear}: Florida No. ${c.rank} ${when}.${c.note ? ` ${c.note}` : ''}${cite([id])}`);
  }
  if (m.counts) {
    out.push('', '## Counts by class and status');
    const counts = Object.entries(m.counts).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k.replace(':', ' ')}: ${v}`).join('; ');
    const signed = file.recruits.some((r) => r.status === 'Signed') ? '' : ' No player in the tracker is recorded as signed yet.';
    out.push(`- ${counts}.${signed}${cite([trackerId])}`);
  }
  if (m.signingPeriod) {
    const sp = m.signingPeriod;
    const id = reg.add(sp.sourceUrl, titles.get(sp.sourceUrl || ''));
    out.push('', '## Signing period');
    out.push(sp.start && sp.end
      ? `- Early signing period: ${sp.start} to ${sp.end}.${cite([id])}`
      : `- Signing period dates are NOT confirmed from a primary source in the tracker. The NCAA FBS recruiting calendar shows a dead period Nov. 30 to Dec. 31 but prints no signing dates. Do not state a signing date.${cite([id])}`);
  }
  for (const year of [...new Set(file.recruits.map((r) => r.classYear))].sort()) {
    out.push('', `## Class of ${year}`);
    for (const r of file.recruits.filter((x) => x.classYear === year)) out.push(renderRecruit(r, reg, titles));
  }
  if (m.excluded && m.excluded.length) {
    out.push('', '## Not counted in a class');
    for (const x of m.excluded) out.push(`- ${x.name}: ${x.reason}${cite((x.urls || []).map((u) => reg.add(u, titles.get(u))))}`);
  }
  const portalOut = renderPortal(portal, reg, titles);
  out.push('', '## Transfer portal');
  out.push(...(portalOut.lines.length ? portalOut.lines : ['- The tracker has no transfer portal data yet. Say portal questions are not covered.']));

  out.push('', '## GatorBait recruiting stories (newest first)');
  const sorted = [...stories.entries()].sort((a, b) => (a[1].date < b[1].date ? 1 : a[1].date > b[1].date ? -1 : 0));
  if (!sorted.length) out.push('- None available.');
  for (const [url, s] of sorted) {
    const id = reg.add(url, titles.get(url));
    out.push(`- ${s.date || 'undated'}: "${s.title}"${s.summary ? ` - ${s.summary}` : ''}${cite([id])}`);
  }

  return { asOf: m.asOf, text: out.join('\n'), registry: reg, counts: { recruits: file.recruits.length, portal: portalOut.n, stories: sorted.length } };
}

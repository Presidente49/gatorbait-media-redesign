// Source registry: every fact the model sees carries a short id ([S1], [S2] ...) that maps to one URL.
// The model may cite only these ids; the Worker turns them back into {label, url}. A URL the model
// invents has no id, so it can never reach a reader.

export interface Source {
  id: string;
  label: string;
  url: string;
}

// RECRUITING-DESK.md: never use, name, quote or link Gator Country.
const BLOCKED = /gatorcountry/i;

export function isBlocked(url: string | null | undefined): boolean {
  return !url || BLOCKED.test(url);
}

const SERVICES: Array<[RegExp, string]> = [
  [/(^|\.)247sports\.com$/, '247Sports'],
  [/(^|\.)espn\.com$/, 'ESPN'],
  [/(^|\.)on3\.com$/, 'On3'],
  [/(^|\.)rivals\.com$/, 'Rivals'],
  [/(^|\.)si\.com$/, 'SI'],
  [/(^|\.)wruf\.com$/, 'WRUF'],
  [/(^|\.)floridagators\.com$/, 'FloridaGators.com'],
  [/ncaaorg\.s3\.amazonaws\.com$|(^|\.)ncaa\.org$/, 'NCAA'],
  [/(^|\.)gatorbaitmedia\.com$/, 'GatorBait'],
];

export function serviceFor(url: string): string {
  let host = '';
  try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { return 'Source'; }
  for (const [re, name] of SERVICES) if (re.test(host)) return name;
  return host;
}

/** A readable default label for a URL when the caller has no better one. */
export function defaultLabel(url: string): string {
  const svc = serviceFor(url);
  let path = '';
  try { path = new URL(url).pathname; } catch { /* keep empty */ }
  const year = (path.match(/20\d\d/) || [])[0];
  if (svc === '247Sports' && /compositeteamrankings/.test(path)) return `247Sports Composite: ${year || ''} team rankings`.replace(/\s+:/, ':');
  if (svc === '247Sports' && /teamrankings/.test(path)) return `247Sports: ${year || ''} team rankings`;
  if (svc === '247Sports' && /\/commits\//.test(path)) return `247Sports: Florida ${year || ''} commitments`;
  if (svc === '247Sports' && /\/targets\//.test(path)) return `247Sports: Florida ${year || ''} targets`;
  if (svc === 'FloridaGators.com' && /roster/.test(path)) return 'FloridaGators.com: football roster';
  if (svc === 'NCAA') return 'NCAA: FBS recruiting calendar';
  const slug = path.split('/').filter(Boolean).pop() || '';
  const words = slug.replace(/[-_]+/g, ' ').replace(/\.\w+$/, '').trim();
  return words && !/^\d+$/.test(words) ? `${svc}: ${words.slice(0, 80)}` : svc;
}

export class SourceRegistry {
  private byUrl = new Map<string, Source>();
  private byId = new Map<string, Source>();

  /** Registers a URL (first label wins) and returns its id, or null for a blocked or empty URL. */
  add(url: string | null | undefined, label?: string): string | null {
    if (!url || isBlocked(url) || !/^https:\/\//.test(url)) return null;
    const hit = this.byUrl.get(url);
    if (hit) return hit.id;
    const src: Source = { id: `S${this.byUrl.size + 1}`, label: (label || defaultLabel(url)).trim(), url };
    this.byUrl.set(url, src);
    this.byId.set(src.id, src);
    return src.id;
  }

  get(id: string): Source | undefined {
    return this.byId.get(id.toUpperCase());
  }

  all(): Source[] {
    return [...this.byId.values()];
  }
}

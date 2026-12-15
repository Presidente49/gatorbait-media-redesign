#!/usr/bin/env node
// Portal gap check: what the Recruiting Watch's portal leads say that the tracker (recruiting/portal.json on main) does not yet list.
// The watch writes leads, never facts (tools/recruiting/watch-sources/README.md). This script writes nothing and publishes nothing:
// it tells the desk which leads still need the two-outlet check before a row is added.
// Run from the repo root:
//   node tools/recruiting/portal-gap-check.mjs [watch-portal.json] [portal.json]
// Known false positives (a headline fragment read as a name, a non-roster player) live in recruiting/portal-gap-ignore.json as {name, reason}.
// With no watch file it reads recruiting/watch/portal.json from the bot-only branch (git fetch origin data/recruiting-watch first).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const TYPE_GROUP = { portal_entry_out: 'leaving', portal_commit_in: 'coming', portal_target: 'targets' };
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

export function gaps(watch, tracker, now = Date.now(), hours = 48, ignore = []) {
  const skip = new Set(ignore.map((i) => norm(i.name)));
  const listed = new Map();
  for (const g of ['leaving', 'coming', 'targets']) for (const r of tracker[g] || []) listed.set(norm(r.name), g);
  const named = new Map();
  const unnamed = [];
  for (const l of watch.leads || []) {
    const group = TYPE_GROUP[l.type];
    if (!group) continue;
    if (!l.name) { const t = Date.parse(l.firstSeenAt || l.publishedAt || ''); if (Number.isFinite(t) && now - t <= hours * 3600e3) unnamed.push(l); continue; }
    const k = norm(l.name);
    if (skip.has(k)) continue;
    const e = named.get(k) || { name: l.name, group, sport: l.sport, outlets: new Set(), urls: [], first: l.firstSeenAt || l.publishedAt };
    e.outlets.add((l.outlet || '').replace(/\s*\(via Google News\)/, ''));
    e.urls.push(l.url);
    named.set(k, e);
  }
  const missing = [...named.entries()].filter(([k]) => !listed.has(k)).map(([, e]) => ({ ...e, outlets: [...e.outlets] }));
  const wrongList = [...named.entries()].filter(([k, e]) => listed.has(k) && listed.get(k) !== e.group).map(([k, e]) => ({ name: e.name, onTracker: listed.get(k), watchSays: e.group }));
  return { missing, wrongList, unnamed };
}

export function report(r) {
  const out = [];
  if (!r.missing.length && !r.wrongList.length && !r.unnamed.length) return 'Tracker matches the watch: no unlisted portal lead.';
  for (const m of r.missing) out.push(`NOT ON TRACKER (${m.group}, ${m.sport}): ${m.name}; seen by ${m.outlets.join(', ') || 'unknown outlet'}. Needs the two-outlet check, then a row.`);
  for (const w of r.wrongList) out.push(`LIST MISMATCH: ${w.name} is under ${w.onTracker} on the tracker; the watch says ${w.watchSays}. Re-read the sources.`);
  if (r.unnamed.length) out.push(`${r.unnamed.length} watch lead(s) name no player in the last 48 hours. Read each story; if it is a Florida player not on the tracker, add him through the two-outlet check.`);
  return out.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const wf = process.argv[2], tf = process.argv[3] || 'recruiting/portal.json';
  const watch = JSON.parse(wf ? fs.readFileSync(wf, 'utf8') : execFileSync('git', ['show', 'origin/data/recruiting-watch:recruiting/watch/portal.json'], { encoding: 'utf8' }));
  const ignore = fs.existsSync('recruiting/portal-gap-ignore.json') ? JSON.parse(fs.readFileSync('recruiting/portal-gap-ignore.json', 'utf8')) : [];
  const text = report(gaps(watch, JSON.parse(fs.readFileSync(tf, 'utf8')), Date.now(), 48, ignore));
  console.log(text);
  process.exit(/NOT ON TRACKER|LIST MISMATCH/.test(text) ? 2 : 0);
}

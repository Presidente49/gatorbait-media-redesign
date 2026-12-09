#!/usr/bin/env node
// Checks recruiting/portal.json, the tracker's Transfer Portal section, against the recruiting desk rules before it can be
// built or published. Same strictness as validate.mjs, and the same rule lists (imported, not copied): a source URL and a
// read date on every row, real calendar dates, no Gator Country, no private fields. Rules: RULES below, on main.
// A portal move runs only on the player's own announcement, the school, or two named outlets; one outlet's report runs
// only marked unconfirmed. Window dates come only from a primary source (the NCAA, or FloridaGators.com quoting it).
// Run from the repo root: node tools/recruiting/validate-portal.mjs [file]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { RULES, ISO, HTTPS, BANNED, PRIVATE_KEYS } from './validate.mjs';

export { RULES };
export const PORTAL = 'recruiting/portal.json';
export const SPORTS = ['football', 'mens-basketball', 'womens-basketball'];
// Status of the row's player, by list. Targets carry the target's own portal status.
export const STATUSES = {
  leaving: ['Announced', 'Entered', 'Committed', 'Signed', 'Enrolled', 'Withdrew'],
  coming: ['Committed', 'Signed', 'Enrolled'],
  targets: ['Announced', 'Entered'],
};
// What a row stands on. Only 'one-outlet' may be unverified; a target's interest is never "the school's" to confirm.
export const BASES = ['player', 'school', 'two-outlets', 'one-outlet'];
const PRIMARY = /^https:\/\/(([a-z0-9-]+\.)*ncaa\.org|(www\.)?floridagators\.com|ncaaorg\.s3\.amazonaws\.com)\//;
const SCHOOL = /^https:\/\/(www\.)?floridagators\.com\//;
const SOCIAL = /^https:\/\/(www\.)?(x\.com|twitter\.com|instagram\.com|threads\.net|tiktok\.com|youtube\.com|youtu\.be)\//;
const RANKING = /\bNo\.\s*\d|\b(four|five|three)-star\b/i;
const real = (s) => { if (typeof s !== 'string' || !ISO.test(s)) return false; const t = new Date(s + 'T00:00:00Z'); return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === s; };
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const outlets = (urls) => new Set(urls.filter((u) => HTTPS.test(u || '') && !SOCIAL.test(u) && !/gatorbaitmedia\.com/.test(u)).map(host)).size;

export function validatePortal(data) {
  const errors = [];
  const bad = (where, msg) => errors.push(`${where}: ${msg}`);
  if (!data || typeof data !== 'object') return ['file: not a JSON object'];
  if (BANNED.test(JSON.stringify(data))) bad('file', 'names or links Gator Country, which is never used');
  const meta = data.meta || {};
  if (meta.schema !== 1) bad('meta.schema', 'must be 1');
  if (!real(meta.asOf)) bad('meta.asOf', 'needs a real ISO date (the "as of" date on the page)');
  const asOf = real(meta.asOf) ? meta.asOf : '9999-12-31';
  const when = (w, k, v) => { if (v == null) return true; if (!real(v)) { bad(w, `${k} must be a real ISO date or null`); return false; } if (v > asOf) { bad(w, `${k} ${v} is after meta.asOf ${asOf}`); return false; } return true; };
  const sports = Array.isArray(meta.sports) ? meta.sports : [];
  if (!sports.length) bad('meta.sports', 'list the sports this file covers');
  sports.forEach((s) => { if (!SPORTS.includes(s)) bad('meta.sports', `unknown sport "${s}"; use ${SPORTS.join(', ')}`); });

  // Windows: dates only from a primary source, read on a stated date; null with a note until confirmed. Never from memory.
  const seenW = new Set();
  if (!Array.isArray(meta.windows) || !meta.windows.length) bad('meta.windows', 'list a window for each sport (dates null with a note until confirmed)');
  (meta.windows || []).forEach((x, i) => {
    const w = `meta.windows[${i}] ${x && x.sport || ''}`.trim();
    if (!x || !sports.includes(x.sport)) { bad(w, 'a window needs a sport listed in meta.sports'); return; }
    if (seenW.has(x.sport)) bad(w, 'duplicate window'); seenW.add(x.sport);
    if (!x.label) bad(w, 'a window needs a label');
    if (x.start == null && x.end == null) { if (!x.note) bad(w, 'unconfirmed dates stay null with a note saying why'); return; }
    if (!real(x.start) || !real(x.end)) bad(w, 'start and end must both be real ISO dates, or both null until confirmed');
    else if (x.end < x.start) bad(w, 'end is before start');
    if (!PRIMARY.test(x.sourceUrl || '')) bad(w, 'window dates need a primary source URL: the NCAA, or FloridaGators.com quoting it; leave them null until confirmed');
    if (!x.source) bad(w, 'a window needs its source named');
    if (!real(x.readDate)) bad(w, 'a window needs the date it was read'); else when(w, 'readDate', x.readDate);
    (x.alsoUrls || []).forEach((u) => { if (!HTTPS.test(u || '')) bad(w, `alsoUrls entry is not an https URL: ${u}`); });
  });
  sports.forEach((s) => { if (SPORTS.includes(s) && !seenW.has(s)) bad('meta.windows', `no window entry for ${s}`); });

  // Rows: leaving, coming, targets.
  for (const [g, statuses] of Object.entries(STATUSES)) {
    if (!Array.isArray(data[g])) { bad(g, 'must be a list (it may be empty)'); continue; }
    const seen = new Set();
    data[g].forEach((r, i) => {
      const w = `${g}[${i}] ${r && r.name || '(no name)'}`;
      if (!r || !r.name) { bad(w, 'row lacks a name'); return; }
      if (!sports.includes(r.sport)) bad(w, `sport must be one of meta.sports (${sports.join(', ')})`);
      const key = `${r.name}|${r.sport}`;
      if (seen.has(key)) bad(w, 'duplicate row'); seen.add(key);
      if (!r.position) bad(w, 'lacks a position');
      if (r.eligibility != null && typeof r.eligibility !== 'string') bad(w, 'eligibility must be text or null');
      if (!statuses.includes(r.status)) bad(w, `status must be one of ${statuses.join(', ')}`);
      // `photo` is allowed only on a Signed football row of recruits.json (Florida Athletics' signing-day portraits, validate.mjs); no portal row may carry one.
      Object.keys(r).forEach((k) => { if (PRIVATE_KEYS.test(k) || k === 'photo') bad(w, `field "${k}" is private detail or a photo and may not be stored`); });
      Object.keys(r).filter((k) => /Date$/.test(k)).forEach((k) => when(w, k, r[k]));
      if (!real(r.readDate)) bad(w, 'row lacks the date it was read');
      const src = Array.isArray(r.sources) ? r.sources : [];
      if (!src.length) bad(w, 'row lacks a source URL');
      src.forEach((u) => { if (!HTTPS.test(u || '')) bad(w, `source is not an https URL: ${u}`); });
      if (!BASES.includes(r.basis)) bad(w, `basis must be one of ${BASES.join(', ')}`);
      if (typeof r.verified !== 'boolean') bad(w, 'verified must be true or false');
      else if (r.verified !== (r.basis !== 'one-outlet')) bad(w, r.basis === 'one-outlet' ? "one outlet's report is shown as unconfirmed: verified must be false" : 'the player, the school or two named outlets confirm the move: verified must be true');
      if (r.basis === 'player' && !src.some((u) => SOCIAL.test(u))) bad(w, "basis 'player' needs the player's own post among the sources");
      if (r.basis === 'school' && g === 'targets') bad(w, "a target's Florida interest is not confirmed by a school; use 'player', 'two-outlets' or 'one-outlet'");
      if (r.basis === 'school' && g !== 'targets' && !src.some((u) => SCHOOL.test(u))) bad(w, "basis 'school' needs a FloridaGators.com source");
      if (r.basis === 'two-outlets' && outlets(src) < 2) bad(w, "basis 'two-outlets' needs sources from two different outlets");
      if (r.basis === 'one-outlet' && outlets(src) < 1) bad(w, "basis 'one-outlet' needs that outlet's URL");
      if (!real(r.statusDate)) bad(w, 'statusDate (the date of the current status) is required');
      if (g === 'leaving') {
        if (r.status === 'Entered' && !real(r.enteredDate)) bad(w, 'an entered player needs enteredDate');
        if (['Committed', 'Signed', 'Enrolled'].includes(r.status) && !r.destination) bad(w, `${r.status} needs the destination school`);
      }
      if (g === 'coming') {
        if (!r.previousSchool) bad(w, 'an incoming transfer needs previousSchool');
        if (!real(r.commitDate)) bad(w, 'an incoming transfer needs commitDate');
        if (r.status !== 'Committed' && !src.some((u) => SCHOOL.test(u))) bad(w, `${r.status} needs a FloridaGators.com source; a commitment is not a signing`);
      }
      if (g === 'targets') {
        if (!r.currentSchool) bad(w, 'a target needs currentSchool');
        if (!r.floridaInterest) bad(w, "a target needs floridaInterest: what the source reported about Florida's involvement");
        if (r.status === 'Entered' && !real(r.enteredDate)) bad(w, 'an entered target needs enteredDate');
      }
      if (r.publicNote != null && RANKING.test(r.publicNote)) bad(w, 'publicNote carries a ranking; rankings go in ratings with a service and read date');
      if (r.publicNote != null && /\bciting\b/i.test(r.publicNote)) bad(w, 'publicNote credits a reporter through another outlet ("citing ..."); name only the outlet read, as in "per SI"');
      if (r.ratings != null && !Array.isArray(r.ratings)) bad(w, 'ratings must be a list');
      (Array.isArray(r.ratings) ? r.ratings : []).forEach((x, j) => {
        const rw = `${w} ratings[${j}]`;
        if (!x || !x.service) bad(rw, 'ranking lacks a service');
        if (!x || !real(x.readDate)) bad(rw, 'ranking lacks the date it was read');
        if (x && ![x.rating, x.transferRank, x.positionRank].some(num)) bad(rw, 'ranking has no number to show');
        if (x && x.url != null && !HTTPS.test(x.url)) bad(rw, 'url must be https');
      });
    });
  }

  // Status notes: facts with a named, linked source and a read date. A note that says a list is empty must not sit
  // beside rows of that sport; the page would hide it, but the file would be stale.
  (meta.status || []).forEach((s, i) => {
    const w = `meta.status[${i}] ${s && s.group || ''}`.trim();
    if (!s || !(s.group in STATUSES)) { bad(w, `group must be one of ${Object.keys(STATUSES).join(', ')}`); return; }
    if (!sports.includes(s.sport)) bad(w, 'a note needs a sport listed in meta.sports');
    if (!s.text) bad(w, 'a note needs text');
    if (s.text && RANKING.test(s.text)) bad(w, 'a note carries a ranking; rankings go in ratings');
    if (s.text && /\bciting\b/i.test(s.text)) bad(w, 'name only the outlet read ("per SI"), not a reporter it cited');
    if (!s.source) bad(w, 'a note needs its source named');
    if (!HTTPS.test(s.sourceUrl || '')) bad(w, 'a note needs an https source URL');
    if (!real(s.readDate)) bad(w, 'a note needs the date it was read'); else when(w, 'readDate', s.readDate);
    if (s.empty != null && typeof s.empty !== 'boolean') bad(w, 'empty must be true or false');
    const rows = Array.isArray(data[s.group]) ? data[s.group].filter((r) => r && r.sport === s.sport).length : 0;
    if (s.empty === true && rows) bad(w, `says the list is empty, but ${s.group} has ${rows} ${s.sport} row(s): update or remove the note`);
  });

  const counts = meta.counts || {};
  for (const g of Object.keys(STATUSES)) {
    const n = Array.isArray(data[g]) ? data[g].length : 0;
    if (counts[g] !== n) bad(`meta.counts.${g}`, `says ${counts[g]}, rows say ${n}`);
  }
  (meta.sourcesRead || []).forEach((s, i) => {
    const w = `meta.sourcesRead[${i}] ${s && s.label || ''}`.trim();
    if (!s || !s.label) bad(w, 'needs a label');
    if (s && s.url != null && !HTTPS.test(s.url)) bad(w, 'url must be https or null');
    if (!s || !real(s.readDate)) bad(w, 'needs the date it was read'); else when(w, 'readDate', s.readDate);
    if (!s || typeof s.ok !== 'boolean') bad(w, 'ok must say whether it could be read');
  });
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const file = process.argv[2] || PORTAL;
  const errors = validatePortal(JSON.parse(fs.readFileSync(file, 'utf8')));
  if (errors.length) { console.error(`${file}: ${errors.length} problem(s)\n- ` + errors.join('\n- ') + `\nRules: ${RULES}`); process.exit(1); }
  console.log(`${file}: ok`);
}

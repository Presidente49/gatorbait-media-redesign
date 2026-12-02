#!/usr/bin/env node
// Checks recruiting/recruits.json against the recruiting desk rules before it can be built or published.
// The rules live on main at skills/gatorbait-writer/references/RECRUITING-DESK.md (RULES below).
// Run from the repo root: node tools/recruiting/validate.mjs [file]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const RULES = 'skills/gatorbait-writer/references/RECRUITING-DESK.md';
// Exported so tools/recruiting/validate-portal.mjs applies the same lists: one copy of each rule, not two.
export const ISO = /^\d{4}-\d{2}-\d{2}$/;
export const HTTPS = /^https:\/\/[^\s"'<>]+$/;
export const BANNED = /gator\s*country|gatorcountry/i;
const STATUSES = ['Committed', 'Signed', 'Target', 'Decommitted', 'Flipped'];
export const BB_SPORTS = ['mens-basketball', 'womens-basketball'];
// Recruits are often minors: football or basketball facts only. No photos either (no permitted, credited source).
export const PRIVATE_KEYS = /^(address|street|zip|phone|email|gpa|grades?|transcript|parents?|guardian|family|income|nil(value|deal)?|dob|birth(date|day)?|age|health|injury|medical|photo|image|headshot|avatar|twitter|instagram|social)$/i;
const num = (v) => typeof v === 'number' && Number.isFinite(v);

export function validate(data) {
  const errors = [];
  const bad = (where, msg) => errors.push(`${where}: ${msg}`);
  if (!data || typeof data !== 'object') return ['file: not a JSON object'];
  if (BANNED.test(JSON.stringify(data))) bad('file', 'names or links Gator Country, which is never used');
  const meta = data.meta || {};
  if (meta.schema !== 1) bad('meta.schema', 'must be 1');
  if (!ISO.test(meta.asOf || '')) bad('meta.asOf', 'needs an ISO date (the "as of" date on the page)');

  // One class rank. Shared by the football ranks in meta and the ranks of each basketball class.
  const rank = (c, w) => {
    if (!c || !c.service) bad(w, 'ranking lacks a service');
    if (!c || !ISO.test(c.readDate || '')) bad(w, 'ranking lacks the date it was read');
    if (c && c.rank != null) {
      if (!Number.isInteger(c.rank) || c.rank < 1) bad(w, 'rank must be a positive whole number or null');
      if (!HTTPS.test(c.url || '')) bad(w, 'a shown rank needs a source URL');
      if (!Number.isInteger(c.classYear)) bad(w, 'a shown rank needs the class year it ranks');
      if (c.secondhand && (!c.secondhand.by || !ISO.test(c.secondhand.date || ''))) bad(w, 'a secondhand rank needs who reported it and the date');
    }
  };
  (meta.classRanks || []).forEach((c, i) => rank(c, `meta.classRanks[${i}] ${c && c.service || ''}`.trim()));

  // Latest moves (class summary line): each a commitment change with its date, the outlet that reported it, a link and a read date.
  if (meta.latestMoves != null && !Array.isArray(meta.latestMoves)) bad('meta.latestMoves', 'must be a list');
  (Array.isArray(meta.latestMoves) ? meta.latestMoves : []).forEach((x, i) => {
    const w = `meta.latestMoves[${i}]`;
    if (!x || !x.text) bad(w, 'needs text');
    if (x && x.text && /\bNo\.\s*\d|\b(four|five|three)-star\b/i.test(x.text)) bad(w, 'carries a ranking; rankings go in ratings');
    if (!x || !ISO.test(x.date || '')) bad(w, 'needs the ISO date of the move (or of the report, with reported: true)');
    if (!x || !x.source || !HTTPS.test(x.url || '')) bad(w, 'needs the outlet named and its https URL');
    if (!x || !ISO.test(x.readDate || '')) bad(w, 'needs the date it was read');
    [x && x.date, x && x.readDate].forEach((v) => { if (ISO.test(v || '') && ISO.test(meta.asOf || '') && v > meta.asOf) bad(w, `${v} is after meta.asOf`); });
  });

  const sp = meta.signingPeriod || {};
  if ((sp.start != null || sp.end != null) && !(ISO.test(sp.start || '') && HTTPS.test(sp.sourceUrl || ''))) bad('meta.signingPeriod', 'dates may be set only with an ISO start and a primary source URL; leave them null until confirmed');
  (meta.stories || []).forEach((s, i) => { if (!s.title || !/^https:\/\/www\.gatorbaitmedia\.com\//.test(s.url || '')) bad(`meta.stories[${i}]`, 'needs a title and a gatorbaitmedia.com URL'); });

  if (!Array.isArray(data.recruits) || !data.recruits.length) { bad('recruits', 'no rows'); return errors; }
  const seen = new Set(), counts = {};
  // One player row. Shared by the football rows and the rows of each basketball class, which carry their own "as of" date.
  const row = (r, w, seen, counts, asOf) => {
    if (!r || !r.name) { bad(w, 'row lacks a name'); return; }
    const key = `${r.name}|${r.classYear}`;
    if (seen.has(key)) bad(w, 'duplicate row'); seen.add(key);
    if (!r.position) bad(w, 'lacks a position');
    if (!Number.isInteger(r.classYear)) bad(w, 'lacks a class year');
    if (!STATUSES.includes(r.status)) bad(w, `status must be one of ${STATUSES.join(', ')}`);
    counts[`${r.classYear}:${r.status}`] = (counts[`${r.classYear}:${r.status}`] || 0) + 1;
    if (!Array.isArray(r.sources) || !r.sources.length) bad(w, 'row lacks a source URL');
    else r.sources.forEach((u) => { if (!HTTPS.test(u || '')) bad(w, `source is not an https URL: ${u}`); });
    // Optional, added by the Nov. 29 audit: which service each source is and the date it was read. `sources` stays a plain
    // URL list so pages already pinned keep working; every logged URL must also be in `sources`.
    if (r.sourceLog != null) {
      if (!Array.isArray(r.sourceLog)) bad(w, 'sourceLog must be a list');
      else r.sourceLog.forEach((s, j) => {
        const sw = `${w} sourceLog[${j}]`;
        if (!s || !s.service) bad(sw, 'a logged source needs the service named');
        if (!s || !HTTPS.test(s.url || '')) bad(sw, 'a logged source needs an https URL');
        else if (!(r.sources || []).includes(s.url)) bad(sw, 'a logged source URL must also be in sources');
        if (!s || !ISO.test(s.readDate || '')) bad(sw, 'a logged source needs the date it was read');
        else if (ISO.test(asOf || '') && s.readDate > asOf) bad(sw, `readDate ${s.readDate} is after ${asOf === meta.asOf ? 'meta.asOf' : 'its asOf'}`);
        if (s && s.published != null && !ISO.test(s.published)) bad(sw, 'published must be an ISO date or null');
      });
    }
    if (typeof r.verified !== 'boolean') bad(w, 'verified must be true or false');
    if (r.bubble != null && (!ISO.test(r.bubble) || r.status !== 'Committed' || !r.publicNote)) bad(w, 'bubble needs an ISO date, a Committed status and a publicNote saying what is unconfirmed');
    if (r.status === 'Signed' && !(r.sources || []).some((u) => /^https:\/\/((www|nsd)\.)?floridagators\.com\//.test(u))) bad(w, 'Signed needs a FloridaGators.com source; a verbal commitment is not a signing');
    if ((r.status === 'Decommitted' || r.status === 'Flipped') && !ISO.test(r.statusDate || '')) bad(w, 'a departure needs statusDate');
    for (const k of ['commitDate', 'statusDate', 'signedDate']) if (r[k] != null && !ISO.test(r[k])) bad(w, `${k} must be an ISO date or null`);
    if (r.height != null && !/^\d-\d{1,2}(\.5)?$/.test(r.height)) bad(w, 'height must look like 6-5 or 5-11.5');
    if (r.weight != null && !num(r.weight)) bad(w, 'weight must be a number or null');
    Object.keys(r).forEach((k) => { if (PRIVATE_KEYS.test(k)) bad(w, `field "${k}" is private detail or a photo and may not be stored`); });
    if (r.publicNote != null && /\bNo\.\s*\d|\b(four|five|three)-star\b/i.test(r.publicNote)) bad(w, 'publicNote carries a ranking; rankings go in ratings with a service and read date');
    // Copy desk, Nov. 29, 2026: credit the outlet that was read ("per SI"), not the reporter and affiliation it cited.
    if (r.publicNote != null && /\bciting\b/i.test(r.publicNote)) bad(w, 'publicNote credits a reporter through another outlet ("citing ..."); name only the outlet read, as in "per SI"');
    if (!Array.isArray(r.ratings)) bad(w, 'ratings must be a list (it may be empty)');
    else r.ratings.forEach((x, j) => {
      const rw = `${w} ratings[${j}]`;
      if (!x || !x.service) bad(rw, 'ranking lacks a service');
      if (!x || !ISO.test(x.readDate || '')) bad(rw, 'ranking lacks the date it was read');
      if (x && ![x.rating, x.nationalRank, x.positionRank, x.stateRank].some(num)) bad(rw, 'ranking has no number to show');
      if (x && x.url != null && !HTTPS.test(x.url)) bad(rw, 'url must be https');
    });
  };
  data.recruits.forEach((r, i) => row(r, `recruits[${i}] ${r && r.name || '(no name)'}`, seen, counts, meta.asOf));

  // Basketball (optional, added Nov. 30, 2026): its own block, so the football rows, counts and "as of" date above are untouched
  // and a page bundle pinned before it existed still reads this file. One team per program; the same row and rank rules apply.
  const bb = data.basketball;
  if (bb != null) {
    if (typeof bb !== 'object' || Array.isArray(bb)) bad('basketball', 'must be an object');
    else {
      if (!ISO.test(bb.asOf || '')) bad('basketball.asOf', 'needs an ISO date (the date the basketball rows were read)');
      else if (ISO.test(meta.asOf || '') && bb.asOf < meta.asOf) bad('basketball.asOf', 'is before meta.asOf');
      if (!Array.isArray(bb.teams) || !bb.teams.length) bad('basketball.teams', 'list at least one team');
      const sports = new Set();
      (Array.isArray(bb.teams) ? bb.teams : []).forEach((t, i) => {
        const tw = `basketball.teams[${i}] ${t && t.sport || ''}`.trim();
        if (!t || !BB_SPORTS.includes(t.sport)) { bad(tw, `sport must be one of ${BB_SPORTS.join(', ')}`); return; }
        if (sports.has(t.sport)) bad(tw, 'duplicate team'); sports.add(t.sport);
        if (!t.label) bad(tw, 'needs a label');
        if (!Number.isInteger(t.classYear)) bad(tw, 'needs the class year');
        (t.classRanks || []).forEach((c, j) => {
          const cw = `${tw} classRanks[${j}] ${c && c.service || ''}`.trim();
          rank(c, cw);
          if (c && ISO.test(c.readDate || '') && ISO.test(bb.asOf || '') && c.readDate > bb.asOf) bad(cw, `readDate ${c.readDate} is after basketball.asOf`);
        });
        if (!Array.isArray(t.recruits)) { bad(tw, 'recruits must be a list (it may be empty)'); return; }
        const seenB = new Set();
        t.recruits.forEach((r, j) => {
          const w = `${tw} recruits[${j}] ${r && r.name || '(no name)'}`;
          row(r, w, seenB, {}, bb.asOf);
          if (r && r.name && r.classYear !== t.classYear) bad(w, `classYear must be the team's, ${t.classYear}`);
          if (r && r.status === 'Signed' && !ISO.test(r.signedDate || '')) bad(w, 'Signed needs signedDate');
          (r && Array.isArray(r.ratings) ? r.ratings : []).forEach((x) => { if (x && ISO.test(x.readDate || '') && ISO.test(bb.asOf || '') && x.readDate > bb.asOf) bad(w, `rating readDate ${x.readDate} is after basketball.asOf`); });
        });
      });
      (bb.sourcesRead || []).forEach((s, i) => { if (!s || !s.label || !ISO.test(s.readDate || '') || (s.url != null && !HTTPS.test(s.url))) bad(`basketball.sourcesRead[${i}]`, 'needs a label, a read date and an https URL or null'); });
    }
  }
  Object.entries(meta.counts || {}).forEach(([k, n]) => { if ((counts[k] || 0) !== n) bad(`meta.counts["${k}"]`, `says ${n}, rows say ${counts[k] || 0}`); });
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const file = process.argv[2] || 'recruiting/recruits.json';
  const errors = validate(JSON.parse(fs.readFileSync(file, 'utf8')));
  if (errors.length) { console.error(`${file}: ${errors.length} problem(s)\n- ` + errors.join('\n- ') + `\nRules: ${RULES}`); process.exit(1); }
  console.log(`${file}: ok`);
}

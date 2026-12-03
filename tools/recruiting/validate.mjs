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
// Recruits are often minors: football or basketball facts only. The one photo we may hold is `photo`: the official portrait Florida
// Athletics publishes for each signee on nsd.floridagators.com (a clear permitted source), credited "Photo: Florida Athletics",
// on Signed football rows only. Any other picture key (image, headshot, avatar) stays banned.
export const PRIVATE_KEYS = /^(address|street|zip|phone|email|gpa|grades?|transcript|parents?|guardian|family|income|nil(value|deal)?|dob|birth(date|day)?|age|health|injury|medical|image|headshot|avatar|twitter|instagram|social)$/i;
export const PHOTO_CREDIT = 'Photo: Florida Athletics';
export const PHOTO_URL = /^https:\/\/(static\.wixstatic\.com|nsd\.floridagators\.com)\/[^\s"'<>]+$/;
export const BIO_SIDES = ['offense', 'defense', 'specialist'];
export const BIO_POSITIONS = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'K', 'P', 'LS'];
export const RANK_SCOPES = ['national', 'position', 'state'];
// A fact is football only and never a ranking (rankings carry a service and a read date in bio.ranks) or private detail.
const FACT_RANKING = /\bNo\.\s*\d|\b(?:\d|one|two|three|four|five|six)-star\b|\btop[- ](?:\d+|five|ten)\b/i;
const FACT_PRIVATE = /\b(gpa|grades?|transcript|parents?|mother|father|brother|sister|family|girlfriend|injur\w*|surgery|health|diagnos\w*|address|birthday)\b/i;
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
  // `football` rows are the main list; a Signed one carries the Signee Board's data: its portrait (photo) and Florida's class bio (bio).
  const row = (r, w, seen, counts, asOf, football = false) => {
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
      if (x && ![x.rating, x.nationalRank, x.positionRank, x.stateRank, x.stars].some(num)) bad(rw, 'ranking has no number to show');
      // Stars are that service's own count, 1 to 5, as it listed them on the read date; null when it listed none.
      if (x && x.stars != null && !(Number.isInteger(x.stars) && x.stars >= 1 && x.stars <= 5)) bad(rw, 'stars must be a whole number from 1 to 5 or null');
      if (x && x.url != null && !HTTPS.test(x.url)) bad(rw, 'url must be https');
    });

    // The Florida Athletics portrait: only on Signed football rows, credited, from a permitted host, with its source page and read date.
    if (r.photo != null) {
      const p = r.photo, pw = `${w} photo`;
      if (!football || r.status !== 'Signed') bad(pw, 'a portrait is allowed only on a Signed football row: Florida Athletics\' signing-day portraits are the only recruit photos we hold');
      if (typeof p !== 'object' || Array.isArray(p)) bad(pw, 'must be an object {url, credit, sourceUrl, readDate}');
      else {
        if (p.credit !== PHOTO_CREDIT) bad(pw, `credit must read exactly "${PHOTO_CREDIT}"`);
        if (!PHOTO_URL.test(p.url || '')) bad(pw, 'url must be an https URL on static.wixstatic.com or nsd.floridagators.com');
        if (!/^https:\/\/nsd\.floridagators\.com\/[^\s"'<>]+$/.test(p.sourceUrl || '')) bad(pw, 'sourceUrl must be the nsd.floridagators.com image it came from');
        if (!ISO.test(p.readDate || '')) bad(pw, 'needs the date it was read');
        else if (ISO.test(asOf || '') && p.readDate > asOf) bad(pw, `readDate ${p.readDate} is after ${asOf === meta.asOf ? 'meta.asOf' : 'its asOf'}`);
        Object.keys(p).filter((k) => !['url', 'credit', 'sourceUrl', 'readDate'].includes(k)).forEach((k) => bad(pw, `unexpected field "${k}"`));
      }
    } else if (football && r.status === 'Signed') bad(w, 'a Signed row needs its photo {url, credit, sourceUrl, readDate}: the Signee Board shows one for every signee');

    // The name Florida prints for him, when it differs from the services' (Eli for Elias, KJ for Kamarion).
    if (r.display != null && (typeof r.display !== 'string' || !r.display.trim() || r.display.length > 60 || !(football && r.status === 'Signed'))) bad(w, 'display must be a short name on a Signed football row');

    // Florida's class bio for the Signee Board (the Dec. 2 media release): size, school, hometown, stars and ranks with the service named, up to three football facts.
    if (r.bio != null || (football && r.status === 'Signed')) {
      const b = r.bio, bw = `${w} bio`;
      if (!b || typeof b !== 'object' || Array.isArray(b)) bad(bw, football && r.status === 'Signed' ? 'a Signed row needs its class bio object' : 'must be an object');
      else {
        if (!football || r.status !== 'Signed') bad(bw, 'a class bio is allowed only on a Signed football row');
        if (!BIO_POSITIONS.includes(b.position)) bad(bw, `position must be one of ${BIO_POSITIONS.join(', ')}`);
        if (!b.positionName || typeof b.positionName !== 'string') bad(bw, 'needs the position name as Florida prints it');
        if (!BIO_SIDES.includes(b.side)) bad(bw, `side must be one of ${BIO_SIDES.join(', ')}`);
        if (!/^\d-\d{1,2}$/.test(b.height || '')) bad(bw, 'height must look like 6-5');
        if (!num(b.weight)) bad(bw, 'weight must be a number');
        if (!b.highSchool || !b.city || !/^[A-Z]{2}$/.test(b.state || '')) bad(bw, 'needs the high school, the hometown city and a two-letter state');
        if (!b.source || !/^https:\/\/nsd\.floridagators\.com\//.test(b.sourceUrl || '')) bad(bw, 'needs the source named and its nsd.floridagators.com URL');
        if (!ISO.test(b.readDate || '')) bad(bw, 'needs the date it was read');
        else if (ISO.test(asOf || '') && b.readDate > asOf) bad(bw, `readDate ${b.readDate} is after ${asOf === meta.asOf ? 'meta.asOf' : 'its asOf'}`);
        // Stars: the service that gave them is always named ("consensus" is the release's own word); a null count says the bio gave none.
        const s = b.stars;
        if (!s || typeof s !== 'object') bad(bw, 'needs a stars object (value may be null)');
        else {
          if (s.value != null && ![3, 4, 5].includes(s.value)) bad(bw, 'stars.value must be 3, 4, 5 or null');
          if (s.value != null && !s.by) bad(bw, 'stars need the service named in stars.by (or "consensus" as the release says)');
          if (s.value != null && s.note && !ISO.test(s.readDate || '')) bad(bw, 'stars taken from a service read, not the bio, need the date they were read');
          if (s.specialty != null && (!Number.isInteger(s.specialty.value) || !s.specialty.by || !s.specialty.label)) bad(bw, 'stars.specialty needs a whole-number value, the service and a label');
        }
        if (!Array.isArray(b.ranks)) bad(bw, 'ranks must be a list (it may be empty)');
        else b.ranks.forEach((x, j) => {
          const xw = `${bw} ranks[${j}]`;
          if (!x || !x.service) bad(xw, 'a ranking names its service; leave out one the bio does not attribute');
          if (!x || !RANK_SCOPES.includes(x.scope)) bad(xw, `scope must be one of ${RANK_SCOPES.join(', ')}`);
          if (!x || !Number.isInteger(x.n) || x.n < 1) bad(xw, 'n must be a positive whole number');
          if (x && x.scope === 'position' && !x.pos) bad(xw, 'a position rank names the position');
          if (x && x.scope === 'state' && !x.state) bad(xw, 'a state rank names the state');
        });
        if (!Array.isArray(b.facts) || b.facts.length < 1 || b.facts.length > 3) bad(bw, 'facts must be a list of one to three football facts');
        else b.facts.forEach((f, j) => {
          const fw = `${bw} facts[${j}]`;
          if (typeof f !== 'string' || f.length < 10 || f.length > 240) bad(fw, 'a fact is a sentence of 10 to 240 characters');
          else {
            if (FACT_RANKING.test(f)) bad(fw, 'carries a ranking; rankings go in bio.ranks with their service');
            if (FACT_PRIVATE.test(f)) bad(fw, 'is private detail, not a football fact');
            if (/https?:\/\//i.test(f)) bad(fw, 'carries a link');
          }
        });
      }
    }
  };
  data.recruits.forEach((r, i) => row(r, `recruits[${i}] ${r && r.name || '(no name)'}`, seen, counts, meta.asOf, true));

  // Basketball (optional, added Nov. 30, 2026): its own block, so the football rows, counts and "as of" date above are untouched
  // and a page bundle pinned before it existed still reads this file. One team per program; the same row and rank rules apply.
  const bb = data.basketball;
  if (bb != null) {
    if (typeof bb !== 'object' || Array.isArray(bb)) bad('basketball', 'must be an object');
    else {
      // Its own date: the day the basketball rows were last read. A football-only read (a target who signed elsewhere, Dec. 3) moves
      // meta.asOf past it without a basketball read, and the page prints this date, so it must never be moved to match.
      if (!ISO.test(bb.asOf || '')) bad('basketball.asOf', 'needs an ISO date (the date the basketball rows were read)');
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

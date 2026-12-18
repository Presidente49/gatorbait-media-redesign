#!/usr/bin/env node
// Guard for Brenden's standing order of Dec. 17, 2026: no public link on gatorbaitmedia.com may send a reader
// to ESPN or any other outside site. Sources stay credited as plain text.
//
//   node tools/check-no-outbound-links.mjs                 scan the public sources in this repo
//   node tools/check-no-outbound-links.mjs <file|dir> ...  also scan these (embed HTML copies, bundles)
//   node tools/check-no-outbound-links.mjs --embeds-json embeds.json
//        scan a live export: an array of {id, name, enabled, html} (the custom-embeds list from the Wix API,
//        `embedData.html` mapped to `html`). Disabled embeds are skipped.
//
// Rules (a failure prints file:line and exits 1):
//   R1  A link written in code or markup (href="https://...", .href = "https://...", window.open("https://..."))
//       must point at the keep list. Fetches of data and images (ESPN API, image CDNs, fonts) are not links.
//   R2  A bundle that renders anchors and mentions outside URLs (source links held in its data) must carry the
//       run-time backstop marker /*GBM-NO-OUTBOUND*/ (tools/no-outbound-links/patch_bundle.py appends it), which
//       turns any anchor that still points outside into a span with the same classes.
//   R3  The helpers that decide which source links may render (safeUrl, okUrl, pgReferenceUrl, link) must not
//       let floridagators.com, seminoles.com, espn.com or secsports.com through.
//
// KEEP: gatorbaitmedia.com, Wix checkout / member / payment hosts, mailto and tel, our YouTube, our official
// Facebook / Instagram / X profiles and share intents, our podcast listings, our Venmo handle.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const MARK = '/*GBM-NO-OUTBOUND*/';
const OWN = /(^|\.)(gatorbaitmedia\.com|wix\.com|wixapps\.net|wixsite\.com|itemorder\.com|wixforms\.com|paypal\.com)$/i;
// Hosts fetched as data or images, never shown as a link.
const DATA_HOSTS = new Set(['site.web.api.espn.com', 'site.api.espn.com', 'a.espncdn.com', 'dxbhsrqyrr690.cloudfront.net',
  'purl.org', 'fonts.googleapis.com', 'fonts.gstatic.com', 'api.weather.gov', 'radar.weather.gov', 'www.w3.org', 'schema.org',
  'cdn.jsdelivr.net', 'fastly.jsdelivr.net', 'rawcdn.githack.com', 'static.wixstatic.com', 'video.wixstatic.com',
  'music.wixstatic.com', 'www.wixapis.com', 'presidente49.github.io', 'i.ytimg.com', 'www.youtube-nocookie.com',
  'www.googletagmanager.com', 'connect.facebook.net', 'w.soundcloud.com', 'api.soundcloud.com', 'feeds.soundcloud.com',
  'player.restream.io']);

export function isKeptUrl(href) {
  if (!href) return true;
  let u;
  try { u = new URL(href, 'https://www.gatorbaitmedia.com/'); } catch { return false; }
  if (['mailto:', 'tel:', 'sms:'].includes(u.protocol)) return true;
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return true;
  if (!/^(https?:)?\/\//i.test(href)) return true; // relative
  const h = u.hostname.toLowerCase(), p = u.pathname.toLowerCase();
  if (OWN.test(h)) return true;
  if (['www.youtube.com', 'youtube.com', 'm.youtube.com', 'youtu.be', 'music.youtube.com'].includes(h)) return true;
  if (/^(www\.)?(facebook|instagram|x|twitter)\.com$/.test(h)) return /^\/(gatorbaitmedia|thebuddymartinshow|buddymartinshow|sharer|intent|share|dialog)/.test(p);
  if (h === 'podcasts.apple.com') return p.includes('1321645302') || p.includes('buddy-martin');
  if (h === 'soundcloud.com') return p.includes('the_buddy_martin_show');
  if (h === 'venmo.com') return p.startsWith('/u/buddyshow');
  return false;
}

const isDataHost = (h) => { h = h.toLowerCase(); return DATA_HOSTS.has(h) || /\.workers\.dev$/.test(h) || /\.github\.io$/.test(h); };
const LINK_PATTERNS = [
  /href\s*=\s*\\?["']\s*((?:https?:)?\/\/[^"'\s<>\\]+)/gi,
  /\.href\s*=\s*\\?["']((?:https?:)?\/\/[^"'\s<>\\]+)/gi,
  /(?:window\.open|location\.(?:assign|replace))\s*\(\s*\\?["']((?:https?:)?\/\/[^"'\s<>\\]+)/gi,
  /location\.href\s*=\s*\\?["']((?:https?:)?\/\/[^"'\s<>\\]+)/gi,
  /setAttribute\(\s*['"]href['"]\s*,\s*['"]((?:https?:)?\/\/[^"'\s<>\\]+)/gi,
];
const HELPER = /(?:function\s+(?:safeUrl|okUrl|pgReferenceUrl|bkExt|link)\b|\b(?:safeUrl|okUrl|pgReferenceUrl)\s*=\s*function)[^\n]*/g;
const WIDE = /floridagators|seminoles|espn\.com|secsports|247sports|on3\.com|si\.com/i;
const NO_BACKSTOP = /magazine|news-paper|homepage\.js|recruiting-board|ask-gatorbait|fan-modules/;

const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;

export function scanText(text, file = '(text)') {
  const out = [];
  for (const re of LINK_PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      const url = m[1];
      let host = '';
      try { host = new URL(url.startsWith('//') ? 'https:' + url : url).hostname; } catch { /* leave empty */ }
      if (isKeptUrl(url) || (host && isDataHost(host))) continue;
      out.push({ rule: 'R1', file, line: lineOf(text, m.index), msg: 'link to an outside site: ' + url.slice(0, 90) });
    }
  }
  // R3: helper functions that let source links through
  HELPER.lastIndex = 0;
  let h;
  while ((h = HELPER.exec(text))) {
    if (WIDE.test(h[0])) out.push({ rule: 'R3', file, line: lineOf(text, h.index), msg: 'source-link helper lets an outside host through: ' + h[0].slice(0, 90) });
  }
  // R2: renders anchors, holds outside URLs, no backstop
  const base = path.basename(file);
  if (/\.js$/i.test(base) && !NO_BACKSTOP.test(base) && !text.includes(MARK)) {
    const renders = /<a[\s"'>]|createElement\(\s*['"]a['"]\s*\)/.test(text);
    const holds = [...text.matchAll(/https?:\/\/([a-z0-9.-]+)[^\s"'<>)\\]*/gi)].some((m) => !isKeptUrl(m[0]) && !isDataHost(m[1]));
    if (renders && holds) out.push({ rule: 'R2', file, line: 1, msg: 'renders anchors and holds outside URLs but has no ' + MARK + ' backstop' });
  }
  const seen = new Set();
  return out.filter((f) => { const k = f.rule + f.line + f.msg; if (seen.has(k)) return false; seen.add(k); return true; });
}

function* walk(p) {
  const st = fs.statSync(p);
  if (st.isFile()) { yield p; return; }
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === 'rollback') continue;
    yield* walk(path.join(p, e.name));
  }
}

const SKIP = /(^|\/)(test|qa-|build-|check-|make-|fixtures|np-harness|gameday)|\.test\.|\.json$/;
export function defaultTargets(root) {
  const t = [];
  const add = (dir, re) => { const d = path.join(root, dir); if (fs.existsSync(d)) for (const f of walk(d)) if (re.test(f) && !SKIP.test(path.relative(root, f))) t.push(f); };
  add('sports-live', /\.js$/);
  add('sports-live/src', /\.js$/);
  add('deploy/no-outbound-links-20261218/bundles', /\.js$/);
  add('automation', /_embed\.html$/);
  return [...new Set(t)];
}

export function run(argv, root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')) {
  const findings = [];
  const args = argv.slice();
  const ei = args.indexOf('--embeds-json');
  let embeds = null;
  if (ei >= 0) { embeds = JSON.parse(fs.readFileSync(args[ei + 1], 'utf8')); args.splice(ei, 2); }
  const targets = args.length ? args.flatMap((a) => [...walk(a)]) : defaultTargets(root);
  for (const f of targets) findings.push(...scanText(fs.readFileSync(f, 'utf8'), path.relative(root, f) || f));
  if (embeds) for (const e of embeds) if (e.enabled !== false) findings.push(...scanText(e.html || '', `embed ${String(e.id).slice(0, 8)} ${e.name || ''}`.trim()));
  return { findings, scanned: targets.length + (embeds ? embeds.filter((e) => e.enabled !== false).length : 0) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { findings, scanned } = run(process.argv.slice(2));
  for (const f of findings) console.error(`${f.rule} ${f.file}:${f.line} ${f.msg}`);
  console.log(`no-outbound-links: scanned ${scanned} public sources, ${findings.length} finding(s)`);
  process.exit(findings.length ? 1 : 0);
}

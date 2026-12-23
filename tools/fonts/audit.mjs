#!/usr/bin/env node
// Lists the font faces, weights and sizes in source files; exits 1 on a face outside the Barlow family.
// Usage: node tools/fonts/audit.mjs <file or folder> [...]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const EXT = new Set(['.css', '.html', '.js', '.mjs', '.cjs']);
const OK = /^(barlow( (semi )?condensed)?|arial|helvetica|helvetica neue|sans-serif|system-ui|-apple-system|inherit|initial|unset|revert)$/i;

const walk = (p) => statSync(p).isDirectory()
  ? readdirSync(p).filter((n) => n !== 'node_modules' && n !== '.git').flatMap((n) => walk(join(p, n)))
  : EXT.has(extname(p)) ? [p] : [];

export function scan(text) {
  const out = { faces: [], weights: [], sizes: [] };
  const faces = (list) => list.replace(/!important/gi, '').split(',').forEach((f) => {
    const n = f.replace(/\\?["'`]/g, '').trim();
    if (n && !/^var\(|[${}()]/.test(n)) out.faces.push(n);
  });
  const css = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of css.matchAll(/(?:font-family|--[\w-]*font[\w-]*)\s*:\s*([^;}<]+)/gi)) faces(m[1]);
  for (const m of css.matchAll(/font-weight\s*:\s*(\d{3}|bold|normal)/gi)) out.weights.push(m[1]);
  for (const m of css.matchAll(/font-size\s*:\s*([^;}!<"']+)/gi)) out.sizes.push(m[1].trim());
  for (const m of css.matchAll(/(?:^|[;{\s"'])font\s*:\s*(?:italic\s+)?(\d{3}|bold|normal)\s+((?:clamp|min|max|calc)\([^;}]*?\)|[\d.]+(?:px|rem|em|vw|%))(?:\s*\/\s*[\d.]+(?:px|em|%)?)?\s+([^;}<]+)/gi)) {
    out.weights.push(m[1]); out.sizes.push(m[2]); faces(m[3]);
  }
  return out;
}

if (process.argv[1] && import.meta.url.endsWith('/audit.mjs') && process.argv[1].endsWith('audit.mjs')) {
  const files = process.argv.slice(2).flatMap(walk);
  if (!files.length) { console.error('Give at least one .css, .html or .js file or folder.'); process.exit(2); }
  const total = { faces: {}, weights: {}, sizes: {} }; const bad = [];
  for (const f of files) {
    const r = scan(readFileSync(f, 'utf8'));
    for (const k of Object.keys(total)) for (const v of r[k]) total[k][v] = (total[k][v] || 0) + 1;
    for (const v of new Set(r.faces)) if (!OK.test(v)) bad.push(`${f}: ${v}`);
  }
  for (const k of Object.keys(total)) {
    const rows = Object.entries(total[k]).sort((a, b) => b[1] - a[1]);
    console.log(`${k} (${rows.length}): ${rows.map(([v, n]) => `${v} x${n}`).join(', ') || 'none'}`);
  }
  if (!Object.keys(total.faces).length) { console.log('UNVERIFIED: no font face is named in these files; check the page itself'); process.exit(0); }
  console.log(bad.length ? `FAIL: outside the Barlow family\n${bad.join('\n')}` : `PASS: Barlow family only (${files.length} files)`);
  process.exit(bad.length ? 1 : 0);
}

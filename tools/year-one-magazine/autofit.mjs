#!/usr/bin/env node
// Editor's autofit: for each story page whose copy overflows, drop the least valuable whole paragraph (never the lede,
// the closing paragraph or a quote paragraph if anything else can go) and re-measure. Rewrites edit.json. Nothing is rewritten, only cut.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { HERE } from './lib.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PKG || 'playwright');
const editPath = path.join(HERE, 'edit.json');
const posts = JSON.parse(fs.readFileSync(path.join(HERE, 'content/posts.json'), 'utf8')).posts;
const E = JSON.parse(fs.readFileSync(editPath, 'utf8'));
E.split = E.split || {};
const isSub = (x) => x.split(/\s+/).length <= 7 && !/[.?!"]$/.test(x);
const score = (k, idx, pos, n) => { const P = posts[k].paras[String(idx)]; const x = P.x; let s = 0;
  if (pos === 0) s += 100; if (pos === n - 1) s += 8; if (/["“]/.test(x)) s += 6; if (/\d/.test(x)) s += 1; s -= x.split(/\s+/).length / 60; if (P.t.startsWith('h') || isSub(x)) s -= 3; return s; };
function dropOne(k) {
  const sel = E.sel[k]; if (sel.length <= 4) return false;
  const n = sel.length; let best = -1, bs = 1e9;
  sel.forEach((idx, pos) => { const s = score(k, idx, pos, n); if (s < bs) { bs = s; best = pos; } });
  const sp = E.split[k]; sel.splice(best, 1); if (sp !== undefined && best < sp) E.split[k] = sp - 1;
  // tidy dangling subheads
  for (let i = sel.length - 1; i >= 0; i--) { const x = posts[k].paras[String(sel[i])].x; if (isSub(x) && (i === sel.length - 1 || isSub(posts[k].paras[String(sel[i + 1])].x))) { sel.splice(i, 1); if (E.split[k] !== undefined && i < E.split[k]) E.split[k]--; } }
  return true;
}
const measure = async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 816, height: 1056 } });
  await pg.goto('file://' + path.join(HERE, '.build/year-one.html'), { waitUntil: 'load' });
  const r = await pg.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
    const out = {};
    for (const s of document.querySelectorAll('.page[data-game]')) { const el = s.querySelector('[data-fit]'); const er = el.getBoundingClientRect(); let low = Math.max(...[...el.children].map(k => k.getBoundingClientRect().bottom)); const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tn; while ((tn = tw.nextNode())) { if (!tn.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(tn); for (const r of rg.getClientRects()) if (r.height > 1) low = Math.max(low, r.bottom); } out[s.dataset.game] = (low - er.bottom) / 96; }
    return out; });
  await b.close(); return r;
};
for (let it = 0; it < 60; it++) {
  fs.writeFileSync(editPath, JSON.stringify(E, null, 1));
  execFileSync('node', [path.join(HERE, 'build.mjs'), process.env.YO_OUT || path.join(HERE, 'out')], { stdio: 'ignore' });
  const r = await measure(); const over = Object.entries(r).filter(([k, v]) => v > 0.02);
  console.log('iter', it, over.map(([k, v]) => `${k}:${v.toFixed(2)}`).join(' ') || 'all fit');
  if (!over.length) break;
  for (const [k, v] of over) { if (!dropOne(k)) console.log('cannot cut further', k); }
}
fs.writeFileSync(editPath, JSON.stringify(E, null, 1));

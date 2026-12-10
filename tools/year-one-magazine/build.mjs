#!/usr/bin/env node
// Build GatorBait: Year One. Usage: node build.mjs [outDir]   (set YO_CACHE to the photo cache; see README)
// 1) assemble 48-page HTML  2) Chromium page.pdf (8.5 x 11 in pages = MagCloud PDF size) 3) preflight measurements.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { HERE, REPO, CACHE, used } from './lib.mjs';
import { css, fontCss } from './css.mjs';
import * as M from './pages-misc.mjs';
import { gamePhoto, gameStory } from './pages-game.mjs';

const OUT = path.resolve(process.argv[2] || path.join(HERE, 'out'));
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(path.join(HERE, '.build'), { recursive: true });
const pages = [];
pages[1] = M.cover(); pages[2] = M.adPage(); pages[3] = M.contents(); pages[4] = M.hire(); pages[5] = M.opener(); pages[6] = M.quoteWall(); pages[7] = M.schedule(); pages[8] = M.numbers();
for (let i = 0; i < 12; i++) { pages[9 + i * 2] = gamePhoto(i, 9 + i * 2); pages[10 + i * 2] = gameStory(i, 10 + i * 2); }
pages[33] = M.leaders(); pages[34] = M.honors(); pages[35] = M.sumrall1(); pages[36] = M.sumrall2();
pages[37] = M.bowl37(); pages[38] = M.bowl38(); pages[39] = M.bowl39(); pages[40] = M.bowl40();
pages[41] = M.spreadL(); pages[42] = M.spreadR(); pages[43] = M.class1(); pages[44] = M.class2(); pages[45] = M.whatsNext(); pages[46] = M.watch(); pages[47] = M.team(); pages[48] = M.backCover();
for (let p = 1; p <= 48; p++) if (!pages[p]) throw new Error('missing page ' + p);
const tok = s => s.replace(/__REPO__/g, 'file://' + REPO).replace(/__ROOT__/g, 'file://' + HERE);
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>GatorBait: Year One</title><style>${tok(fontCss)}${tok(css)}</style></head><body>${tok(pages.slice(1).join('\n'))}</body></html>`;
const htmlPath = path.join(HERE, '.build', 'year-one.html');
fs.writeFileSync(htmlPath, html);
fs.writeFileSync(path.join(OUT, 'photos-used.json'), JSON.stringify([...used].sort(), null, 1));
console.log('html', htmlPath, (html.length / 1e6).toFixed(2) + ' MB', 'photos used', used.size);

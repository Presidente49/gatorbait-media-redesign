#!/usr/bin/env node
// Wraps widget/ask-recruiting-desk.js into the Wix custom-embed template and enforces the 15,000-character limit.
// Usage (from apps/ask-recruiting-desk): node tools/build-embed.mjs
// Output: deploy/ask-recruiting-desk-20261129/embed.template.html (replace __WORKER_URL__ before pasting).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const js = fs.readFileSync(path.join(here, '../widget/ask-recruiting-desk.js'), 'utf8').trim();
if (/[^\x00-\x7f]/.test(js)) throw new Error('widget must be ASCII only');
if (/<\/script/i.test(js)) throw new Error('widget must not contain a closing script tag');
const html = `<!-- GBM_ASK_RECRUITING_DESK_V1 Ask the Recruiting Desk. Mounts under #gbm-recruit on /recruiting and the Gator Recruiting section. Rollback: disable this embed. -->
<script>window.__GBM_ASKRD__={url:'__WORKER_URL__'};</script>
<script id="gbm-askrd-widget">${js}</script>
`;
const LIMIT = 15000;
if (html.length >= LIMIT) throw new Error(`embed is ${html.length} characters; the Wix custom embed limit is ${LIMIT}`);
const out = path.join(here, '../../../deploy/ask-recruiting-desk-20261129/embed.template.html');
fs.writeFileSync(out, html);
console.log(JSON.stringify({ out: path.relative(process.cwd(), out), chars: html.length, limit: LIMIT, headroom: LIMIT - html.length }));

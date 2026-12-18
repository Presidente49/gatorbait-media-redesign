// Prints the system-prompt data block built from the local recruits.json (and an optional saved RSS file),
// plus a size estimate for the cost math. No network.
// Usage (from apps/ask-recruiting-desk): node tools/print-grounding.ts [feed.xml] [--stats]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGrounding, type RecruitsFile } from '../src/grounding.ts';
import { parseFeed, recruitingStories } from '../src/rss.ts';
import { INSTRUCTIONS } from '../src/answer.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const recruits = JSON.parse(fs.readFileSync(path.join(here, '../../../recruiting/recruits.json'), 'utf8')) as RecruitsFile;
const feedArg = process.argv.slice(2).find((a) => !a.startsWith('--'));
const stories = feedArg ? recruitingStories(parseFeed(fs.readFileSync(feedArg, 'utf8'))) : [];
const g = buildGrounding(recruits, null, stories);
if (!process.argv.includes('--stats')) console.log(g.text);
const chars = INSTRUCTIONS.length + g.text.length;
// Rough English+data ratio for current Claude tokenizers: about 3.5 characters per token. Replace with a
// count_tokens call once a key exists.
console.error(JSON.stringify({ instructionsChars: INSTRUCTIONS.length, dataChars: g.text.length, estTokens: Math.round(chars / 3.5), sources: g.registry.all().length, ...g.counts }));

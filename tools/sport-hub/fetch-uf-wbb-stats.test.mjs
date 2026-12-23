import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from './fetch-uf-wbb-stats.mjs';
const txt = fs.readFileSync(new URL('./fetch-uf-wbb-stats.fixture.txt', import.meta.url), 'utf8');
test('reads the Dec. 22, 2026 sheet', () => {
  const b = parse(txt);
  assert.equal(b.games.length, 14); assert.equal(b.games.filter((g) => g.fl > g.op).length, 10);
  assert.equal(b.tm.pts, 1058); assert.equal(b.op.pts, 823); assert.equal(Object.keys(b.pl).length, 13);
  assert.equal(b.pl['Vivian Iwuchukwu'].pts, 249); assert.equal(b.games.at(-1).opp, 'Florida A&M');
  assert.equal(b.games.find((g) => /Davidson/.test(g.opp)).home, 'neutral');
});
test('refuses sheets that do not add up', () => {
  assert.throws(() => parse(txt.replace('83-60', '84-60')), /refused/);
  assert.throws(() => parse(txt.replace(/^22 .*Iwuchukwu.*\n/m, '')), /refused/);
  assert.throws(() => parse(txt.replace('Overall Record: 10-4', 'Overall Record: 11-4')), /refused/);
  assert.throws(() => parse('<html>Access denied</html>'), /refused/);
});

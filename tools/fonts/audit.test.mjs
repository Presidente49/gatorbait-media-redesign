import test from 'node:test';
import assert from 'node:assert/strict';
import { scan } from './audit.mjs';

test('reads the font shorthand, including clamp()', () => {
  const r = scan('.a{font:800 clamp(30px,3.7vw,50px)/1.05 "Barlow Condensed",Barlow,Arial,sans-serif}');
  assert.deepEqual(r, { faces: ['Barlow Condensed', 'Barlow', 'Arial', 'sans-serif'], weights: ['800'], sizes: ['clamp(30px,3.7vw,50px)'] });
});
test('finds a face that is not Barlow', () => {
  assert.ok(scan('p{font-family:Georgia,serif!important}').faces.includes('Georgia'));
});
test('ignores comments and variables', () => {
  assert.deepEqual(scan('/* font-family:Georgia */ a{font-family:var(--gbm-font)}').faces, []);
});
test('reads faces set in custom properties', () => {
  assert.deepEqual(scan(':root{--gbm-font:"Barlow",Arial}').faces, ['Barlow', 'Arial']);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const fair = readFileSync(new URL('../fair-price/index.html', import.meta.url), 'utf8');

test('Fair Price category edits exit sample-only state before a real review', () => {
  const match = fair.match(/\$\("cat"\)\.addEventListener\("click", function \(e\) \{[\s\S]*?\}\);/);
  assert.ok(match, 'category selection handler exists');
  const handler = match[0];
  assert.match(handler, /sampleActive = false/);
  assert.ok(handler.indexOf('sampleActive = false') < handler.indexOf('cat = b.dataset.k'));
  assert.match(fair, /var lastText = "", sampleActive = false;/);
  assert.match(fair, /\$\("sampleBtn"\)\.onclick = function \(\) \{\s*sampleActive = true;[\s\S]*?run\(true\);/);
  assert.match(fair, /demo = !!isDemo \|\| sampleActive/);
  assert.match(fair, /countEvent\(demo \? 'demo' : 'tool_completed'\)/);
});

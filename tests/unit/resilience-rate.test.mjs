import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function extractFunction(source, name) {
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `Expected function ${name} in app.js`);
  let depth = 0;
  let inBrace = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (ch === '{') {
      depth++;
      inBrace = true;
    } else if (ch === '}') {
      depth--;
      if (inBrace && depth === 0) {
        return source.slice(start, i + 1);
      }
    }
  }
  throw new Error(`Could not find closing brace for ${name}`);
}

function loadResilienceHelpers(history = []) {
  const appSource = readFileSync(new URL('../../app.js', import.meta.url), 'utf8');
  const calcSrc = extractFunction(appSource, 'calculateResilienceRate');
  const fmtSrc = extractFunction(appSource, 'formatResilienceRate');
  const context = vm.createContext({ state: { history } });
  vm.runInContext(`${fmtSrc}\n${calcSrc}`, context);
  return {
    calculateResilienceRate: context.calculateResilienceRate,
    formatResilienceRate: context.formatResilienceRate,
  };
}

test('calculateResilienceRate returns null and formats empty state for zero history', () => {
  const { calculateResilienceRate, formatResilienceRate } = loadResilienceHelpers([]);
  const rate = calculateResilienceRate();
  assert.equal(rate, null);
  assert.equal(formatResilienceRate(rate, '—'), '—');
  assert.equal(formatResilienceRate(rate, 'No history yet'), 'No history yet');
});

test('calculateResilienceRate returns 100 when history exists with no misses', () => {
  const { calculateResilienceRate, formatResilienceRate } = loadResilienceHelpers([
    { floorCompleted: true },
    { floorCompleted: true },
  ]);
  const rate = calculateResilienceRate();
  assert.equal(rate, 100);
  assert.equal(formatResilienceRate(rate, '—'), '100%');
});

test('calculateResilienceRate computes restart percentage when misses are followed by a restart', () => {
  const { calculateResilienceRate, formatResilienceRate } = loadResilienceHelpers([
    { floorCompleted: true },
    { missed: true },
    { floorCompleted: true },
    { missed: true },
    { missed: true },
    { mvdCompleted: true },
  ]);
  // 3 misses: first followed by floorCompleted, second followed by missed, third followed by mvdCompleted => 2/3 => 67%
  const rate = calculateResilienceRate();
  assert.equal(rate, 67);
  assert.equal(formatResilienceRate(rate, '—'), '67%');
});

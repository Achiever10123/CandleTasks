const test = require('node:test');
const assert = require('node:assert');
const R = require('../streak-rules.js');

test('a freeze is earned every 3rd streak day', () => {
  assert.strictEqual(R.FREEZE_EVERY, 3);
  const s = { count: 0, lastCompletedDate: null, freezes: 0 };
  const earned = [];
  for (let i = 0; i < 9; i++) {
    const r = R.applyCompletion(s, R.addDays('2026-01-01', i));
    if (r.earned) earned.push(s.count);
  }
  assert.deepStrictEqual(earned, [3, 6, 9]);
  assert.strictEqual(s.freezes, 3);
});

test('next freeze day follows the 3-day rhythm', () => {
  assert.strictEqual(R.nextFreezeDay(0), 3);
  assert.strictEqual(R.nextFreezeDay(3), 6);
  assert.strictEqual(R.nextFreezeDay(4), 6);
});

test('grantFreeze adds one, never above the cap', () => {
  const s = { count: 0, lastCompletedDate: null, freezes: 0 };
  assert.strictEqual(R.grantFreeze(s, '2026-01-01'), true);
  assert.strictEqual(s.freezes, 1);
  s.freezes = 3;
  assert.strictEqual(R.grantFreeze(s, '2026-01-01'), false);
  assert.strictEqual(s.freezes, 3);
});

test('grantFreeze does not revive a streak that already ran out', () => {
  const s = { count: 10, lastCompletedDate: '2026-01-01', freezes: 2 };
  // missed 4 days: grace + 3 freezes needed, only 2 held => broken
  assert.strictEqual(R.evaluate(s, '2026-01-06').broken, true);
  assert.strictEqual(R.grantFreeze(s, '2026-01-06'), false);
  assert.strictEqual(s.freezes, 2);
});

test('grantFreeze on a live streak keeps it alive and adds to what is shown', () => {
  const s = { count: 5, lastCompletedDate: '2026-01-01', freezes: 1 };
  assert.strictEqual(R.grantFreeze(s, '2026-01-03'), true);
  assert.strictEqual(R.evaluate(s, '2026-01-03').freezes, 2);
});

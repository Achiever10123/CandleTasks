const test = require('node:test');
const assert = require('node:assert');
const A = require('../alarm-rules.js');

const d = (y, m, day, hh, mm, ss = 0) => new Date(y, m - 1, day, hh, mm, ss);
const base = o => A.normalize({ id: 'a1', time: '09:00', repeat: 'daily', ...o });

test('normalize rejects unusable alarms and cleans the rest', () => {
  assert.strictEqual(A.normalize({ time: '25:00', repeat: 'daily' }), null);
  assert.strictEqual(A.normalize({ time: '09:00', repeat: 'once' }), null);              // once needs a date
  assert.strictEqual(A.normalize({ time: '09:00', repeat: 'once', date: '2026-02-30' }), null);
  assert.strictEqual(A.normalize({ time: '09:00', repeat: 'days', days: [] }), null);
  const n = A.normalize({ time: '09:00', repeat: 'days', days: [1, 1, 9, '3'], label: 'a\nb', sound: false });
  assert.deepStrictEqual(n.days, [1, 3]);
  assert.strictEqual(n.label, 'a b');
  assert.strictEqual(n.sound, false);
  assert.ok(n.id);
});

test('normalizeList drops duplicates and caps the count', () => {
  const list = Array.from({ length: 60 }, (_, i) => ({ id: 'x' + i, time: '09:00', repeat: 'daily' }));
  assert.strictEqual(A.normalizeList(list).length, A.MAX_ALARMS);
  assert.strictEqual(A.normalizeList([list[0], list[0]]).length, 1);
  assert.deepStrictEqual(A.normalizeList(null), []);
});

test('a repeating alarm rings on time, once per day', () => {
  const a = base();
  assert.strictEqual(A.check(a, d(2026, 3, 2, 8, 59, 59)), 'none');
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 0, 1)), 'ring');
  a.lastFired = A.firedKey(a, d(2026, 3, 2, 9, 0));
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 1)), 'none');
  assert.strictEqual(A.check(a, d(2026, 3, 3, 9, 0, 1)), 'ring');
});

test('weekdays and picked days only ring on their days', () => {
  const wk = base({ repeat: 'weekdays' });
  assert.strictEqual(A.check(wk, d(2026, 3, 7, 9, 0, 1)), 'none');    // Saturday
  assert.strictEqual(A.check(wk, d(2026, 3, 9, 9, 0, 1)), 'ring');    // Monday
  const mw = base({ repeat: 'days', days: [1, 3] });
  assert.strictEqual(A.check(mw, d(2026, 3, 10, 9, 0, 1)), 'none');   // Tuesday
  assert.strictEqual(A.check(mw, d(2026, 3, 11, 9, 0, 1)), 'ring');   // Wednesday
});

test('catching up after the app was closed', () => {
  const a = base();
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 30)), 'missed');
  assert.strictEqual(A.check(a, d(2026, 3, 2, 11, 0)), 'skip');       // a daily alarm 2 h late is not rung
  const once = base({ repeat: 'once', date: '2026-03-02' });
  assert.strictEqual(A.check(once, d(2026, 3, 2, 14, 0)), 'missed');  // a one-time alarm still rings, late
  assert.strictEqual(A.check(once, d(2026, 3, 3, 10, 0)), 'expire');  // but not a day later
});

test('a one-time alarm that already rang expires and never rings twice', () => {
  const once = base({ repeat: 'once', date: '2026-03-02' });
  assert.strictEqual(A.check(once, d(2026, 3, 2, 9, 0, 1)), 'ring');
  once.lastFired = A.firedKey(once, d(2026, 3, 2, 9, 0));
  assert.strictEqual(A.check(once, d(2026, 3, 2, 9, 1)), 'expire');
});

test('snooze waits for its moment, then rings', () => {
  const a = base();
  a.lastFired = '2026-03-02 09:00';
  a.snoozeUntil = d(2026, 3, 2, 9, 10).getTime();
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 5)), 'none');
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 10, 1)), 'ring');
  a.snoozeUntil = d(2026, 3, 2, 9, 10).getTime();
  assert.strictEqual(A.check(a, d(2026, 3, 4, 9, 10)), 'expire');     // a stale snooze is dropped
});

test('disabled alarms stay quiet; nextRing looks ahead', () => {
  const a = base({ enabled: false });
  assert.strictEqual(A.check(a, d(2026, 3, 2, 9, 0, 1)), 'none');
  assert.strictEqual(A.nextRing(a, d(2026, 3, 2, 8, 0)), null);
  const b = base({ repeat: 'days', days: [3] });                      // Wednesdays
  const n = A.nextRing(b, d(2026, 3, 2, 12, 0));                      // Monday
  assert.strictEqual(A.ymd(n), '2026-03-04');
});

test('a repeating alarm saved after its time today does not ring as missed', () => {
  const now = d(2026, 3, 2, 9, 30);
  const a = A.stampNew(base(), now);
  assert.strictEqual(A.check(a, now), 'none');
  assert.strictEqual(A.check(a, d(2026, 3, 3, 9, 0, 1)), 'ring');        // tomorrow it rings as usual
  const later = A.stampNew(base({ time: '18:00' }), now);                 // still ahead today: untouched
  assert.strictEqual(later.lastFired, null);
  assert.strictEqual(A.check(later, d(2026, 3, 2, 18, 0, 1)), 'ring');
});

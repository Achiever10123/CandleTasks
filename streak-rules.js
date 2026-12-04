// Streak rules, kept free of any UI so they can be unit-tested. Works in the renderer (window.StreakRules)
// and in Node (require).
//
// How a streak works
//   * Finish at least one task a day to grow it.
//   * GRACE: the first fully missed day after your last completed day is forgiven for free.
//   * FREEZES: each further missed day in a row uses one streak freeze (you hold at most 3).
//   * With no freeze left to cover a missed day, the streak resets to 0 and the freezes are gone.
//   * You earn one freeze every 3rd streak day (3, 6, 9...), up to the cap.
//   * PAUSE: while a pause is on (vacation, illness) days are not counted as missed, so nothing is used up and
//     the streak neither grows nor breaks. A pause ends when you resume or complete a task, or after MAX_PAUSE_DAYS.
//   * Everyone also gets 1 free freeze when they start and after each app update (grantFreeze), up to the cap.
//
// "Missed" days are days that have fully ended: today never counts as missed, so you can still finish a
// task today. The state is always *calculated* from the last completed day, never edited behind your back,
// so what you see is correct at any moment (freezes drop as soon as a day is missed, not only after your
// next task) and it cannot be undone by a sync merge or by moving the clock.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StreakRules = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const GRACE_DAYS = 1;       // missed days forgiven for free
  const MAX_FREEZES = 3;
  const FREEZE_EVERY = 3;     // a freeze is earned on every 3rd streak day
  const MAX_PAUSE_DAYS = 30;  // a pause switches itself off after this many days

  const pad = n => String(n).padStart(2, '0');
  const utc = d => { const [y, m, dd] = String(d).split('-').map(Number); return Date.UTC(y, m - 1, dd); };
  const dayDiff = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);
  function addDays(d, n) {
    const t = new Date(utc(d) + n * 86400000);
    return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
  }
  const whole = v => { v = Math.floor(Number(v)); return Number.isFinite(v) && v > 0 ? v : 0; };
  const heldFreezes = s => Math.min(MAX_FREEZES, whole(s && s.freezes));

  // ── Pauses: [{ from, to }] where `to` is the day it ended (null while it is still on) ──
  const isDay = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  function cleanPauses(list) {
    return (Array.isArray(list) ? list : [])
      .filter(p => p && isDay(p.from) && (p.to === null || p.to === undefined || (isDay(p.to) && p.to >= p.from)))
      .map(p => ({ from: p.from, to: isDay(p.to) ? p.to : null }))
      .sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0))
      .slice(-12);
  }
  // The last day a pause covers: the day before it ended, or MAX_PAUSE_DAYS after it began
  const pauseLastDay = p => {
    const cap = addDays(p.from, MAX_PAUSE_DAYS - 1);
    return p.to && addDays(p.to, -1) < cap ? addDays(p.to, -1) : cap;
  };
  const pausedOn = (pauses, day) => pauses.some(p => day >= p.from && day <= pauseLastDay(p));
  // Only a pause that began on or after the last completed day can matter: an older one ended with that task
  const livePauses = (s, last) => cleanPauses(s && s.pauses).filter(p => p.from >= last);

  // The state of a streak as of `today`, without changing it.
  //   alive      the streak is still going (it may be waiting for today's task)
  //   broken     it has just run out of grace and freezes: it counts as 0 until the next task
  //   count      the streak length to show (0 when broken or when there is no streak)
  //   freezes    freezes left to show, after any that were used for missed days
  //   missed     fully missed days since the last completed day
  //   graceUsed  the grace day has been used up
  //   used       freezes used for missed days so far
  //   frozenDays the missed days those freezes cover (for the calendar)
  function evaluate(s, today) {
    const count = whole(s && s.count);
    const held = heldFreezes(s);
    const last = s && typeof s.lastCompletedDate === 'string' ? s.lastCompletedDate : null;
    if (!count || !last) {
      return { alive: false, broken: false, paused: false, count: 0, freezes: held, missed: 0, graceUsed: false, used: 0, frozenDays: [] };
    }
    const pauses = livePauses(s, last);
    const paused = pausedOn(pauses, today);
    const gap = Math.max(0, dayDiff(last, today) - 1);                 // days since the last completed day, today excluded
    let missedDays = null;                                             // only listed when a pause has to be skipped over
    let missed = gap;
    if (pauses.length && gap > 0) {
      missedDays = [];
      for (let i = 1; i <= gap && i <= 4000; i++) { const d = addDays(last, i); if (!pausedOn(pauses, d)) missedDays.push(d); }
      missed = missedDays.length + Math.max(0, gap - 4000);
    }
    const needed = Math.max(0, missed - GRACE_DAYS);
    if (needed <= held) {
      return {
        alive: true, broken: false, paused, count, freezes: held - needed, missed, graceUsed: missed >= GRACE_DAYS, used: needed,
        frozenDays: missedDays ? missedDays.slice(GRACE_DAYS, GRACE_DAYS + needed)
                               : Array.from({ length: needed }, (_, k) => addDays(last, 1 + GRACE_DAYS + k))
      };
    }
    return { alive: false, broken: true, paused: false, count: 0, freezes: 0, missed, graceUsed: true, used: held, frozenDays: [] };
  }

  // Record a completed task on `today` (the first one of that day). Changes `s` and says what happened.
  //   used    freezes spent to keep the streak alive (0 when it was reset)
  //   reset   the streak had run out and starts again at 1
  //   earned  a new freeze was earned today
  function applyCompletion(s, today) {
    const ev = evaluate(s, today);
    let used = 0, reset = false, earned = false;
    if (ev.alive) {
      s.freezes = ev.freezes;
      if (ev.frozenDays.length) s.frozenDates = [...new Set([...(s.frozenDates || []), ...ev.frozenDays])].sort();
      s.count = ev.count + 1;
      used = ev.used;
    } else {
      s.count = 1;
      if (ev.broken) { s.freezes = 0; reset = true; }
    }
    s.lastCompletedDate = today;
    // Back at it: a pause that is still on ends today, and pauses that are over are no longer needed
    s.pauses = cleanPauses(s.pauses).map(p => (p.to === null ? { from: p.from, to: today } : p)).filter(p => !(p.to && p.to <= today));
    s.best = Math.max(whole(s.best), s.count);
    if (ev.alive && s.count % FREEZE_EVERY === 0 && heldFreezes(s) < MAX_FREEZES) { s.freezes = heldFreezes(s) + 1; earned = true; }
    return { used, reset, earned };
  }

  // Give one bonus freeze (new user / after an app update). Returns true when one was added.
  // Nothing is added when the freezes are already full, or when the streak has just run out (it is over and
  // restarts at the next task, so a freeze now would only bring a lost streak back to life).
  function grantFreeze(s, today) {
    if (!s || typeof s !== 'object') return false;
    if (heldFreezes(s) >= MAX_FREEZES) return false;
    if (evaluate(s, today).broken) return false;
    s.freezes = heldFreezes(s) + 1;
    return true;
  }

  // Pause the streak from today. Only a live streak can be paused, and only one pause at a time.
  function startPause(s, today) {
    if (!s || typeof s !== 'object') return false;
    const ev = evaluate(s, today);
    if (!ev.alive || ev.paused) return false;
    s.pauses = [...cleanPauses(s.pauses).filter(p => p.to !== null || p.from < today), { from: today, to: null }].slice(-12);
    return true;
  }
  // Resume today. Days already paused stay paused; today and later count again.
  function endPause(s, today) {
    if (!s || typeof s !== 'object') return false;
    const pauses = cleanPauses(s.pauses);
    let ended = false;
    for (const p of pauses) if (p.to === null && today >= p.from && today <= pauseLastDay(p)) { p.to = today; ended = true; }
    if (ended) s.pauses = pauses;
    return ended;
  }
  // { from, endsOn } while paused (endsOn = the day it switches itself off), else null
  function pauseInfo(s, today) {
    const last = s && typeof s.lastCompletedDate === 'string' ? s.lastCompletedDate : '';
    const p = livePauses(s, last).find(q => q.to === null && today >= q.from && today <= pauseLastDay(q));
    return p ? { from: p.from, endsOn: addDays(p.from, MAX_PAUSE_DAYS) } : null;
  }

  // The streak day on which the next freeze is earned
  const nextFreezeDay = count => (Math.floor(whole(count) / FREEZE_EVERY) + 1) * FREEZE_EVERY;

  return { GRACE_DAYS, MAX_FREEZES, FREEZE_EVERY, MAX_PAUSE_DAYS, dayDiff, addDays, evaluate, applyCompletion, grantFreeze, startPause, endPause, pauseInfo, cleanPauses, nextFreezeDay };
});

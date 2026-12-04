// Alarm rules, kept free of any UI so they can be unit-tested. Works in the renderer (window.AlarmRules)
// and in Node (require).
//
// An alarm is { id, label, time 'HH:MM', repeat, date, days, taskId, sound, enabled, lastFired, snoozeUntil }
//   repeat  'once' (on `date`) | 'daily' | 'weekdays' (Mon-Fri) | 'days' (the weekdays in `days`, 0 = Sunday)
//   taskId  optional link to a task; the alarm shows that task's text
//   lastFired   the scheduled moment that already rang ("YYYY-MM-DD HH:MM"), so it never rings twice
//   snoozeUntil epoch ms; while set, the alarm waits for that moment instead of its schedule
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AlarmRules = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const REPEATS = ['once', 'daily', 'weekdays', 'days'];
  const MAX_ALARMS = 50;
  const LATE_MS = 2 * 60 * 1000;                 // ringing later than this after its time counts as "missed"
  const MISSED_ONCE_MS = 12 * 60 * 60 * 1000;    // a one-time alarm still rings (as missed) up to 12 h late
  const MISSED_REPEAT_MS = 60 * 60 * 1000;       // a repeating alarm only catches up within the hour
  const SNOOZE_EXPIRES_MS = 12 * 60 * 60 * 1000; // a snooze left over from a long-closed app is dropped

  const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const FIRED_RE = /^\d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d$/;
  const pad = n => String(n).padStart(2, '0');

  function isRealDate(v) {
    if (typeof v !== 'string' || !DATE_RE.test(v)) return false;
    const [y, m, d] = v.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const at = (dateStr, hm) => {                 // local time (never an ISO string, which would be read as UTC)
    const [y, m, d] = dateStr.split('-').map(Number);
    const [hh, mm] = hm.split(':').map(Number);
    return new Date(y, m - 1, d, hh, mm, 0, 0).getTime();
  };

  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  // Whitelist + type-check one alarm (data from the renderer, a backup or a synced file). Returns null if unusable.
  function normalize(a) {
    a = a && typeof a === 'object' ? a : {};
    if (!TIME_RE.test(String(a.time || ''))) return null;
    const repeat = REPEATS.includes(a.repeat) ? a.repeat : 'once';
    if (repeat === 'once' && !isRealDate(a.date)) return null;
    const days = repeat === 'days' && Array.isArray(a.days)
      ? [...new Set(a.days.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))].sort() : [];
    if (repeat === 'days' && !days.length) return null;
    const snooze = Math.floor(Number(a.snoozeUntil));
    return {
      id: a.id ? String(a.id).slice(0, 64) : newId(),
      label: String(a.label || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 80),
      time: a.time,
      repeat,
      date: repeat === 'once' ? a.date : null,
      days,
      taskId: a.taskId ? String(a.taskId).slice(0, 64) : null,
      sound: a.sound !== false,
      enabled: a.enabled !== false,
      lastFired: typeof a.lastFired === 'string' && FIRED_RE.test(a.lastFired) ? a.lastFired : null,
      snoozeUntil: Number.isFinite(snooze) && snooze > 0 ? snooze : null
    };
  }

  function normalizeList(list) {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).map(normalize).filter(a => {
      if (!a || seen.has(a.id)) return false;
      seen.add(a.id);
      return true;
    }).slice(0, MAX_ALARMS);
  }

  function isScheduledOn(a, dateStr, weekday) {
    if (a.repeat === 'once') return a.date === dateStr;
    if (a.repeat === 'daily') return true;
    if (a.repeat === 'weekdays') return weekday >= 1 && weekday <= 5;
    return (a.days || []).includes(weekday);
  }

  // The scheduled moment that this ring belongs to ("YYYY-MM-DD HH:MM")
  function firedKey(a, now) { return a.repeat === 'once' ? `${a.date} ${a.time}` : `${ymd(now)} ${a.time}`; }

  // What should happen to this alarm right now?
  //   'none'    nothing yet
  //   'ring'    ring on time (also when a snooze ends)
  //   'missed'  ring now, but it was due earlier (the app was closed or asleep)
  //   'skip'    a repeating alarm too long past: record it as handled without ringing
  //   'expire'  switch the alarm off without ringing (one-time and long past, or an old snooze)
  function check(a, now) {
    if (!a || !a.enabled) return 'none';
    const nowMs = now.getTime();
    if (a.snoozeUntil) {
      if (nowMs < a.snoozeUntil) return 'none';
      return nowMs - a.snoozeUntil > SNOOZE_EXPIRES_MS ? 'expire' : 'ring';
    }
    if (a.repeat === 'once') {
      if (!isRealDate(a.date) || !TIME_RE.test(a.time)) return 'none';
      const due = at(a.date, a.time);
      if (nowMs < due) return 'none';
      if (a.lastFired === firedKey(a, now)) return 'expire';
      const late = nowMs - due;
      if (late > MISSED_ONCE_MS) return 'expire';
      return late > LATE_MS ? 'missed' : 'ring';
    }
    const today = ymd(now);
    if (!isScheduledOn(a, today, now.getDay())) return 'none';
    const due = at(today, a.time);
    if (nowMs < due || a.lastFired === firedKey(a, now)) return 'none';
    const late = nowMs - due;
    if (late > MISSED_REPEAT_MS) return 'skip';
    return late > LATE_MS ? 'missed' : 'ring';
  }

  // The next moment this alarm will ring (a Date), or null when it won't (off, or a one-time alarm already past)
  function nextRing(a, now) {
    if (!a || !a.enabled) return null;
    if (a.snoozeUntil) return new Date(Math.max(a.snoozeUntil, now.getTime()));
    if (a.repeat === 'once') {
      if (!isRealDate(a.date)) return null;
      const due = at(a.date, a.time);
      return due >= now.getTime() || a.lastFired !== firedKey(a, now) ? new Date(due) : null;
    }
    for (let i = 0; i < 8; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (!isScheduledOn(a, ymd(d), d.getDay())) continue;
      const due = at(ymd(d), a.time);
      if (due >= now.getTime() || (i === 0 && a.lastFired !== `${ymd(d)} ${a.time}` && now.getTime() - due <= MISSED_REPEAT_MS)) return new Date(due);
    }
    return null;
  }

  // A repeating alarm saved after today's time has already passed must not ring "missed" straight away:
  // mark today's occurrence as handled. (One-time alarms are checked against their date and are left alone.)
  function stampNew(a, now) {
    if (a && a.repeat !== 'once' && isScheduledOn(a, ymd(now), now.getDay()) && at(ymd(now), a.time) <= now.getTime()) {
      a.lastFired = firedKey(a, now);
    }
    return a;
  }

  const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function repeatText(a) {
    if (a.repeat === 'daily') return 'Every day';
    if (a.repeat === 'weekdays') return 'Weekdays';
    if (a.repeat === 'days') return (a.days || []).map(d => DAY_SHORT[d]).join(' ');
    return a.date || '';
  }

  return { REPEATS, MAX_ALARMS, LATE_MS, normalize, normalizeList, isScheduledOn, firedKey, check, nextRing, stampNew, repeatText, ymd };
});

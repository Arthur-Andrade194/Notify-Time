// Deadline calculation, with no DOM access so it can be tested in Node.
//
// A "point" is { date: 'YYYY-MM-DD', at: Date | null }. `date` is the calendar day in
// Europe/Madrid. `at` is the exact instant, or null when only the day is known.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Deadlines = api;
})(typeof self !== 'undefined' ? self : this, () => {
  const ZONE = 'Europe/Madrid';
  const HOUR = 3600000;
  const pad = n => String(n).padStart(2, '0');

  const partsFormat = new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  function parts(instant) {
    return Object.fromEntries(partsFormat.formatToParts(instant).map(p => [p.type, p.value]));
  }
  function madridDay(instant) {
    const p = parts(instant);
    return `${p.year}-${p.month}-${p.day}`;
  }
  // Converts Madrid wall-clock text ('YYYY-MM-DDTHH:MM') to an instant.
  function madridInstant(text) {
    const wall = Date.parse(`${text}:00Z`);
    let guess = wall;
    for (let i = 0; i < 2; i++) {
      const p = parts(new Date(guess));
      const shown = Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
      guess += wall - shown;
    }
    return new Date(guess);
  }

  function pointFromInstant(at) { return { date: madridDay(at), at }; }
  function pointFromText(date, time) {
    if (!date) return null;
    return time ? pointFromInstant(madridInstant(`${date}T${time}`)) : { date, at: null };
  }
  function pointFromLocal(text) {
    if (!text) return null;
    const [date, time] = text.split('T');
    return pointFromText(date, time.slice(0, 5));
  }

  // Day and month arithmetic works on calendar dates, so time zones and DST cannot shift it.
  function shiftDays(date, days) {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
  }
  // If the target month has no such day, its last day is used (Reg. 1182/71 Art. 3(2)(c)).
  function shiftMonths(date, months) {
    const [y, m, d] = date.split('-').map(Number);
    const first = new Date(Date.UTC(y, m - 1 + months, 1));
    const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    return `${first.getUTCFullYear()}-${pad(first.getUTCMonth() + 1)}-${pad(Math.min(d, last))}`;
  }
  // Periods in hours keep the exact time when it is known. Periods in days or months
  // run to the end of the last day, so they only have a date.
  function add(point, duration) {
    if (duration.hours) {
      return point.at
        ? pointFromInstant(new Date(point.at.getTime() + duration.hours * HOUR))
        : { date: shiftDays(point.date, duration.hours / 24), at: null };
    }
    if (duration.days) return { date: shiftDays(point.date, duration.days), at: null };
    return { date: shiftMonths(point.date, duration.months), at: null };
  }

  function isBefore(a, b) {
    return a.at && b.at ? a.at < b.at : a.date < b.date;
  }
  // Noon on the Monday after a weekend deadline, or null. Bank holidays are not covered.
  function weekendExtension(point) {
    const day = new Date(`${point.date}T00:00:00Z`).getUTCDay();
    if (day !== 0 && day !== 6) return null;
    return pointFromText(shiftDays(point.date, day === 6 ? 2 : 1), '12:00');
  }
  function isOverdue(point, now) {
    return point.at ? now > point.at : madridDay(now) > point.date;
  }

  // DORA initial notification: 4 h after classification and at most 24 h after awareness.
  // If classification comes after those 24 h, it is 4 h after classification.
  function doraInitial(aware, classified) {
    const cap = add(aware, { hours: 24 });
    if (!classified) return { due: cap, basis: 'cap' };
    const four = add(classified, { hours: 4 });
    // Without a discovery time the 24 h cap cannot be placed exactly.
    if (!aware.at) return { due: four, basis: 'classifiedNoCap' };
    if (classified.at > cap.at) return { due: four, basis: 'late' };
    return cap.at < four.at ? { due: cap, basis: 'cap' } : { due: four, basis: 'classified' };
  }

  const AI_DAYS = { standard: 15, death: 10, critical: 2 };

  /**
   * input: { date, time, regimes, trustService, noWeekendRule, aiType,
   *          classified, doraInitialSent, doraIntermediateSent, nisSent }
   * Returns { items, warnings }. An item's `basis` says how its deadline was reached,
   * and `assumed` is true when the previous report's sending time had to be assumed.
   */
  function compute(input, now = new Date()) {
    const aware = pointFromText(input.date, input.time);
    if (!aware) return { items: [], warnings: [] };
    const items = [], warnings = [];
    const push = (id, due, extra = {}) => items.push({
      id, due, sent: null, extension: null, assumed: false, ...extra
    });
    // Reads an optional time. One that predates `earliest` is reported and ignored.
    const read = (field, earliest) => {
      const point = pointFromLocal(input[field]);
      if (!point || !earliest || !isBefore(point, earliest)) return point;
      warnings.push(field);
      return null;
    };
    const has = regime => input.regimes.includes(regime);

    if (has('GDPR')) {
      push('gdpr33', add(aware, { hours: 72 }), { basis: 'h72' });
      push('gdpr34', null, { basis: 'prompt' });
    }
    if (has('NIS2')) {
      const sent = read('nisSent', aware);
      const hours = input.trustService ? 24 : 72;
      const due = add(aware, { hours });
      push('nis24', add(aware, { hours: 24 }), { basis: 'h24' });
      push('nis72', due, { basis: `h${hours}`, sent });
      push('nisfinal', add(sent || due, { months: 1 }), { basis: 'monthNotification', assumed: !sent });
    }
    if (has('DORA')) {
      const classified = read('classified', aware);
      const initialSent = read('doraInitialSent', classified || aware);
      const intermediateSent = read('doraIntermediateSent', initialSent || classified || aware);
      const early = point => input.noWeekendRule ? null : weekendExtension(point);
      const initial = doraInitial(aware, classified);
      const intermediate = add(initialSent || initial.due, { hours: 72 });
      const final = add(intermediateSent || intermediate, { months: 1 });
      push('dora4', initial.due, { basis: initial.basis, sent: initialSent, extension: early(initial.due) });
      push('dora72', intermediate, {
        basis: 'h72Initial', sent: intermediateSent, assumed: !initialSent, extension: early(intermediate)
      });
      push('dorafinal', final, {
        basis: 'monthIntermediate', assumed: !intermediateSent, extension: weekendExtension(final)
      });
    }
    if (has('AI Act')) {
      const type = AI_DAYS[input.aiType] ? input.aiType : 'standard';
      push('ai15', add(aware, { days: AI_DAYS[type] }), { basis: `ai_${type}` });
    }

    items.forEach(item => {
      item.overdue = Boolean(item.due && !item.sent && isOverdue(item.extension || item.due, now));
    });
    // Undated items go last. A date with no time counts as the end of that day.
    const key = p => !p ? '9999' : p.at ? `${p.date}T${parts(p.at).hour}:${parts(p.at).minute}` : `${p.date}T99`;
    items.sort((a, b) => key(a.due).localeCompare(key(b.due)));
    return { items, warnings };
  }

  return { compute, madridDay, madridInstant, shiftMonths, weekendExtension };
});

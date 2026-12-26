const test = require('node:test');
const assert = require('node:assert/strict');
const { compute, madridInstant, shiftMonths } = require('../deadlines.js');

const NOW = madridInstant('2026-01-01T00:00');
const wall = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'short' });
const show = p => p && (p.at ? wall.format(p.at) : p.date);
function run(input, now = NOW) {
  const { items, warnings } = compute({ noWeekendRule: true, ...input }, now);
  return { warnings, items, due: Object.fromEntries(items.map(i => [i.id, show(i.due)])), get: id => items.find(i => i.id === id) };
}
const nis = extra => run({ regimes: ['NIS2'], date: '2026-02-26', ...extra });
const dora = extra => run({ regimes: ['DORA'], date: '2026-12-08', time: '09:00', ...extra });

test('GDPR: 72 h, and no fixed limit for affected people', () => {
  const r = run({ regimes: ['GDPR'], date: '2026-12-08', time: '09:30' });
  assert.deepEqual(r.due, { gdpr33: '2026-12-11 09:30', gdpr34: null });
});

test('NIS2: one month from 1 March is 1 April, not 29 March', () => {
  assert.deepEqual(nis().due, { nis24: '2026-02-27', nis72: '2026-03-01', nisfinal: '2026-04-01' });
  assert.equal(nis().get('nisfinal').assumed, true);
});

test('NIS2: final report runs from the actual notification', () => {
  const r = nis({ nisSent: '2026-02-27T10:00' });
  assert.equal(r.due.nisfinal, '2026-03-27');
  assert.equal(r.get('nisfinal').assumed, false);
});

test('NIS2: trust service providers notify within 24 h', () => {
  assert.equal(nis({ trustService: true }).due.nis72, '2026-02-27');
});

test('months end on the last day when the target month is shorter', () => {
  assert.equal(shiftMonths('2026-01-31', 1), '2026-02-28');
  assert.equal(shiftMonths('2028-01-31', 1), '2028-02-29');
  assert.equal(shiftMonths('2026-12-15', 1), '2027-01-15');
});

test('DORA: worst case is 24 h, then 72 h, then a month', () => {
  assert.deepEqual(dora().due, { dora4: '2026-12-09 09:00', dora72: '2026-12-12 09:00', dorafinal: '2027-01-12' });
});

test('DORA: 4 h after classification, capped at 24 h from awareness', () => {
  assert.equal(dora({ classified: '2026-12-08T11:00' }).due.dora4, '2026-12-08 15:00');
  assert.equal(dora({ classified: '2026-12-09T07:00' }).due.dora4, '2026-12-09 09:00');
  assert.equal(dora({ classified: '2026-12-09T09:00' }).due.dora4, '2026-12-09 09:00');
});

test('DORA: classification after 24 h gives 4 h from classification', () => {
  const r = dora({ classified: '2026-12-10T10:00' });
  assert.equal(r.due.dora4, '2026-12-10 14:00');
  assert.equal(r.get('dora4').basis, 'late');
});

test('DORA: without a discovery time the cap is flagged as unknown', () => {
  const r = dora({ time: '', classified: '2026-12-08T11:00' });
  assert.equal(r.due.dora4, '2026-12-08 15:00');
  assert.equal(r.get('dora4').basis, 'classifiedNoCap');
});

test('DORA: later reports run from the actual submissions', () => {
  const r = dora({ doraInitialSent: '2026-12-08T14:00', doraIntermediateSent: '2026-12-10T16:00' });
  assert.equal(r.due.dora72, '2026-12-11 14:00');
  assert.equal(r.due.dorafinal, '2027-01-10');
});

test('DORA: weekend extension to Monday noon, and who does not get it', () => {
  // Intermediate falls on Saturday 12 December; the final on Sunday 10 January.
  const open = dora({ noWeekendRule: false });
  assert.equal(show(open.get('dora72').extension), '2026-12-14 12:00');
  assert.equal(open.get('dora4').extension, null);
  const bank = dora({ doraIntermediateSent: '2026-12-10T16:00' });
  assert.equal(bank.get('dora72').extension, null);
  assert.equal(show(bank.get('dorafinal').extension), '2027-01-11 12:00');
});

test('AI Act: 15, 10 or 2 days', () => {
  const ai = aiType => run({ regimes: ['AI Act'], date: '2026-12-08', aiType }).due.ai15;
  assert.deepEqual(['standard', 'death', 'critical'].map(ai), ['2026-12-23', '2026-12-18', '2026-12-10']);
});

test('hour periods count real hours across clock changes', () => {
  const at = date => run({ regimes: ['GDPR'], date, time: '12:00' }).due.gdpr33;
  assert.equal(at('2026-03-27'), '2026-03-30 13:00');
  assert.equal(at('2026-10-23'), '2026-10-26 11:00');
  assert.equal(run({ regimes: ['GDPR'], date: '2026-10-23' }).due.gdpr33, '2026-10-26');
});

test('no discovery date gives no deadlines', () => {
  assert.deepEqual(compute({ date: '', regimes: ['GDPR', 'NIS2', 'DORA', 'AI Act'] }), { items: [], warnings: [] });
});

test('times out of order are reported and ignored', () => {
  const r = dora({ classified: '2026-12-07T10:00', doraInitialSent: '2026-12-08T14:00', doraIntermediateSent: '2026-12-08T13:00' });
  assert.deepEqual(r.warnings, ['classified', 'doraIntermediateSent']);
  assert.equal(r.due.dora4, '2026-12-09 09:00');
});

test('overdue depends on the time, the extension and whether it was sent', () => {
  const late = (extra, now, id) => run({ regimes: ['DORA'], date: '2026-12-08', time: '09:00', ...extra }, madridInstant(now)).get(id).overdue;
  assert.equal(late({}, '2026-12-09T08:59', 'dora4'), false);
  assert.equal(late({}, '2026-12-09T09:01', 'dora4'), true);
  assert.equal(late({ doraInitialSent: '2026-12-09T08:00' }, '2026-12-09T09:01', 'dora4'), false);
  assert.equal(late({ noWeekendRule: false }, '2026-12-13T10:00', 'dora72'), false);
  assert.equal(run({ regimes: ['AI Act'], date: '2026-12-08' }, madridInstant('2026-12-23T23:00')).get('ai15').overdue, false);
});

import { createPendingNight } from '../../domain/nights';
import { fromNight } from '../../domain/time';
import type { Night } from '../../domain/types';
import { planNightNotifications, stripFutureSchedules } from '../nightPlan';

const DATE = '2026-12-13';
const night = createPendingNight(DATE, 330);
const timeAt = (minutes: number) => fromNight(DATE, minutes);
const isoAt = (minutes: number) => timeAt(minutes).toISOString();

function plan(value: Night, at: number) {
  return planNightNotifications(value, undefined, { [DATE]: value }, 420, true, timeAt(at), () => 0);
}

test('Siap tidur menyisakan log pagi', () => {
  expect(plan({ ...night, readyAt: isoAt(250), reminderResponse: 'ready' }, 250))
    .toEqual([expect.objectContaining({ kind: 'morning', date: fromNight(DATE, 795) })]);
});

test('jeda mengganti nudge cadangan dengan satu jadwal yang dihitung dari waktu pilihan', () => {
  const deferred: Night = {
    ...night,
    reminderResponse: 'snoozed',
    deferrals: [{ at: isoAt(295), minutes: 15, source: 'reminder' }],
  };
  expect(plan(deferred, 295)).toEqual([
    expect.objectContaining({ kind: 'morning' }),
    expect.objectContaining({ kind: 'nudge', date: timeAt(310), lastNudge: false }),
  ]);
});

test('penggantian jadwal mempertahankan nudge yang sudah jatuh tempo dan melepas nudge yang dibatalkan', () => {
  const planned: Night = {
    ...night,
    nudgeMessageIds: ['n00', 'n01'],
    scheduled: [
      { id: 'old', kind: 'nudge', fireAt: isoAt(330), messageId: 'n00' },
      { id: 'future', kind: 'nudge', fireAt: isoAt(360), messageId: 'n01' },
    ],
  };
  const retained = stripFutureSchedules(planned, timeAt(335));
  expect(retained).toMatchObject({ scheduled: [planned.scheduled[0]], nudgeMessageIds: ['n00'], reminderResponse: 'none' });

  const deferred: Night = { ...retained, deferrals: [{ at: isoAt(335), minutes: 15, source: 'nudge' }] };
  expect(plan(deferred, 335)).toEqual([
    expect.objectContaining({ kind: 'morning' }),
    expect.objectContaining({ kind: 'nudge', lastNudge: true, date: timeAt(350), messageId: 'n01' }),
  ]);
  expect(plan({ ...deferred, scheduled: planned.scheduled }, 360)).toEqual([expect.objectContaining({ kind: 'morning' })]);
});

test.each([
  [180, 600],                          // bangun 03.00 → 04.00
  [420, 795],                          // bangun 07.00 → 07.15
  [715, 1065],                         // bangun 11.55 → 11.45
])('log pagi untuk jam bangun %i tetap di jendela kartu pagi', (wake, nightMin) => {
  const morning = planNightNotifications(night, undefined, {}, wake, false, timeAt(0), () => 0)
    .find(({ kind }) => kind === 'morning');
  expect(morning?.date).toEqual(fromNight(DATE, nightMin));
});

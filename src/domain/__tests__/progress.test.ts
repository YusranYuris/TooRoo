import { createPendingNight } from '../nights';
import { createFirstWeek } from '../onboarding';
import { progressReflection } from '../progress';
import type { AppState, Profile, Week } from '../types';

const profile: Profile = {
  onboardedAt: null, bpsAnswers: [], bpsScore: null, bpsSkipped: true,
  baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
  finalTargetMin: 300, retreatCapMin: 420,
};
const closed = (day: number, patch: Partial<Week> = {}): Week => ({
  ...createFirstWeek(new Date(2026, 11, day), 405),
  state: 'reflected',
  closedAt: new Date(2026, 11, day + 7).toISOString(),
  band: 'mid',
  ...patch,
});
const prev = closed(1, { intention: { id: 'i_scroll_1', triggerId: 'scroll' } });
const curr = closed(8);

function nightsFor(week: Week, actualMin: number, scrollNights: number): AppState['nights'] {
  return Object.fromEntries(week.nightDates.map((nightDate, index) => [nightDate, {
    ...createPendingNight(nightDate, 405),
    status: 'confirmed' as const,
    actualMin,
    triggerId: index < scrollNights ? 'scroll' : null,
  }]));
}
const nights = (actualMin: number, before: number, after: number) => (
  { ...nightsFor(prev, 430, before), ...nightsFor(curr, actualMin, after) }
);

test('pemicu berkurang → kalimat niat berdampak dan pergeseran', () => {
  expect(progressReflection(prev, curr, nights(390, 4, 2), profile)).toEqual({
    template: 'intention', avgShiftMin: -30, triggerId: 'scroll',
    prevCount: 4, currCount: 2, highlightShift: false,
  });
});

test.each([3, 4])('pemicu tetap atau naik (%i) → pergeseran saja', (after) => {
  expect(progressReflection(prev, curr, nights(390, 3, after), profile)?.template).toBe('shift');
});

test('membaik tetapi pita bawah → tonjolkan pergeseran', () => {
  const low = { ...curr, band: 'low' as const };
  expect(progressReflection(prev, low, nights(400, 2, 2), profile)?.highlightShift).toBe(true);
});

test('rata-rata hanya dari malam confirmed', () => {
  const all = nights(390, 4, 2);
  const date = curr.nightDates[0];
  all[date] = { ...all[date], status: 'provisional', actualMin: 900 };
  expect(progressReflection(prev, curr, all, profile)).toMatchObject({ avgShiftMin: -30, currCount: 1 });
});

test.each<[string, Week | undefined, Week]>([
  ['belum ada minggu sebelumnya', undefined, curr],
  ['minggu lalu tanpa niat', closed(1), curr],
  ['niat tanpa pemicu', closed(1, { intention: { id: 'unknown', triggerId: null } }), curr],
  ['minggu ini belum ditutup', prev, { ...curr, closedAt: null, state: 'running' }],
  ['minggu ini jeda', prev, { ...curr, state: 'paused' }],
])('tidak tampil: %s', (_, before, current) => {
  expect(progressReflection(before, current, nights(390, 4, 2), profile)).toBeNull();
});

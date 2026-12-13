import { correctNightTime, currentWeekLog, editableNight } from '../log';
import { confirmNight, createPendingNight } from '../nights';
import type { AppState, Profile, Week } from '../types';

const DATES = [7, 8, 9, 10, 11, 12, 13].map((day) => `2026-12-${String(day).padStart(2, '0')}`);
const at = (day: number, hour: number) => new Date(2026, 11, day, hour);

function state(nights: AppState['nights'] = {}, weekState: Week['state'] = 'running') {
  return {
    profile: {} as Profile, // resolveNight hanya memeriksa keberadaan profil
    goal: { currentTargetMin: 375, history: [], consecutiveLowWeeks: 0 },
    weeks: [{ startNightDate: DATES[0], nightDates: DATES, targetMin: 375, state: weekState } as Week],
    nights,
  };
}

const kinds = (when: Date, nights: AppState['nights'] = {}) =>
  currentWeekLog(state(nights), when)?.entries.map(({ kind }) => kind);

test('malam yang belum terjadi tidak ditampilkan', () => {
  expect(kinds(at(9, 20))).toEqual(['provisional', 'provisional', 'tonight']);
});

test('pagi hari: malam lalu menunggu konfirmasi, malam berikutnya menunggu', () => {
  expect(kinds(at(9, 8))).toEqual(['provisional', 'pending', 'tonight']);
});

test('sebelum 04.00 malam yang sedang berjalan masih "malam ini"', () => {
  expect(kinds(at(9, 1))).toEqual(['provisional', 'tonight']);
});

test('onboarding dini hari tetap menampilkan malam pertama', () => {
  expect(kinds(at(7, 1))).toEqual(['tonight']);
});

test('tercapai, terlambat, dan dilewati', () => {
  const nights = {
    [DATES[0]]: confirmNight(createPendingNight(DATES[0], 375), 370),
    [DATES[1]]: confirmNight(createPendingNight(DATES[1], 375), 405),
    [DATES[2]]: { ...createPendingNight(DATES[2], 375), status: 'skipped' as const },
  };
  expect(kinds(at(10, 20), nights)).toEqual(['hit', 'miss', 'skipped', 'tonight']);
});

test('edit hanya untuk malam lampau di minggu berjalan', () => {
  expect(editableNight(state(), DATES[0], at(9, 20))).not.toBeNull();
  expect(editableNight(state(), DATES[2], at(9, 20))).toBeNull(); // malam ini
  expect(editableNight(state(), DATES[1], at(9, 8))).toBeNull();  // lewat kartu log pagi
  expect(editableNight(state({}, 'ready'), DATES[0], at(9, 20))).toBeNull();
  expect(editableNight(state(), '2026-12-01', at(9, 20))).toBeNull();
});

test('mengoreksi malam sementara menjadi terkonfirmasi, dan pemicu dibuang bila tercapai', () => {
  const night = editableNight(state(), DATES[0], at(9, 20))!;
  expect(correctNightTime(night, 420)).toMatchObject({ status: 'confirmed', actualMin: 420, hit: false });

  const late = { ...correctNightTime(night, 420), triggerId: 'scroll', triggerNote: 'x' };
  expect(correctNightTime(late, 440)).toMatchObject({ triggerId: 'scroll' });
  expect(correctNightTime(late, 360)).toMatchObject({ hit: true, triggerId: null, triggerNote: null });
});

import { deviationPoints, triggerGroups } from '../insight';
import { createPendingNight } from '../nights';
import { createFirstWeek } from '../onboarding';
import { answerFinding, findingStep } from '../reflection';
import { shiftNightDate } from '../time';
import type { Night, Profile } from '../types';
import { advanceWeeks, closeWeekNow, decideProposal, refreshClosedWeek, type WeekState } from '../weekClose';

const START = '2026-12-01';
const date = (index: number) => shiftNightDate(START, index);
/** Pukul `hour` pada pagi setelah malam ke-`index`. */
const morningAfter = (index: number, hour = 9) => new Date(2026, 11, 2 + index, hour);

const profile: Profile = {
  onboardedAt: new Date(2026, 11, 1, 19).toISOString(),
  bpsAnswers: [], bpsScore: null, bpsSkipped: true,
  baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
  finalTargetMin: 300, retreatCapMin: 420,
};

const night = (index: number, patch: Partial<Night> = {}): Night => ({
  ...createPendingNight(date(index), 405), status: 'confirmed', actualMin: 400, hit: true, ...patch,
});
const miss = (index: number, triggerId: string | null): Night => night(index, { actualMin: 450, hit: false, triggerId });

function stateWith(nights: Night[], patch: Partial<WeekState> = {}): WeekState {
  return {
    profile,
    goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 },
    weeks: [createFirstWeek(new Date(2026, 11, 1, 19), 405)],
    nights: Object.fromEntries(nights.map((entry) => [entry.nightDate, entry])),
    ...patch,
  };
}

const goodWeek = () => [0, 1, 2, 3, 4, 5].map((index) => night(index)).concat(miss(6, 'scroll'));
const closeWeek = (nights = goodWeek()) => {
  const state = stateWith(nights);
  return { ...state, ...advanceWeeks(state, morningAfter(6))! };
};

test('minggu berjalan tidak berubah sebelum malam terakhir selesai', () => {
  expect(advanceWeeks(stateWith(goodWeek().slice(0, 6)), morningAfter(5))).toBeNull();
});

test('tutup minggu menyimpan statistik, temuan, dan usulan tanpa mengubah target', () => {
  const closed = closeWeek();
  expect(closed.weeks[0]).toMatchObject({
    state: 'ready', validCount: 7, hitCount: 6, band: 'high',
    finding: { firstTriggerId: 'scroll', confirmedTriggerId: null },
    proposal: { kind: 'advance', from: 405, to: 375 },
  });
  expect(closed.goal?.currentTargetMin).toBe(405);
  expect(advanceWeeks(closed, morningAfter(6, 10))).toBeNull();
});

test('setuju → target baru dipakai minggu berikutnya, termasuk malam yang sudah dibuat', () => {
  const closed = closeWeek();
  const tonight = createPendingNight(date(7), 405);
  const state = { ...closed, nights: { ...closed.nights, [date(7)]: tonight } };
  const patch = decideProposal(state, 'accept', morningAfter(6, 13))!;

  expect(patch.weeks[0]).toMatchObject({ state: 'reflected', decision: 'accepted' });
  expect(patch.weeks[1]).toMatchObject({ index: 2, startNightDate: date(7), targetMin: 375, state: 'running' });
  expect(patch.goal?.currentTargetMin).toBe(375);
  expect(patch.nights[date(7)].targetMin).toBe(375);
  expect(patch.nights[date(6)].targetMin).toBe(405);
});

test('tolak → target lama, dan "Oke" bukan jawaban untuk usulan maju', () => {
  const closed = closeWeek();
  expect(decideProposal(closed, 'acknowledge', morningAfter(6))).toBeNull();
  const patch = decideProposal(closed, 'reject', morningAfter(6))!;
  expect(patch.weeks[0].decision).toBe('rejected');
  expect(patch.weeks[1].targetMin).toBe(405);
});

test('malam yang sudah lewat tetap memakai target lama saat usulan baru disetujui belakangan', () => {
  const patch = decideProposal(closeWeek(), 'accept', morningAfter(7, 9))!;
  expect(patch.weeks[1].startNightDate).toBe(date(7));
  expect(patch.nights[date(7)].targetMin).toBe(405);
});

test('usulan tidak dijawab kedaluwarsa setelah satu malam berikutnya berakhir', () => {
  const closed = closeWeek();
  expect(advanceWeeks(closed, morningAfter(7, 11))).toBeNull();
  const patch = advanceWeeks(closed, morningAfter(7, 13))!;
  expect(patch.weeks[0]).toMatchObject({ state: 'reflected', decision: 'expired' });
  expect(patch.weeks[1]).toMatchObject({ targetMin: 405, startNightDate: date(7) });
});

test('semua malam dilewati → minggu jeda, minggu baru langsung mulai', () => {
  const skipped = [0, 1, 2, 3, 4, 5, 6].map((index) => night(index, { status: 'skipped', actualMin: null, hit: null }));
  const patch = advanceWeeks(stateWith(skipped), morningAfter(6))!;
  expect(patch.weeks.map(({ state }) => state)).toEqual(['paused', 'running']);
  expect(patch.weeks[1].targetMin).toBe(405);
  expect(patch.goal?.consecutiveLowWeeks).toBe(0);
});

test('malam valid kurang → perpanjangan disimpan', () => {
  const few = [0, 1, 2].map((index) => night(index))
    .concat([3, 4, 5, 6].map((index) => night(index, { status: 'skipped', actualMin: null, hit: null })));
  const patch = advanceWeeks(stateWith(few), morningAfter(6))!;
  expect(patch.weeks[0]).toMatchObject({ state: 'running' });
  expect(patch.weeks[0].nightDates).toHaveLength(8);
});

test('pemicu yang dipilih setelah minggu ditutup ikut dihitung', () => {
  const late = [night(0), ...[1, 2, 3, 4, 5, 6].map((index) => miss(index, index === 6 ? null : 'tugas'))];
  const closed = closeWeek(late.map((entry) => (entry.triggerId ? { ...entry, triggerId: 'scroll' } : entry)));
  expect(closed.weeks[0].proposal).toMatchObject({ kind: 'retreat' });

  const nights = Object.fromEntries(late.map((entry) => [entry.nightDate, { ...entry, triggerId: 'tugas' }]));
  const weeks = refreshClosedWeek({ ...closed, nights })!;
  expect(weeks[0]).toMatchObject({ hardShare: 1, proposal: { kind: 'hold', reason: 'hard_triggers' } });
});

test('hitung ulang tetap diagnostik pada pekan berat kedua', () => {
  const late = [night(0), ...[1, 2, 3, 4, 5, 6].map((index) => miss(index, 'scroll'))];
  const state = stateWith(late, { goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 1 } });
  const closed = { ...state, ...advanceWeeks(state, morningAfter(6))! };
  expect(refreshClosedWeek(closed)![0].proposal?.kind).toBe('diagnostic');
});

test('temuan ditolak → temuan kedua, ditolak lagi → opsi umum', () => {
  const closed = closeWeek([0, 1, 2, 3].map((index) => night(index))
    .concat(miss(4, 'scroll'), miss(5, 'scroll'), miss(6, 'main')));
  let week = closed.weeks[0];
  expect(findingStep(week.finding)).toMatchObject({ triggerId: 'scroll', resolved: false });
  week = answerFinding(week, false);
  expect(findingStep(week.finding)).toMatchObject({ triggerId: 'main', second: true, resolved: false });
  week = answerFinding(week, false);
  expect(findingStep(week.finding)).toMatchObject({ answer: 'no', resolved: true });
  expect(week.finding?.confirmedTriggerId).toBeNull();
  week = answerFinding(week, true);
  expect(week.finding).toMatchObject({ confirmedTriggerId: 'main', rejected: ['scroll'] });
});

test('tanpa pemicu → langsung ke niat', () => {
  expect(findingStep(closeWeek([0, 1, 2, 3, 4, 5, 6].map((index) => night(index))).weeks[0].finding))
    .toMatchObject({ triggerId: null, resolved: true });
});

test('data Insight: titik kosong untuk malam tanpa konfirmasi, pemicu per kelompok', () => {
  const nights = [night(0), miss(1, 'tugas'), miss(2, 'lainnya'), night(3, { status: 'provisional' })];
  expect(deviationPoints([0, 1, 2, 3, 4].map(date), nights).map(({ delta }) => delta))
    .toEqual([-5, 45, 45, null, null]);
  expect(triggerGroups(nights).map(({ total }) => total)).toEqual([0, 1]);
});

test('tutup minggu sekarang: hanya malam lewat dihitung, yang belum dijawab jadi provisional', () => {
  const at = new Date(2026, 11, 4, 13);
  const week = createFirstWeek(new Date(2026, 11, 1, 19), 405);
  const state = {
    profile: {
      onboardedAt: null, bpsAnswers: [], bpsScore: null, bpsSkipped: true,
      baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
      finalTargetMin: 300, retreatCapMin: 420,
    },
    goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 },
    weeks: [week],
    nights: { '2026-12-01': { ...createPendingNight('2026-12-01', 405), status: 'confirmed' as const, actualMin: 400 } },
  };

  const patch = closeWeekNow(state, at);
  expect(patch?.weeks[0]).toMatchObject({
    state: 'ready', nightDates: ['2026-12-01', '2026-12-02', '2026-12-03'], validCount: 1, hitCount: 1,
  });
  expect(patch?.nights['2026-12-02']?.status).toBe('provisional');
  // Hari pertama: belum ada malam yang lewat.
  expect(closeWeekNow({ ...state, nights: {} }, new Date(2026, 11, 1, 13))).toBeNull();
});

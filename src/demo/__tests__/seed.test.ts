import { createFirstWeek } from '../../domain/onboarding';
import { progressReflection } from '../../domain/progress';
import { advanceWeeks, type WeekState } from '../../domain/weekClose';
import { seedDemo, type DemoScenario } from '../seed';

// Siang hari, seperti demo kelas. Baseline 01.00, bangun 07.00, target awal 00.45.
const AT = new Date(2026, 11, 13, 13);
const BASE: WeekState = {
  profile: {
    onboardedAt: AT.toISOString(), bpsAnswers: [], bpsScore: null, bpsSkipped: true,
    baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
    finalTargetMin: 300, retreatCapMin: 420,
  },
  goal: { currentTargetMin: 345, history: [], consecutiveLowWeeks: 1 },
  weeks: [createFirstWeek(AT, 405)],
  nights: {},
};

function closed(scenario: DemoScenario, base: WeekState = BASE) {
  const seeded = seedDemo(base, scenario, AT);
  if (!seeded) throw new Error('seed gagal');
  const patch = advanceWeeks({ ...base, ...seeded }, AT);
  if (!patch) throw new Error('minggu tidak tertutup');
  return { ...base, ...patch, week: patch.weeks[patch.weeks.length - 1] };
}

test('Lancar → usulan maju', () => {
  expect(closed('smooth').week).toMatchObject({
    state: 'ready', validCount: 7, hitCount: 6, band: 'high', proposal: { kind: 'advance', from: 405, to: 375 },
  });
});

test('Sedang → tetap', () => {
  expect(closed('medium').week).toMatchObject({
    hitCount: 4, band: 'mid', proposal: { kind: 'hold', reason: 'mid_band' },
  });
});

test('Berat (kebiasaan) → mundur, dan hitungan minggu berat mulai dari 0', () => {
  const result = closed('heavyHabit');
  expect(result.week).toMatchObject({ hitCount: 1, band: 'low', proposal: { kind: 'retreat', from: 405, to: 420 } });
  expect(result.goal?.consecutiveLowWeeks).toBe(1);
});

test('Berat (tugas) → tetap karena pemicu sulit', () => {
  expect(closed('heavyTask').week).toMatchObject({
    band: 'low', proposal: { kind: 'hold', reason: 'hard_triggers' },
  });
});

test('Progress → Kemajuan Bertahap + usulan maju', () => {
  const { week, weeks, nights, profile } = closed('progress');
  expect(weeks).toHaveLength(2);
  expect(weeks[0]).toMatchObject({ state: 'reflected', band: 'mid', decision: 'acknowledged' });
  expect(week).toMatchObject({ state: 'ready', hitCount: 5, band: 'high', proposal: { kind: 'advance', to: 375 } });
  expect(progressReflection(weeks[0], week, nights, profile!)).toMatchObject({
    template: 'intention', triggerId: 'scroll', prevCount: 4, currCount: 2, avgShiftMin: -25,
  });
});

test('target "Terlalu cepat" tetap bisa memperlihatkan mundur', () => {
  const slower = { ...BASE, weeks: [createFirstWeek(AT, 420)] };
  expect(closed('heavyHabit', slower).week.proposal).toMatchObject({ kind: 'retreat', from: 405 });
});

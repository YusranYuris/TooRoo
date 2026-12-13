import { applyDecision, nextLowWeeks, proposeNextTarget, updateLowWeeks, type ProposalInput } from '../adaptation';
import { createFirstWeek } from '../onboarding';
import type { GoalState, Proposal, Week } from '../types';

const base: ProposalInput = {
  band: 'high', current: 405, final: 300, retreatCap: 420, hardShare: 0, consecutiveLowWeeks: 0,
};
const propose = (patch: Partial<ProposalInput>) => proposeNextTarget({ ...base, ...patch });

describe('tabel 02 §8: adaptasi', () => {
  test.each<[string, Partial<ProposalInput>, Proposal]>([
    ['maju jauh', { current: 405 }, { kind: 'advance', from: 405, to: 375 }],
    ['maju sedang', { current: 345 }, { kind: 'advance', from: 345, to: 330 }],
    ['maju tepat 30', { current: 330 }, { kind: 'advance', from: 330, to: 315 }],
    ['maju dekat', { current: 305 }, { kind: 'advance', from: 305, to: 300 }],
    ['sudah di tujuan', { current: 300 }, { kind: 'hold', reason: 'at_goal', from: 300 }],
    ['mundur', { band: 'low', current: 375, hardShare: 0.2 }, { kind: 'retreat', from: 375, to: 390 }],
    ['mundur dibatasi', { band: 'low', current: 410 }, { kind: 'retreat', from: 410, to: 420 }],
    ['sudah di batas', { band: 'low', current: 420 }, { kind: 'hold', reason: 'at_baseline', from: 420 }],
    ['pemicu sulit', { band: 'low', hardShare: 0.6 }, { kind: 'hold', reason: 'hard_triggers', from: 405 }],
    ['diagnostik', { band: 'low', consecutiveLowWeeks: 1 }, { kind: 'diagnostic', from: 405 }],
    ['pita tengah', { band: 'mid', consecutiveLowWeeks: 1 }, { kind: 'hold', reason: 'mid_band', from: 405 }],
  ])('%s', (_, patch, expected) => {
    expect(propose(patch)).toEqual(expected);
  });

  test('batas jarak: 61 menit langkah 30, 60 menit langkah 15', () => {
    expect(propose({ current: 361 })).toMatchObject({ to: 331 });
    expect(propose({ current: 360 })).toMatchObject({ to: 345 });
  });

  test('porsi sulit tepat 0.5 tetap mundur; diagnostik didahulukan', () => {
    expect(propose({ band: 'low', hardShare: 0.5 }).kind).toBe('retreat');
    expect(propose({ band: 'low', hardShare: 1, consecutiveLowWeeks: 1 }).kind).toBe('diagnostic');
  });
});

const goal: GoalState = { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 };

describe('diagnostik dua minggu berturut-turut', () => {
  test('minggu pertama mundur, minggu kedua diagnostik, mid/high mengulang hitungan', () => {
    expect(propose({ band: 'low', consecutiveLowWeeks: goal.consecutiveLowWeeks }).kind).toBe('retreat');
    const first = updateLowWeeks(goal, 'low');
    expect(first.consecutiveLowWeeks).toBe(1);

    expect(propose({ band: 'low', consecutiveLowWeeks: first.consecutiveLowWeeks }).kind).toBe('diagnostic');
    const second = updateLowWeeks(first, 'low');
    expect(second.consecutiveLowWeeks).toBe(2);
    expect(propose({ band: 'low', consecutiveLowWeeks: second.consecutiveLowWeeks }).kind).toBe('diagnostic');

    expect(updateLowWeeks(second, 'mid').consecutiveLowWeeks).toBe(0);
    expect(updateLowWeeks(second, 'high').consecutiveLowWeeks).toBe(0);
    expect(nextLowWeeks('mid', 1)).toBe(0);
  });
});

const AT = new Date(2026, 11, 8, 8);
const weekWith = (proposal: Proposal | null): Week => (
  { ...createFirstWeek(new Date(2026, 11, 1), 405), proposal }
);
const advance: Proposal = { kind: 'advance', from: 405, to: 375 };
const retreat: Proposal = { kind: 'retreat', from: 405, to: 420 };
const lowGoal = { ...goal, consecutiveLowWeeks: 1 };

describe('respons usulan (02 §7.5)', () => {
  test.each([advance, retreat])('setuju $kind: target baru dan riwayat', (proposal) => {
    const result = applyDecision({ week: weekWith(proposal), goal: lowGoal, action: 'accept', at: AT });
    const to = proposal.kind === 'retreat' ? 420 : 375;
    expect(result.week.decision).toBe('accepted');
    expect(result.goal).toEqual({
      currentTargetMin: to,
      history: [{ at: AT.toISOString(), from: 405, to, kind: proposal.kind }],
      consecutiveLowWeeks: 1,
    });
  });

  test.each([advance, retreat])('tolak $kind: target tetap, penolakan dicatat', (proposal) => {
    const result = applyDecision({ week: weekWith(proposal), goal, action: 'reject', at: AT });
    expect(result.week.decision).toBe('rejected');
    expect(result.goal).toBe(goal);
  });

  test('hold: "Oke" dicatat tanpa mengubah target', () => {
    const week = weekWith({ kind: 'hold', reason: 'mid_band', from: 405 });
    const result = applyDecision({ week, goal, action: 'acknowledge', at: AT });
    expect(result.week.decision).toBe('acknowledged');
    expect(result.goal).toBe(goal);
  });

  test('diagnostik: jawaban disimpan, target dan hitungan tetap', () => {
    const result = applyDecision({
      week: weekWith({ kind: 'diagnostic', from: 405 }),
      goal: lowGoal, action: 'acknowledge', at: AT, diagnosticAnswerId: 'd_busy',
    });
    expect(result.week).toMatchObject({ decision: 'acknowledged', diagnosticAnswerId: 'd_busy' });
    expect(result.goal).toBe(lowGoal);
  });

  test.each<Proposal>([advance, { kind: 'diagnostic', from: 405 }])('tidak dijawab $kind → expired', (proposal) => {
    const result = applyDecision({ week: weekWith(proposal), goal: lowGoal, action: null, at: AT });
    expect(result.week.decision).toBe('expired');
    expect(result.goal).toBe(lowGoal);
  });

  test('keputusan hanya berlaku sekali; tanpa usulan tidak ada efek', () => {
    const first = applyDecision({ week: weekWith(advance), goal, action: 'accept', at: AT });
    const again = applyDecision({ ...first, action: 'accept', at: AT });
    expect(again.goal.history).toHaveLength(1);

    const paused = weekWith(null);
    expect(applyDecision({ week: paused, goal, action: null, at: AT })).toEqual({ week: paused, goal });
  });
});

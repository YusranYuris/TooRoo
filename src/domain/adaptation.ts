import { ADAPTATION_RULES, RULES } from '../config/rules';
import type { Band, GoalState, NightMin, Proposal, Week } from './types';

export interface ProposalInput {
  band: Band;
  current: NightMin;
  final: NightMin;
  retreatCap: NightMin;
  hardShare: number;
  consecutiveLowWeeks: number;         // sebelum minggu ini
}

export type ProposalAction = 'accept' | 'reject' | 'acknowledge';

/** Hitungan minggu pita bawah berturut-turut; pita tengah/atas mengulang dari 0. */
export function nextLowWeeks(band: Band, consecutiveLowWeeks: number): number {
  return band === 'low' ? consecutiveLowWeeks + 1 : 0;
}

/** Usulan target minggu depan, persis urutan di docs/02 §7.4. */
export function proposeNextTarget(input: ProposalInput): Proposal {
  const { band, current, final, retreatCap } = input;

  if (band === 'low') {
    const lowWeeks = nextLowWeeks(band, input.consecutiveLowWeeks);
    if (lowWeeks >= RULES.LOW_WEEKS_FOR_DIAGNOSTIC) return { kind: 'diagnostic', from: current };
    if (input.hardShare > RULES.HARD_TRIGGER_SHARE) return { kind: 'hold', reason: 'hard_triggers', from: current };
    if (current >= retreatCap) return { kind: 'hold', reason: 'at_baseline', from: current };
    return { kind: 'retreat', from: current, to: Math.min(retreatCap, current + RULES.RETREAT_MIN) };
  }

  if (band === 'mid') return { kind: 'hold', reason: 'mid_band', from: current };

  if (current <= final) return { kind: 'hold', reason: 'at_goal', from: current };
  const distance = current - final;
  const { over60, from30to60, under30 } = RULES.ADVANCE_STEP;
  const step = distance > ADAPTATION_RULES.FAR_DISTANCE_ABOVE_MIN ? over60
    : distance >= ADAPTATION_RULES.MID_DISTANCE_FROM_MIN ? from30to60
      : under30;
  return { kind: 'advance', from: current, to: Math.max(final, current - step) };
}

/**
 * Dipanggil saat minggu ditutup, bukan saat pengguna merespons (docs/02 §7.4).
 * Minggu jeda tidak memanggil fungsi ini, jadi hitungannya tidak berubah.
 */
export function updateLowWeeks(goal: GoalState, band: Band): GoalState {
  return { ...goal, consecutiveLowWeeks: nextLowWeeks(band, goal.consecutiveLowWeeks) };
}

export interface DecisionInput {
  week: Week;                          // minggu yang membawa usulan
  goal: GoalState;
  action: ProposalAction | null;       // null = tidak dijawab sampai minggu baru mulai
  at: Date;
  diagnosticAnswerId?: string;
}

/**
 * Respons atas usulan (docs/02 §7.5). Dipanggil ketika minggu berikutnya dibuat,
 * karena saat itulah target baru boleh masuk ke `goal.currentTargetMin`.
 */
export function applyDecision({ week, goal, action, at, diagnosticAnswerId }: DecisionInput) {
  const { proposal } = week;
  if (!proposal || week.decision !== null) return { week, goal };

  if (action === null) return { week: { ...week, decision: 'expired' as const }, goal };

  if (proposal.kind === 'hold' || proposal.kind === 'diagnostic') {
    const answer = proposal.kind === 'diagnostic' ? diagnosticAnswerId ?? null : null;
    return { week: { ...week, decision: 'acknowledged' as const, diagnosticAnswerId: answer }, goal };
  }

  // "Oke" bukan jawaban untuk usulan yang mengubah target.
  if (action === 'acknowledge') return { week, goal };
  if (action === 'reject') return { week: { ...week, decision: 'rejected' as const }, goal };

  return {
    week: { ...week, decision: 'accepted' as const },
    goal: {
      ...goal,
      currentTargetMin: proposal.to,
      history: [...goal.history, { at: at.toISOString(), from: proposal.from, to: proposal.to, kind: proposal.kind }],
    },
  };
}

import type { Week } from './types';

export interface FindingStep {
  /** Temuan yang sedang ditampilkan; `null` = tidak ada pemicu minggu ini (UC-12 1c). */
  triggerId: string | null;
  second: boolean;
  answer: 'yes' | 'no' | null;
  /** Pertanyaan niat boleh ditampilkan. */
  resolved: boolean;
}

/** Temuan 1, lalu temuan 2 bila ditolak (docs/02 §7.3). */
export function findingStep(finding: Week['finding']): FindingStep {
  const offers = [finding?.firstTriggerId, finding?.secondTriggerId].flatMap((id) => id ?? []);
  if (!finding || offers.length === 0) return { triggerId: null, second: false, answer: null, resolved: true };

  const { confirmedTriggerId, rejected } = finding;
  const open = offers.find((id) => !rejected.includes(id));
  const triggerId = confirmedTriggerId ?? open ?? offers[offers.length - 1];
  const answer = confirmedTriggerId ? 'yes' : open ? null : 'no';
  return { triggerId, second: triggerId !== offers[0], answer, resolved: answer !== null };
}

/** Jawaban "Benar, pas" / "Kurang tepat". Mengubah jawaban mengosongkan niat. */
export function answerFinding(week: Week, matches: boolean): Week {
  const { finding } = week;
  const { triggerId, answer } = findingStep(finding);
  if (!finding || !triggerId || answer === (matches ? 'yes' : 'no')) return week;

  const others = finding.rejected.filter((id) => id !== triggerId);
  return {
    ...week,
    intention: null,
    finding: {
      ...finding,
      confirmedTriggerId: matches ? triggerId : null,
      rejected: matches ? others : [...others, triggerId],
    },
  };
}

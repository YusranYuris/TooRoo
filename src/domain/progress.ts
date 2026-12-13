import type { AppState, Night, Profile, Week } from './types';

export interface ProgressReflection {
  /** `intention` = kalimat niat berdampak + pergeseran; `shift` = pergeseran saja. */
  template: 'intention' | 'shift';
  avgShiftMin: number;                 // negatif = lebih awal dari baseline
  triggerId: string;
  prevCount: number;                   // jumlah malam mentah, tidak dinormalisasi
  currCount: number;
  highlightShift: boolean;             // membaik walau pita bawah (UC-11 3b)
}

const isClosed = (week: Week) => week.closedAt !== null && week.state !== 'paused';

function nightsOf(week: Week, nights: AppState['nights']): Night[] {
  return week.nightDates.flatMap((date) => nights[date] ?? []);
}

/** Progress Reflection (docs/02 §7.6). `null` = kartu tidak ditampilkan. */
export function progressReflection(
  prevWeek: Week | undefined,
  currWeek: Week,
  nights: AppState['nights'],
  profile: Profile,
): ProgressReflection | null {
  const triggerId = prevWeek?.intention?.triggerId;
  if (!prevWeek || !triggerId || !isClosed(prevWeek) || !isClosed(currWeek)) return null;

  const current = nightsOf(currWeek, nights);
  const actual = current.flatMap((night) => (
    night.status === 'confirmed' && night.actualMin !== null ? [night.actualMin] : []
  ));
  if (actual.length === 0) return null;

  const average = actual.reduce((sum, minutes) => sum + minutes, 0) / actual.length;
  // `|| 0` menghindari -0.
  const avgShiftMin = Math.round(average - profile.baselineBedtimeMin) || 0;
  const count = (list: Night[]) => list.filter((night) => (
    night.status === 'confirmed' && night.triggerId === triggerId
  )).length;
  const prevCount = count(nightsOf(prevWeek, nights));
  const currCount = count(current);

  return {
    template: currCount < prevCount ? 'intention' : 'shift',
    avgShiftMin,
    triggerId,
    prevCount,
    currCount,
    highlightShift: avgShiftMin < 0 && currWeek.band === 'low',
  };
}

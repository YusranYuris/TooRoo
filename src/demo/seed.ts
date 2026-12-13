import { answerFinding } from '../domain/reflection';
import { confirmNight, createPendingNight, lastNightDate, needsTrigger } from '../domain/nights';
import { createFirstWeek, firstTarget } from '../domain/onboarding';
import { fromNight, NIGHT_END_NIGHT_MIN, shiftNightDate } from '../domain/time';
import { advanceWeeks, decideProposal, type WeekPatch, type WeekState } from '../domain/weekClose';
import { RULES } from '../config/rules';
import type { TriggerId } from '../content/triggers';
import type { AppState, Night, NightDate, NightMin, Week } from '../domain/types';

export type DemoScenario = 'smooth' | 'medium' | 'heavyHabit' | 'heavyTask' | 'progress';

/** Satu malam mentah: jam tidur relatif terhadap target, plus pemicu kalau terlambat. */
type RawNight = readonly [offsetMin: number, triggerId?: TriggerId];

const WEEKS: Record<Exclude<DemoScenario, 'progress'>, readonly RawNight[]> = {
  smooth: [[-5], [0], [5], [35, 'scroll'], [-10], [0], [5]],
  medium: [[0], [30, 'scroll'], [-5], [45, 'tugas'], [5], [25, 'scroll'], [0]],
  heavyHabit: [[40, 'scroll'], [55, 'nonton'], [0], [35, 'scroll'], [60, 'main'], [45, 'nonton'], [30, 'scroll']],
  heavyTask: [[60, 'tugas'], [45, 'tugas'], [0], [30, 'scroll'], [75, 'tugas'], [50, 'tugas'], [35, 'scroll']],
};

// Pita tengah, 4 malam scroll; lalu 5 tercapai, 2 malam scroll, rata-rata 10 menit lebih awal dari target.
const PROGRESS_PREVIOUS: readonly RawNight[] = [
  [30, 'scroll'], [0], [45, 'scroll'], [-5], [35, 'scroll'], [5], [40, 'scroll'],
];
const PROGRESS_CURRENT: readonly RawNight[] = [[-25], [-25], [20, 'scroll'], [-20], [-25], [25, 'scroll'], [-20]];
const PROGRESS_INTENTION = { id: 'i_scroll_1', triggerId: 'scroll' };

function rawNight(nightDate: NightDate, targetMin: NightMin, [offset, triggerId]: RawNight): Night {
  const usedUntil = fromNight(nightDate, targetMin + offset).toISOString();
  const confirmed = confirmNight({ ...createPendingNight(nightDate, targetMin), lastAppBackgroundAt: usedUntil });
  return needsTrigger(confirmed) && triggerId ? { ...confirmed, triggerId } : confirmed;
}

function rawWeek(week: Week, rows: readonly RawNight[]): AppState['nights'] {
  return Object.fromEntries(week.nightDates.map((date, index) => [date, rawNight(date, week.targetMin, rows[index])]));
}

/** Menutup minggu pertama lewat alur yang sama: temuan "Benar", pilih niat, lalu jawab usulan. */
function closeFirstWeek(state: WeekState): WeekPatch | null {
  const week = state.weeks[0];
  const at = fromNight(week.nightDates[week.nightDates.length - 1], NIGHT_END_NIGHT_MIN);
  const closed = advanceWeeks(state, at);
  if (!closed) return null;
  const reflected = { ...answerFinding(closed.weeks[0], true), intention: PROGRESS_INTENTION };
  // Usulan pita tengah adalah "tetap", jadi cukup "Oke".
  return decideProposal({ ...state, ...closed, weeks: [reflected] }, 'acknowledge', at);
}

/**
 * Data dummy Mode Demo (docs/03 D). Profil dipertahankan; minggu dan malam diganti seluruhnya.
 * Minggu terakhir sengaja masih `running`: pita dan usulan dihitung fungsi domain, bukan di sini.
 */
export function seedDemo(state: WeekState, scenario: DemoScenario, at: Date): WeekPatch | null {
  const { profile } = state;
  if (!profile) return null;

  // Tidak lebih malam dari usulan standar, supaya skenario berat selalu punya ruang untuk mundur.
  const standard = firstTarget(profile.baselineBedtimeMin, profile.finalTargetMin).targetMin;
  const targetMin = Math.min(state.weeks[0]?.targetMin ?? standard, standard);
  const weekCount = scenario === 'progress' ? 2 : 1;
  const start = shiftNightDate(lastNightDate(at), 1 - weekCount * RULES.WEEK_LENGTH_NIGHTS);
  const first = createFirstWeek(fromNight(start, 0), targetMin);
  const seeded: WeekState = {
    profile,
    goal: { currentTargetMin: targetMin, history: [], consecutiveLowWeeks: 0 },
    weeks: [first],
    nights: rawWeek(first, scenario === 'progress' ? PROGRESS_PREVIOUS : WEEKS[scenario]),
  };
  if (scenario !== 'progress') return { goal: seeded.goal, weeks: seeded.weeks, nights: seeded.nights };

  const next = closeFirstWeek(seeded);
  if (!next) return null;
  return { ...next, nights: { ...next.nights, ...rawWeek(next.weeks[1], PROGRESS_CURRENT) } };
}

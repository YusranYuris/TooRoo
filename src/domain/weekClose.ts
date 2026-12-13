import { applyDecision, proposeNextTarget, updateLowWeeks, type ProposalAction } from './adaptation';
import { createPendingNight, guessBedtime, lastNightDate, promoteProvisional } from './nights';
import { createFirstWeek } from './onboarding';
import { fromNight, NIGHT_END_NIGHT_MIN, shiftNightDate } from './time';
import type { AppState, GoalState, Night, NightDate, Week } from './types';
import { computeBand, findTriggers, hardShare, weekReadiness, weekStats } from './weekly';

export type WeekState = Pick<AppState, 'profile' | 'goal' | 'weeks' | 'nights'>;
export type WeekPatch = Pick<AppState, 'goal' | 'weeks' | 'nights'>;

export function weekNights(week: Week, nights: AppState['nights']): Night[] {
  return week.nightDates.flatMap((date) => nights[date] ?? []);
}

function replaceLast(weeks: Week[], week: Week): Week[] {
  return [...weeks.slice(0, -1), week];
}

/** Turunan yang bergantung pada pemicu: hardShare, temuan, dan usulan. */
function derive(week: Week, state: WeekState, goal: GoalState, lowWeeksBefore: number): Week {
  if (!state.profile || week.band === null) return week;
  const list = weekNights(week, state.nights);
  const share = hardShare(list);
  return {
    ...week,
    hardShare: share,
    finding: { ...findTriggers(list), confirmedTriggerId: null, rejected: [] },
    proposal: proposeNextTarget({
      band: week.band,
      current: goal.currentTargetMin,
      final: state.profile.finalTargetMin,
      retreatCap: state.profile.retreatCapMin,
      hardShare: share,
      consecutiveLowWeeks: lowWeeksBefore,
    }),
  };
}

function closeReady(week: Week, state: WeekState, goal: GoalState, at: Date) {
  const { validCount, hitCount } = weekStats(weekNights(week, state.nights));
  const band = computeBand(hitCount, validCount);
  const closed: Week = { ...week, state: 'ready', closedAt: at.toISOString(), validCount, hitCount, band };
  return {
    week: derive(closed, state, goal, goal.consecutiveLowWeeks),
    goal: updateLowWeeks(goal, band),
  };
}

/**
 * Pemicu malam terakhir biasanya dipilih setelah minggu ditutup. Turunannya dihitung ulang
 * selama refleksi belum dimulai. Pita tidak berubah, jadi hitungan minggu berat sebelumnya
 * bisa diperoleh kembali (hanya pita bawah yang memakainya).
 */
export function refreshClosedWeek(state: WeekState): Week[] | null {
  const week = state.weeks.at(-1);
  const { goal } = state;
  if (!week || !goal || week.state !== 'ready' || week.intention || week.finding?.confirmedTriggerId
    || week.finding?.rejected.length) return null;
  const before = week.band === 'low' ? goal.consecutiveLowWeeks - 1 : 0;
  return replaceLast(state.weeks, derive(week, state, goal, before));
}

/**
 * Minggu baru mulai pada malam setelah minggu lama, atau pada malam terakhir bila pengguna
 * baru kembali belakangan. Malam yang belum lewat memakai target yang berlaku sekarang.
 */
function startNextWeek(state: WeekState, goal: GoalState, at: Date): WeekPatch {
  const previous = state.weeks[state.weeks.length - 1];
  const afterPrevious = shiftNightDate(previous.nightDates[previous.nightDates.length - 1], 1);
  const lastNight = lastNightDate(at);
  const start = afterPrevious > lastNight ? afterPrevious : lastNight;
  const target = goal.currentTargetMin;
  const week: Week = { ...createFirstWeek(fromNight(start, 0), target), index: previous.index + 1 };

  const nights = { ...state.nights };
  for (const date of week.nightDates) {
    const night = nights[date];
    if (date <= lastNight) {
      // Malam yang sudah lewat tetap dengan target yang berlaku saat itu.
      if (!night) nights[date] = createPendingNight(date, previous.targetMin);
    } else if (night?.status === 'pending' && !night.readyAt && night.deferrals.length === 0) {
      nights[date] = { ...night, targetMin: target };
    }
  }

  return { goal, weeks: [...state.weeks, week], nights };
}

/** Usulan yang tidak dijawab kedaluwarsa setelah satu malam berikutnya berakhir. */
function isExpired(week: Week, at: Date): boolean {
  if (!week.closedAt) return false;
  const afterWeek = shiftNightDate(week.nightDates[week.nightDates.length - 1], 1);
  const afterClose = shiftNightDate(lastNightDate(new Date(week.closedAt)), 1);
  const night: NightDate = afterWeek > afterClose ? afterWeek : afterClose;
  return at >= fromNight(night, NIGHT_END_NIGHT_MIN);
}

/**
 * Transisi mingguan berbasis waktu (docs/02 §7): perpanjang, tutup, jeda, atau kedaluwarsa.
 * `null` = tidak ada yang berubah.
 */
export function advanceWeeks(state: WeekState, at: Date): WeekPatch | null {
  const week = state.weeks.at(-1);
  const { goal, profile, nights } = state;
  if (!week || !goal || !profile) return null;

  if (week.state === 'ready') {
    if (!isExpired(week, at)) return null;
    const decided = applyDecision({ week, goal, action: null, at });
    const weeks = replaceLast(state.weeks, { ...decided.week, state: 'reflected' });
    return startNextWeek({ ...state, weeks }, decided.goal, at);
  }
  if (week.state !== 'running') return null;

  const readiness = weekReadiness(week, nights, at);
  if (readiness.status === 'running') {
    if (readiness.week.nightDates.length === week.nightDates.length) return null;
    return { goal, nights, weeks: replaceLast(state.weeks, readiness.week) };
  }

  const current = { ...state, nights: promoteProvisional(nights, at) };
  return finishWeek(readiness.week, current, goal, readiness.status, at);
}

/** Simpan minggu yang sudah final: siap direfleksikan, atau jeda lalu langsung minggu baru. */
function finishWeek(week: Week, state: WeekState, goal: GoalState, status: 'ready' | 'paused', at: Date): WeekPatch {
  if (status === 'paused') {
    const paused: Week = {
      ...week, state: 'paused', closedAt: at.toISOString(), ...weekStats(weekNights(week, state.nights)),
    };
    return startNextWeek({ ...state, weeks: replaceLast(state.weeks, paused) }, goal, at);
  }
  const closed = closeReady(week, state, goal, at);
  return { goal: closed.goal, nights: state.nights, weeks: replaceLast(state.weeks, closed.week) };
}

/**
 * "Tutup minggu sekarang" (Mode Demo): hanya malam yang sudah lewat atau terkonfirmasi yang
 * dihitung, dan yang belum dijawab menjadi `provisional`. `null` = belum ada yang bisa ditutup.
 */
export function closeWeekNow(state: WeekState, at: Date): WeekPatch | null {
  const week = state.weeks.at(-1);
  const { goal, profile } = state;
  if (!week || !goal || !profile || week.state !== 'running') return null;

  const lastNight = lastNightDate(at);
  const nightDates = week.nightDates.filter((date) => date <= lastNight || state.nights[date]?.status === 'confirmed');
  if (nightDates.length === 0) return null;

  const nights = { ...state.nights };
  for (const date of nightDates) {
    const night = nights[date] ?? createPendingNight(date, week.targetMin);
    const guess = guessBedtime(night);
    nights[date] = night.status === 'pending'
      ? { ...night, status: 'provisional', guessMin: guess, actualMin: guess } : night;
  }
  const status = nightDates.some((date) => nights[date].status === 'confirmed') ? 'ready' : 'paused';
  return finishWeek({ ...week, nightDates }, { ...state, nights }, goal, status, at);
}

/** Respons atas usulan sekaligus membuka minggu berikutnya (docs/02 §7.5). */
export function decideProposal(
  state: WeekState, action: ProposalAction, at: Date, diagnosticAnswerId?: string,
): WeekPatch | null {
  const week = state.weeks.at(-1);
  const { goal } = state;
  if (!week || !goal || week.state !== 'ready' || !week.proposal) return null;

  const decided = applyDecision({ week, goal, action, at, diagnosticAnswerId });
  if (decided.week.decision === null) return null;
  const weeks = replaceLast(state.weeks, { ...decided.week, state: 'reflected' });
  return startNextWeek({ ...state, weeks }, decided.goal, at);
}

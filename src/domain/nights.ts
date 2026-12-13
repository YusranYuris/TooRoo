import { MORNING_RULES, RULES } from '../config/rules';
import { formatLocalDate, fromNight, NIGHT_END_NIGHT_MIN, shiftNightDate, toNight } from './time';
import type { AppState, Night, NightDate, NightMin } from './types';

export function createPendingNight(nightDate: NightDate, targetMin: NightMin): Night {
  return {
    nightDate,
    targetMin,
    status: 'pending',
    reminderResponse: null,
    readyAt: null,
    deferrals: [],
    scheduled: [],
    nudgeMessageIds: [],
    lastAppBackgroundAt: null,
    guessMin: null,
    actualMin: null,
    hit: null,
    triggerId: null,
    triggerNote: null,
    triggerSkipped: false,
  };
}

export function nightForTarget(existing: Night | undefined, nightDate: NightDate, targetMin: NightMin): Night {
  return existing ?? createPendingNight(nightDate, targetMin);
}

export function resolveNight(state: Pick<AppState, 'profile' | 'goal' | 'weeks' | 'nights'>, nightDate: NightDate): Night | null {
  const firstWeek = state.weeks[0];
  if (!state.profile || !state.goal || !firstWeek || nightDate < firstWeek.startNightDate) return null;
  const week = state.weeks.find(({ nightDates }) => nightDates.includes(nightDate));
  return nightForTarget(state.nights[nightDate], nightDate, week?.targetMin ?? state.goal.currentTargetMin);
}

export function guessBedtime(night: Night): NightMin {
  let latestAt = -Infinity;
  let guess = night.targetMin;
  for (const timestamp of [night.readyAt, night.lastAppBackgroundAt]) {
    if (timestamp === null) continue;
    const date = new Date(timestamp);
    const candidate = toNight(date);
    if (candidate?.nightDate === night.nightDate && date.getTime() > latestAt) {
      latestAt = date.getTime();
      guess = candidate.nightMin;
    }
  }
  return guess;
}

export function isHit(night: Night): boolean {
  return night.status === 'confirmed'
    && night.actualMin !== null
    && night.actualMin <= night.targetMin + RULES.HIT_TOLERANCE_MIN;
}

export function isMorningLogTime(at: Date): boolean {
  const hour = at.getHours();
  return hour >= MORNING_RULES.LOG_FROM_HOUR && hour < RULES.NIGHT_END_HOUR;
}

/** Malam terakhir yang sudah bisa dicatat: berganti setiap pukul 04.00. */
export function lastNightDate(at: Date): NightDate {
  const shifted = new Date(at);
  shifted.setHours(at.getHours() - MORNING_RULES.LOG_FROM_HOUR);
  return shiftNightDate(formatLocalDate(shifted), -1);
}

export function confirmNight(night: Night, actualMin: NightMin = guessBedtime(night)): Night {
  const confirmed: Night = { ...night, status: 'confirmed', guessMin: guessBedtime(night), actualMin };
  return { ...confirmed, hit: isHit(confirmed) };
}

export function needsTrigger(night: Night): boolean {
  return night.status === 'confirmed' && night.hit === false && night.triggerId === null && !night.triggerSkipped;
}

/** Malam `pending` yang sudah lewat pukul 12.00 memakai dugaan (UC-07 3f). */
export function promoteProvisional(nights: AppState['nights'], now: Date): AppState['nights'] {
  let result = nights;
  for (const night of Object.values(nights)) {
    if (night.status !== 'pending' || now < fromNight(night.nightDate, NIGHT_END_NIGHT_MIN)) continue;
    const guess = guessBedtime(night);
    if (result === nights) result = { ...nights };
    result[night.nightDate] = { ...night, status: 'provisional', guessMin: guess, actualMin: guess };
  }
  return result;
}

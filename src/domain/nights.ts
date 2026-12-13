import { RULES } from '../config/rules';
import { toNight } from './time';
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

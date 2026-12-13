import { HOME_RULES, RULES } from '../config/rules';
import { resolveNight } from './nights';
import { formatLocalDate, MIDNIGHT_NIGHT_MIN, MINUTES_PER_HOUR, fromNight, toNight } from './time';
import type { AppState, NightDate, NightMin } from './types';

/** skipped = masih bisa dibatalkan, skippedLocked = waktu reminder sudah lewat. */
export type HomePhase = 'countdown' | 'skipped' | 'skippedLocked' | 'rest' | 'idle';

export interface HomeView {
  phase: HomePhase;
  nightDate: NightDate;
  targetMin: NightMin;
  minutesLeft: number;
  cardOpacity: number;
  nightMode: boolean;
}

const MILLISECONDS_PER_MINUTE = 60_000;
const NIGHT_MODE_END = MIDNIGHT_NIGHT_MIN + HOME_RULES.NIGHT_MODE_END_HOUR * MINUTES_PER_HOUR;

export function cardOpacity(nowMin: number, targetMin: NightMin): number {
  const progress = (nowMin - (targetMin - RULES.WIND_DOWN_LEAD_MIN)) / RULES.WIND_DOWN_LEAD_MIN;
  return 1 - Math.min(1, Math.max(0, progress)) * (1 - HOME_RULES.CARD_MIN_OPACITY);
}

export function homeView(
  state: Pick<AppState, 'profile' | 'goal' | 'weeks' | 'nights'>,
  at: Date,
): HomeView | null {
  if (!state.goal) return null;
  const hour = at.getHours();
  const nightMode = hour >= RULES.NIGHT_START_HOUR || hour < HOME_RULES.NIGHT_MODE_END_HOUR;
  const base = { minutesLeft: 0, cardOpacity: 1, nightMode };

  const current = toNight(at);
  const night = current && resolveNight(state, current.nightDate);
  if (current && night && (night.status === 'pending' || night.status === 'skipped')) {
    const { nightDate, targetMin } = night;
    const inCardWindow = current.nightMin <= targetMin + HOME_RULES.CARD_AFTER_TARGET_MIN;
    if (inCardWindow || current.nightMin < NIGHT_MODE_END) {
      const view = { ...base, nightDate, targetMin };
      if (night.status === 'skipped') {
        const canUndo = current.nightMin < targetMin - RULES.WIND_DOWN_LEAD_MIN;
        return { ...view, phase: canUndo ? 'skipped' : 'skippedLocked' };
      }
      if (night.readyAt || !inCardWindow) return { ...view, phase: 'rest' };
      const left = (fromNight(nightDate, targetMin).getTime() - at.getTime()) / MILLISECONDS_PER_MINUTE;
      return {
        ...view,
        phase: 'countdown',
        minutesLeft: Math.max(0, Math.ceil(left)),
        cardOpacity: cardOpacity(current.nightMin, targetMin),
      };
    }
  }

  const upcoming = formatLocalDate(at);
  const targetMin = resolveNight(state, upcoming)?.targetMin ?? state.goal.currentTargetMin;
  return { ...base, phase: 'idle', nightDate: upcoming, targetMin };
}

import { RULES } from '../config/rules';
import type { MinOfDay, NightDate, NightMin } from './types';

const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 24 * MINUTES_PER_HOUR;
const NIGHT_START_MIN = RULES.NIGHT_START_HOUR * MINUTES_PER_HOUR;
const NIGHT_END_MIN = RULES.NIGHT_END_HOUR * MINUTES_PER_HOUR;
const MIDNIGHT_NIGHT_MIN = MINUTES_PER_DAY - NIGHT_START_MIN;

const twoDigits = (value: number) => String(value).padStart(2, '0');

export function toNight(date: Date): { nightDate: NightDate; nightMin: NightMin } | null {
  const clockMinutes = date.getHours() * MINUTES_PER_HOUR + date.getMinutes();
  if (!Number.isFinite(clockMinutes) || (clockMinutes >= NIGHT_END_MIN && clockMinutes < NIGHT_START_MIN)) {
    return null;
  }

  const beforeNoon = clockMinutes < NIGHT_END_MIN;
  const start = new Date(date);
  if (beforeNoon) start.setDate(start.getDate() - 1);

  const year = String(start.getFullYear()).padStart(4, '0');
  const month = twoDigits(start.getMonth() + 1);
  const day = twoDigits(start.getDate());
  return {
    nightDate: `${year}-${month}-${day}`,
    nightMin: clockMinutes - NIGHT_START_MIN + (beforeNoon ? MINUTES_PER_DAY : 0),
  };
}

export function fromNight(nightDate: NightDate, nightMin: NightMin): Date {
  const date = new Date(`${nightDate}T00:00:00`);
  // Use local wall-clock arithmetic so a DST change does not shift the requested hour.
  date.setHours(RULES.NIGHT_START_HOUR, nightMin);
  return date;
}

export function formatNightMin(nightMin: NightMin): string {
  const minutes = NIGHT_START_MIN + nightMin;
  const clockMinutes = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  return `${twoDigits(Math.floor(clockMinutes / MINUTES_PER_HOUR))}.${twoDigits(clockMinutes % MINUTES_PER_HOUR)}`;
}

export function finalTarget(wake: MinOfDay, ideal: number = RULES.IDEAL_SLEEP_MIN): NightMin {
  return wake + MIDNIGHT_NIGHT_MIN - ideal;
}

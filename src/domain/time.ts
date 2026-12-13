import { RULES } from '../config/rules';
import type { MinOfDay, NightDate, NightMin } from './types';

export const MINUTES_PER_HOUR = 60;
export const HOURS_PER_DAY = 24;
export const MINUTES_PER_DAY = HOURS_PER_DAY * MINUTES_PER_HOUR;
const NIGHT_START_MIN = RULES.NIGHT_START_HOUR * MINUTES_PER_HOUR;
const NIGHT_END_MIN = RULES.NIGHT_END_HOUR * MINUTES_PER_HOUR;
export const MIDNIGHT_NIGHT_MIN = MINUTES_PER_DAY - NIGHT_START_MIN;
export const NIGHT_END_NIGHT_MIN = MIDNIGHT_NIGHT_MIN + NIGHT_END_MIN;

const twoDigits = (value: number) => String(value).padStart(2, '0');

/** Jam dinding (mis. 01.05) → menit sejak 00.00. Bukan `nightMin`; lihat `minOfDayToNightMin`. */
export function toMinOfDay(hour: number, minute: number): MinOfDay {
  return hour * MINUTES_PER_HOUR + minute;
}

export function splitMinOfDay(minutes: MinOfDay): { hour: number; minute: number } {
  return { hour: Math.floor(minutes / MINUTES_PER_HOUR), minute: minutes % MINUTES_PER_HOUR };
}

export function toNight(date: Date): { nightDate: NightDate; nightMin: NightMin } | null {
  const clockMinutes = toMinOfDay(date.getHours(), date.getMinutes());
  if (!Number.isFinite(clockMinutes) || (clockMinutes >= NIGHT_END_MIN && clockMinutes < NIGHT_START_MIN)) {
    return null;
  }

  const beforeNoon = clockMinutes < NIGHT_END_MIN;
  const start = new Date(date);
  if (beforeNoon) start.setDate(start.getDate() - 1);

  return {
    nightDate: formatLocalDate(start),
    nightMin: minOfDayToNightMin(clockMinutes),
  };
}

export function fromNight(nightDate: NightDate, nightMin: NightMin): Date {
  const date = new Date(`${nightDate}T00:00:00`);
  // Use local wall-clock arithmetic so a DST change does not shift the requested hour.
  date.setHours(RULES.NIGHT_START_HOUR, nightMin);
  return date;
}

export function minOfDayToNightMin(minutes: MinOfDay): NightMin {
  return (minutes - NIGHT_START_MIN + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

/** Bulatkan ke kelipatan `step` tanpa melewati batas akhir malam (12.00). */
export function snapNightMin(nightMin: NightMin, step: number): NightMin {
  return Math.min(NIGHT_END_NIGHT_MIN - step, Math.round(nightMin / step) * step);
}

export function formatNightMin(nightMin: NightMin): string {
  return formatMinOfDay(nightMinToMinOfDay(nightMin));
}

export function nightMinToMinOfDay(nightMin: NightMin): MinOfDay {
  const minutes = NIGHT_START_MIN + nightMin;
  return ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

export function formatMinOfDay(minutes: MinOfDay): string {
  const { hour, minute } = splitMinOfDay(minutes);
  return `${twoDigits(hour)}.${twoDigits(minute)}`;
}

export function formatLocalDate(date: Date): NightDate {
  const year = String(date.getFullYear()).padStart(4, '0');
  return `${year}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

export function shiftNightDate(nightDate: NightDate, days: number): NightDate {
  const date = fromNight(nightDate, 0);
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}

export function finalTarget(wake: MinOfDay, ideal: number = RULES.IDEAL_SLEEP_MIN): NightMin {
  return wake + MIDNIGHT_NIGHT_MIN - ideal;
}

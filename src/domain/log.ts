import { confirmNight, lastNightDate, promoteProvisional, resolveNight } from './nights';
import { shiftNightDate } from './time';
import type { AppState, Night, NightDate, NightMin, Week } from './types';

export type LogKind = 'hit' | 'miss' | 'pending' | 'provisional' | 'skipped' | 'tonight';

export interface LogEntry { night: Night; kind: LogKind; }

export interface WeekLog {
  week: Week;
  tonight: NightDate;
  entries: LogEntry[];                 // urut lama → baru, tanpa malam yang belum terjadi
}

type LogState = Pick<AppState, 'profile' | 'goal' | 'weeks' | 'nights'>;

/** "Malam ini" berganti pukul 04.00, sama seperti kartu log pagi. */
export function tonightDate(at: Date): NightDate {
  return shiftNightDate(lastNightDate(at), 1);
}

export function logKind(night: Night, tonight: NightDate): LogKind {
  if (night.status === 'confirmed') return night.hit ? 'hit' : 'miss';
  if (night.status === 'pending') return night.nightDate >= tonight ? 'tonight' : 'pending';
  return night.status;
}

export function currentWeekLog(state: LogState, at: Date): WeekLog | null {
  const week = state.weeks.at(-1);
  if (!week) return null;
  // Onboarding sebelum 04.00: malam pertama minggu ini belum dimulai, tetapi tetap ditampilkan.
  const current = tonightDate(at);
  const tonight = current > week.startNightDate ? current : week.startNightDate;

  const resolved: AppState['nights'] = {};
  for (const date of week.nightDates) {
    const night = date <= tonight ? resolveNight(state, date) : null;
    if (night) resolved[date] = night;
  }
  // Malam tanpa record yang sudah lewat pukul 12.00 ikut tampil sebagai "Sementara".
  const entries = Object.values(promoteProvisional(resolved, at))
    .map((night) => ({ night, kind: logKind(night, tonight) }));
  return { week, tonight, entries };
}

/** Malam yang boleh dikoreksi: sudah lewat, tidak menunggu konfirmasi, di minggu berjalan. */
export function editableNight(state: LogState, nightDate: NightDate, at: Date): Night | null {
  const log = currentWeekLog(state, at);
  if (!log || log.week.state !== 'running') return null;
  const entry = log.entries.find(({ night }) => night.nightDate === nightDate);
  if (!entry || entry.kind === 'pending' || nightDate >= log.tonight) return null;
  return entry.night;
}

export function correctNightTime(night: Night, actualMin: NightMin): Night {
  const confirmed = confirmNight(night, actualMin);
  // Pemicu hanya berlaku untuk malam yang tidak tercapai (docs/02 §4.2).
  return confirmed.hit ? { ...confirmed, triggerId: null, triggerNote: null, triggerSkipped: false } : confirmed;
}

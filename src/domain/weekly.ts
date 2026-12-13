import { RULES } from '../config/rules';
import { TRIGGERS } from '../content/triggers';
import { isHit, lastNightDate, promoteProvisional } from './nights';
import { fromNight, NIGHT_END_NIGHT_MIN, shiftNightDate } from './time';
import type { AppState, Band, Night, NightDate, Week } from './types';

export interface WeekReadiness {
  /** `running` = belum bisa ditutup, `paused` = minggu jeda. */
  status: 'running' | 'ready' | 'paused';
  week: Week;                          // nightDates sudah termasuk perpanjangan
  nights: AppState['nights'];          // `pending` yang lewat pukul 12.00 sudah `provisional`
}

function isLastNightResolved(nightDate: NightDate, night: Night | undefined, now: Date): boolean {
  if (night?.status === 'confirmed' || night?.status === 'provisional') return true;
  // "Lewati malam ini" masih bisa dibatalkan, jadi baru dianggap final keesokan paginya.
  if (night?.status === 'skipped') return lastNightDate(now) >= nightDate;
  // Masih `pending`, atau tidak pernah dibuat recordnya.
  return now >= fromNight(nightDate, NIGHT_END_NIGHT_MIN);
}

/** Batas minggu, perpanjangan, dan minggu jeda (docs/02 §7.1). */
export function weekReadiness(week: Week, nights: AppState['nights'], now: Date): WeekReadiness {
  const promoted = promoteProvisional(nights, now);
  let current = week;

  for (;;) {
    const lastDate = current.nightDates[current.nightDates.length - 1];
    const result = (status: WeekReadiness['status']): WeekReadiness => ({ status, week: current, nights: promoted });
    if (!isLastNightResolved(lastDate, promoted[lastDate], now)) return result('running');

    const validCount = current.nightDates.filter((date) => promoted[date]?.status === 'confirmed').length;
    if (validCount >= RULES.MIN_VALID_NIGHTS) return result('ready');

    // Tanpa malam valid (mis. semua dilewati) tidak ada yang bisa dihitung.
    const extensions = current.nightDates.length - RULES.WEEK_LENGTH_NIGHTS;
    if (validCount === 0 || extensions >= RULES.MAX_WEEK_EXTENSION_NIGHTS) return result('paused');

    current = { ...current, nightDates: [...current.nightDates, shiftNightDate(lastDate, 1)] };
  }
}

/** Pita capaian (docs/02 §7.2). Tanpa malam valid, target tidak boleh berubah. */
export function computeBand(hits: number, valid: number): Band {
  if (valid <= 0) return 'mid';
  const rate = hits / valid;
  if (rate < RULES.BAND_LOW_BELOW) return 'low';
  return rate > RULES.BAND_HIGH_ABOVE ? 'high' : 'mid';
}

export function weekStats(nights: readonly Night[]) {
  const valid = nights.filter(({ status }) => status === 'confirmed');
  return { validCount: valid.length, hitCount: valid.filter(isHit).length };
}

/** Porsi pemicu "sulit dikendalikan" dari pemicu yang terklasifikasi (docs/02 §7.4). */
export function hardShare(nights: readonly Night[]): number {
  let hard = 0;
  let classified = 0;
  for (const night of nights) {
    const control = TRIGGERS.find(({ id }) => id === night.triggerId)?.control;
    if (night.status !== 'confirmed' || !control || control === 'unclassified') continue;
    classified += 1;
    if (control === 'hard') hard += 1;
  }
  return classified === 0 ? 0 : hard / classified;
}

/** Temuan 1 dan 2 (docs/02 §7.3): terbanyak dulu, seri → yang paling baru muncul. */
export function findTriggers(nights: readonly Night[]) {
  const tally = new Map<string, { count: number; latest: NightDate }>();
  for (const { status, triggerId, nightDate } of nights) {
    const known = TRIGGERS.find(({ id }) => id === triggerId);
    if (status !== 'confirmed' || !known || known.control === 'unclassified') continue;
    const entry = tally.get(known.id) ?? { count: 0, latest: nightDate };
    tally.set(known.id, {
      count: entry.count + 1,
      latest: nightDate > entry.latest ? nightDate : entry.latest,
    });
  }

  const ranked = [...tally].sort(([, a], [, b]) => b.count - a.count || b.latest.localeCompare(a.latest));
  return { firstTriggerId: ranked[0]?.[0] ?? null, secondTriggerId: ranked[1]?.[0] ?? null };
}

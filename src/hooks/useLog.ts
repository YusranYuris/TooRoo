import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';

import { COPY } from '../content/copy';
import { dateRange, dayName, LOG_COPY, shortDate } from '../content/log';
import { TRIGGERS } from '../content/triggers';
import { currentWeekLog, type LogEntry } from '../domain/log';
import { guessBedtime } from '../domain/nights';
import { formatNightMin } from '../domain/time';
import type { NightDate } from '../domain/types';
import { useAppStore } from '../store/useAppStore';
import { useNow } from './useNow';

/** Isi satu baris riwayat. Semuanya primitif supaya baris bisa di-memo. */
function toRow({ night, kind }: LogEntry) {
  const late = kind === 'miss' && night.actualMin !== null ? night.actualMin - night.targetMin : null;
  const time = kind === 'pending' ? LOG_COPY.guess.replace('{time}', formatNightMin(guessBedtime(night)))
    : kind === 'tonight' ? COPY['log.tonight'].replace('{target}', formatNightMin(night.targetMin))
      : kind !== 'skipped' && night.actualMin !== null ? formatNightMin(night.actualMin) : null;
  const trigger = kind === 'miss' ? TRIGGERS.find(({ id }) => id === night.triggerId) : undefined;

  return {
    nightDate: night.nightDate,
    kind,
    date: shortDate(night.nightDate),
    time,
    late: late === null ? null : LOG_COPY.late.replace('{n}', String(late)),
    triggerId: trigger?.id ?? null,
  };
}

export type LogRow = ReturnType<typeof toRow>;

export function useLog() {
  const at = useNow();
  const profile = useAppStore((state) => state.profile);
  const goal = useAppStore((state) => state.goal);
  const weeks = useAppStore((state) => state.weeks);
  const nights = useAppStore((state) => state.nights);

  const data = useMemo(() => {
    const log = currentWeekLog({ profile, goal, weeks, nights }, at);
    if (!log) return null;
    const { nightDates, targetMin } = log.week;
    const first = nightDates[0];
    const last = nightDates[nightDates.length - 1];
    const hitDates = new Set(log.entries.filter(({ kind }) => kind === 'hit').map(({ night }) => night.nightDate));

    return {
      rows: log.entries.map(toRow),
      range: dateRange(first, last),
      summary: {
        count: COPY['log.summary'].replace('{hits}', String(hitDates.size)).replace('{total}', String(nightDates.length)),
        target: LOG_COPY.target.replace('{target}', formatNightMin(targetMin)),
        segments: nightDates.map((date) => ({ key: date, hit: hitDates.has(date) })),
        firstDay: dayName(first),
        lastDay: dayName(last),
      },
    };
  }, [profile, goal, weeks, nights, at]);

  const openNight = useCallback((nightDate: NightDate) => {
    router.push({ pathname: '/log/[nightDate]', params: { nightDate } });
  }, []);
  // Konfirmasi memakai kartu log pagi di Beranda.
  const confirm = useCallback(() => router.navigate('/(tabs)'), []);

  return { data, openNight, confirm };
}

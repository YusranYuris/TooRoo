import { router } from 'expo-router';
import { useState } from 'react';

import { MORNING_RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { LOG_COPY, shortDate } from '../content/log';
import { TRIGGERS, type TriggerId } from '../content/triggers';
import { currentWeekLog, editableNight, logKind, tonightDate } from '../domain/log';
import { guessBedtime } from '../domain/nights';
import { formatNightMin, snapNightMin } from '../domain/time';
import type { NightDate, NightMin } from '../domain/types';
import { useAppStore } from '../store/useAppStore';
import { useNow } from './useNow';

export function useNightDetail(nightDate: NightDate) {
  const at = useNow();
  const profile = useAppStore((state) => state.profile);
  const goal = useAppStore((state) => state.goal);
  const weeks = useAppStore((state) => state.weeks);
  const nights = useAppStore((state) => state.nights);
  const editNightTime = useAppStore((state) => state.editNightTime);
  const editNightTrigger = useAppStore((state) => state.editNightTrigger);
  const [sheet, setSheet] = useState<'time' | 'trigger' | null>(null);

  const state = { profile, goal, weeks, nights };
  const log = currentWeekLog(state, at);
  const saved = nights[nightDate];
  // Malam di luar pekan berjalan hanya tampil bila record-nya ada.
  const entry = log?.entries.find(({ night }) => night.nightDate === nightDate)
    ?? (saved ? { night: saved, kind: logKind(saved, tonightDate(at)) } : null);
  const editable = editableNight(state, nightDate, at) !== null;

  let detail = null;
  if (entry) {
    const { night, kind } = entry;
    const shownMin = kind === 'pending' ? guessBedtime(night)
      : kind === 'skipped' || kind === 'tonight' ? null : night.actualMin;
    const trigger = TRIGGERS.find(({ id }) => id === night.triggerId);
    detail = {
      kind,
      date: shortDate(nightDate),
      target: LOG_COPY.detailTarget.replace('{target}', formatNightMin(night.targetMin)),
      time: shownMin === null ? null : formatNightMin(shownMin),
      late: kind === 'miss' && shownMin !== null ? LOG_COPY.late.replace('{n}', String(shownMin - night.targetMin)) : null,
      triggerId: trigger?.id ?? null,
      triggerLabel: trigger?.longLabel ?? COPY['log.status.noTrigger'],
      triggerNote: night.triggerNote,
      initialMin: snapNightMin(night.actualMin ?? guessBedtime(night), MORNING_RULES.EDIT_MINUTE_STEP),
      notice: kind === 'tonight' ? LOG_COPY.unfinished
        : !editable && kind !== 'pending' ? LOG_COPY.readOnly : null,
    };
  }

  return {
    detail,
    editable,
    sheet,
    openTime: () => setSheet('time'),
    openTrigger: () => setSheet('trigger'),
    closeSheet: () => setSheet(null),
    saveTime: (actualMin: NightMin) => {
      editNightTime(nightDate, actualMin);
      setSheet(null);
    },
    saveTrigger: (triggerId: TriggerId, note: string) => {
      editNightTrigger(nightDate, triggerId, note);
      setSheet(null);
    },
    confirm: () => router.dismissTo('/(tabs)'),
  };
}

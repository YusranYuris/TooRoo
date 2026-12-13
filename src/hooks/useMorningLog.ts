import { useIsFocused, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { MORNING_RULES } from '../config/rules';
import { COPY } from '../content/copy';
import type { TriggerId } from '../content/triggers';
import { guessBedtime, isMorningLogTime, lastNightDate, needsTrigger, resolveNight } from '../domain/nights';
import { formatNightMin, snapNightMin } from '../domain/time';
import type { NightDate, NightMin } from '../domain/types';
import { useAppStore } from '../store/useAppStore';

export type MorningSheetContent =
  | { kind: 'edit'; nightDate: NightDate; initialMin: NightMin }
  | { kind: 'trigger'; nightDate: NightDate };

function deltaLabel(minutes: number): string {
  const sign = minutes < 0 ? '−' : minutes > 0 ? '+' : '';
  return COPY['home.log.delta'].replace('{sign}', sign).replace('{n}', String(Math.abs(minutes)));
}

export function useMorningLog(at: Date) {
  const profile = useAppStore((state) => state.profile);
  const goal = useAppStore((state) => state.goal);
  const weeks = useAppStore((state) => state.weeks);
  const nights = useAppStore((state) => state.nights);
  const confirmLastNight = useAppStore((state) => state.confirmLastNight);
  const skipLastNight = useAppStore((state) => state.skipLastNight);
  const saveTrigger = useAppStore((state) => state.saveTrigger);
  const skipTrigger = useAppStore((state) => state.skipTrigger);
  const { deferNight } = useLocalSearchParams<{ deferNight?: string }>();
  const focused = useIsFocused();
  const [editingDate, setEditingDate] = useState<NightDate | null>(null);
  // Sheet yang ditutup tanpa memilih muncul lagi saat app dibuka ulang.
  const [dismissedDate, setDismissedDate] = useState<NightDate | null>(null);

  const nightDate = lastNightDate(at);
  const night = resolveNight({ profile, goal, weeks, nights }, nightDate);
  const pending = isMorningLogTime(at) && night?.status === 'pending' ? night : null;
  const guess = pending && guessBedtime(pending);

  let sheet: MorningSheetContent | null = null;
  if (focused && !deferNight) {
    if (pending && guess !== null && editingDate === nightDate) {
      sheet = { kind: 'edit', nightDate, initialMin: snapNightMin(guess, MORNING_RULES.EDIT_MINUTE_STEP) };
    } else if (night && needsTrigger(night) && dismissedDate !== nightDate) {
      sheet = { kind: 'trigger', nightDate };
    }
  }

  // Jawaban baru membuka lagi sheet pemicu, walau sebelumnya pernah ditutup untuk malam ini.
  const answer = (date: NightDate, actualMin?: NightMin) => {
    setDismissedDate(null);
    confirmLastNight(date, actualMin);
  };

  return {
    log: pending && guess !== null ? {
      guess: formatNightMin(guess),
      target: formatNightMin(pending.targetMin),
      delta: deltaLabel(guess - pending.targetMin),
    } : null,
    sheet,
    confirm: () => answer(nightDate),
    edit: () => setEditingDate(nightDate),
    skip: () => { skipLastNight(nightDate); },
    saveTime: (date: NightDate, actualMin: NightMin) => {
      answer(date, actualMin);
      setEditingDate(null);
    },
    saveTrigger: (date: NightDate, triggerId: TriggerId, note: string) => { saveTrigger(date, triggerId, note); },
    skipTrigger: (date: NightDate) => { skipTrigger(date); },
    close: () => {
      if (sheet?.kind === 'edit') setEditingDate(null);
      else setDismissedDate(nightDate);
    },
  };
}

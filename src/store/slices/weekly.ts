import type { StateCreator } from 'zustand';

import { INTENTIONS, UNKNOWN_INTENTION } from '../../content/intentions';
import type { ProposalAction } from '../../domain/adaptation';
import { now } from '../../domain/clock';
import { answerFinding, findingStep } from '../../domain/reflection';
import type { AppState, Week } from '../../domain/types';
import { advanceWeeks, decideProposal, refreshClosedWeek } from '../../domain/weekClose';
import type { AppStore } from '../useAppStore';

export interface WeeklySlice extends Pick<AppState, 'goal' | 'weeks'> {
  /** Perpanjang, tutup, atau mulai minggu baru sesuai waktu sekarang. */
  advanceWeek: () => void;
  refreshWeekSummary: () => void;
  answerWeekFinding: (matches: boolean) => void;
  chooseIntention: (id: string) => void;
  /** Simpan keputusan atas usulan lalu mulai minggu baru. */
  decideWeek: (action: ProposalAction, diagnosticAnswerId?: string) => boolean;
}

export const createWeeklySlice: StateCreator<AppStore, [], [], WeeklySlice> = (set, get) => {
  const reschedule = () => { void get().rescheduleNotifications().catch(() => {}); };

  /** Hanya minggu yang sudah ditutup yang bisa direfleksikan. */
  function updateReadyWeek(update: (week: Week) => Week) {
    const { weeks } = get();
    const week = weeks.at(-1);
    if (week?.state !== 'ready') return;
    const next = update(week);
    if (next !== week) set({ weeks: [...weeks.slice(0, -1), next] });
  }

  return {
    goal: null,
    weeks: [],
    advanceWeek: () => {
      const patch = advanceWeeks(get(), now());
      if (!patch) return;
      set(patch);
      reschedule();
    },
    refreshWeekSummary: () => {
      const weeks = refreshClosedWeek(get());
      if (weeks) set({ weeks });
    },
    answerWeekFinding: (matches) => updateReadyWeek((week) => answerFinding(week, matches)),
    chooseIntention: (id) => updateReadyWeek((week) => {
      const { resolved } = findingStep(week.finding);
      const triggerId = week.finding?.confirmedTriggerId ?? null;
      const group = Object.entries(INTENTIONS).find(([key]) => key === (triggerId ?? 'general'))?.[1];
      const known = id === UNKNOWN_INTENTION.id || group?.options.some((option) => option.id === id);
      return resolved && known ? { ...week, intention: { id, triggerId } } : week;
    }),
    decideWeek: (action, diagnosticAnswerId) => {
      const patch = decideProposal(get(), action, now(), diagnosticAnswerId);
      if (!patch) return false;
      set(patch);
      reschedule();
      return true;
    },
  };
};

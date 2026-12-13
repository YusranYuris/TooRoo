import type { StateCreator } from 'zustand';

import { RULES } from '../../config/rules';
import { now } from '../../domain/clock';
import { correctNightTime, editableNight } from '../../domain/log';
import { confirmNight, isMorningLogTime, lastNightDate, needsTrigger, promoteProvisional, resolveNight } from '../../domain/nights';
import { formatLocalDate, fromNight, toNight } from '../../domain/time';
import type { TriggerId } from '../../content/triggers';
import type { AppState, Deferral, Night, NightDate, NightMin } from '../../domain/types';
import { rescheduleAll } from '../../notifications/scheduler';
import type { AppStore } from '../useAppStore';

export interface NightsSlice extends Pick<AppState, 'nights'> {
  recordAppBackground: () => void;
  ensureTonight: () => void;
  recordReady: (nightDate: NightDate, source: Deferral['source']) => boolean;
  recordDeferral: (nightDate: NightDate, minutes: Deferral['minutes'], source: Deferral['source']) => boolean;
  skipNight: (nightDate: NightDate) => boolean;
  unskipNight: (nightDate: NightDate) => boolean;
  rescheduleNotifications: () => Promise<void>;
  /** Transisi berbasis waktu tanpa menjadwal ulang notifikasi. */
  applyTimeTransitions: () => void;
  /** Satu pintu transisi waktu (docs/06 "Aliran data"). */
  tick: () => Promise<void>;
  promoteNights: () => void;
  confirmLastNight: (nightDate: NightDate, actualMin?: NightMin) => boolean;
  skipLastNight: (nightDate: NightDate) => boolean;
  saveTrigger: (nightDate: NightDate, triggerId: TriggerId, note: string) => boolean;
  skipTrigger: (nightDate: NightDate) => boolean;
  editNightTime: (nightDate: NightDate, actualMin: NightMin) => boolean;
  editNightTrigger: (nightDate: NightDate, triggerId: TriggerId, note: string) => boolean;
}

export const createNightsSlice: StateCreator<AppStore, [], [], NightsSlice> = (set, get) => {
  function currentPendingNight(at: Date, requestedDate?: NightDate): Night | null {
    const date = toNight(at)?.nightDate;
    if (!date || (requestedDate && requestedDate !== date)) return null;
    const night = resolveNight(get(), date);
    return night?.status === 'pending' ? night : null;
  }

  const saveNight = (night: Night) => {
    set(({ nights }) => ({ nights: { ...nights, [night.nightDate]: night } }));
  };

  const rescheduleNotifications = () => rescheduleAll(get, (update) => set(update));

  /** Malam yang boleh dijawab lewat kartu log pagi. */
  function morningNight(nightDate: NightDate): Night | null {
    const at = now();
    if (!isMorningLogTime(at) || nightDate !== lastNightDate(at)) return null;
    const night = resolveNight(get(), nightDate);
    return night?.status === 'pending' ? night : null;
  }

  const answerMorning = (night: Night) => {
    saveNight(night);
    get().advanceWeek();
    void rescheduleNotifications().catch(() => {});
    return true;
  };

  return {
    nights: {},
    rescheduleNotifications,
    applyTimeTransitions: () => {
      get().promoteNights();
      get().advanceWeek();
      get().ensureTonight();
    },
    tick: () => {
      get().applyTimeTransitions();
      return rescheduleNotifications();
    },
    ensureTonight: () => {
      const at = now();
      if (at.getHours() < RULES.NIGHT_END_HOUR) return;
      const date = formatLocalDate(at);
      const state = get();
      if (state.nights[date]) return;
      const night = resolveNight(state, date);
      if (night) saveNight(night);
    },
    promoteNights: () => {
      const nights = promoteProvisional(get().nights, now());
      if (nights !== get().nights) set({ nights });
    },
    confirmLastNight: (nightDate, actualMin) => {
      const night = morningNight(nightDate);
      return night ? answerMorning(confirmNight(night, actualMin)) : false;
    },
    skipLastNight: (nightDate) => {
      const night = morningNight(nightDate);
      return night ? answerMorning({ ...night, status: 'skipped' }) : false;
    },
    saveTrigger: (nightDate, triggerId, note) => {
      const night = get().nights[nightDate];
      if (!night || !needsTrigger(night)) return false;
      saveNight({ ...night, triggerId, triggerNote: note.trim() || null });
      get().refreshWeekSummary();
      return true;
    },
    skipTrigger: (nightDate) => {
      const night = get().nights[nightDate];
      if (!night || !needsTrigger(night)) return false;
      saveNight({ ...night, triggerSkipped: true });
      get().refreshWeekSummary();
      return true;
    },
    editNightTime: (nightDate, actualMin) => {
      const night = editableNight(get(), nightDate, now());
      if (!night) return false;
      saveNight(correctNightTime(night, actualMin));
      return true;
    },
    editNightTrigger: (nightDate, triggerId, note) => {
      const night = editableNight(get(), nightDate, now());
      if (!night || night.status !== 'confirmed' || night.hit !== false) return false;
      saveNight({ ...night, triggerId, triggerNote: note.trim() || null, triggerSkipped: false });
      return true;
    },
    recordAppBackground: () => {
      const at = now();
      // Membuka TooRoo di pagi hari bukan petunjuk jam tidur.
      if (isMorningLogTime(at)) return;
      const night = currentPendingNight(at);
      if (night) saveNight({ ...night, lastAppBackgroundAt: at.toISOString() });
    },
    recordReady: (nightDate, source) => {
      const at = now();
      const night = currentPendingNight(at, nightDate);
      if (!night || night.readyAt) return false;
      const reminderResponse = source === 'reminder' ? 'ready'
        : source === 'nudge' ? night.reminderResponse ?? 'none' : night.reminderResponse;
      saveNight({ ...night, readyAt: at.toISOString(), reminderResponse });
      void rescheduleNotifications().catch(() => {});
      return true;
    },
    recordDeferral: (nightDate, minutes, source) => {
      const at = now();
      const night = currentPendingNight(at, nightDate);
      if (!night || night.readyAt) return false;
      const reminderResponse = source === 'nudge' ? night.reminderResponse ?? 'none' : 'snoozed';
      saveNight({
        ...night,
        reminderResponse,
        deferrals: [...night.deferrals, { at: at.toISOString(), minutes, source }],
      });
      void rescheduleNotifications().catch(() => {});
      return true;
    },
    skipNight: (nightDate) => {
      const night = currentPendingNight(now(), nightDate);
      if (!night || night.readyAt) return false;
      saveNight({ ...night, status: 'skipped' });
      void rescheduleNotifications().catch(() => {});
      return true;
    },
    unskipNight: (nightDate) => {
      const night = get().nights[nightDate];
      const reminderAt = night && fromNight(nightDate, night.targetMin - RULES.WIND_DOWN_LEAD_MIN);
      if (!night || night.status !== 'skipped' || !reminderAt || now() >= reminderAt) return false;
      saveNight({ ...night, status: 'pending' });
      void rescheduleNotifications().catch(() => {});
      return true;
    },
  };
};

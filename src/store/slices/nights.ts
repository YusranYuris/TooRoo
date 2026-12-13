import type { StateCreator } from 'zustand';

import { RULES } from '../../config/rules';
import { now } from '../../domain/clock';
import { resolveNight } from '../../domain/nights';
import { formatLocalDate, fromNight, toNight } from '../../domain/time';
import type { AppState, Deferral, Night, NightDate } from '../../domain/types';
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

  return {
    nights: {},
    rescheduleNotifications,
    ensureTonight: () => {
      const at = now();
      if (at.getHours() < RULES.NIGHT_END_HOUR) return;
      const date = formatLocalDate(at);
      const state = get();
      if (state.nights[date]) return;
      const night = resolveNight(state, date);
      if (night) saveNight(night);
    },
    recordAppBackground: () => {
      const at = now();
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

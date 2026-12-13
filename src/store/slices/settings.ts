import type { StateCreator } from 'zustand';

import type { AppState } from '../../domain/types';
import { cancelAllNotifications } from '../../notifications/scheduler';
import type { AppStore } from '../useAppStore';
import { createOnboardingDraft } from './onboarding';

export interface SettingsSlice extends Pick<AppState, 'settings'> {
  setNotificationsEnabled: (enabled: boolean) => void;
  setNudgeEnabled: (enabled: boolean) => void;
  /** Kembali ke keadaan baru dipasang; layout lalu mengarahkan ke onboarding. */
  deleteAllData: () => Promise<void>;
}

const DEFAULT_SETTINGS: AppState['settings'] = { notificationsEnabled: false, nudgeEnabled: true };

export const createSettingsSlice: StateCreator<AppStore, [], [], SettingsSlice> = (set) => ({
  settings: DEFAULT_SETTINGS,
  setNotificationsEnabled: (notificationsEnabled) => {
    set(({ settings }) => ({ settings: { ...settings, notificationsEnabled } }));
  },
  setNudgeEnabled: (nudgeEnabled) => {
    set(({ settings }) => ({ settings: { ...settings, nudgeEnabled } }));
  },
  deleteAllData: () => {
    set({
      profile: null,
      goal: null,
      nights: {},
      weeks: [],
      settings: DEFAULT_SETTINGS,
      demo: { clockOffsetMs: 0 },
      onboarding: createOnboardingDraft(),
    });
    return cancelAllNotifications();
  },
});

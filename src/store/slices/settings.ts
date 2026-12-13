import type { StateCreator } from 'zustand';

import type { AppState } from '../../domain/types';
import type { AppStore } from '../useAppStore';

export interface SettingsSlice extends Pick<AppState, 'settings'> {
  setNotificationsEnabled: (enabled: boolean) => void;
}

export const createSettingsSlice: StateCreator<AppStore, [], [], SettingsSlice> = (set) => ({
  settings: { notificationsEnabled: false, nudgeEnabled: true },
  setNotificationsEnabled: (notificationsEnabled) => {
    set(({ settings }) => ({ settings: { ...settings, notificationsEnabled } }));
  },
});

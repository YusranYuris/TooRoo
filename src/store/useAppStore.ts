import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

import { setClockOffset } from '../domain/clock';
import type { AppState } from '../domain/types';
import { createDemoSlice, type DemoSlice } from './slices/demo';
import { createNightsSlice, type NightsSlice } from './slices/nights';
import { createOnboardingSlice, type OnboardingSlice } from './slices/onboarding';
import { createSettingsSlice, type SettingsSlice } from './slices/settings';
import { createWeeklySlice, type WeeklySlice } from './slices/weekly';

const storage: StateStorage = {
  async getItem(key) {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  async setItem(key, value) {
    try {
      await AsyncStorage.setItem(key, value);
    } catch {
      // Keep the current session usable if local storage is unavailable.
    }
  },
  async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Local storage may be unavailable.
    }
  },
};

export type AppStore = AppState & OnboardingSlice & NightsSlice & WeeklySlice & SettingsSlice & DemoSlice;

export const useAppStore = create<AppStore>()(
  persist(
    (set, get, store) => ({
      ...createOnboardingSlice(set, get, store),
      ...createNightsSlice(set, get, store),
      ...createWeeklySlice(set, get, store),
      ...createSettingsSlice(set, get, store),
      ...createDemoSlice(set, get, store),
    }),
    {
      name: 'tooroo-store-v1',
      version: 1,
      skipHydration: true,
      partialize: ({ profile, settings, goal, nights, weeks, demo, onboarding }) => ({
        profile, settings, goal, nights, weeks, demo, onboarding,
      }),
      storage: createJSONStorage(() => storage),
    },
  ),
);

useAppStore.subscribe((state, previous) => {
  if (state.demo.clockOffsetMs !== previous.demo.clockOffsetMs) {
    setClockOffset(state.demo.clockOffsetMs);
  }
});

export const appStoreReady = Promise.resolve(useAppStore.persist.rehydrate());

import { useEffect } from 'react';
import { AppState } from 'react-native';

import { HOME_RULES } from '../config/rules';
import { useAppStore } from '../store/useAppStore';

export function useNightLifecycle(enabled: boolean) {
  const target = useAppStore((state) => state.goal?.currentTargetMin);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const nudgeEnabled = useAppStore((state) => state.settings.nudgeEnabled);

  useEffect(() => {
    if (!enabled) return;

    try {
      const subscription = AppState.addEventListener('change', (status) => {
        const state = useAppStore.getState();
        if (status === 'background') state.recordAppBackground();
        if (status === 'active') {
          state.promoteNights();
          state.advanceWeek();
          state.ensureTonight();
          void state.rescheduleNotifications().catch(() => {});
        }
      });
      return () => {
        try {
          subscription.remove();
        } catch {
          // The native subscription may already have been released.
        }
      };
    } catch {
      // Night estimates can still use the target and the ready response.
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || (AppState.currentState && AppState.currentState !== 'active')) return;
    const state = useAppStore.getState();
    state.promoteNights();
    state.advanceWeek();
    state.ensureTonight();
    void state.rescheduleNotifications().catch(() => {});
  }, [enabled, target, notificationsEnabled, nudgeEnabled]);

  // Batas minggu juga bisa terlewati selagi app terbuka (mis. pukul 12.00 atau jam demo).
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      const state = useAppStore.getState();
      state.promoteNights();
      state.advanceWeek();
    }, HOME_RULES.REFRESH_MS);
    return () => clearInterval(interval);
  }, [enabled]);
}

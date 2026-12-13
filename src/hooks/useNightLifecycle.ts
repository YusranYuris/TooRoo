import { useEffect } from 'react';
import { AppState } from 'react-native';

import { SUPPORTS_LOCAL_NOTIFICATIONS } from '../notifications/setup';
import { useAppStore } from '../store/useAppStore';

export function useNightLifecycle(enabled: boolean) {
  const target = useAppStore((state) => state.goal?.currentTargetMin);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const nudgeEnabled = useAppStore((state) => state.settings.nudgeEnabled);

  useEffect(() => {
    if (!enabled || !SUPPORTS_LOCAL_NOTIFICATIONS) return;

    try {
      const subscription = AppState.addEventListener('change', (status) => {
        const state = useAppStore.getState();
        if (status === 'background') state.recordAppBackground();
        if (status === 'active') {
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
    state.ensureTonight();
    void state.rescheduleNotifications().catch(() => {});
  }, [enabled, target, notificationsEnabled, nudgeEnabled]);
}

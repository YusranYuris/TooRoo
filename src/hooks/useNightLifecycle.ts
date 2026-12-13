import { useEffect } from 'react';
import { AppState } from 'react-native';

import { HOME_RULES } from '../config/rules';
import { useAppStore } from '../store/useAppStore';

function tick() {
  void useAppStore.getState().tick().catch(() => {});
}

export function useNightLifecycle(enabled: boolean) {
  const target = useAppStore((state) => state.goal?.currentTargetMin);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const nudgeEnabled = useAppStore((state) => state.settings.nudgeEnabled);

  useEffect(() => {
    if (!enabled) return;

    try {
      const subscription = AppState.addEventListener('change', (status) => {
        if (status === 'background') useAppStore.getState().recordAppBackground();
        if (status === 'active') tick();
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

  // App start, serta saat target atau pengaturan notifikasi berubah.
  useEffect(() => {
    if (!enabled || (AppState.currentState && AppState.currentState !== 'active')) return;
    tick();
  }, [enabled, target, notificationsEnabled, nudgeEnabled]);

  // Batas waktu juga bisa terlewati selagi app terbuka. Jadwal notifikasi tidak disentuh di sini
  // supaya notifikasi demo 10 detik tidak terhapus.
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => useAppStore.getState().applyTimeTransitions(), HOME_RULES.REFRESH_MS);
    return () => clearInterval(interval);
  }, [enabled]);
}

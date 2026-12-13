import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState, Linking } from 'react-native';

import { COPY } from '../content/copy';
import { formatNightMin } from '../domain/time';
import { hasNotificationPermission, requestNotificationPermission } from '../notifications/setup';
import { useAppStore } from '../store/useAppStore';

export function useProfile() {
  const profile = useAppStore((state) => state.profile);
  const target = useAppStore((state) => state.goal?.currentTargetMin);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const nudgeEnabled = useAppStore((state) => state.settings.nudgeEnabled);
  const setNotificationsEnabled = useAppStore((state) => state.setNotificationsEnabled);
  const setNudgeEnabled = useAppStore((state) => state.setNudgeEnabled);
  const [granted, setGranted] = useState<boolean | null>(null);
  const [denied, setDenied] = useState(false);

  // Izin bisa berubah di pengaturan HP selagi app di latar belakang.
  useFocusEffect(useCallback(() => {
    const check = () => {
      void hasNotificationPermission().then((result) => {
        setGranted(result);
        if (result) setDenied(false);
      });
    };
    check();
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') check();
    });
    return () => subscription?.remove();
  }, []));

  async function toggleNotifications(enabled: boolean) {
    if (!enabled) {
      setDenied(false);
      setNotificationsEnabled(false);
      return;
    }
    const allowed = await requestNotificationPermission() === 'granted';
    setGranted(allowed);
    setDenied(!allowed);
    if (allowed) setNotificationsEnabled(true);
  }

  if (!profile || target === undefined) return null;

  return {
    summary: COPY['prof.header.summary']
      .replace('{current}', formatNightMin(target))
      .replace('{final}', formatNightMin(profile.finalTargetMin))
      .replace('{baseline}', formatNightMin(profile.baselineBedtimeMin)),
    notifications: notificationsEnabled && granted !== false,
    permissionOff: granted === false && (notificationsEnabled || denied),
    nudge: nudgeEnabled,
    toggleNotifications: (enabled: boolean) => { void toggleNotifications(enabled).catch(() => {}); },
    toggleNudge: setNudgeEnabled,
    openSettings: () => { void Linking.openSettings().catch(() => {}); },
  };
}

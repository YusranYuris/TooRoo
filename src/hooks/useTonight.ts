import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Linking } from 'react-native';

import { RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { DAY_NAMES, MONTH_NAMES } from '../content/dates';
import { homeCards, homeView } from '../domain/home';
import { formatNightMin } from '../domain/time';
import { requestNotificationPermission } from '../notifications/setup';
import { useAppStore } from '../store/useAppStore';
import { useMorningLog } from './useMorningLog';
import { useNow } from './useNow';

function paceLabel(minutes: number): string {
  const sign = minutes < 0 ? '−' : minutes > 0 ? '+' : '';
  return `${sign}${Math.abs(minutes)}m`;
}

export function useTonight() {
  const at = useNow();
  const profile = useAppStore((state) => state.profile);
  const goal = useAppStore((state) => state.goal);
  const weeks = useAppStore((state) => state.weeks);
  const nights = useAppStore((state) => state.nights);
  const notificationsEnabled = useAppStore((state) => state.settings.notificationsEnabled);
  const recordReady = useAppStore((state) => state.recordReady);
  const skipNight = useAppStore((state) => state.skipNight);
  const unskipNight = useAppStore((state) => state.unskipNight);
  const setNotificationsEnabled = useAppStore((state) => state.setNotificationsEnabled);
  const rescheduleNotifications = useAppStore((state) => state.rescheduleNotifications);
  const [permissionBlocked, setPermissionBlocked] = useState(false);
  const weekReady = useAppStore((state) => state.weeks.at(-1)?.state === 'ready');
  const morningLog = useMorningLog(at);

  const view = useMemo(() => homeView({ profile, goal, weeks, nights }, at), [profile, goal, weeks, nights, at]);
  if (!view || !profile) return null;
  const { nightDate, targetMin } = view;

  async function enableNotifications() {
    try {
      if (await requestNotificationPermission() !== 'granted') {
        setPermissionBlocked(true);
        await Linking.openSettings();
        return;
      }
      setPermissionBlocked(false);
      setNotificationsEnabled(true);
      await rescheduleNotifications();
    } catch {
      setPermissionBlocked(true);
    }
  }

  return {
    ...view,
    cards: homeCards({ view, hasLog: morningLog.log !== null, weekReady, notificationsEnabled }),
    morningLog,
    openInsight: () => router.navigate('/(tabs)/insight'),
    dateLabel: `${DAY_NAMES[at.getDay()]}, ${at.getDate()} ${MONTH_NAMES[at.getMonth()]}`,
    target: formatNightMin(targetMin),
    subtitle: COPY['home.sub']
      .replace('{final}', formatNightMin(profile.finalTargetMin))
      .replace('{pace}', paceLabel(targetMin - profile.baselineBedtimeMin)),
    reminderTime: formatNightMin(targetMin - RULES.WIND_DOWN_LEAD_MIN),
    permissionBlocked,
    ready: () => { recordReady(nightDate, 'home'); },
    defer: () => router.setParams({ deferNight: nightDate, deferSource: 'home' }),
    skip: () => { skipNight(nightDate); },
    unskip: () => { unskipNight(nightDate); },
    enableNotifications: () => { void enableNotifications(); },
  };
}

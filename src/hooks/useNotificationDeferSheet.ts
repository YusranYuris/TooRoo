import { router, useLocalSearchParams } from 'expo-router';

import { now } from '../domain/clock';
import { canSendAnotherNudge, snoozeUntil } from '../domain/nudge';
import { formatMinOfDay, MINUTES_PER_HOUR } from '../domain/time';
import type { Deferral } from '../domain/types';
import { useAppStore } from '../store/useAppStore';

export function useNotificationDeferSheet() {
  const { deferNight, deferSource } = useLocalSearchParams<{ deferNight?: string; deferSource?: string }>();
  const night = useAppStore((state) => deferNight ? state.nights[deferNight] : undefined);
  const recordDeferral = useAppStore((state) => state.recordDeferral);
  const nudgeEnabled = useAppStore((state) => state.settings.notificationsEnabled && state.settings.nudgeEnabled);
  const source = deferSource === 'reminder' || deferSource === 'nudge' || deferSource === 'home' ? deferSource : null;
  const opened = Boolean(deferNight && source);
  const at = now();
  const canNudge = nudgeEnabled && (!night || canSendAnotherNudge(night, at));
  const close = () => router.setParams({ deferNight: '', deferSource: '' });

  function apply(minutes: Deferral['minutes']) {
    if (deferNight && source) recordDeferral(deferNight, minutes, source);
    close();
  }

  function displayUntil(minutes: Deferral['minutes']): string {
    const until = snoozeUntil(at, minutes);
    return formatMinOfDay(until.getHours() * MINUTES_PER_HOUR + until.getMinutes());
  }

  return { opened, canNudge, nudgeEnabled, apply, close, displayUntil };
}

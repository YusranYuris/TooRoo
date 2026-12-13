import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

import { now } from '../domain/clock';
import { resolveNight } from '../domain/nights';
import { toNight } from '../domain/time';
import { useAppStore } from '../store/useAppStore';
import { TEST_NOTIFICATION_KIND } from './scheduler';
import { SUPPORTS_LOCAL_NOTIFICATIONS } from './setup';

function responseKey(response: Notifications.NotificationResponse): string {
  return JSON.stringify([response.notification.request.identifier, response.actionIdentifier]);
}

export function listenForNotificationResponses(): (() => void) | undefined {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS) return;

  let active = true;
  const handled = new Set<string>();
  const handleResponse = (response: Notifications.NotificationResponse | null) => {
    if (!active || !response) return;
    const data = response.notification.request.content.data;
    const kind = data?.kind;
    if (kind !== 'reminder' && kind !== 'nudge' && kind !== 'morning' && kind !== TEST_NOTIFICATION_KIND) return;

    // Expo can provide the same response through the listener and cold-start lookup.
    const key = responseKey(response);
    if (handled.has(key)) return;

    try {
      openFromResponse(response.actionIdentifier, kind, data?.nightDate);
      handled.add(key);

      const last = Notifications.getLastNotificationResponse();
      if (last && responseKey(last) === key) Notifications.clearLastNotificationResponse();
    } catch {
      // An unavailable native response API must leave the rest of the app usable.
    }
  };

  try {
    const subscription = Notifications.addNotificationResponseReceivedListener(handleResponse);
    void Notifications.getLastNotificationResponseAsync().then(handleResponse).catch(() => {});

    return () => {
      active = false;
      try {
        subscription.remove();
      } catch {
        // The native emitter may already have stopped.
      }
    };
  } catch {
    return undefined;
  }
}

function openFromResponse(action: string, kind: string, nightDate: unknown) {
  const state = useAppStore.getState();
  const source = kind === 'reminder' || kind === 'nudge' ? kind : null;
  const date = typeof nightDate === 'string' && toNight(now())?.nightDate === nightDate ? nightDate : null;
  const night = date && source ? resolveNight(state, date) : null;
  const canAct = !!night && night.status === 'pending' && !night.readyAt;
  let refreshing = false;
  if (date && source && canAct && action === 'READY') refreshing = state.recordReady(date, source);

  router.navigate({
    pathname: '/(tabs)',
    params: {
      deferNight: date && source && canAct && action === 'LATER' ? date : '',
      deferSource: source ?? '',
    },
  });
  if (!refreshing) void state.rescheduleNotifications().catch(() => {});
}

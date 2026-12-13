import * as Notifications from 'expo-notifications';
import { Alert } from 'react-native';

import { NOTIFICATION_TEST_COPY } from '../content/notificationTest';
import { TEST_NOTIFICATION_KIND } from './scheduler';
import { SUPPORTS_LOCAL_NOTIFICATIONS } from './setup';

function responseKey(response: Notifications.NotificationResponse): string {
  return JSON.stringify([response.notification.request.identifier, response.actionIdentifier]);
}

export function listenForTestNotificationResponses(): (() => void) | undefined {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS) return;

  let active = true;
  const handled = new Set<string>();
  const handleResponse = (response: Notifications.NotificationResponse | null) => {
    if (!active || response?.notification.request.content.data?.kind !== TEST_NOTIFICATION_KIND) return;

    // Expo can provide the same response through the listener and cold-start lookup.
    const key = responseKey(response);
    if (handled.has(key)) return;

    try {
      Alert.alert(NOTIFICATION_TEST_COPY.responseTitle, response.actionIdentifier);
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

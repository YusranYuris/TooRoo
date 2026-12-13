import * as Notifications from 'expo-notifications';

import { DEMO_NOTIFICATION_DELAY_SECONDS } from '../config/rules';
import { NOTIFICATION_TEST_COPY } from '../content/notificationTest';
import { now } from '../domain/clock';
import {
  NIGHT_NOTIFICATION_CATEGORY,
  NOTIFICATION_CHANNEL_ID,
  requestNotificationPermission,
  SUPPORTS_LOCAL_NOTIFICATIONS,
} from './setup';

export { rescheduleAll } from './initialWeekSchedule';

const MILLISECONDS_PER_SECOND = 1000;
export const TEST_NOTIFICATION_KIND = 'tooroo-notification-test';

export type NotificationTestResult =
  | 'scheduled'
  | 'denied'
  | 'unavailable'
  | 'setupFailed'
  | 'permissionFailed'
  | 'failed';

export async function scheduleTestNotification(): Promise<NotificationTestResult> {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS) return 'unavailable';

  try {
    const permission = await requestNotificationPermission();
    if (permission !== 'granted') return permission;

    const date = new Date(now().getTime() + DEMO_NOTIFICATION_DELAY_SECONDS * MILLISECONDS_PER_SECOND);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: NOTIFICATION_TEST_COPY.title,
        body: NOTIFICATION_TEST_COPY.body,
        categoryIdentifier: NIGHT_NOTIFICATION_CATEGORY,
        data: { kind: TEST_NOTIFICATION_KIND },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date,
        channelId: NOTIFICATION_CHANNEL_ID,
      },
    });
    return 'scheduled';
  } catch {
    return 'failed';
  }
}

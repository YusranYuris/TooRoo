import * as Notifications from 'expo-notifications';

import { DEMO_NOTIFICATION_DELAY_SECONDS, NOTIFICATION_LOOKAHEAD_NIGHTS } from '../config/rules';
import { NOTIFICATION_TEST_COPY } from '../content/notificationTest';
import { now } from '../domain/clock';
import { resolveNight } from '../domain/nights';
import { formatLocalDate, shiftNightDate, toNight } from '../domain/time';
import type { AppState, Night, NightDate, ScheduledNotif } from '../domain/types';
import { getScheduleStart, planNightNotifications, stripFutureSchedules, type PlannedNotification } from './nightPlan';
import {
  allowsNotifications,
  LAST_NIGHT_NOTIFICATION_CATEGORY,
  NIGHT_NOTIFICATION_CATEGORY,
  NOTIFICATION_CHANNEL_ID,
  requestNotificationPermission,
  setupNotifications,
  SUPPORTS_LOCAL_NOTIFICATIONS,
} from './setup';

type ReadState = () => AppState;
type WriteNights = (update: (state: AppState) => Pick<AppState, 'nights'>) => void;

let scheduling = Promise.resolve();

export function rescheduleAll(read: ReadState, write: WriteNights): Promise<void> {
  // Startup, foreground, and notification actions may request a refresh at the same time.
  scheduling = scheduling.then(() => refreshSchedules(read, write)).catch(() => {});
  return scheduling;
}

async function refreshSchedules(read: ReadState, write: WriteNights): Promise<void> {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS || !read().profile) return;

  try {
    const at = now();
    await Notifications.cancelAllScheduledNotificationsAsync();
    const state = read();
    const { profile, settings, nights: original } = state;
    if (!profile) return;

    const nights: Record<NightDate, Night> = {};
    for (const [nightDate, night] of Object.entries(original)) {
      nights[nightDate] = stripFutureSchedules(night, at);
    }
    if (settings.notificationsEnabled && await setupNotifications()
      && await canScheduleNotifications()) {
      const scheduleNow = now();
      const today = toNight(scheduleNow)?.nightDate ?? formatLocalDate(scheduleNow);
      const start = getScheduleStart(state, today);
      for (let offset = 0; offset < NOTIFICATION_LOOKAHEAD_NIGHTS; offset += 1) {
        const nightDate = shiftNightDate(start, offset);
        const night = nights[nightDate] ?? resolveNight(state, nightDate);
        if (!night) continue;
        const plans = planNightNotifications(
          night, original[nightDate], nights, profile.wakeMinOfDay, settings.nudgeEnabled, scheduleNow, Math.random,
        );
        const scheduled = [...night.scheduled];
        const nudgeMessageIds = new Set(night.nudgeMessageIds);
        for (const plan of plans) {
          if (plan.date.getTime() <= now().getTime()) continue;
          const entry = await scheduleNightNotification(nightDate, plan);
          if (!entry) continue;
          scheduled.push(entry);
          if (entry.messageId) nudgeMessageIds.add(entry.messageId);
        }
        nights[nightDate] = { ...night, scheduled, nudgeMessageIds: [...nudgeMessageIds] };
      }
    }

    write((current) => {
      if (current.profile !== profile) return { nights: current.nights };
      const merged = { ...current.nights };
      for (const [nightDate, night] of Object.entries(nights)) {
        const latest = merged[nightDate] ?? night;
        merged[nightDate] = {
          ...latest,
          scheduled: night.scheduled,
          nudgeMessageIds: night.nudgeMessageIds,
          reminderResponse: latest.reminderResponse ?? night.reminderResponse,
        };
      }
      return { nights: merged };
    });
  } catch {
    // If cancellation fails, keep the existing schedule ledger and avoid adding duplicates.
  }
}

async function canScheduleNotifications(): Promise<boolean> {
  try {
    return allowsNotifications(await Notifications.getPermissionsAsync());
  } catch {
    return false;
  }
}

async function scheduleNightNotification(nightDate: NightDate, plan: PlannedNotification): Promise<ScheduledNotif | null> {
  const { kind, date, title, body, messageId, lastNudge } = plan;
  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title, body,
        categoryIdentifier: kind === 'morning' ? undefined : lastNudge ? LAST_NIGHT_NOTIFICATION_CATEGORY : NIGHT_NOTIFICATION_CATEGORY,
        data: { kind, nightDate, ...(messageId ? { messageId } : {}) },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: NOTIFICATION_CHANNEL_ID },
    });
    return { id, kind, fireAt: date.toISOString(), ...(messageId ? { messageId } : {}) };
  } catch {
    return null;
  }
}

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

import * as Notifications from 'expo-notifications';

import { DEMO_NOTIFICATION_DELAY_SECONDS, NOTIFICATION_LOOKAHEAD_NIGHTS, RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { NUDGES } from '../content/nudges';
import type { DemoNotificationKind } from '../demo/nightDemo';
import { now, toDeviceDate } from '../domain/clock';
import { resolveNight } from '../domain/nights';
import { nudgesFired, pickNudgeMessage } from '../domain/nudge';
import { formatLocalDate, formatNightMin, fromNight, shiftNightDate, toNight } from '../domain/time';
import type { AppState, Night, NightDate, ScheduledNotif } from '../domain/types';
import { getScheduleStart, planNightNotifications, stripFutureSchedules, type PlannedNotification } from './nightPlan';
import {
  allowsNotifications,
  LAST_NIGHT_NOTIFICATION_CATEGORY,
  NIGHT_NOTIFICATION_CATEGORY,
  NOTIFICATION_CHANNEL_ID,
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

/** Untuk "Hapus Semua Data": diantrekan setelah penjadwalan yang sedang berjalan. */
export function cancelAllNotifications(): Promise<void> {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS) return Promise.resolve();
  scheduling = scheduling.then(() => Notifications.cancelAllScheduledNotificationsAsync()).catch(() => {});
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
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE, date: toDeviceDate(date), channelId: NOTIFICATION_CHANNEL_ID,
      },
    });
    return { id, kind, fireAt: date.toISOString(), ...(messageId ? { messageId } : {}) };
  } catch {
    return null;
  }
}

const MILLISECONDS_PER_SECOND = 1000;

/** Dipanggil setelah jam demo dan record malam disiapkan. */
export function scheduleDemoNotification(
  read: ReadState, write: WriteNights, nightDate: NightDate, kind: DemoNotificationKind,
): Promise<boolean> {
  // Satu antrean dengan rescheduleAll, supaya jadwal demo tidak terhapus oleh refresh yang berjalan.
  const result = scheduling.then(async () => {
    await refreshSchedules(read, write);
    return addDemoNotification(read, write, nightDate, kind);
  }).catch(() => false);
  scheduling = result.then(() => {});
  return result;
}

async function addDemoNotification(
  read: ReadState, write: WriteNights, nightDate: NightDate, kind: DemoNotificationKind,
): Promise<boolean> {
  const { nights } = read();
  const night = nights[nightDate];
  if (!night || !await setupNotifications()) return false;

  const at = now();
  const date = new Date(at.getTime() + DEMO_NOTIFICATION_DELAY_SECONDS * MILLISECONDS_PER_SECOND);
  let plan: PlannedNotification;
  if (kind === 'morning') {
    plan = { kind, date, title: COPY['notif.morning.title'], body: COPY['notif.morning.body'] };
  } else if (kind === 'reminder') {
    plan = {
      kind, date,
      title: COPY['notif.reminder.title'].replace('{target}', formatNightMin(night.targetMin)),
      body: COPY['notif.reminder.body'],
    };
  } else {
    const message = pickNudgeMessage(nights, nightDate, NUDGES, Math.random)
      ?? NUDGES[Math.floor(Math.random() * NUDGES.length)];
    const beforeTarget = date < fromNight(nightDate, night.targetMin);
    plan = {
      kind, date,
      title: COPY[beforeTarget ? 'notif.nudge.titleBefore' : 'notif.nudge.titleAfter'],
      body: message.text,
      messageId: message.id,
      lastNudge: nudgesFired(night, at) + 1 >= RULES.MAX_NUDGES_PER_NIGHT,
    };
  }

  const entry = await scheduleNightNotification(nightDate, plan);
  if (!entry) return false;
  write((state) => {
    const latest = state.nights[nightDate] ?? night;
    return {
      nights: {
        ...state.nights,
        [nightDate]: {
          ...latest,
          scheduled: [...latest.scheduled, entry],
          nudgeMessageIds: entry.messageId ? [...latest.nudgeMessageIds, entry.messageId] : latest.nudgeMessageIds,
        },
      },
    };
  });
  return true;
}

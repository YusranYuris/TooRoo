import * as Notifications from 'expo-notifications';

import { NOTIFICATION_LOOKAHEAD_NIGHTS, RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { NUDGES } from '../content/nudges';
import { now } from '../domain/clock';
import { createPendingNight } from '../domain/nights';
import { formatNightMin, fromNight, MIDNIGHT_NIGHT_MIN } from '../domain/time';
import type { AppState, Night, NightDate, ScheduledNotif } from '../domain/types';
import {
  allowsNotifications, NIGHT_NOTIFICATION_CATEGORY, NOTIFICATION_CHANNEL_ID,
  setupNotifications, SUPPORTS_LOCAL_NOTIFICATIONS,
} from './setup';

interface PlannedNotification {
  kind: ScheduledNotif['kind'];
  date: Date;
  title: string;
  body: string;
  messageId?: string;
}

const NIGHT_KINDS = new Set(['reminder', 'morning', 'nudge']);

// Onboarding starts the first lookahead; later lifecycle triggers reuse the scheduler entry point.
export async function rescheduleAll(state: AppState): Promise<Record<NightDate, Night>> {
  const nights = { ...state.nights };
  const { profile, settings, weeks } = state;
  const week = weeks[0];
  if (!SUPPORTS_LOCAL_NOTIFICATIONS || !profile || !week || !settings.notificationsEnabled) return nights;

  try {
    if (!await setupNotifications() || !allowsNotifications(await Notifications.getPermissionsAsync())) return nights;

    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    for (const notification of scheduled) {
      const kind = notification.content.data?.kind;
      if (typeof kind === 'string' && NIGHT_KINDS.has(kind)) {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    }

    const unusedNudges = [...NUDGES];
    for (const nightDate of week.nightDates.slice(0, NOTIFICATION_LOOKAHEAD_NIGHTS)) {
      const night = nights[nightDate] ?? createPendingNight(nightDate, week.targetMin);
      const target = formatNightMin(night.targetMin);
      // The initial lookahead spans three nights, so drawing without replacement avoids repeats.
      const [nudge] = unusedNudges.splice(Math.floor(Math.random() * unusedNudges.length), 1);
      const plans: PlannedNotification[] = [
        {
          kind: 'reminder', date: fromNight(nightDate, night.targetMin - RULES.WIND_DOWN_LEAD_MIN),
          title: COPY['notif.reminder.title'].replace('{target}', target), body: COPY['notif.reminder.body'],
        },
        {
          kind: 'morning', date: fromNight(nightDate, MIDNIGHT_NIGHT_MIN + profile.wakeMinOfDay + RULES.MORNING_LOG_OFFSET_MIN),
          title: COPY['notif.morning.title'], body: COPY['notif.morning.body'],
        },
      ];
      if (settings.nudgeEnabled && nudge) {
        plans.push({
          kind: 'nudge', date: fromNight(nightDate, night.targetMin),
          title: COPY['notif.nudge.titleAfter'], body: nudge.text, messageId: nudge.id,
        });
      }

      const scheduledForNight: ScheduledNotif[] = [];
      for (const plan of plans) {
        if (plan.date.getTime() <= now().getTime()) continue;
        const entry = await schedule(nightDate, plan);
        if (entry) scheduledForNight.push(entry);
      }
      nights[nightDate] = {
        ...night,
        scheduled: scheduledForNight,
        nudgeMessageIds: scheduledForNight.flatMap(({ messageId }) => messageId ? [messageId] : []),
      };
    }
  } catch {
    // The saved goal and week remain available without notifications.
  }
  return nights;
}

async function schedule(nightDate: NightDate, plan: PlannedNotification): Promise<ScheduledNotif | null> {
  const { kind, date, title, body, messageId } = plan;
  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title, body,
        categoryIdentifier: kind === 'morning' ? undefined : NIGHT_NOTIFICATION_CATEGORY,
        data: { kind, nightDate, ...(messageId ? { messageId } : {}) },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: NOTIFICATION_CHANNEL_ID },
    });
    return { id, kind, fireAt: date.toISOString(), ...(messageId ? { messageId } : {}) };
  } catch {
    return null;
  }
}

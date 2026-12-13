import { MORNING_RULES, RULES } from '../config/rules';
import { COPY } from '../content/copy';
import { NUDGES } from '../content/nudges';
import { canSendAnotherNudge, nudgesFired, pickNudgeMessage, snoozeUntil } from '../domain/nudge';
import { formatNightMin, fromNight, MIDNIGHT_NIGHT_MIN, MINUTES_PER_HOUR, toNight } from '../domain/time';
import type { AppState, Night, NightDate, ScheduledNotif } from '../domain/types';

export interface PlannedNotification {
  kind: ScheduledNotif['kind'];
  date: Date;
  title: string;
  body: string;
  messageId?: string;
  lastNudge?: boolean;
}

export function stripFutureSchedules(night: Night, at: Date): Night {
  const scheduled = night.scheduled.filter(({ fireAt }) => Date.parse(fireAt) <= at.getTime());
  if (scheduled.length === night.scheduled.length && night.reminderResponse !== null) return night;
  const unusedIds = new Set(night.scheduled
    .filter(({ fireAt }) => Date.parse(fireAt) > at.getTime())
    .flatMap(({ messageId }) => messageId ? [messageId] : []));
  const deliveredIds = new Set(scheduled.flatMap(({ messageId }) => messageId ? [messageId] : []));

  return {
    ...night,
    scheduled,
    nudgeMessageIds: night.nudgeMessageIds.filter((id) => !unusedIds.has(id) || deliveredIds.has(id)),
    reminderResponse: night.reminderResponse ?? (scheduled.some(({ kind }) => kind === 'nudge') ? 'none' : null),
  };
}

export function planNightNotifications(
  night: Night,
  original: Night | undefined,
  nights: Readonly<AppState['nights']>,
  wakeMinOfDay: number,
  nudgeEnabled: boolean,
  at: Date,
  rng: () => number,
): PlannedNotification[] {
  if (night.status !== 'pending') return [];

  const { nightDate, targetMin } = night;
  const targetAt = fromNight(nightDate, targetMin);
  // Dijaga di dalam jendela kartu log pagi, supaya ketukan notifikasinya selalu menemukan kartu.
  const morningMin = Math.min(
    MORNING_RULES.NOTIFY_LATEST_MIN_OF_DAY,
    Math.max(MORNING_RULES.LOG_FROM_HOUR * MINUTES_PER_HOUR, wakeMinOfDay + RULES.MORNING_LOG_OFFSET_MIN),
  );
  const plans: PlannedNotification[] = [{
    kind: 'morning',
    date: fromNight(nightDate, MIDNIGHT_NIGHT_MIN + morningMin),
    title: COPY['notif.morning.title'],
    body: COPY['notif.morning.body'],
  }];

  const lastDeferral = night.deferrals.at(-1);
  if (!night.readyAt && !lastDeferral && night.reminderResponse === null) {
    plans.push({
      kind: 'reminder',
      date: fromNight(nightDate, targetMin - RULES.WIND_DOWN_LEAD_MIN),
      title: COPY['notif.reminder.title'].replace('{target}', formatNightMin(targetMin)),
      body: COPY['notif.reminder.body'],
    });
  }
  if (!nudgeEnabled || night.readyAt || !canSendAnotherNudge(night, at)) return plans;

  const fired = nudgesFired(night, at);
  if (!lastDeferral && (fired > 0 || night.reminderResponse === 'ready' || night.reminderResponse === 'snoozed')) {
    return plans;
  }

  const date = lastDeferral
    ? snoozeUntil(new Date(lastDeferral.at), lastDeferral.minutes)
    : targetAt;
  if (date.getTime() <= at.getTime() || toNight(date)?.nightDate !== nightDate) return plans;

  const slot = original?.scheduled.find((entry) => entry.kind === 'nudge' && entry.fireAt === date.toISOString());
  const previous = NUDGES.find(({ id }) => id === slot?.messageId);
  const message = (previous && pickNudgeMessage(nights, nightDate, [previous], rng))
    || pickNudgeMessage(nights, nightDate, NUDGES, rng);
  if (!message) return plans;

  plans.push({
    kind: 'nudge',
    date,
    title: COPY[date.getTime() < targetAt.getTime() ? 'notif.nudge.titleBefore' : 'notif.nudge.titleAfter'],
    body: message.text,
    messageId: message.id,
    lastNudge: fired + 1 >= RULES.MAX_NUDGES_PER_NIGHT,
  });
  return plans;
}

export function getScheduleStart(state: AppState, today: NightDate): NightDate {
  const firstNight = state.weeks[0]?.startNightDate;
  return firstNight && firstNight > today ? firstNight : today;
}

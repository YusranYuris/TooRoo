import { HOME_RULES, MORNING_RULES, RULES } from '../config/rules';
import { createPendingNight, isMorningLogTime, resolveNight } from '../domain/nights';
import { canSendAnotherNudge } from '../domain/nudge';
import { formatLocalDate, fromNight, MIDNIGHT_NIGHT_MIN, MINUTES_PER_HOUR, shiftNightDate, toNight } from '../domain/time';
import type { AppState, Night } from '../domain/types';

export type DemoNotificationKind = 'reminder' | 'nudge' | 'morning';

/**
 * Menyiapkan malam untuk tombol demo. Di luar jam kartu malam (mis. kelas siang hari),
 * jam aplikasi digeser ke waktu reminder/target supaya aksi notifikasi tetap diterima.
 */
export function prepareDemoNight(state: AppState, at: Date, kind: DemoNotificationKind) {
  if (kind === 'morning') return prepareDemoMorning(state, at);
  const current = toNight(at)?.nightDate;
  const nightDate = current && resolveNight(state, current) ? current : formatLocalDate(at);
  const existing = resolveNight(state, nightDate);
  if (!existing) return null;

  const { targetMin } = existing;
  const reusable = kind === 'nudge' && existing.status === 'pending' && !existing.readyAt
    && canSendAnotherNudge(existing, at);
  // Riwayat pesan dipertahankan supaya nudge demo tidak langsung berulang.
  const night: Night = reusable ? existing
    : { ...createPendingNight(nightDate, targetMin), nudgeMessageIds: existing.nudgeMessageIds };

  const reminderAt = fromNight(nightDate, targetMin - RULES.WIND_DOWN_LEAD_MIN);
  const cardEnd = fromNight(nightDate, targetMin + HOME_RULES.CARD_AFTER_TARGET_MIN);
  const insideWindow = at >= reminderAt && at <= cardEnd;
  const appNow = insideWindow ? at : kind === 'reminder' ? reminderAt : fromNight(nightDate, targetMin);
  return { night, appNow, shiftMs: appNow.getTime() - at.getTime() };
}

/**
 * Malam kemarin dibuat `pending` dengan dugaan = target + 30 menit. Di luar 04.00–12.00 jam
 * aplikasi digeser ke pagi; kalau baru onboarding hari ini, ke besok pagi.
 */
function prepareDemoMorning(state: AppState, at: Date) {
  if (!state.profile) return null;
  const today = formatLocalDate(at);
  const yesterday = shiftNightDate(today, -1);
  const nightDate = resolveNight(state, yesterday) ? yesterday : today;
  const existing = resolveNight(state, nightDate);
  if (!existing) return null;

  const { targetMin, nudgeMessageIds } = existing;
  const night: Night = {
    ...createPendingNight(nightDate, targetMin),
    nudgeMessageIds,
    lastAppBackgroundAt: fromNight(nightDate, targetMin + MORNING_RULES.DEMO_LATE_MIN).toISOString(),
  };
  const logMin = Math.min(
    MORNING_RULES.DEMO_LATEST_HOUR * MINUTES_PER_HOUR,
    Math.max(MORNING_RULES.LOG_FROM_HOUR * MINUTES_PER_HOUR, state.profile.wakeMinOfDay + RULES.MORNING_LOG_OFFSET_MIN),
  );
  const appNow = nightDate === yesterday && isMorningLogTime(at)
    ? at : fromNight(nightDate, MIDNIGHT_NIGHT_MIN + logMin);
  return { night, appNow, shiftMs: appNow.getTime() - at.getTime() };
}

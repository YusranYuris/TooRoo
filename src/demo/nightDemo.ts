import { HOME_RULES, RULES } from '../config/rules';
import { createPendingNight, resolveNight } from '../domain/nights';
import { canSendAnotherNudge } from '../domain/nudge';
import { formatLocalDate, fromNight, toNight } from '../domain/time';
import type { AppState, Night } from '../domain/types';

export type DemoNotificationKind = 'reminder' | 'nudge';

/**
 * Menyiapkan malam untuk tombol demo. Di luar jam kartu malam (mis. kelas siang hari),
 * jam aplikasi digeser ke waktu reminder/target supaya aksi notifikasi tetap diterima.
 */
export function prepareDemoNight(state: AppState, at: Date, kind: DemoNotificationKind) {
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

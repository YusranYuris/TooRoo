import { RULES } from '../config/rules';
import { shiftNightDate } from './time';
import type { Deferral, Night, NightDate } from './types';

const MILLISECONDS_PER_MINUTE = 60_000;

export function snoozeUntil(at: Date, minutes: Deferral['minutes']): Date {
  return new Date(at.getTime() + minutes * MILLISECONDS_PER_MINUTE);
}

export function pickNudgeMessage<Message extends { id: string }>(
  nights: Readonly<Record<NightDate, Night>>,
  nightDate: NightDate,
  messages: readonly Message[],
  rng: () => number,
): Message | null {
  const used = new Set<string>();
  for (let daysAgo = 0; daysAgo <= RULES.NUDGE_NO_REPEAT_NIGHTS; daysAgo += 1) {
    const night = nights[shiftNightDate(nightDate, -daysAgo)];
    for (const id of night?.nudgeMessageIds ?? []) used.add(id);
  }
  const choices = messages.filter(({ id }) => !used.has(id));
  if (!choices.length) return null;
  return choices[Math.floor(rng() * choices.length)] ?? null;
}

export function nudgesFired(night: Night, at: Date): number {
  return night.scheduled.filter(({ kind, fireAt }) => kind === 'nudge' && Date.parse(fireAt) <= at.getTime()).length;
}

export function canSendAnotherNudge(night: Night, at: Date): boolean {
  return nudgesFired(night, at) < RULES.MAX_NUDGES_PER_NIGHT;
}

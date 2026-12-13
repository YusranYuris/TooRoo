import { ONBOARDING_RULES, RULES } from '../config/rules';
import { BPS_ITEMS } from '../content/bps';
import { finalTarget, formatLocalDate } from './time';
import type { MinOfDay, NightMin, Profile, Week } from './types';

export type BpsAnswer = NonNullable<Profile['bpsAnswers'][number]>;
export type TargetVariant = 'standard' | 'slower' | 'faster';

export function scoreBps(answers: readonly (BpsAnswer | null)[]): number | null {
  if (answers.length !== BPS_ITEMS.length) return null;

  let total = 0;
  for (const [index, item] of BPS_ITEMS.entries()) {
    const answer = answers[index];
    if (answer == null) return null;
    total += item.reverse ? ONBOARDING_RULES.BPS_REVERSE_SUM - answer : answer;
  }

  return Number((total / BPS_ITEMS.length).toFixed(1));
}

export function validateBaseline(bed: NightMin, wake: MinOfDay) {
  const finalTargetMin = finalTarget(wake);
  const sleepDuration = finalTargetMin + RULES.IDEAL_SLEEP_MIN - bed;
  return {
    valid: sleepDuration >= RULES.SLEEP_WINDOW_MIN && sleepDuration <= RULES.SLEEP_WINDOW_MAX,
    sleepDuration,
    finalTargetMin,
    largeGap: bed - finalTargetMin > RULES.LARGE_GAP_NOTE_MIN,
  };
}

export function firstTarget(baseline: NightMin, final: NightMin, variant: TargetVariant = 'standard') {
  if (baseline <= final) return { targetMin: final, maintain: true, capped: false };
  if (variant === 'slower') return { targetMin: baseline, maintain: false, capped: false };

  const advance = variant === 'faster' ? RULES.FIRST_TARGET_FASTER_MIN : RULES.FIRST_TARGET_ADVANCE_MIN;
  const proposed = baseline - advance;
  return { targetMin: Math.max(final, proposed), maintain: false, capped: proposed < final };
}

export function createFirstWeek(date: Date, targetMin: NightMin): Week {
  const nightDates = Array.from({ length: RULES.WEEK_LENGTH_NIGHTS }, (_, index) => {
    const day = new Date(date);
    day.setDate(date.getDate() + index);
    return formatLocalDate(day);
  });

  return {
    index: 1,
    startNightDate: formatLocalDate(date),
    nightDates,
    targetMin,
    state: 'running',
    closedAt: null,
    validCount: null,
    hitCount: null,
    band: null,
    hardShare: null,
    finding: null,
    intention: null,
    proposal: null,
    decision: null,
    diagnosticAnswerId: null,
  };
}

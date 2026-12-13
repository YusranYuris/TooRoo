import type { StateCreator } from 'zustand';

import { ONBOARDING_RULES } from '../../config/rules';
import { BPS_ITEMS } from '../../content/bps';
import { now } from '../../domain/clock';
import { createFirstWeek, firstTarget, scoreBps, validateBaseline, type TargetVariant } from '../../domain/onboarding';
import type { AppState, Profile } from '../../domain/types';
import { rescheduleAll } from '../../notifications/scheduler';
import type { AppStore } from '../useAppStore';

export type OnboardingStep = 'welcome' | 'assessment' | 'baseline' | 'target';

export interface OnboardingDraft {
  step: OnboardingStep;
  bpsAnswers: Profile['bpsAnswers'];
  bpsIndex: number;
  bpsSkipped: boolean;
  baselineBedtimeMin: number;
  wakeMinOfDay: number;
  wakeIsEarliestOfWeek: boolean;
  targetVariant: TargetVariant;
}

export interface OnboardingSlice extends Pick<AppState, 'profile'> {
  onboarding: OnboardingDraft;
  updateOnboarding: (patch: Partial<OnboardingDraft>) => void;
  beginAssessment: (notificationsEnabled: boolean) => void;
  finishOnboarding: () => boolean;
}

export const createOnboardingDraft = (): OnboardingDraft => ({
  step: 'welcome',
  bpsAnswers: BPS_ITEMS.map(() => null),
  bpsIndex: 0,
  bpsSkipped: false,
  baselineBedtimeMin: ONBOARDING_RULES.BEDTIME_DEFAULT_MIN,
  wakeMinOfDay: ONBOARDING_RULES.WAKE_DEFAULT_MIN,
  wakeIsEarliestOfWeek: false,
  targetVariant: 'standard',
});

export const createOnboardingSlice: StateCreator<AppStore, [], [], OnboardingSlice> = (set, get) => ({
  profile: null,
  onboarding: createOnboardingDraft(),
  updateOnboarding: (patch) => {
    if (get().profile) return;
    set(({ onboarding }) => ({ onboarding: { ...onboarding, ...patch } }));
  },
  beginAssessment: (notificationsEnabled) => {
    if (get().profile) return;
    set(({ onboarding, settings }) => ({
      onboarding: { ...onboarding, step: 'assessment' },
      settings: { ...settings, notificationsEnabled },
    }));
  },
  finishOnboarding: () => {
    const { profile, onboarding } = get();
    if (profile || onboarding.step !== 'target') return false;
    const { baselineBedtimeMin, wakeMinOfDay, wakeIsEarliestOfWeek, bpsAnswers, bpsSkipped, targetVariant } = onboarding;
    const bpsScore = bpsSkipped ? null : scoreBps(bpsAnswers);
    const baseline = validateBaseline(baselineBedtimeMin, wakeMinOfDay);
    if (!baseline.valid || (!bpsSkipped && bpsScore === null)) return false;

    const { finalTargetMin } = baseline;
    const { targetMin } = firstTarget(baselineBedtimeMin, finalTargetMin, targetVariant);
    const date = now();
    set({
      profile: {
        onboardedAt: date.toISOString(),
        bpsAnswers: bpsSkipped ? BPS_ITEMS.map(() => null) : bpsAnswers,
        bpsScore,
        bpsSkipped,
        baselineBedtimeMin,
        wakeMinOfDay,
        wakeIsEarliestOfWeek,
        finalTargetMin,
        retreatCapMin: Math.max(baselineBedtimeMin, finalTargetMin),
      },
      goal: { currentTargetMin: targetMin, history: [], consecutiveLowWeeks: 0 },
      weeks: [createFirstWeek(date, targetMin)],
      onboarding: createOnboardingDraft(),
    });
    const completed = get();
    if (completed.settings.notificationsEnabled) {
      void rescheduleAll(completed).then((nights) => {
        if (get().profile === completed.profile) set({ nights });
      }).catch(() => {});
    }
    return true;
  },
});

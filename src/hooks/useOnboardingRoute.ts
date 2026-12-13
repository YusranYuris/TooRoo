import { useAppStore } from '../store/useAppStore';
import type { OnboardingStep } from '../store/slices/onboarding';

const ROUTES = {
  welcome: '/onboarding/welcome',
  assessment: '/onboarding/assessment',
  baseline: '/onboarding/baseline',
  target: '/onboarding/target',
} as const;

export function useOnboardingRoute(expected: OnboardingStep) {
  const step = useAppStore((state) => state.onboarding.step);
  return step === expected ? null : ROUTES[step];
}

import { COPY } from '@/content/copy';
import { DEMO_COPY } from '@/content/demo';
import { useDeleteData } from '@/hooks/useDeleteData';
import { useDemoData } from '@/hooks/useDemoData';
import { useDemoNotifications } from '@/hooks/useDemoNotifications';
import { BackButton } from '@/ui/components/BackButton';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SecondaryButton } from '@/ui/components/SecondaryButton';
import { SectionLabel } from '@/ui/components/SectionLabel';
import { TabHeader } from '@/ui/components/TabHeader';

const SCENARIOS = ['smooth', 'medium', 'heavyHabit', 'heavyTask', 'progress'] as const;

export default function Demo() {
  const { pending, result, clockShifted, run, reset } = useDemoNotifications();
  const data = useDemoData();
  const confirmDelete = useDeleteData();

  return (
    <ScreenContainer>
      <TabHeader title={COPY['prof.demo']} />
      <OnboardingText variant="accent">{DEMO_COPY.label}</OnboardingText>

      <SectionLabel>{DEMO_COPY.notifications}</SectionLabel>
      <PrimaryButton label={DEMO_COPY.reminder} disabled={pending} onPress={() => run('reminder')} />
      <PrimaryButton label={DEMO_COPY.nudge} disabled={pending} onPress={() => run('nudge')} />
      <PrimaryButton label={DEMO_COPY.morning} disabled={pending} onPress={() => run('morning')} />
      {(pending || result) && (
        <OnboardingText variant="muted" accessibilityLiveRegion="polite">
          {DEMO_COPY[pending || !result ? 'pending' : result]}
        </OnboardingText>
      )}
      {clockShifted && (
        <>
          <OnboardingText variant="muted">{DEMO_COPY.clockShifted}</OnboardingText>
          <SecondaryButton label={DEMO_COPY.resetClock} disabled={pending} onPress={reset} />
        </>
      )}

      <SectionLabel>{DEMO_COPY.data}</SectionLabel>
      {SCENARIOS.map((scenario) => (
        <SecondaryButton key={scenario} label={DEMO_COPY[scenario]} disabled={pending} onPress={() => data.seed(scenario)} />
      ))}
      <PrimaryButton label={DEMO_COPY.closeWeek} disabled={pending} onPress={data.closeWeek} />
      {data.message && (
        <OnboardingText variant="muted" accessibilityLiveRegion="polite">{DEMO_COPY[data.message]}</OnboardingText>
      )}

      <SecondaryButton label={DEMO_COPY.resetAll} disabled={pending} onPress={confirmDelete} />
      <BackButton fallback="/(tabs)/profile" />
    </ScreenContainer>
  );
}

import { StyleSheet, Text } from 'react-native';

import { COPY } from '@/content/copy';
import { DEMO_COPY } from '@/content/demo';
import { useDemoNotifications } from '@/hooks/useDemoNotifications';
import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { SecondaryButton } from '@/ui/components/SecondaryButton';
import { theme } from '@/ui/theme';

export default function Demo() {
  const { pending, result, clockShifted, run, reset } = useDemoNotifications();

  return (
    <PlaceholderScreen backTo="/(tabs)/profile" title={COPY['prof.demo']} description={DEMO_COPY.label}>
      <PrimaryButton label={DEMO_COPY.reminder} disabled={pending} onPress={() => run('reminder')} />
      <PrimaryButton label={DEMO_COPY.nudge} disabled={pending} onPress={() => run('nudge')} />
      <PrimaryButton label={DEMO_COPY.morning} disabled={pending} onPress={() => run('morning')} />
      {(pending || result) && (
        <Text accessibilityLiveRegion="polite" style={styles.status}>
          {DEMO_COPY[pending || !result ? 'pending' : result]}
        </Text>
      )}
      {clockShifted && (
        <>
          <Text style={styles.status}>{DEMO_COPY.clockShifted}</Text>
          <SecondaryButton label={DEMO_COPY.resetClock} disabled={pending} onPress={reset} />
        </>
      )}
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  status: {
    color: theme.color.textMuted,
    fontFamily: theme.font.family,
    fontSize: theme.font.body,
  },
});

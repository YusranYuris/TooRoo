import { StyleSheet, Text } from 'react-native';

import { COPY } from '@/content/copy';
import { NOTIFICATION_TEST_COPY } from '@/content/notificationTest';
import { useNotificationTest } from '@/hooks/useNotificationTest';
import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { theme } from '@/ui/theme';

export default function Demo() {
  const { pending, result, run } = useNotificationTest();

  return (
    <PlaceholderScreen backTo="/(tabs)/profile" title={COPY['prof.demo']}>
      <PrimaryButton
        label={pending ? NOTIFICATION_TEST_COPY.pending : NOTIFICATION_TEST_COPY.button}
        disabled={pending}
        onPress={run}
      />
      {result && (
        <Text accessibilityLiveRegion="polite" style={styles.status}>
          {NOTIFICATION_TEST_COPY[result]}
        </Text>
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

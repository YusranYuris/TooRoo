import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { STORED_DATA_LABELS } from '@/content/storedData';
import { AppIcon } from '@/ui/components/AppIcon';
import { BackButton } from '@/ui/components/BackButton';
import { Card } from '@/ui/components/Card';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { TabHeader } from '@/ui/components/TabHeader';
import { theme } from '@/ui/theme';

export default function Data() {
  return (
    <ScreenContainer>
      <TabHeader title={COPY['prof.myData']} />
      <Card style={styles.list}>
        {STORED_DATA_LABELS.map((label) => (
          <View key={label} style={styles.row}>
            <AppIcon name="check" />
            <OnboardingText style={styles.text}>{label}</OnboardingText>
          </View>
        ))}
      </Card>
      <Card style={styles.row}>
        <AppIcon name="shield" />
        <OnboardingText variant="small" style={styles.text}>{COPY['prof.privacyNote']}</OnboardingText>
      </Card>
      <BackButton fallback="/(tabs)/profile" />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: { gap: theme.space(3) },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  text: { flex: 1 },
});

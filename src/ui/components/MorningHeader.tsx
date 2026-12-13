import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

export function MorningHeader({ dateLabel }: { dateLabel: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.date}>
        <AppIcon name="sunrise" size={theme.space(4)} />
        <OnboardingText variant="small">{dateLabel}</OnboardingText>
      </View>
      <OnboardingText variant="title" accessibilityRole="header" style={styles.title}>{COPY['home.morning.title']}</OnboardingText>
      <OnboardingText variant="small">{COPY['home.morning.sub']}</OnboardingText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: theme.space(2) },
  title: { fontSize: theme.font.headline },
  date: {
    flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: theme.space(2),
    backgroundColor: theme.color.surfaceAlt, borderRadius: theme.radius.chip,
    paddingHorizontal: theme.space(3), paddingVertical: theme.space(1),
  },
});

import { StyleSheet, View } from 'react-native';

import type { useWeekSummary } from '../../hooks/useWeekSummary';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { OnboardingText } from './OnboardingText';

type Achievement = NonNullable<ReturnType<typeof useWeekSummary>['summary']>['achievement'];

export function AchievementCard({ label, value, bands, message }: Achievement) {
  return (
    <Card style={styles.card}>
      <OnboardingText variant="small">{label}</OnboardingText>
      <OnboardingText variant="title">{value}</OnboardingText>
      <View style={styles.bands}>
        {bands.map(({ key, range, title, active }) => (
          <View
            key={key}
            accessible
            accessibilityLabel={`${range} ${title}`}
            accessibilityState={{ selected: active }}
            style={[styles.band, active && styles.active]}
          >
            {active && <View style={styles.marker} />}
            <OnboardingText variant="small" style={active && styles.activeText}>{range}</OnboardingText>
            <OnboardingText variant="small" style={[styles.center, active && styles.activeText]}>{title}</OnboardingText>
          </View>
        ))}
      </View>
      <View style={styles.message}>
        <AppIcon name="check" />
        <OnboardingText variant="small" style={styles.flex}>{message}</OnboardingText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(3) },
  bands: { flexDirection: 'row', gap: theme.space(2), paddingTop: theme.space(1) },
  band: {
    flex: 1, alignItems: 'center', paddingVertical: theme.space(2), paddingHorizontal: theme.space(1),
    borderRadius: theme.radius.button, backgroundColor: theme.color.bg,
  },
  active: { backgroundColor: theme.color.chipWarm },
  marker: {
    position: 'absolute', top: -theme.space(1), width: theme.space(2), height: theme.space(2),
    borderRadius: theme.radius.chip, backgroundColor: theme.color.accent,
  },
  activeText: { color: theme.color.accentSoft },
  center: { textAlign: 'center' },
  message: { flexDirection: 'row', gap: theme.space(2) },
  flex: { flex: 1 },
});

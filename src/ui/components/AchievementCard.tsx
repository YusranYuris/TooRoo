import { StyleSheet, useWindowDimensions, View } from 'react-native';

import type { useWeekSummary } from '../../hooks/useWeekSummary';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { MoonDecor } from './MoonDecor';
import { OnboardingText } from './OnboardingText';

type Achievement = NonNullable<ReturnType<typeof useWeekSummary>['summary']>['achievement'];

export function AchievementCard({ label, value, bands, message }: Achievement) {
  // Ditumpuk saat huruf diperbesar supaya kata tidak terpotong di tiga kolom.
  const { fontScale } = useWindowDimensions();
  return (
    <Card style={styles.card}>
      <MoonDecor />
      <OnboardingText variant="small">{label}</OnboardingText>
      <OnboardingText variant="title">{value}</OnboardingText>
      <View style={[styles.bands, fontScale > 1.3 && styles.stacked]}>
        {bands.map(({ key, range, title, active }) => (
          <View
            key={key}
            accessible
            accessibilityLabel={`${range} ${title}`}
            accessibilityState={{ selected: active }}
            style={[styles.band, fontScale > 1.3 && styles.stackedBand, active && styles.active]}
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
  card: { gap: theme.space(3), overflow: 'hidden' },
  stacked: { flexDirection: 'column' },
  stackedBand: { flex: 0 },
  bands: {
    flexDirection: 'row', gap: theme.space(2), padding: theme.space(1),
    borderRadius: theme.radius.button, backgroundColor: theme.color.bg,
  },
  band: {
    flex: 1, alignItems: 'center', paddingVertical: theme.space(2), paddingHorizontal: theme.space(1),
    borderRadius: theme.radius.button,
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

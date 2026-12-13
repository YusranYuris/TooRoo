import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import type { useWeekSummary } from '../../hooks/useWeekSummary';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { IconBadge } from './IconBadge';
import { OnboardingText } from './OnboardingText';

type Progress = NonNullable<NonNullable<ReturnType<typeof useWeekSummary>['summary']>['progress']>;

export function ProgressCard({ badge, sentence, intention }: Progress) {
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <IconBadge name="leaf" square />
        <View style={styles.flex}>
          <OnboardingText variant="heading">{COPY['prog.title']}</OnboardingText>
          <OnboardingText variant="small">{COPY['prog.subtitle']}</OnboardingText>
        </View>
      </View>
      <View style={[styles.row, styles.box]}>
        <View style={styles.badge}>
          <OnboardingText variant="heading" style={styles.warm}>{badge}</OnboardingText>
          <OnboardingText variant="small">{COPY['prog.badgeLabel']}</OnboardingText>
        </View>
        <OnboardingText style={styles.flex}>{sentence}</OnboardingText>
      </View>
      {intention && (
        <View style={styles.box}>
          <OnboardingText variant="small">{COPY['prog.intention.label']}</OnboardingText>
          <OnboardingText variant="small" style={styles.quote}>{intention.quote}</OnboardingText>
          <View style={styles.row}>
            <AppIcon name="trend" size={theme.space(4)} />
            <OnboardingText variant="accent" style={styles.flex}>{intention.result}</OnboardingText>
          </View>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(3) },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  flex: { flex: 1 },
  box: { gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  badge: { alignItems: 'center', padding: theme.space(2), borderRadius: theme.radius.button, backgroundColor: theme.color.surfaceAlt },
  warm: { color: theme.color.accentSoft },
  quote: { color: theme.color.text },
});

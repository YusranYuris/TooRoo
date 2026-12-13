import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import type { useWeekSummary } from '../../hooks/useWeekSummary';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { IconBadge } from './IconBadge';
import { OnboardingText } from './OnboardingText';
import { TRIGGER_ICONS } from './TriggerPicker';

type Breakdown = NonNullable<ReturnType<typeof useWeekSummary>['summary']>['triggers'];

export function TriggerBreakdownCard({ groups, tip }: Breakdown) {
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <OnboardingText variant="heading">{COPY['ins.triggers.title']}</OnboardingText>
          <OnboardingText variant="small">{COPY['ins.triggers.sub']}</OnboardingText>
        </View>
        <IconBadge name="pie" />
      </View>
      {groups.map(({ control, title, total, items }) => (
        <View key={control} style={styles.group}>
          <View style={styles.row}>
            <View style={[styles.dot, control === 'controllable' && styles.warmDot]} />
            <OnboardingText variant="small" style={styles.flex}>{title}</OnboardingText>
            <OnboardingText variant="small">{total}</OnboardingText>
          </View>
          {items.map(({ id, label, count, countLabel, share }) => (
            <View key={id} style={styles.item} accessible accessibilityLabel={`${label}, ${countLabel}`}>
              <View style={styles.row}>
                <AppIcon name={TRIGGER_ICONS[id]} size={theme.space(4)} color={theme.color.textMuted} />
                <OnboardingText variant="small" style={[styles.flex, count > 0 && styles.used]}>{label}</OnboardingText>
                <OnboardingText variant={count > 0 ? 'accent' : 'small'}>{countLabel}</OnboardingText>
              </View>
              <View style={styles.track}>
                <View style={[styles.bar, control === 'hard' && styles.hardBar, { width: `${share * 100}%` }]} />
              </View>
            </View>
          ))}
        </View>
      ))}
      {tip && (
        <View style={styles.tip}>
          <AppIcon name="bulb" />
          <OnboardingText variant="accent" style={styles.flex}>{tip}</OnboardingText>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(4) },
  group: { gap: theme.space(2) },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  flex: { flex: 1 },
  dot: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  warmDot: { backgroundColor: theme.color.accent },
  item: { gap: theme.space(2), padding: theme.space(2), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  used: { color: theme.color.text },
  track: { height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: theme.radius.chip, backgroundColor: theme.color.accent },
  hardBar: { backgroundColor: theme.color.neutralBar },
  tip: { flexDirection: 'row', gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
});

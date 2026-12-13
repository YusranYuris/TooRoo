import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import type { useLog } from '../../hooks/useLog';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { Chip } from './Chip';
import { MoonDecor } from './MoonDecor';
import { OnboardingText } from './OnboardingText';

type Summary = NonNullable<ReturnType<typeof useLog>['data']>['summary'];

export function LogSummaryCard({ count, target, segments, firstDay, lastDay }: Summary) {
  return (
    <Card style={styles.card}>
      <MoonDecor />
      <View style={styles.top}>
        <View style={styles.summary}>
          <View style={styles.running}>
            <View style={styles.dot} />
            <OnboardingText variant="small">{COPY['log.running']}</OnboardingText>
          </View>
          <OnboardingText variant="heading" style={styles.count}>{count}</OnboardingText>
        </View>
        <Chip label={target} warm icon={<AppIcon name="home" size={theme.space(3.5)} filled />} />
      </View>
      <View style={styles.segments} accessible accessibilityLabel={count}>
        {segments.map(({ key, hit }) => <View key={key} style={[styles.segment, hit && styles.hit]} />)}
      </View>
      <View style={styles.days}>
        <OnboardingText variant="small">{firstDay}</OnboardingText>
        <OnboardingText variant="small">{lastDay}</OnboardingText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(4), overflow: 'hidden' },
  summary: { flexShrink: 1, gap: theme.space(1) },
  running: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  dot: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.accentSoft },
  count: { fontSize: theme.font.headline },
  top: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: theme.space(2) },
  segments: { flexDirection: 'row', gap: theme.space(2) },
  segment: { flex: 1, height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  hit: { backgroundColor: theme.color.accent },
  days: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});

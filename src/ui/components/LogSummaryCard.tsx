import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import type { useLog } from '../../hooks/useLog';
import { theme } from '../theme';
import { Card } from './Card';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';

type Summary = NonNullable<ReturnType<typeof useLog>['data']>['summary'];

export function LogSummaryCard({ count, target, segments, firstDay, lastDay }: Summary) {
  return (
    <Card style={styles.card}>
      <View style={styles.top}>
        <View>
          <OnboardingText variant="small">{COPY['log.running']}</OnboardingText>
          <OnboardingText variant="heading">{count}</OnboardingText>
        </View>
        <Chip label={target} warm />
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
  card: { gap: theme.space(3) },
  top: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: theme.space(2) },
  segments: { flexDirection: 'row', gap: theme.space(2) },
  segment: { flex: 1, height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  hit: { backgroundColor: theme.color.accent },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
});

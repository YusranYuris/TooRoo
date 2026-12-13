import * as Haptics from 'expo-haptics';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { LOG_COPY } from '../../content/log';
import type { NightDate } from '../../domain/types';
import type { LogRow } from '../../hooks/useLog';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { logStatus, LogStatusChip } from './LogStatusChip';
import { OnboardingText } from './OnboardingText';
import { PrimaryButton } from './PrimaryButton';

interface LogNightRowProps extends LogRow {
  onOpen: (nightDate: NightDate) => void;
  onConfirm: () => void;
}

export const LogNightRow = memo(function LogNightRow({
  nightDate, kind, date, time, late, triggerId, onOpen, onConfirm,
}: LogNightRowProps) {
  const tonight = kind === 'tonight';
  const label = [date, time, late, logStatus(kind, triggerId)?.label].filter(Boolean).join(', ');

  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={LOG_COPY.open.replace('{date}', label)}
        onPress={() => {
          void Haptics.selectionAsync().catch(() => {});
          onOpen(nightDate);
        }}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      >
        <View style={[styles.dot, kind === 'hit' && styles.dotHit]} />
        <View style={styles.body}>
          <OnboardingText variant={tonight ? 'accent' : 'small'}>{date}</OnboardingText>
          <View style={styles.timeRow}>
            {time && <OnboardingText variant={tonight ? 'body' : 'heading'}>{time}</OnboardingText>}
            {late && <OnboardingText variant="small">{late}</OnboardingText>}
            {kind === 'pending' && <OnboardingText variant="small">{COPY['log.pendingHint']}</OnboardingText>}
          </View>
        </View>
        <LogStatusChip kind={kind} triggerId={triggerId} />
      </Pressable>
      {kind === 'pending' && (
        <PrimaryButton
          warm
          label={COPY['log.confirm']}
          icon={<AppIcon name="check" color={theme.color.accentText} />}
          onPress={onConfirm}
        />
      )}
    </Card>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: theme.space(3), minHeight: theme.tapTarget },
  dot: { width: theme.space(2), height: theme.space(2), borderRadius: theme.radius.chip, backgroundColor: theme.color.neutralBar },
  dotHit: { backgroundColor: theme.color.accentSoft },
  body: { flexGrow: 1, flexShrink: 1, gap: theme.space(0.5) },
  timeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: theme.space(2) },
  pressed: { opacity: 0.76 },
});

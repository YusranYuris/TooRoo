import { StyleSheet, View } from 'react-native';

import { COPY } from '../../content/copy';
import { TRIGGERS, type TriggerId } from '../../content/triggers';
import type { LogKind } from '../../domain/log';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';
import { TRIGGER_ICONS } from './TriggerPicker';

export function logStatus(kind: LogKind, triggerId: TriggerId | null) {
  if (kind === 'hit') return { label: COPY['log.status.hit'], icon: 'check' } as const;
  if (kind === 'skipped') return { label: COPY['log.status.skipped'], icon: null };
  if (kind === 'provisional') return { label: COPY['log.status.provisional'], icon: null };
  if (kind === 'tonight') return { label: COPY['log.status.waiting'], icon: 'clock' } as const;
  if (kind === 'pending') return null;
  const trigger = TRIGGERS.find(({ id }) => id === triggerId);
  return trigger
    ? { label: trigger.label, icon: TRIGGER_ICONS[trigger.id] }
    : { label: COPY['log.status.noTrigger'], icon: null };
}

export function LogStatusChip({ kind, triggerId }: { kind: LogKind; triggerId: TriggerId | null }) {
  const chip = logStatus(kind, triggerId);
  if (!chip) return null;
  const warm = kind === 'hit';
  const color = warm ? theme.color.accentSoft : theme.color.textMuted;

  return (
    <View style={[styles.chip, warm && styles.warm]}>
      {chip.icon && <AppIcon name={chip.icon} size={theme.space(4)} color={color} />}
      <OnboardingText variant="small" style={[styles.label, { color }]}>{chip.label}</OnboardingText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: theme.space(1), flexShrink: 1,
    paddingHorizontal: theme.space(3), paddingVertical: theme.space(2),
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  warm: { backgroundColor: theme.color.chipWarm },
  label: { flexShrink: 1 },
});

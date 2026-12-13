import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { COPY } from '../../content/copy';
import { TRIGGERS, type TriggerId } from '../../content/triggers';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingLink } from './OnboardingLink';
import { OnboardingText } from './OnboardingText';
import { PrimaryButton } from './PrimaryButton';
import { TriggerOption } from './TriggerOption';

export const TRIGGER_ICONS = { scroll: 'phone', tugas: 'laptop', nonton: 'play', ngobrol: 'chat', main: 'game', lainnya: 'note' } as const;

interface TriggerPickerProps {
  onSave: (triggerId: TriggerId, note: string) => void;
  onSkip?: () => void;
  initialId?: TriggerId | null;
  initialNote?: string;
}

export function TriggerPicker({ onSave, onSkip, initialId = null, initialNote = '' }: TriggerPickerProps) {
  const [selected, setSelected] = useState<TriggerId | null>(initialId);
  const [note, setNote] = useState(initialNote);

  return (
    <>
      <OnboardingText variant="muted" style={styles.center}>{COPY['trigger.sub']}</OnboardingText>
      <View style={styles.grid}>
        {TRIGGERS.map(({ id, label }) => (
          <TriggerOption key={id} label={label} icon={TRIGGER_ICONS[id]} selected={selected === id} onPress={() => setSelected(id)} />
        ))}
      </View>
      <View style={styles.field}>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder={COPY['trigger.notePlaceholder']}
          placeholderTextColor={theme.color.textMuted}
          accessibilityLabel={COPY['trigger.notePlaceholder']}
          returnKeyType="done"
          style={styles.input}
        />
        <AppIcon name="pencil" color={theme.color.textMuted} />
      </View>
      <OnboardingText variant="small">{COPY['trigger.noteHint']}</OnboardingText>
      <PrimaryButton
        label={COPY['trigger.save']}
        iconRight={<AppIcon name="check" color={theme.color.accentText} />}
        disabled={selected === null}
        onPress={() => { if (selected) onSave(selected, note); }}
      />
      {onSkip && <OnboardingLink label={COPY['trigger.skip']} onPress={onSkip} />}
    </>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  field: {
    flexDirection: 'row', alignItems: 'center', gap: theme.space(2), paddingHorizontal: theme.space(4),
    borderRadius: theme.radius.button, backgroundColor: theme.color.surfaceAlt,
  },
  input: {
    flex: 1, minHeight: theme.tapTarget, color: theme.color.text,
    fontFamily: theme.font.family, fontSize: theme.font.body,
  },
});

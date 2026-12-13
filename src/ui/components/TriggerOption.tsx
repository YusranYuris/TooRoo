import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';

import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

interface TriggerOptionProps {
  label: string;
  icon: 'phone' | 'laptop' | 'play' | 'chat' | 'game' | 'note';
  selected: boolean;
  onPress: () => void;
}

export function TriggerOption({ label, icon, selected, onPress }: TriggerOptionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.option, selected && styles.selected, pressed && styles.pressed]}
    >
      <AppIcon name={icon} size={theme.space(6)} color={selected ? theme.color.accentSoft : theme.color.text} />
      <OnboardingText variant="small" style={selected && styles.selectedLabel}>{label}</OnboardingText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexGrow: 1, flexBasis: '30%', alignItems: 'center', justifyContent: 'center', gap: theme.space(2),
    minHeight: theme.space(19), padding: theme.space(2), borderRadius: theme.radius.button,
    backgroundColor: theme.color.surfaceAlt, borderWidth: 1, borderColor: theme.color.surfaceAlt,
  },
  selected: { backgroundColor: theme.color.chipWarm, borderColor: theme.color.accent },
  selectedLabel: { color: theme.color.accentSoft },
  pressed: { opacity: 0.76 },
});

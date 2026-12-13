import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';

import { theme } from '../theme';
import { OnboardingText } from './OnboardingText';

interface DeferOptionProps {
  label: string;
  detail: string;
  onPress: () => void;
}

export function DeferOption({ label, detail, onPress }: DeferOptionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${detail}`}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}
    >
      <OnboardingText variant="heading" style={styles.label}>{label}</OnboardingText>
      <OnboardingText variant="small">{detail}</OnboardingText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexGrow: 1, flexBasis: '45%', alignItems: 'center', gap: theme.space(1),
    padding: theme.space(4), borderRadius: theme.radius.button, backgroundColor: theme.color.surfaceAlt,
  },
  pressed: { backgroundColor: theme.color.chipWarm, transform: [{ scale: 0.98 }] },
  label: { color: theme.color.accentSoft, textAlign: 'center' },
});

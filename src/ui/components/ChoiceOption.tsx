import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';

import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

interface ChoiceOptionProps {
  title: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
}

export function ChoiceOption({ title, subtitle, selected = false, onPress }: ChoiceOptionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.option, selected && styles.selected, pressed && styles.pressed]}
    >
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <AppIcon name="check" size={theme.space(4)} color={theme.color.accentText} />}
      </View>
      <View style={styles.text}>
        <OnboardingText style={selected && styles.warm}>{title}</OnboardingText>
        {subtitle && <OnboardingText variant="small">{subtitle}</OnboardingText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row', gap: theme.space(3), minHeight: theme.tapTarget, padding: theme.space(3),
    borderRadius: theme.radius.button, backgroundColor: theme.color.bg,
  },
  selected: { backgroundColor: theme.color.chipWarm },
  radio: {
    width: theme.space(6), height: theme.space(6), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  radioSelected: { backgroundColor: theme.color.accentSoft },
  text: { flex: 1, gap: theme.space(1) },
  warm: { color: theme.color.accentSoft },
  pressed: { opacity: 0.76 },
});

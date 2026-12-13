import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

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
  // Dua kolom saat huruf diperbesar supaya label tidak terpotong.
  const { fontScale } = useWindowDimensions();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.option, fontScale > 1.3 && styles.wide, selected && styles.selected, pressed && styles.pressed]}
    >
      <View style={styles.iconBadge}>
        <AppIcon name={icon} color={selected ? theme.color.accentSoft : theme.color.text} />
      </View>
      <OnboardingText variant="small" style={[styles.label, selected && styles.selectedLabel]}>{label}</OnboardingText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexGrow: 1, flexBasis: '30%', alignItems: 'center', justifyContent: 'center', gap: theme.space(2),
    minHeight: theme.space(22), padding: theme.space(2), borderRadius: theme.radius.button,
    backgroundColor: theme.color.surfaceAlt, borderWidth: 1, borderColor: theme.color.surfaceAlt,
  },
  wide: { flexBasis: '45%' },
  iconBadge: {
    width: theme.space(9), height: theme.space(9), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.bg,
  },
  label: { color: theme.color.text, textAlign: 'center' },
  selected: { backgroundColor: theme.color.chipWarm, borderColor: theme.color.accent },
  selectedLabel: { color: theme.color.accentSoft },
  pressed: { opacity: 0.76 },
});

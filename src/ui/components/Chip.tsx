import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';

interface ChipProps {
  label: string;
  accessibilityLabel?: string;
  selected?: boolean;
  warm?: boolean;
  solidSelected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, accessibilityLabel = label, selected = false, warm = false, solidSelected = false, onPress }: ChipProps) {
  const tint = (warm || selected) && styles.warm;
  const solid = selected && solidSelected;
  const text = <Text style={[styles.label, tint && styles.highlight, solid && styles.selectedLabel]}>{label}</Text>;

  if (!onPress) return <View style={[styles.chip, tint]}>{text}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.chip, styles.touchTarget, tint, solid && styles.selected, pressed && styles.pressed]}
    >
      {text}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    borderRadius: theme.radius.chip,
    backgroundColor: theme.color.surfaceAlt,
    paddingHorizontal: theme.space(3),
    paddingVertical: theme.space(1),
  },
  touchTarget: { minHeight: theme.tapTarget, minWidth: theme.tapTarget },
  warm: { backgroundColor: theme.color.chipWarm },
  label: { color: theme.color.textMuted, fontFamily: theme.font.family, fontSize: theme.font.small },
  highlight: { color: theme.color.accentSoft },
  selected: { backgroundColor: theme.color.accent },
  selectedLabel: { color: theme.color.accentText },
  pressed: { opacity: 0.76 },
});

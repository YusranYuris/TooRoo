import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';

interface ChipProps {
  label: string;
  accessibilityLabel?: string;
  selected?: boolean;
  warm?: boolean;
  onPress?: () => void;
}

export function Chip({ label, accessibilityLabel = label, selected = false, warm = false, onPress }: ChipProps) {
  const tint = (warm || selected) && styles.warm;
  const text = <Text style={[styles.label, tint && styles.highlight]}>{label}</Text>;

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
      style={({ pressed }) => [styles.chip, styles.touchTarget, tint, pressed && styles.pressed]}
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
  pressed: { opacity: 0.76 },
});

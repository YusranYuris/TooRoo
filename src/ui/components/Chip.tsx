import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';

interface ChipProps {
  label: string;
  accessibilityLabel?: string;
  selected?: boolean;
  warm?: boolean;
  solidSelected?: boolean;
  /** Titik amber kecil di depan label. */
  dot?: boolean;
  icon?: ReactNode;
  /** Kotak pilihan yang membagi lebar baris. */
  tile?: boolean;
  onPress?: () => void;
}

export function Chip({
  label, accessibilityLabel = label, selected = false, warm = false, solidSelected = false,
  dot = false, icon, tile = false, onPress,
}: ChipProps) {
  const tint = (warm || selected) && styles.warm;
  const solid = selected && solidSelected;
  const content = (
    <>
      {dot && <View style={styles.dot} />}
      {icon}
      <Text style={[styles.label, tint && styles.highlight, solid && styles.selectedLabel]}>{label}</Text>
    </>
  );

  if (!onPress) return <View style={[styles.chip, tint]}>{content}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [
        styles.chip, styles.touchTarget, tile && styles.tile, tint, solid && styles.selected, pressed && styles.pressed,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    flexShrink: 1,
    gap: theme.space(1.5),
    borderRadius: theme.radius.chip,
    backgroundColor: theme.color.surfaceAlt,
    paddingHorizontal: theme.space(3),
    paddingVertical: theme.space(1.5),
  },
  touchTarget: { minHeight: theme.tapTarget, minWidth: theme.tapTarget },
  tile: { alignSelf: 'stretch', flexGrow: 1, borderRadius: theme.radius.button },
  dot: { width: theme.space(1.5), height: theme.space(1.5), borderRadius: theme.radius.chip, backgroundColor: theme.color.accent },
  warm: { backgroundColor: theme.color.chipWarm },
  label: { flexShrink: 1, color: theme.color.textMuted, fontFamily: theme.font.medium, fontSize: theme.font.small, textAlign: 'center' },
  highlight: { color: theme.color.accentSoft },
  selected: { backgroundColor: theme.color.accent },
  selectedLabel: { color: theme.color.accentText },
  pressed: { opacity: 0.76 },
});

import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '../theme';

export interface ButtonProps {
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
  warm?: boolean;
  icon?: ReactNode;
}

export function Button({
  label,
  accessibilityLabel = label,
  onPress,
  disabled = false,
  warm = false,
  icon,
  variant,
}: ButtonProps & { variant: 'primary' | 'secondary' }) {
  const primary = variant === 'primary';
  const handlePress = () => {
    const feedback = primary ? Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light) : Haptics.selectionAsync();
    void feedback.catch(() => {});
    onPress();
  };

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        primary && warm && styles.warm,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {icon}
      <Text style={[styles.label, primary && styles.primaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.space(2),
    justifyContent: 'center',
    minHeight: theme.tapTarget,
    paddingHorizontal: theme.space(4),
    paddingVertical: theme.space(2),
    borderRadius: theme.radius.button,
  },
  primary: { backgroundColor: theme.color.accent },
  warm: { backgroundColor: theme.color.accentSoft },
  secondary: { backgroundColor: theme.color.surfaceAlt },
  pressed: { opacity: 0.76 },
  disabled: { opacity: 0.5 },
  label: { flexShrink: 1, color: theme.color.text, fontFamily: theme.font.family, fontSize: theme.font.body, textAlign: 'center' },
  primaryLabel: { color: theme.color.accentText },
});

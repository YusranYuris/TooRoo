import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '../theme';

export interface ButtonProps {
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
}

export function Button({
  label,
  accessibilityLabel = label,
  onPress,
  disabled = false,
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
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.label, primary && styles.primaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: theme.tapTarget,
    paddingHorizontal: theme.space(4),
    paddingVertical: theme.space(2),
    borderRadius: theme.radius.button,
  },
  primary: { backgroundColor: theme.color.accent },
  secondary: { backgroundColor: theme.color.surfaceAlt },
  pressed: { opacity: 0.76 },
  disabled: { opacity: 0.5 },
  label: { color: theme.color.text, fontFamily: theme.font.family, fontSize: theme.font.body, textAlign: 'center' },
  primaryLabel: { color: theme.color.accentText },
});

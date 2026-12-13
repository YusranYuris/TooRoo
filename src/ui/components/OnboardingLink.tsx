import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';

import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { OnboardingText } from './OnboardingText';

interface OnboardingLinkProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  back?: boolean;
  small?: boolean;
}

export function OnboardingLink({ label, onPress, disabled = false, back = false, small = false }: OnboardingLinkProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.link, (pressed || disabled) && styles.dimmed]}
    >
      {back ? <AppIcon name="back" color={theme.color.text} size={theme.space(6)} />
        : <OnboardingText variant={small ? 'small' : 'muted'} style={styles.label}>{label}</OnboardingText>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: theme.tapTarget, minWidth: theme.tapTarget, justifyContent: 'center', alignItems: 'center' },
  label: { textAlign: 'center' },
  dimmed: { opacity: 0.65 },
});

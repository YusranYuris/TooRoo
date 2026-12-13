import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Chip } from './Chip';
import { IconBadge } from './IconBadge';
import { OnboardingText } from './OnboardingText';

interface SettingsRowProps {
  icon: Parameters<typeof AppIcon>[0]['name'];
  title: string;
  subtitle?: string;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
  /** Fitur roadmap: tampil, tapi tidak bisa diketuk. */
  soon?: boolean;
  onPress?: () => void;
  /** Garis pemisah di atas baris. */
  divider?: boolean;
}

export function SettingsRow({ icon, title, subtitle, toggle, soon = false, onPress, divider = false }: SettingsRowProps) {
  const content = (
    <>
      <IconBadge name={icon} color={soon ? theme.color.textMuted : theme.color.accentSoft} />
      <View style={styles.text}>
        <OnboardingText variant={soon ? 'muted' : 'body'}>{title}</OnboardingText>
        {subtitle && <OnboardingText variant="small">{subtitle}</OnboardingText>}
      </View>
      {soon && <Chip label={COPY['prof.soon']} />}
      {toggle && (
        <Switch
          accessibilityLabel={title}
          value={toggle.value}
          onValueChange={(value) => {
            void Haptics.selectionAsync().catch(() => {});
            toggle.onChange(value);
          }}
          trackColor={{ false: theme.color.neutralBar, true: theme.color.accent }}
          thumbColor={theme.color.text}
          ios_backgroundColor={theme.color.neutralBar}
        />
      )}
      {onPress && <AppIcon name="chevron" color={theme.color.textMuted} />}
    </>
  );

  if (!onPress) {
    return <View accessible={soon} accessibilityState={{ disabled: soon }} style={[styles.row, divider && styles.divider]}>{content}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.row, divider && styles.divider, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3), minHeight: theme.tapTarget, paddingVertical: theme.space(2) },
  divider: { borderTopWidth: 1, borderTopColor: theme.color.border, paddingTop: theme.space(3) },
  text: { flex: 1, gap: theme.space(1) },
  pressed: { opacity: 0.76 },
});

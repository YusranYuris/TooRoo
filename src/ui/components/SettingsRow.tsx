import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { COPY } from '../../content/copy';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';

interface SettingsRowProps {
  icon: Parameters<typeof AppIcon>[0]['name'];
  title: string;
  subtitle?: string;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
  /** Fitur roadmap: tampil, tapi tidak bisa diketuk. */
  soon?: boolean;
  onPress?: () => void;
}

export function SettingsRow({ icon, title, subtitle, toggle, soon = false, onPress }: SettingsRowProps) {
  const content = (
    <>
      <View style={styles.icon}><AppIcon name={icon} color={soon ? theme.color.textMuted : theme.color.accentSoft} /></View>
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
    return <View accessible={soon} accessibilityState={{ disabled: soon }} style={styles.row}>{content}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={() => {
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3), minHeight: theme.tapTarget, paddingVertical: theme.space(2) },
  icon: {
    width: theme.space(9), height: theme.space(9), alignItems: 'center', justifyContent: 'center',
    borderRadius: theme.radius.chip, backgroundColor: theme.color.surfaceAlt,
  },
  text: { flex: 1, gap: theme.space(1) },
  pressed: { opacity: 0.76 },
});

import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FOUNDATION_COPY } from '../../content/foundation';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { IconBadge } from './IconBadge';

interface TabHeaderProps {
  title: string;
  avatar?: boolean;
}

export function TabHeader({ title, avatar = false }: TabHeaderProps) {
  return (
    <View style={styles.header}>
      <IconBadge name="home" />
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {avatar && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={FOUNDATION_COPY.tabs.profile}
          onPress={() => {
            void Haptics.selectionAsync().catch(() => {});
            router.navigate('/(tabs)/profile');
          }}
          style={({ pressed }) => [styles.avatar, pressed && styles.pressed]}
        >
          <View style={styles.avatarBadge}>
            <AppIcon name="profile" color={theme.color.accentText} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  avatarBadge: {
    backgroundColor: theme.color.accentSoft,
    width: theme.space(9),
    height: theme.space(9),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.chip,
  },
  title: { flex: 1, color: theme.color.text, fontFamily: theme.font.medium, fontSize: theme.font.headline },
  avatar: { minWidth: theme.tapTarget, minHeight: theme.tapTarget, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.76 },
});

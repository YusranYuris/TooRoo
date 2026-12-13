import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, type Href } from 'expo-router';

import { FOUNDATION_COPY } from '../../content/foundation';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { ScreenContainer } from './ScreenContainer';
import { SecondaryButton } from './SecondaryButton';

interface PlaceholderScreenProps extends PropsWithChildren {
  title: string;
  description?: string;
  tab?: boolean;
  backTo?: Href;
}

export function PlaceholderScreen({ title, description, tab = false, backTo, children }: PlaceholderScreenProps) {
  return (
    <ScreenContainer edges={tab ? ['top', 'left', 'right'] : undefined}>
      <View style={styles.header}>
        <View style={styles.badge}><AppIcon name="home" /></View>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
        {tab && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={FOUNDATION_COPY.tabs.profile}
            onPress={() => router.navigate('/(tabs)/profile')}
            style={({ pressed }) => [styles.avatar, pressed && styles.pressed]}
          >
            <View style={[styles.badge, styles.avatarBadge]}>
              <AppIcon name="profile" color={theme.color.accentText} />
            </View>
          </Pressable>
        )}
      </View>
      <Card>
        {description && <Text style={styles.body}>{description}</Text>}
        <Text style={styles.body}>{FOUNDATION_COPY.placeholder}</Text>
      </Card>
      {children}
      {backTo && (
        <SecondaryButton
          label={FOUNDATION_COPY.back}
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace(backTo);
          }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.space(3) },
  badge: {
    backgroundColor: theme.color.surfaceAlt,
    width: theme.space(9),
    height: theme.space(9),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.chip,
  },
  title: { flex: 1, color: theme.color.text, fontFamily: theme.font.family, fontSize: theme.font.title },
  avatar: { minWidth: theme.tapTarget, minHeight: theme.tapTarget, alignItems: 'center', justifyContent: 'center' },
  avatarBadge: { backgroundColor: theme.color.accentSoft },
  pressed: { opacity: 0.76 },
  body: { color: theme.color.textMuted, fontFamily: theme.font.family, fontSize: theme.font.body },
});

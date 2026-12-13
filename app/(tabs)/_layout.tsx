import * as Haptics from 'expo-haptics';
import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FOUNDATION_COPY } from '@/content/foundation';
import { AppIcon } from '@/ui/components/AppIcon';
import { theme } from '@/ui/theme';

const { tabs } = FOUNDATION_COPY;

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const labelGrowth = theme.font.small * Math.max(0, fontScale - 1);

  return (
    <Tabs
      screenListeners={{ tabPress: () => { void Haptics.selectionAsync().catch(() => {}); } }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.color.accent,
        tabBarInactiveTintColor: theme.color.textMuted,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: [styles.bar, { height: theme.space(16) + bottom + labelGrowth }],
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen name="index" options={{ title: tabs.home, tabBarAccessibilityLabel: tabs.home, tabBarIcon: ({ color }) => <AppIcon name="home" color={color} /> }} />
      <Tabs.Screen name="log" options={{ title: tabs.log, tabBarAccessibilityLabel: tabs.log, tabBarIcon: ({ color }) => <AppIcon name="log" color={color} /> }} />
      <Tabs.Screen name="insight" options={{ title: tabs.insight, tabBarAccessibilityLabel: tabs.insight, tabBarIcon: ({ color }) => <AppIcon name="insight" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: tabs.profile, tabBarAccessibilityLabel: tabs.profile, tabBarIcon: ({ color }) => <AppIcon name="profile" color={color} /> }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: theme.color.tabBar, borderTopColor: theme.color.border, paddingTop: theme.space(1.5) },
  label: { fontFamily: theme.font.medium, fontSize: theme.font.small },
});

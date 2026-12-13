import { Outfit_400Regular } from '@expo-google-fonts/outfit/400Regular';
import { useFonts } from 'expo-font';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

import { FOUNDATION_COPY } from '@/content/foundation';
import { FoundationPreviewContext } from '@/hooks/useFoundationPreview';
import { useStoreHydration } from '@/hooks/useStoreHydration';
import { useAppStore } from '@/store/useAppStore';
import { PrimaryButton } from '@/ui/components/PrimaryButton';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { theme } from '@/ui/theme';

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ScreenContainer>
        <Text accessibilityRole="header" style={styles.error}>{FOUNDATION_COPY.error}</Text>
        <PrimaryButton label={FOUNDATION_COPY.retry} onPress={() => { void retry().catch(() => {}); }} />
      </ScreenContainer>
    </SafeAreaProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ [theme.font.family]: Outfit_400Regular });
  const hydrated = useStoreHydration();
  const hasProfile = useAppStore((state) => state.profile !== null);
  const [previewEnabled, setPreviewEnabled] = useState(false);
  const canOpenTabs = hasProfile || (__DEV__ && previewEnabled);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <StatusBar style="light" />
        {hydrated && (fontsLoaded || fontError) ? (
          <FoundationPreviewContext.Provider value={{ enabled: previewEnabled, setEnabled: setPreviewEnabled }}>
            <Stack screenOptions={{ headerShown: false, contentStyle: styles.background }}>
              <Stack.Protected guard={canOpenTabs} redirectTo={{ name: 'onboarding/welcome' }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="log/[nightDate]" />
                <Stack.Screen name="insight/reflection" />
                <Stack.Screen
                  name="insight/adaptation"
                  options={{ presentation: 'transparentModal', animation: 'none', contentStyle: styles.modal }}
                />
                <Stack.Screen name="profile/data" />
                <Stack.Screen name="profile/demo" />
              </Stack.Protected>
              <Stack.Protected guard={!canOpenTabs} redirectTo={{ name: '(tabs)' }}>
                <Stack.Screen name="onboarding/welcome" />
                <Stack.Screen name="onboarding/assessment" />
                <Stack.Screen name="onboarding/baseline" />
                <Stack.Screen name="onboarding/target" />
              </Stack.Protected>
            </Stack>
          </FoundationPreviewContext.Provider>
        ) : (
          <ScreenContainer scroll={false}>
            <ActivityIndicator color={theme.color.accentSoft} accessibilityLabel={FOUNDATION_COPY.loading} />
          </ScreenContainer>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.bg },
  background: { backgroundColor: theme.color.bg },
  modal: { backgroundColor: 'transparent' },
  error: { color: theme.color.text, fontFamily: theme.font.family, fontSize: theme.font.heading },
});

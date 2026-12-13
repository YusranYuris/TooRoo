import { Outfit_400Regular } from '@expo-google-fonts/outfit/400Regular';
import { Outfit_500Medium } from '@expo-google-fonts/outfit/500Medium';
import { Outfit_600SemiBold } from '@expo-google-fonts/outfit/600SemiBold';
import { useFonts } from 'expo-font';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

import { FOUNDATION_COPY } from '@/content/foundation';
import { useNightLifecycle } from '@/hooks/useNightLifecycle';
import { useNotificationSetup } from '@/hooks/useNotificationSetup';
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
  const [fontsLoaded, fontError] = useFonts({
    [theme.font.family]: Outfit_400Regular,
    [theme.font.medium]: Outfit_500Medium,
    [theme.font.semibold]: Outfit_600SemiBold,
  });
  const hydrated = useStoreHydration();
  const hasProfile = useAppStore((state) => state.profile !== null);
  useNotificationSetup(hydrated && hasProfile);
  useNightLifecycle(hydrated && hasProfile);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <StatusBar style="light" />
        {hydrated && (fontsLoaded || fontError) ? (
          <Stack screenOptions={{ headerShown: false, contentStyle: styles.background }}>
            <Stack.Protected guard={hasProfile} redirectTo={{ name: 'onboarding/welcome' }}>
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
            <Stack.Protected guard={!hasProfile} redirectTo={{ name: '(tabs)' }}>
              <Stack.Screen name="onboarding/welcome" />
              <Stack.Screen name="onboarding/assessment" />
              <Stack.Screen name="onboarding/baseline" />
              <Stack.Screen name="onboarding/target" />
            </Stack.Protected>
          </Stack>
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

import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { useAdaptation } from '@/hooks/useAdaptation';
import { AdaptationContent } from '@/ui/components/AdaptationContent';
import { AppIcon } from '@/ui/components/AppIcon';
import { BottomSheet } from '@/ui/components/BottomSheet';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { theme } from '@/ui/theme';

export default function Adaptation() {
  const adaptation = useAdaptation();

  return (
    <BottomSheet
      visible={adaptation.visible}
      title={COPY['adapt.title']}
      eyebrow={(
        <View style={styles.eyebrow}>
          <AppIcon name="sparkle" size={theme.space(4)} />
          <OnboardingText variant="accent">{COPY['adapt.chip']}</OnboardingText>
        </View>
      )}
      onClose={adaptation.close}
      onDismiss={() => {
        // Sudah dijawab → minggu baru dimulai, kembali ke Beranda.
        if (adaptation.answered) router.dismissTo('/(tabs)');
        else if (router.canGoBack()) router.back();
        else router.replace('/(tabs)/insight');
      }}
    >
      <AdaptationContent {...adaptation} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
});

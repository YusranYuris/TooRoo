import { router } from 'expo-router';

import { COPY } from '@/content/copy';
import { useAdaptation } from '@/hooks/useAdaptation';
import { AdaptationContent } from '@/ui/components/AdaptationContent';
import { BottomSheet } from '@/ui/components/BottomSheet';

export default function Adaptation() {
  const adaptation = useAdaptation();

  return (
    <BottomSheet
      visible={adaptation.visible}
      title={COPY['adapt.title']}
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

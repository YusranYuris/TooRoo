import { router } from 'expo-router';
import { useState } from 'react';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { BottomSheet } from '@/ui/components/BottomSheet';
import { SectionLabel } from '@/ui/components/SectionLabel';

export default function Adaptation() {
  const [visible, setVisible] = useState(true);

  return (
    <BottomSheet
      visible={visible}
      title={COPY['adapt.title']}
      onClose={() => setVisible(false)}
      onDismiss={() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(tabs)/insight');
      }}
    >
      <SectionLabel>{FOUNDATION_COPY.placeholder}</SectionLabel>
    </BottomSheet>
  );
}

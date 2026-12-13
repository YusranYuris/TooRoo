import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Insight() {
  return (
    <PlaceholderScreen title={FOUNDATION_COPY.tabs.insight} tab>
      <SecondaryButton label={COPY['ins.toReflection']} onPress={() => router.push('/insight/reflection')} />
    </PlaceholderScreen>
  );
}

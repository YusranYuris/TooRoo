import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Reflection() {
  return (
    <PlaceholderScreen backTo="/(tabs)/insight" title={COPY['ref.title']} description={COPY['ref.sub']}>
      <SecondaryButton label={COPY['ref.next']} onPress={() => router.push('/insight/adaptation')} />
    </PlaceholderScreen>
  );
}

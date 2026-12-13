import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Baseline() {
  return (
    <PlaceholderScreen backTo="/onboarding/assessment" title={COPY['ob.base.bedQ']}>
      <SecondaryButton label={COPY['ob.base.next']} onPress={() => router.push('/onboarding/target')} />
    </PlaceholderScreen>
  );
}

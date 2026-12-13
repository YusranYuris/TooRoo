import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Assessment() {
  return (
    <PlaceholderScreen backTo="/onboarding/welcome" title={FOUNDATION_COPY.assessment} description={COPY['ob.bps.contextTitle']}>
      <SecondaryButton label={COPY['ob.bps.skip']} onPress={() => router.push('/onboarding/baseline')} />
    </PlaceholderScreen>
  );
}

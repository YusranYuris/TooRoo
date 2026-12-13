import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Welcome() {
  return (
    <PlaceholderScreen title={FOUNDATION_COPY.appName} description={COPY['ob.welcome.tagline']}>
      <SecondaryButton label={COPY['ob.base.next']} onPress={() => router.push('/onboarding/assessment')} />
    </PlaceholderScreen>
  );
}

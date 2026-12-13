import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Profile() {
  return (
    <PlaceholderScreen title={FOUNDATION_COPY.tabs.profile} tab>
      <SecondaryButton label={COPY['prof.myData']} onPress={() => router.push('/profile/data')} />
      <SecondaryButton label={COPY['prof.demo']} onPress={() => router.push('/profile/demo')} />
    </PlaceholderScreen>
  );
}

import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useFoundationPreview } from '@/hooks/useFoundationPreview';
import { router } from 'expo-router';
import { SecondaryButton } from '@/ui/components/SecondaryButton';

export default function Profile() {
  const preview = useFoundationPreview();

  return (
    <PlaceholderScreen title={FOUNDATION_COPY.tabs.profile} tab>
      <SecondaryButton label={COPY['prof.myData']} onPress={() => router.push('/profile/data')} />
      <SecondaryButton label={COPY['prof.demo']} onPress={() => router.push('/profile/demo')} />
      {__DEV__ && preview.enabled && (
        <SecondaryButton label={FOUNDATION_COPY.exitPreview} onPress={() => preview.setEnabled(false)} />
      )}
    </PlaceholderScreen>
  );
}

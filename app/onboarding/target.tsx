import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useFoundationPreview } from '@/hooks/useFoundationPreview';
import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { PrimaryButton } from '@/ui/components/PrimaryButton';

export default function Target() {
  const { setEnabled } = useFoundationPreview();

  return (
    <PlaceholderScreen backTo="/onboarding/baseline" title={COPY['ob.target.title']} description={COPY['ob.target.sub']}>
      {__DEV__ && <PrimaryButton label={FOUNDATION_COPY.previewTabs} onPress={() => setEnabled(true)} />}
    </PlaceholderScreen>
  );
}

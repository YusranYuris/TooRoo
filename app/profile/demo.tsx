import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';

export default function Demo() {
  return (
    <PlaceholderScreen backTo="/(tabs)/profile" title={COPY['prof.demo']} />
  );
}

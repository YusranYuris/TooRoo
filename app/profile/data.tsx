import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { COPY } from '@/content/copy';

export default function Data() {
  return (
    <PlaceholderScreen backTo="/(tabs)/profile" title={COPY['prof.myData']} />
  );
}

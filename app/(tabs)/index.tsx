import { PlaceholderScreen } from '@/ui/components/PlaceholderScreen';
import { FOUNDATION_COPY } from '@/content/foundation';
import { NotificationDeferSheet } from '@/ui/components/NotificationDeferSheet';

export default function Home() {
  return (
    <>
      <PlaceholderScreen title={FOUNDATION_COPY.tabs.home} tab />
      <NotificationDeferSheet />
    </>
  );
}

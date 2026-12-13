import { router, type Href } from 'expo-router';

import { FOUNDATION_COPY } from '../../content/foundation';
import { SecondaryButton } from './SecondaryButton';

export function BackButton({ fallback }: { fallback: Href }) {
  return (
    <SecondaryButton
      label={FOUNDATION_COPY.back}
      onPress={() => {
        if (router.canGoBack()) router.back();
        else router.replace(fallback);
      }}
    />
  );
}

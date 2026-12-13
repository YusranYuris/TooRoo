import { router, useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';

import { useOnboardingRoute } from './useOnboardingRoute';

/**
 * Melanjutkan onboarding dari layar awal. `<Redirect>` hanya mencoba sekali saat layar muncul;
 * pada cold start navigator belum siap, perintahnya hilang, dan layar tetap kosong.
 */
export function useResumeOnboarding(): boolean {
  const resume = useOnboardingRoute('welcome');
  const navigatorKey = useRootNavigationState()?.key;

  useEffect(() => {
    if (!resume || !navigatorKey) return;
    const frame = requestAnimationFrame(() => router.replace(resume));
    return () => cancelAnimationFrame(frame);
  }, [navigatorKey, resume]);

  return resume !== null;
}

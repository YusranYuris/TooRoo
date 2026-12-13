import { useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';

import { listenForNotificationResponses } from '../notifications/responses';
import { setupNotifications } from '../notifications/setup';

export function useNotificationSetup(canNavigate: boolean) {
  const navigationKey = useRootNavigationState()?.key;

  useEffect(() => {
    void setupNotifications().catch(() => {});
  }, []);

  useEffect(() => {
    if (canNavigate && navigationKey) return listenForNotificationResponses();
  }, [canNavigate, navigationKey]);
}

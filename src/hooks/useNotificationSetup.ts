import { useEffect } from 'react';

import { listenForTestNotificationResponses } from '../notifications/responses';
import { setupNotifications } from '../notifications/setup';

export function useNotificationSetup() {
  useEffect(() => {
    void setupNotifications().catch(() => {});
    return listenForTestNotificationResponses();
  }, []);
}

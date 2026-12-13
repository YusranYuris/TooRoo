import { useRef, useState } from 'react';

import { scheduleTestNotification, type NotificationTestResult } from '../notifications/scheduler';

export function useNotificationTest() {
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<NotificationTestResult>();

  const run = () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setResult(undefined);

    void scheduleTestNotification()
      .then(setResult)
      .catch(() => setResult('failed'))
      .finally(() => {
        inFlight.current = false;
        setPending(false);
      });
  };

  return { pending, result, run };
}

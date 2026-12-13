import { useRef, useState } from 'react';

import type { DemoNotificationKind } from '../demo/nightDemo';
import { requestNotificationPermission } from '../notifications/setup';
import { useAppStore } from '../store/useAppStore';

type DemoResult = 'scheduled' | 'enabled' | 'denied' | 'failed';

export function useDemoNotifications() {
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<DemoResult>();
  const clockShifted = useAppStore((state) => state.demo.clockOffsetMs !== 0);
  const sendDemoNotification = useAppStore((state) => state.sendDemoNotification);
  const resetDemoClock = useAppStore((state) => state.resetDemoClock);

  async function send(kind: DemoNotificationKind): Promise<DemoResult> {
    if (await requestNotificationPermission() !== 'granted') return 'denied';
    const { settings, setNotificationsEnabled } = useAppStore.getState();
    // Mengaktifkan memicu penjadwalan ulang, jadi notifikasi demo dikirim pada ketukan berikutnya.
    if (!settings.notificationsEnabled) {
      setNotificationsEnabled(true);
      return 'enabled';
    }
    return await sendDemoNotification(kind) ? 'scheduled' : 'failed';
  }

  function run(kind: DemoNotificationKind) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setResult(undefined);
    void send(kind)
      .then(setResult)
      .catch(() => setResult('failed'))
      .finally(() => {
        inFlight.current = false;
        setPending(false);
      });
  }

  function reset() {
    setResult(undefined);
    void resetDemoClock().catch(() => setResult('failed'));
  }

  return { pending, result, clockShifted, run, reset };
}

import { useState } from 'react';

import type { DEMO_COPY } from '../content/demo';
import type { DemoScenario } from '../demo/seed';
import { useAppStore } from '../store/useAppStore';

const CLOSE_MESSAGES = { ready: 'weekReady', paused: 'weekPaused', none: 'weekNone' } as const;

export function useDemoData() {
  const seedDemoData = useAppStore((state) => state.seedDemoData);
  const closeDemoWeek = useAppStore((state) => state.closeDemoWeek);
  const [message, setMessage] = useState<keyof typeof DEMO_COPY>();

  return {
    message,
    seed: (scenario: DemoScenario) => setMessage(seedDemoData(scenario) ? 'seeded' : 'seedFailed'),
    closeWeek: () => setMessage(CLOSE_MESSAGES[closeDemoWeek()]),
  };
}

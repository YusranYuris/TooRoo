import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { HOME_RULES } from '../config/rules';
import { now } from '../domain/clock';
import { useAppStore } from '../store/useAppStore';

export function useNow(): Date {
  const clockOffsetMs = useAppStore((state) => state.demo.clockOffsetMs);
  const [at, setAt] = useState(now);

  useEffect(() => {
    const tick = () => setAt(now());
    const first = setTimeout(tick, 0);
    const interval = setInterval(tick, HOME_RULES.REFRESH_MS);
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') tick();
    });
    return () => {
      clearTimeout(first);
      clearInterval(interval);
      subscription?.remove();
    };
  }, [clockOffsetMs]);

  return at;
}

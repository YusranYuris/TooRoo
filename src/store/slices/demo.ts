import type { StateCreator } from 'zustand';

import { prepareDemoNight, type DemoNotificationKind } from '../../demo/nightDemo';
import { now, setClockOffset } from '../../domain/clock';
import { toNight } from '../../domain/time';
import type { AppState } from '../../domain/types';
import { scheduleDemoNotification } from '../../notifications/scheduler';
import type { AppStore } from '../useAppStore';

export interface DemoSlice extends Pick<AppState, 'demo'> {
  sendDemoNotification: (kind: DemoNotificationKind) => Promise<boolean>;
  resetDemoClock: () => Promise<void>;
}

export const createDemoSlice: StateCreator<AppStore, [], [], DemoSlice> = (set, get) => ({
  demo: { clockOffsetMs: 0 },
  sendDemoNotification: async (kind) => {
    const prepared = prepareDemoNight(get(), now(), kind);
    if (!prepared) return false;
    const { night, shiftMs } = prepared;
    const clockOffsetMs = get().demo.clockOffsetMs + shiftMs;
    setClockOffset(clockOffsetMs);
    set(({ nights }) => ({ demo: { clockOffsetMs }, nights: { ...nights, [night.nightDate]: night } }));
    // scheduleDemoNotification menjadwal ulang dulu, jadi di sini cukup transisinya.
    get().applyTimeTransitions();
    return scheduleDemoNotification(get, (update) => set(update), night.nightDate, kind);
  },
  // Kembali ke jam HP dan buang record malam yang dipakai demo.
  resetDemoClock: async () => {
    const demoNight = toNight(now())?.nightDate;
    setClockOffset(0);
    set(({ nights }) => {
      const rest = { ...nights };
      if (demoNight) delete rest[demoNight];
      return { demo: { clockOffsetMs: 0 }, nights: rest };
    });
    await get().tick();
  },
});

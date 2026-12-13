import type { StateCreator } from 'zustand';

import { prepareDemoNight, type DemoNotificationKind } from '../../demo/nightDemo';
import { seedDemo, type DemoScenario } from '../../demo/seed';
import { now, setClockOffset } from '../../domain/clock';
import { toNight } from '../../domain/time';
import type { AppState } from '../../domain/types';
import { closeWeekNow } from '../../domain/weekClose';
import { scheduleDemoNotification } from '../../notifications/scheduler';
import type { AppStore } from '../useAppStore';

export interface DemoSlice extends Pick<AppState, 'demo'> {
  sendDemoNotification: (kind: DemoNotificationKind) => Promise<boolean>;
  resetDemoClock: () => Promise<void>;
  seedDemoData: (scenario: DemoScenario) => boolean;
  /** `ready` = sudah/berhasil ditutup, `paused` = jadi minggu jeda, `none` = belum ada malam lewat. */
  closeDemoWeek: () => 'ready' | 'paused' | 'none';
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
  seedDemoData: (scenario) => {
    // Data dummy disusun relatif ke jam asli HP.
    setClockOffset(0);
    set({ demo: { clockOffsetMs: 0 } });
    const patch = seedDemo(get(), scenario, now());
    if (!patch) return false;
    // Salinan profil membuat penjadwalan yang masih berjalan tidak menulis balik malam lama.
    set(({ profile }) => ({ ...patch, profile: profile && { ...profile } }));
    void get().tick().catch(() => {});
    return true;
  },
  closeDemoWeek: () => {
    if (get().weeks.at(-1)?.state === 'ready') return 'ready';
    const patch = closeWeekNow(get(), now());
    if (!patch) return 'none';
    set(patch);
    void get().tick().catch(() => {});
    return patch.weeks.at(-1)?.state === 'ready' ? 'ready' : 'paused';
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

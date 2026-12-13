import AsyncStorage from '@react-native-async-storage/async-storage';

import { now } from '../../domain/clock';
import { appStoreReady, useAppStore } from '../useAppStore';

const STORE_KEY = 'tooroo-store-v1';

test('memulai dari state kosong, lalu menyimpan dan memulihkan offset demo', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  expect(initial).toEqual({
    profile: null,
    settings: { notificationsEnabled: false, nudgeEnabled: true },
    goal: null,
    nights: {},
    weeks: [],
    demo: { clockOffsetMs: 0 },
  });

  const demo = { clockOffsetMs: 60_000 };
  const start = new Date('2026-01-15T00:00:00Z');
  jest.useFakeTimers().setSystemTime(start);
  try {
    useAppStore.setState({ demo });
    const saved = await AsyncStorage.getItem(STORE_KEY);
    expect(saved).not.toBeNull();
    expect(JSON.parse(saved ?? '')).toEqual({
      state: { ...initial, demo },
      version: 1,
    });

    useAppStore.setState(initial, true);
    await AsyncStorage.setItem(STORE_KEY, saved ?? '');
    await useAppStore.persist.rehydrate();

    expect(useAppStore.getState().demo).toEqual(demo);
    expect(now().getTime()).toBe(start.getTime() + demo.clockOffsetMs);
  } finally {
    useAppStore.setState(initial, true);
    await useAppStore.persist.clearStorage();
    jest.useRealTimers();
  }
});

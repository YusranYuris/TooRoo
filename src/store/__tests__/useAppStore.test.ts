import AsyncStorage from '@react-native-async-storage/async-storage';

import { now } from '../../domain/clock';
import { appStoreReady, useAppStore } from '../useAppStore';

const STORE_KEY = 'tooroo-store-v1';

test('memulai dari state kosong, lalu menyimpan dan memulihkan offset demo', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  expect(initial).toMatchObject({
    profile: null,
    settings: { notificationsEnabled: false, nudgeEnabled: true },
    goal: null,
    nights: {},
    weeks: [],
    demo: { clockOffsetMs: 0 },
    onboarding: { step: 'welcome', bpsIndex: 0 },
  });

  const demo = { clockOffsetMs: 60_000 };
  const start = new Date('2026-01-15T00:00:00Z');
  jest.useFakeTimers().setSystemTime(start);
  try {
    useAppStore.setState({ demo });
    const saved = await AsyncStorage.getItem(STORE_KEY);
    expect(saved).not.toBeNull();
    expect(JSON.parse(saved ?? '')).toEqual({
      state: { ...JSON.parse(JSON.stringify(initial)), demo },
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

test('asesmen bisa dipulihkan dan target menyimpan profil, minggu, dan tujuan sekaligus', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  jest.useFakeTimers().setSystemTime(new Date(2026, 11, 13, 1));
  try {
    initial.beginAssessment(false);
    initial.updateOnboarding({ bpsAnswers: [4, null, null, null, null, null, null, null, null], bpsIndex: 1 });
    const saved = await AsyncStorage.getItem(STORE_KEY);
    expect(saved).not.toBeNull();

    useAppStore.setState(initial, true);
    await AsyncStorage.setItem(STORE_KEY, saved ?? '');
    await useAppStore.persist.rehydrate();
    expect(useAppStore.getState()).toMatchObject({ profile: null, onboarding: { step: 'assessment', bpsIndex: 1 } });
    expect(useAppStore.getState().onboarding.bpsAnswers[0]).toBe(4);

    initial.updateOnboarding({ step: 'target', bpsSkipped: true, baselineBedtimeMin: 420 });
    expect(initial.finishOnboarding()).toBe(true);
    expect(initial.finishOnboarding()).toBe(false);
    expect(useAppStore.getState()).toMatchObject({
      profile: { bpsSkipped: true, bpsScore: null, finalTargetMin: 300, retreatCapMin: 420 },
      goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 },
      weeks: [{ index: 1, startNightDate: '2026-12-13', targetMin: 405, state: 'running' }],
    });
  } finally {
    useAppStore.setState(initial, true);
    await useAppStore.persist.clearStorage();
    jest.useRealTimers();
  }
});

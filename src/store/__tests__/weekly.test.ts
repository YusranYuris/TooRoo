import { createPendingNight } from '../../domain/nights';
import { createFirstWeek } from '../../domain/onboarding';
import { shiftNightDate } from '../../domain/time';
import type { Night } from '../../domain/types';
import { rescheduleAll } from '../../notifications/scheduler';
import { appStoreReady, useAppStore } from '../useAppStore';

jest.mock('../../notifications/scheduler', () => ({
  rescheduleAll: jest.fn().mockResolvedValue(undefined),
  scheduleDemoNotification: jest.fn(),
  cancelAllNotifications: jest.fn().mockResolvedValue(undefined),
}));

test('tutup minggu → temuan → niat → keputusan → minggu baru + jadwal ulang', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  jest.useFakeTimers().setSystemTime(new Date(2026, 11, 8, 9));
  try {
    const nights = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((index) => {
      const nightDate = shiftNightDate('2026-12-01', index);
      const late = index > 3;
      const night: Night = {
        ...createPendingNight(nightDate, 405), status: 'confirmed', actualMin: late ? 450 : 400,
        hit: !late, triggerId: late ? 'scroll' : null,
      };
      return [nightDate, night];
    }));
    useAppStore.setState({
      profile: {
        onboardedAt: new Date(2026, 11, 1, 19).toISOString(), bpsAnswers: [], bpsScore: null, bpsSkipped: true,
        baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
        finalTargetMin: 300, retreatCapMin: 420,
      },
      goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 },
      weeks: [createFirstWeek(new Date(2026, 11, 1, 19), 405)],
      nights,
    });
    const state = () => useAppStore.getState();

    state().advanceWeek();
    expect(state().weeks[0]).toMatchObject({ state: 'ready', band: 'mid' });

    // Niat baru bisa disimpan setelah temuan dijawab.
    state().chooseIntention('i_scroll_1');
    expect(state().weeks[0].intention).toBeNull();
    state().answerWeekFinding(true);
    state().chooseIntention('i_scroll_1');
    expect(state().weeks[0].intention).toEqual({ id: 'i_scroll_1', triggerId: 'scroll' });

    jest.mocked(rescheduleAll).mockClear();
    expect(state().decideWeek('acknowledge')).toBe(true);
    expect(state().weeks).toHaveLength(2);
    expect(state().weeks[1]).toMatchObject({ state: 'running', targetMin: 405 });
    expect(rescheduleAll).toHaveBeenCalledTimes(1);
  } finally {
    useAppStore.setState(initial, true);
    jest.useRealTimers();
  }
});

test('tick menutup minggu, membuat malam ini, lalu menjadwal ulang', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  jest.useFakeTimers().setSystemTime(new Date(2026, 11, 8, 13));
  try {
    const nights = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((index) => {
      const nightDate = shiftNightDate('2026-12-01', index);
      // Malam terakhir belum dikonfirmasi; sudah lewat pukul 12.00.
      const night: Night = index === 6 ? createPendingNight(nightDate, 405)
        : { ...createPendingNight(nightDate, 405), status: 'confirmed', actualMin: 400, hit: true };
      return [nightDate, night];
    }));
    useAppStore.setState({
      profile: {
        onboardedAt: new Date(2026, 11, 1, 19).toISOString(), bpsAnswers: [], bpsScore: null, bpsSkipped: true,
        baselineBedtimeMin: 420, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false,
        finalTargetMin: 300, retreatCapMin: 420,
      },
      goal: { currentTargetMin: 405, history: [], consecutiveLowWeeks: 0 },
      weeks: [createFirstWeek(new Date(2026, 11, 1, 19), 405)],
      nights,
    });
    jest.mocked(rescheduleAll).mockClear();

    await useAppStore.getState().tick();

    const state = useAppStore.getState();
    expect(state.nights['2026-12-07'].status).toBe('provisional');
    expect(state.weeks[0]).toMatchObject({ state: 'ready', validCount: 6, band: 'high' });
    expect(state.nights['2026-12-08']).toMatchObject({ status: 'pending', targetMin: 405 });
    expect(rescheduleAll).toHaveBeenCalled();
  } finally {
    useAppStore.setState(initial, true);
    jest.useRealTimers();
  }
});

test('isi data dummy lalu hapus semua data', async () => {
  await appStoreReady;
  const initial = useAppStore.getState();
  jest.useFakeTimers().setSystemTime(new Date(2026, 11, 13, 13));
  try {
    const state = () => useAppStore.getState();
    state().beginAssessment(false);
    state().updateOnboarding({ step: 'target', bpsSkipped: true, baselineBedtimeMin: 420 });
    state().finishOnboarding();

    expect(state().seedDemoData('heavyHabit')).toBe(true);
    expect(state().weeks[0]).toMatchObject({ state: 'ready', band: 'low' });
    expect(state().closeDemoWeek()).toBe('ready');
    // Skenario bisa diganti tanpa onboarding ulang.
    expect(state().seedDemoData('smooth')).toBe(true);
    expect(state().weeks[0]).toMatchObject({ state: 'ready', band: 'high' });
    expect(state().goal).toMatchObject({ currentTargetMin: 405, consecutiveLowWeeks: 0 });

    await state().deleteAllData();
    expect(state()).toMatchObject({
      profile: null, goal: null, nights: {}, weeks: [],
      settings: { notificationsEnabled: false, nudgeEnabled: true },
      onboarding: { step: 'welcome' },
    });
  } finally {
    useAppStore.setState(initial, true);
    jest.useRealTimers();
  }
});

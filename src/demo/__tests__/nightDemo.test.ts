import { PermissionStatus } from 'expo';
import * as Notifications from 'expo-notifications';

import { now, setClockOffset } from '../../domain/clock';
import { needsTrigger } from '../../domain/nights';
import { minOfDayToNightMin, toMinOfDay } from '../../domain/time';
import { appStoreReady, useAppStore } from '../../store/useAppStore';

const DATE = '2026-12-13';

function onboard(notifications: boolean, baselineBedtimeMin = 390) {
  const store = useAppStore.getState();
  store.beginAssessment(notifications);
  store.updateOnboarding({ step: 'target', bpsSkipped: true, baselineBedtimeMin });
  store.finishOnboarding();
}

async function withClock(at: Date, run: () => Promise<void>) {
  await appStoreReady;
  const initial = useAppStore.getState();
  jest.useFakeTimers().setSystemTime(at);
  try {
    await run();
  } finally {
    setClockOffset(0);
    useAppStore.setState(initial, true);
    await useAppStore.persist.clearStorage();
    jest.useRealTimers();
  }
}

test('demo siang hari menggeser jam ke malam, menjadwalkan pada jam HP, dan bisa dikembalikan', async () => {
  const noon = new Date(2026, 11, 13, 13);
  await withClock(noon, async () => {
    jest.mocked(Notifications.getPermissionsAsync).mockResolvedValue({
      status: PermissionStatus.GRANTED, granted: true, canAskAgain: true, expires: 'never',
    });
    const schedule = jest.mocked(Notifications.scheduleNotificationAsync);
    onboard(true);

    await expect(useAppStore.getState().sendDemoNotification('reminder')).resolves.toBe(true);
    // Target 00.15, jadi jam aplikasi = 23.45 (waktu reminder).
    expect(useAppStore.getState().demo.clockOffsetMs).toBe(new Date(2026, 11, 13, 23, 45).getTime() - noon.getTime());
    const reminders = schedule.mock.calls.filter(([request]) => request.content.data?.kind === 'reminder'
      && request.content.data?.nightDate === DATE);
    expect(reminders).toHaveLength(1);
    expect(reminders[0]?.[0].trigger).toMatchObject({ date: new Date(noon.getTime() + 10_000) });

    expect(useAppStore.getState().recordDeferral(DATE, 15, 'reminder')).toBe(true);
    await expect(useAppStore.getState().sendDemoNotification('nudge')).resolves.toBe(true);
    expect(useAppStore.getState().nights[DATE]?.deferrals).toHaveLength(1);
    expect(useAppStore.getState().recordReady(DATE, 'nudge')).toBe(true);

    await useAppStore.getState().resetDemoClock();
    expect(useAppStore.getState().demo.clockOffsetMs).toBe(0);
    expect(useAppStore.getState().nights[DATE]?.readyAt ?? null).toBeNull();
  });
});

test('lewati malam bisa dibatalkan sebelum reminder', async () => {
  await withClock(new Date(2026, 11, 13, 20), async () => {
    onboard(false);
    expect(useAppStore.getState().skipNight(DATE)).toBe(true);
    expect(useAppStore.getState().nights[DATE]?.status).toBe('skipped');
    expect(useAppStore.getState().unskipNight(DATE)).toBe(true);
    expect(useAppStore.getState().nights[DATE]?.status).toBe('pending');
  });
});

test('simulasi log pagi: konfirmasi, lalu pemicu tersimpan', async () => {
  await withClock(new Date(2026, 11, 13, 13), async () => {
    onboard(false);
    // Baru onboarding hari ini, jadi jam aplikasi maju ke besok pukul 07.15.
    await useAppStore.getState().sendDemoNotification('morning');
    expect(now()).toEqual(new Date(2026, 11, 14, 7, 15));

    // Membuka lalu menutup app di pagi hari tidak menggeser dugaan.
    useAppStore.getState().recordAppBackground();
    expect(useAppStore.getState().confirmLastNight(DATE)).toBe(true);
    const night = useAppStore.getState().nights[DATE];
    expect(night).toMatchObject({ status: 'confirmed', hit: false });
    expect(night?.actualMin).toBe((night?.targetMin ?? 0) + 30);

    expect(useAppStore.getState().saveTrigger(DATE, 'scroll', '  ')).toBe(true);
    expect(useAppStore.getState().nights[DATE]).toMatchObject({ triggerId: 'scroll', triggerNote: null });
    expect(useAppStore.getState().skipTrigger(DATE)).toBe(false);
  });
});

test.each([
  ['Ya, tepat (dugaan = target + 30)', undefined, 435],
  ['Ubah 01.05', minOfDayToNightMin(toMinOfDay(1, 5)), 425],
  ['Ubah 03.00', minOfDayToNightMin(toMinOfDay(3, 0)), 540],
])('target 00.45, log pagi "%s" memunculkan pemicu', async (_label, picked, actualMin) => {
  await withClock(new Date(2026, 11, 13, 13), async () => {
    onboard(false, 420);
    await useAppStore.getState().sendDemoNotification('morning');
    expect(useAppStore.getState().confirmLastNight(DATE, picked)).toBe(true);

    const night = useAppStore.getState().nights[DATE];
    expect(night).toMatchObject({ nightDate: DATE, targetMin: 405, status: 'confirmed', actualMin, hit: false });
    expect(night && needsTrigger(night)).toBe(true);
  });
});

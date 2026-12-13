import { PermissionStatus } from 'expo';
import * as Notifications from 'expo-notifications';

import { DEMO_NOTIFICATION_DELAY_SECONDS } from '../../config/rules';
import { createPendingNight } from '../../domain/nights';
import { createFirstWeek } from '../../domain/onboarding';
import type { AppState } from '../../domain/types';
import { rescheduleAll, scheduleTestNotification, TEST_NOTIFICATION_KIND } from '../scheduler';

const getPermissions = jest.mocked(Notifications.getPermissionsAsync);
const requestPermissions = jest.mocked(Notifications.requestPermissionsAsync);
const scheduleNotification = jest.mocked(Notifications.scheduleNotificationAsync);

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  jest.useRealTimers();
});

test('izin yang ditolak tidak membuat jadwal', async () => {
  getPermissions.mockResolvedValueOnce({
    status: PermissionStatus.UNDETERMINED,
    granted: false,
    canAskAgain: true,
    expires: 'never',
  });
  requestPermissions.mockResolvedValueOnce({
    status: PermissionStatus.DENIED,
    granted: false,
    canAskAgain: false,
    expires: 'never',
  });

  await expect(scheduleTestNotification()).resolves.toBe('denied');
  expect(requestPermissions).toHaveBeenCalledTimes(1);
  expect(scheduleNotification).not.toHaveBeenCalled();
});

test('menjadwalkan notifikasi lokal berkategori night saat izin sudah aktif', async () => {
  const start = new Date('2026-12-13T12:00:00Z');
  jest.useFakeTimers().setSystemTime(start);
  getPermissions.mockResolvedValueOnce({
    status: PermissionStatus.GRANTED,
    granted: true,
    canAskAgain: true,
    expires: 'never',
  });

  await expect(scheduleTestNotification()).resolves.toBe('scheduled');
  expect(requestPermissions).not.toHaveBeenCalled();
  expect(scheduleNotification).toHaveBeenCalledWith({
    content: expect.objectContaining({
      categoryIdentifier: 'night',
      data: { kind: TEST_NOTIFICATION_KIND },
    }),
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(start.getTime() + DEMO_NOTIFICATION_DELAY_SECONDS * 1000),
      channelId: 'default',
    },
  });
});

test('dua refresh berurutan mengganti jadwal lama tanpa menggandakan entri atau nudge', async () => {
  const at = new Date(2026, 11, 13, 20);
  jest.useFakeTimers().setSystemTime(at);
  const permission = { status: PermissionStatus.GRANTED, granted: true, canAskAgain: true, expires: 'never' as const };
  getPermissions.mockResolvedValueOnce(permission).mockResolvedValueOnce(permission);
  let id = 0;
  scheduleNotification.mockImplementation(async () => String(++id));
  const skipped = '2026-12-14';
  let state: AppState = {
    profile: {
      onboardedAt: at.toISOString(), bpsAnswers: [], bpsScore: null, bpsSkipped: true,
      baselineBedtimeMin: 345, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false, finalTargetMin: 300, retreatCapMin: 345,
    },
    settings: { notificationsEnabled: true, nudgeEnabled: true },
    goal: { currentTargetMin: 330, history: [], consecutiveLowWeeks: 0 },
    nights: { [skipped]: { ...createPendingNight(skipped, 330), status: 'skipped' } },
    weeks: [createFirstWeek(at, 330)],
    demo: { clockOffsetMs: 0 },
  };
  const refresh = () => rescheduleAll(() => state, (update) => { state = { ...state, ...update(state) }; });

  try {
    await Promise.all([refresh(), refresh()]);
    expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalledTimes(2);
    expect(scheduleNotification).toHaveBeenCalledTimes(12);
    expect(state.nights[skipped].scheduled).toEqual([]);
    expect(state.nights['2026-12-13'].scheduled.map(({ id, kind }) => ({ id, kind }))).toEqual([
      { id: '7', kind: 'morning' }, { id: '8', kind: 'reminder' }, { id: '9', kind: 'nudge' },
    ]);
    expect(state.nights['2026-12-15'].scheduled).toHaveLength(3);
    expect(state.nights['2026-12-13'].nudgeMessageIds[0]).not.toBe(state.nights['2026-12-15'].nudgeMessageIds[0]);
    expect(scheduleNotification.mock.calls[2]?.[0].content.data?.messageId)
      .toBe(scheduleNotification.mock.calls[8]?.[0].content.data?.messageId);
  } finally {
    scheduleNotification.mockResolvedValue('test-notification');
  }
});

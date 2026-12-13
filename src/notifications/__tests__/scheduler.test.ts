import { PermissionStatus } from 'expo';
import * as Notifications from 'expo-notifications';

import { DEMO_NOTIFICATION_DELAY_SECONDS } from '../../config/rules';
import { scheduleTestNotification, TEST_NOTIFICATION_KIND } from '../scheduler';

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

import * as Notifications from 'expo-notifications';

import { requestNotificationPermission } from '../setup';

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

test('tetap memeriksa izin Android saat pengaturan channel gagal', async () => {
  jest.mocked(Notifications.setNotificationChannelAsync).mockRejectedValueOnce(new Error('Channel unavailable'));

  await expect(requestNotificationPermission()).resolves.toBe('denied');
  expect(Notifications.setNotificationChannelAsync).toHaveBeenCalledWith(
    'default',
    expect.objectContaining({ importance: Notifications.AndroidImportance.HIGH }),
  );
  expect(Notifications.getPermissionsAsync).toHaveBeenCalledTimes(1);
  expect(Notifications.requestPermissionsAsync).toHaveBeenCalledTimes(1);
  expect(Notifications.setNotificationCategoryAsync).toHaveBeenCalledTimes(2);
});

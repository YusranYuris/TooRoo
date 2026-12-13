import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { COPY } from '../content/copy';
import { FOUNDATION_COPY } from '../content/foundation';

export const SUPPORTS_LOCAL_NOTIFICATIONS = Platform.OS === 'android' || Platform.OS === 'ios';
export const NOTIFICATION_CHANNEL_ID = 'default';
export const NIGHT_NOTIFICATION_CATEGORY = 'night';
export const LAST_NIGHT_NOTIFICATION_CATEGORY = 'night_last';

const READY_ACTION: Notifications.NotificationAction = {
  identifier: 'READY',
  buttonTitle: COPY['notif.action.ready'],
  options: { opensAppToForeground: true },
};

const LATER_ACTION: Notifications.NotificationAction = {
  identifier: 'LATER',
  buttonTitle: COPY['notif.action.later'],
  options: { opensAppToForeground: true },
};

let setupPromise: Promise<boolean> | undefined;

async function configureNotifications(): Promise<boolean> {
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: Platform.OS === 'android',
        shouldSetBadge: false,
      }),
    });

    if (Platform.OS === 'android') {
      await registerAndroidChannel();
    }

    // iOS replaces the category set, so register each category in sequence.
    await registerCategory(NIGHT_NOTIFICATION_CATEGORY, [READY_ACTION, LATER_ACTION]);
    await registerCategory(LAST_NIGHT_NOTIFICATION_CATEGORY, [READY_ACTION]);
    return true;
  } catch {
    return false;
  }
}

async function registerAndroidChannel(): Promise<void> {
  try {
    await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL_ID, {
      name: FOUNDATION_COPY.appName,
      importance: Notifications.AndroidImportance.HIGH,
    });
  } catch {
    // Expo Go can reject channel setup. Expo uses its fallback if the channel is missing.
  }
}

async function registerCategory(identifier: string, actions: Notifications.NotificationAction[]): Promise<void> {
  try {
    await Notifications.setNotificationCategoryAsync(identifier, actions);
  } catch {
    // Ordinary taps remain available on devices without action buttons.
  }
}

export function setupNotifications(): Promise<boolean> {
  if (!SUPPORTS_LOCAL_NOTIFICATIONS) return Promise.resolve(false);

  setupPromise ??= configureNotifications().then((ready) => {
    if (!ready) setupPromise = undefined;
    return ready;
  });
  return setupPromise;
}

type NotificationPermissionResult = 'granted' | 'denied' | 'setupFailed' | 'permissionFailed';

export async function requestNotificationPermission(): Promise<NotificationPermissionResult> {
  try {
    // Android must have a notification channel before requesting permission.
    if (!await setupNotifications()) return 'setupFailed';

    const current = await Notifications.getPermissionsAsync();
    if (allowsNotifications(current)) return 'granted';
    if (!current.canAskAgain) return 'denied';

    const requested = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowBadge: false, allowSound: false },
    });
    return allowsNotifications(requested) ? 'granted' : 'denied';
  } catch {
    return 'permissionFailed';
  }
}

export async function hasNotificationPermission(): Promise<boolean | null> {
  try {
    return allowsNotifications(await Notifications.getPermissionsAsync());
  } catch {
    return null;
  }
}

export function allowsNotifications(permission: Notifications.NotificationPermissionsStatus): boolean {
  return permission.granted
    || permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

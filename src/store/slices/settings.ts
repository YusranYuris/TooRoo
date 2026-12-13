import type { AppState } from '../../domain/types';

export const createSettingsSlice = (): Pick<AppState, 'settings'> => ({
  settings: { notificationsEnabled: false, nudgeEnabled: true },
});

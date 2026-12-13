import type { AppState } from '../../domain/types';

export const createOnboardingSlice = (): Pick<AppState, 'profile'> => ({ profile: null });

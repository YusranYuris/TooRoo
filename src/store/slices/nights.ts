import type { AppState } from '../../domain/types';

export const createNightsSlice = (): Pick<AppState, 'nights'> => ({ nights: {} });

import type { AppState } from '../../domain/types';

export const createWeeklySlice = (): Pick<AppState, 'goal' | 'weeks'> => ({ goal: null, weeks: [] });

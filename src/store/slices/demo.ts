import type { AppState } from '../../domain/types';

export const createDemoSlice = (): Pick<AppState, 'demo'> => ({ demo: { clockOffsetMs: 0 } });

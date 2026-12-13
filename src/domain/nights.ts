import type { Night, NightDate, NightMin } from './types';

export function createPendingNight(nightDate: NightDate, targetMin: NightMin): Night {
  return {
    nightDate,
    targetMin,
    status: 'pending',
    reminderResponse: null,
    readyAt: null,
    deferrals: [],
    scheduled: [],
    nudgeMessageIds: [],
    lastAppBackgroundAt: null,
    guessMin: null,
    actualMin: null,
    hit: null,
    triggerId: null,
    triggerNote: null,
    triggerSkipped: false,
  };
}

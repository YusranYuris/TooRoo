import { TRIGGERS, type TriggerId } from '../content/triggers';
import { RULES } from '../config/rules';
import type { Night, NightDate } from './types';

/** Titik grafik: selisih menit dari target. `null` = malam tanpa data terkonfirmasi. */
export function deviationPoints(nightDates: readonly NightDate[], nights: readonly Night[]) {
  return nightDates.slice(-RULES.WEEK_LENGTH_NIGHTS).map((nightDate) => {
    const night = nights.find((entry) => entry.nightDate === nightDate);
    const delta = night?.status === 'confirmed' && night.actualMin !== null
      ? night.actualMin - night.targetMin : null;
    return { nightDate, delta };
  });
}

/** Jumlah malam per chip, dikelompokkan menurut kendali. "Lainnya" tidak dihitung. */
export function triggerGroups(nights: readonly Night[]) {
  const count = (id: TriggerId) => nights.filter((night) => (
    night.status === 'confirmed' && night.triggerId === id
  )).length;
  const group = (control: 'controllable' | 'hard') => {
    const items = TRIGGERS.filter((trigger) => trigger.control === control)
      .map(({ id }) => ({ id, count: count(id) }));
    return { control, items, total: items.reduce((sum, item) => sum + item.count, 0) };
  };
  return [group('controllable'), group('hard')];
}

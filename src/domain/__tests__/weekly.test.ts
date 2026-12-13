import { createPendingNight } from '../nights';
import { createFirstWeek } from '../onboarding';
import { shiftNightDate } from '../time';
import type { AppState, Night } from '../types';
import { computeBand, findTriggers, hardShare, weekReadiness, weekStats } from '../weekly';

const START = '2026-12-01';
const week = createFirstWeek(new Date(2026, 11, 1, 20), 330);
const date = (index: number) => shiftNightDate(START, index);
/** Pukul `hour` pada pagi setelah malam ke-`index` (0 = malam pertama). */
const morningAfter = (index: number, hour = 13) => new Date(2026, 11, 2 + index, hour);

const night = (index: number, patch: Partial<Night> = {}): Night => ({
  ...createPendingNight(date(index), 330),
  status: 'confirmed',
  actualMin: 330,
  ...patch,
});
const skipped: Partial<Night> = { status: 'skipped', actualMin: null };

/** Satu huruf per malam: C = confirmed, S = skipped, P = pending, - = tanpa record. */
function nightsFrom(pattern: string): AppState['nights'] {
  return Object.fromEntries([...pattern].flatMap((code, index) => {
    if (code === '-') return [];
    const patch = code === 'S' ? skipped : code === 'P' ? { status: 'pending' as const, actualMin: null } : {};
    return [[date(index), night(index, patch)]];
  }));
}

describe('tabel 02 §8: pita', () => {
  test.each([
    [5, 7, 'high'],
    [4, 7, 'mid'],
    [2, 5, 'mid'],
    [1, 4, 'low'],
  ])('%i hit dari %i valid → %s', (hits, valid, band) => {
    expect(computeBand(hits, valid)).toBe(band);
  });

  test('2 hit dari 5 valid dengan 2 malam dilewati', () => {
    const list = Array.from({ length: 7 }, (_, index) => night(
      index,
      index < 2 ? {} : index < 5 ? { actualMin: 400 } : skipped,
    ));
    const { hitCount, validCount } = weekStats(list);
    expect([hitCount, validCount]).toEqual([2, 5]);
    expect(computeBand(hitCount, validCount)).toBe('mid');
  });

  test('7 malam valid: 0–2 low, 3–4 mid, 5–7 high', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((hits) => computeBand(hits, 7)))
      .toEqual(['low', 'low', 'low', 'mid', 'mid', 'high', 'high', 'high']);
  });

  test('tepat di ambang tetap tengah, tanpa malam valid tidak dihukum', () => {
    expect(computeBand(7, 10)).toBe('mid');
    expect(computeBand(0, 0)).toBe('mid');
  });
});

describe('kesiapan minggu', () => {
  test('belum siap selama malam terakhir pending sebelum pukul 12.00', () => {
    expect(weekReadiness(week, nightsFrom('CCCCCCP'), morningAfter(6, 9)).status).toBe('running');
  });

  test('siap begitu malam terakhir dikonfirmasi pagi itu', () => {
    expect(weekReadiness(week, nightsFrom('CCCCCCC'), morningAfter(6, 7)).status).toBe('ready');
  });

  test('lewat pukul 12.00 malam pending menjadi provisional dan tidak dihitung', () => {
    const result = weekReadiness(week, nightsFrom('CCCPCCP'), morningAfter(6));
    expect(result.status).toBe('ready');
    expect(result.nights[date(3)].status).toBe('provisional');
    expect(result.nights[date(6)].status).toBe('provisional');
  });

  test('malam terakhir dilewati: menunggu pagi karena masih bisa dibatalkan', () => {
    const nights = nightsFrom('CCCCCCS');
    expect(weekReadiness(week, nights, new Date(2026, 11, 7, 20)).status).toBe('running');
    expect(weekReadiness(week, nights, morningAfter(6, 7)).status).toBe('ready');
  });

  test('malam valid < 4: diperpanjang satu malam', () => {
    const result = weekReadiness(week, nightsFrom('CCCSSSS'), morningAfter(6));
    expect(result.status).toBe('running');
    expect(result.week.nightDates).toHaveLength(8);
    expect(result.week.nightDates[7]).toBe(date(7));
    expect(week.nightDates).toHaveLength(7);
  });

  test('perpanjangan selesai begitu malam valid keempat masuk', () => {
    const result = weekReadiness(week, nightsFrom('CCCSSSSC'), morningAfter(7, 7));
    expect(result.status).toBe('ready');
    expect(result.week.nightDates).toHaveLength(8);
  });

  test('perpanjangan diulang tiap hari, juga bila app lama tidak dibuka', () => {
    const result = weekReadiness(week, nightsFrom('CCCSSSS'), morningAfter(9, 9));
    expect(result.status).toBe('running');
    expect(result.week.nightDates).toHaveLength(10);
  });

  test('maksimal 7 malam tambahan, lalu jeda', () => {
    const almost = weekReadiness(week, nightsFrom('CCC'), morningAfter(12));
    expect(almost.status).toBe('running');
    expect(almost.week.nightDates).toHaveLength(14);

    const result = weekReadiness(week, nightsFrom('CCC'), morningAfter(30));
    expect(result.status).toBe('paused');
    expect(result.week.nightDates).toHaveLength(14);
  });

  test.each([
    ['semua malam dilewati', 'SSSSSSS'],
    ['tidak satu pun dikonfirmasi', '-------'],
  ])('minggu jeda tanpa perpanjangan: %s', (_, pattern) => {
    const result = weekReadiness(week, nightsFrom(pattern), morningAfter(6));
    expect(result.status).toBe('paused');
    expect(result.week.nightDates).toHaveLength(7);
    expect(result.week.targetMin).toBe(330);
  });
});

const triggers = (...ids: (string | null)[]) => ids.map((triggerId, index) => night(index, { triggerId }));

describe('porsi pemicu sulit', () => {
  test('hanya menghitung pemicu terklasifikasi', () => {
    expect(hardShare(triggers('tugas', 'tugas', 'tugas', 'scroll', 'main', 'lainnya', null))).toBe(0.6);
  });

  test('tanpa pemicu terklasifikasi → 0', () => {
    expect(hardShare(triggers('lainnya', null))).toBe(0);
  });
});

describe('temuan pemicu', () => {
  test('terbanyak lalu kedua, tanpa "lainnya"', () => {
    expect(findTriggers(triggers('lainnya', 'lainnya', 'lainnya', 'scroll', 'scroll', 'tugas')))
      .toEqual({ firstTriggerId: 'scroll', secondTriggerId: 'tugas' });
  });

  test('seri → yang paling baru muncul, tidak bergantung urutan input', () => {
    const list = triggers('nonton', 'scroll', 'scroll', 'nonton');
    const expected = { firstTriggerId: 'nonton', secondTriggerId: 'scroll' };
    expect(findTriggers(list)).toEqual(expected);
    expect(findTriggers([...list].reverse())).toEqual(expected);
  });

  test('satu temuan atau tidak ada', () => {
    expect(findTriggers(triggers('main'))).toEqual({ firstTriggerId: 'main', secondTriggerId: null });
    expect(findTriggers(triggers('lainnya', null))).toEqual({ firstTriggerId: null, secondTriggerId: null });
  });
});

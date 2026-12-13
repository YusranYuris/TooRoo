import {
  confirmNight, createPendingNight, guessBedtime, isHit, lastNightDate, needsTrigger, nightForTarget, promoteProvisional,
} from '../nights';

const NIGHT = '2026-12-13';
const localTimestamp = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute).toISOString();

test('malam baru menyimpan target dan nilai awal, lalu target tetap saat dibaca kembali', () => {
  const night = nightForTarget(undefined, NIGHT, 330);
  expect(night).toEqual({
    nightDate: NIGHT, targetMin: 330, status: 'pending', reminderResponse: null,
    readyAt: null, deferrals: [], scheduled: [], nudgeMessageIds: [],
    lastAppBackgroundAt: null, guessMin: null, actualMin: null, hit: null,
    triggerId: null, triggerNote: null, triggerSkipped: false,
  });
  expect(nightForTarget(night, NIGHT, 300)).toBe(night);
});

describe('dugaan jam tidur', () => {
  const night = createPendingNight(NIGHT, 330);

  test('memilih waktu yang lebih lambat, termasuk setelah tengah malam', () => {
    const earlier = localTimestamp(13, 23, 30);
    const later = localTimestamp(14, 1);
    expect(guessBedtime({ ...night, readyAt: earlier, lastAppBackgroundAt: later })).toBe(420);
    expect(guessBedtime({ ...night, readyAt: later, lastAppBackgroundAt: earlier })).toBe(420);
  });

  test('mengabaikan waktu di luar jendela malam dan memakai target bila tidak ada kandidat', () => {
    expect(guessBedtime(night)).toBe(330);
    expect(guessBedtime({
      ...night, readyAt: localTimestamp(12, 23), lastAppBackgroundAt: localTimestamp(14, 12),
    })).toBe(330);
    expect(guessBedtime({
      ...night, readyAt: localTimestamp(13, 22), lastAppBackgroundAt: localTimestamp(14, 12),
    })).toBe(240);
  });
});

test.each([[340, true], [341, false]])('target 330 dengan aktual %i dihitung tercapai = %s', (actualMin, hit) => {
  expect(isHit({ ...createPendingNight(NIGHT, 330), status: 'confirmed', actualMin })).toBe(hit);
});

test.each(['pending', 'provisional', 'skipped'] as const)('malam %s tidak dihitung tercapai', (status) => {
  expect(isHit({ ...createPendingNight(NIGHT, 330), status, actualMin: 300 })).toBe(false);
});

describe('promoteProvisional', () => {
  const pending = { ...createPendingNight(NIGHT, 330), lastAppBackgroundAt: localTimestamp(14, 1) };
  const nights = { [NIGHT]: pending };

  test('sebelum pukul 12.00 malam tetap pending dan objeknya tidak diganti', () => {
    expect(promoteProvisional(nights, new Date(2026, 11, 14, 11, 59))).toBe(nights);
  });

  test('tepat pukul 12.00 menjadi provisional dengan jam dugaan, tanpa dihitung tercapai', () => {
    expect(promoteProvisional(nights, new Date(2026, 11, 14, 12))[NIGHT]).toMatchObject({
      status: 'provisional', guessMin: 420, actualMin: 420, hit: null,
    });
    expect(pending.status).toBe('pending');
  });

  test('tanpa kandidat memakai target, dan malam lain tidak disentuh', () => {
    const result = promoteProvisional({
      [NIGHT]: createPendingNight(NIGHT, 330),
      '2026-12-12': { ...createPendingNight('2026-12-12', 330), status: 'skipped' },
      '2026-12-14': createPendingNight('2026-12-14', 330),
    }, new Date(2026, 11, 14, 15));
    expect(result[NIGHT]).toMatchObject({ status: 'provisional', actualMin: 330 });
    expect(result['2026-12-12']?.status).toBe('skipped');
    expect(result['2026-12-14']?.status).toBe('pending');
  });
});

test.each([[3, '2026-12-12'], [4, '2026-12-13'], [23, '2026-12-13']])('pukul %i tanggal 14, malam terakhir = %s', (hour, date) => {
  expect(lastNightDate(new Date(2026, 11, 14, hour))).toBe(date);
});

test('konfirmasi terlambat meminta pemicu, konfirmasi tepat waktu tidak', () => {
  const night = createPendingNight(NIGHT, 330);
  expect(needsTrigger(confirmNight(night, 360))).toBe(true);
  expect(needsTrigger(confirmNight(night, 340))).toBe(false);
  expect(needsTrigger({ ...confirmNight(night, 360), triggerSkipped: true })).toBe(false);
});

test.each([
  ['00.55', 415, true], ['01.05', 425, false], ['03.00', 540, false], ['23.30', 330, true],
])('target 00.45: tidur %s (nightMin %i) tercapai = %s', (_label, actualMin, hit) => {
  const night = confirmNight(createPendingNight(NIGHT, 405), actualMin);
  expect(night.hit).toBe(hit);
  expect(needsTrigger(night)).toBe(!hit);
});

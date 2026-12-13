import { createPendingNight, guessBedtime, isHit, nightForTarget } from '../nights';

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

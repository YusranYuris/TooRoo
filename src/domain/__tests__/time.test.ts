import {
  finalTarget, formatNightMin, fromNight, minOfDayToNightMin, splitMinOfDay, toMinOfDay, toNight,
} from '../time';

describe('konversi waktu malam', () => {
  test.each([
    [new Date(2026, 0, 15, 1), '2026-01-14', 420, '01.00'],
    [new Date(2026, 0, 14, 23, 30), '2026-01-14', 330, '23.30'],
    [new Date(2026, 0, 1, 0, 15), '2025-12-31', 375, '00.15'],
    [new Date(2026, 0, 15, 18), '2026-01-15', 0, '18.00'],
    [new Date(2026, 0, 15, 11, 59), '2026-01-14', 1079, '11.59'],
  ])('%s dikonversi ke %s, menit %i', (date, nightDate, nightMin, display) => {
    expect(toNight(date)).toEqual({ nightDate, nightMin });
    expect(fromNight(nightDate, nightMin)).toEqual(date);
    expect(formatNightMin(nightMin)).toBe(display);
  });

  test.each([new Date(2026, 0, 15, 12), new Date(2026, 0, 15, 17, 59)])(
    'menolak waktu di luar jendela malam: %s',
    (date) => expect(toNight(date)).toBeNull(),
  );

  test('bangun 07.00 menghasilkan target akhir 23.00', () => {
    expect(finalTarget(420)).toBe(300);
    expect(formatNightMin(finalTarget(420, 480))).toBe('23.00');
  });
});

test.each([
  [0, 45, 405], [1, 5, 425], [3, 0, 540], [23, 30, 330],
])('picker %i:%i menjadi nightMin %i', (hour, minute, nightMin) => {
  const picked = toMinOfDay(hour, minute);
  expect(splitMinOfDay(picked)).toEqual({ hour, minute });
  expect(minOfDayToNightMin(picked)).toBe(nightMin);
});

import { createFirstWeek, firstTarget, scoreBps, validateBaseline } from '../onboarding';

describe('target awal dari tabel aturan bisnis', () => {
  test('target standar maju 15 menit', () => {
    expect(firstTarget(420, 300)).toEqual({ targetMin: 405, maintain: false, capped: false });
  });

  test('Terlalu cepat memakai jam baseline', () => {
    expect(firstTarget(420, 300, 'slower').targetMin).toBe(420);
  });

  test('Bisa lebih cepat maju 30 menit', () => {
    expect(firstTarget(420, 300, 'faster').targetMin).toBe(390);
  });

  test('baseline yang sudah lebih awal memakai target akhir', () => {
    expect(firstTarget(270, 300)).toEqual({ targetMin: 300, maintain: true, capped: false });
    expect(firstTarget(270, 300, 'slower').targetMin).toBe(300);
  });

  test('usulan yang melampaui target akhir dipotong', () => {
    expect(firstTarget(310, 300, 'faster')).toEqual({ targetMin: 300, maintain: false, capped: true });
  });
});

describe('validasi baseline', () => {
  test('04.30 sampai 07.00 hanya 150 menit', () => {
    expect(validateBaseline(630, 420)).toMatchObject({ sleepDuration: 150, valid: false, finalTargetMin: 300 });
  });

  test('01.00 sampai 07.00 valid dengan target akhir 23.00', () => {
    expect(validateBaseline(420, 420)).toEqual({
      sleepDuration: 360, valid: true, finalTargetMin: 300, largeGap: false,
    });
    expect(validateBaseline(435, 420).largeGap).toBe(true);
  });

  test.each([540, 60])('batas durasi valid untuk baseline %i', (bed) => {
    expect(validateBaseline(bed, 420).valid).toBe(true);
  });
});

describe('skor asesmen', () => {
  test('membalik item 2, 3, 7, dan 9 lalu membulatkan rata-rata', () => {
    expect(scoreBps([4, 1, 3, 5, 2, 4, 2, 3, 5])).toBe(3.4);
    expect(scoreBps([5, 1, 1, 5, 5, 5, 1, 5, 1])).toBe(5);
  });

  test('jawaban belum lengkap tidak menghasilkan skor', () => {
    expect(scoreBps([1, 1, 1])).toBeNull();
    expect(scoreBps([1, 1, null, 1, 1, 1, 1, 1, 1])).toBeNull();
  });
});

test('minggu pertama dimulai hari ini walau masih dini hari', () => {
  const week = createFirstWeek(new Date(2026, 11, 30, 1), 405);
  expect(week).toMatchObject({
    index: 1,
    startNightDate: '2026-12-30',
    nightDates: ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04', '2027-01-05'],
    targetMin: 405,
    state: 'running',
  });
});

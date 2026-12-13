import { cardOpacity, homeCards, homeView } from '../home';
import { createPendingNight } from '../nights';
import { createFirstWeek } from '../onboarding';
import type { AppState, Night } from '../types';

const date = '2026-12-13';
const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);

function state(patch?: Partial<Night>): AppState {
  return {
    profile: {
      onboardedAt: at(13, 12).toISOString(), bpsAnswers: [], bpsScore: null, bpsSkipped: true,
      baselineBedtimeMin: 390, wakeMinOfDay: 420, wakeIsEarliestOfWeek: false, finalTargetMin: 300, retreatCapMin: 390,
    },
    settings: { notificationsEnabled: true, nudgeEnabled: true },
    goal: { currentTargetMin: 375, history: [], consecutiveLowWeeks: 0 },
    nights: patch ? { [date]: { ...createPendingNight(date, 375), ...patch } } : {},
    weeks: [createFirstWeek(at(13, 12), 375)],
    demo: { clockOffsetMs: 0 },
  };
}

test('hitung mundur sampai target, lalu nol setelah target lewat', () => {
  expect(homeView(state(), at(13, 23, 51))).toMatchObject({ phase: 'countdown', minutesLeft: 24, nightDate: date });
  expect(homeView(state(), at(14, 1))).toMatchObject({ phase: 'countdown', minutesLeft: 0 });
});

test('kartu meredup bertahap dari reminder sampai target', () => {
  expect(cardOpacity(300, 375)).toBe(1);
  expect(cardOpacity(360, 375)).toBeCloseTo(0.8);
  expect(cardOpacity(420, 375)).toBeCloseTo(0.6);
});

test('siap tidur dan lewat dari jendela kartu menampilkan istirahat', () => {
  expect(homeView(state({ readyAt: at(13, 23).toISOString() }), at(13, 23, 30))?.phase).toBe('rest');
  expect(homeView(state(), at(14, 2, 16))?.phase).toBe('rest');
});

test('malam dilewati hanya bisa dibatalkan sebelum waktu reminder', () => {
  expect(homeView(state({ status: 'skipped' }), at(13, 23, 44))?.phase).toBe('skipped');
  expect(homeView(state({ status: 'skipped' }), at(13, 23, 45))?.phase).toBe('skippedLocked');
});

test('siang hari menunggu malam berikutnya', () => {
  expect(homeView(state(), at(13, 13))).toMatchObject({ phase: 'idle', nightDate: date, nightMode: false });
});

test('mulai 04.00 Beranda memakai versi pagi', () => {
  expect(homeView(state(), at(14, 7))).toMatchObject({ phase: 'idle', morning: true, nightDate: '2026-12-14' });
});

test('urutan kartu mengikuti tabel prioritas', () => {
  const morning = { phase: 'idle', morning: true } as const;
  expect(homeCards({ view: morning, hasLog: true, weekReady: true, notificationsEnabled: false }))
    .toEqual(['log', 'weekReady', 'targetTonight', 'calmNote', 'notifOff']);
  const night = { phase: 'countdown', morning: false } as const;
  expect(homeCards({ view: night, hasLog: false, weekReady: true, notificationsEnabled: false }))
    .toEqual(['weekReady', 'countdown', 'notifOff']);
});

import { createPendingNight } from '../nights';
import { canSendAnotherNudge, nudgesFired, pickNudgeMessage, snoozeUntil } from '../nudge';
import type { ScheduledNotif } from '../types';

const MESSAGES = ['today', 'yesterday', 'two-days', 'three-days', 'unused'].map((id) => ({ id }));
const TODAY = '2027-01-02';
const withMessage = (date: string, id: string) => ({ ...createPendingNight(date, 330), nudgeMessageIds: [id] });

test('mengabaikan pesan malam ini dan dua malam kalender sebelumnya, termasuk lintas tahun', () => {
  const nights = {
    '2027-01-02': withMessage('2027-01-02', 'today'),
    '2027-01-01': withMessage('2027-01-01', 'yesterday'),
    '2026-12-31': withMessage('2026-12-31', 'two-days'),
    '2026-12-30': withMessage('2026-12-30', 'three-days'),
  };
  expect(pickNudgeMessage(nights, TODAY, MESSAGES, () => 0)).toEqual({ id: 'three-days' });
  expect(pickNudgeMessage(nights, TODAY, MESSAGES, () => 0.9)).toEqual({ id: 'unused' });
  expect(pickNudgeMessage(nights, TODAY, MESSAGES.slice(0, 3), () => 0)).toBeNull();
});

test('malam kosong tidak memperpanjang jendela pengecualian pesan', () => {
  const nights = { '2026-12-30': withMessage('2026-12-30', 'three-days') };
  expect(pickNudgeMessage(nights, TODAY, [{ id: 'three-days' }], () => 0)).toEqual({ id: 'three-days' });
});

test('kuota hanya menghitung nudge yang waktu kirimnya sudah tiba', () => {
  const at = new Date('2027-01-02T16:00:00Z');
  const entries: ScheduledNotif[] = [
    { id: 'a', kind: 'reminder', fireAt: '2027-01-02T15:00:00Z' },
    { id: 'b', kind: 'nudge', fireAt: '2027-01-02T15:30:00Z' },
    { id: 'c', kind: 'nudge', fireAt: '2027-01-02T16:30:00Z' },
  ];
  const night = { ...createPendingNight(TODAY, 330), scheduled: entries };
  expect(nudgesFired(night, at)).toBe(1);
  expect(canSendAnotherNudge(night, at)).toBe(true);
  const second = new Date('2027-01-02T16:30:00Z');
  expect(nudgesFired(night, second)).toBe(2);
  expect(canSendAnotherNudge(night, second)).toBe(false);
});

test('jeda tetap dihitung dalam menit yang berlalu saat melewati tengah malam', () => {
  const at = new Date('2027-01-02T23:55:00Z');
  expect(snoozeUntil(at, 15)).toEqual(new Date('2027-01-03T00:10:00Z'));
});

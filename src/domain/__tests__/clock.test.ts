import { now, setClockOffset } from '../clock';

afterEach(() => {
  setClockOffset(0);
  jest.useRealTimers();
});

test('jam mengikuti offset demo dan bisa kembali ke jam perangkat', () => {
  const date = new Date('2026-01-14T20:00:00Z');
  jest.useFakeTimers().setSystemTime(date);
  expect(now()).toEqual(date);
  setClockOffset(60_000);
  expect(now()).toEqual(new Date('2026-01-14T20:01:00Z'));
  setClockOffset(0);
  expect(now()).toEqual(date);
});

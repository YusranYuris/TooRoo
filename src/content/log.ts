import { fromNight } from '../domain/time';
import type { NightDate } from '../domain/types';
import { DAY_NAMES, MONTH_NAMES } from './dates';

// Teks tambahan tab Log yang tidak ada di tabel docs/05 §7.
export const LOG_COPY = {
  target: 'Target {target} WIB',
  late: '+{n}m',
  guess: '{time} WIB?',
  detailTarget: 'Target tidur {target}',
  bedtime: 'Jam tidur',
  trigger: 'Pemicu',
  editTime: 'Ubah jam tidur',
  editTrigger: 'Ubah pemicu',
  addTrigger: 'Pilih pemicu',
  unfinished: 'Malam ini belum selesai. Catatannya bisa diisi besok pagi.',
  readOnly: 'Catatan ini hanya bisa dilihat. Perubahan berlaku untuk pekan berjalan.',
  missing: 'Belum ada catatan untuk malam ini.',
  open: 'Lihat detail {date}',
} as const;

/** "Sen, 20 Nov" */
export function shortDate(nightDate: NightDate): string {
  const date = fromNight(nightDate, 0);
  return `${DAY_NAMES[date.getDay()].slice(0, 3)}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
}

export function dayName(nightDate: NightDate): string {
  return DAY_NAMES[fromNight(nightDate, 0).getDay()];
}

/** "20 - 26 Nov", atau "28 Nov - 4 Des" bila melewati bulan. */
export function dateRange(first: NightDate, last: NightDate): string {
  const from = fromNight(first, 0);
  const to = fromNight(last, 0);
  const fromMonth = from.getMonth() === to.getMonth() ? '' : ` ${MONTH_NAMES[from.getMonth()]}`;
  return `${from.getDate()}${fromMonth} - ${to.getDate()} ${MONTH_NAMES[to.getMonth()]}`;
}

import { DEMO_NOTIFICATION_DELAY_SECONDS } from '../config/rules';

export const DEMO_COPY = {
  label: 'Mode Demo — untuk presentasi',
  reminder: `Kirim reminder dalam ${DEMO_NOTIFICATION_DELAY_SECONDS} detik`,
  nudge: `Kirim nudge dalam ${DEMO_NOTIFICATION_DELAY_SECONDS} detik`,
  morning: 'Simulasikan log pagi',
  pending: 'Menyiapkan notifikasi…',
  scheduled: `Notifikasi dijadwalkan sekitar ${DEMO_NOTIFICATION_DELAY_SECONDS} detik lagi. Kunci HP sekarang.`,
  enabled: 'Notifikasi sekarang aktif. Tekan tombolnya sekali lagi.',
  denied: 'Izinkan notifikasi Expo Go di pengaturan HP, lalu coba lagi.',
  failed: 'Notifikasi belum bisa dijadwalkan. Coba lagi, ya.',
  clockShifted: 'Jam aplikasi sedang digeser ke malam untuk demo.',
  resetClock: 'Kembali ke jam asli',
} as const;

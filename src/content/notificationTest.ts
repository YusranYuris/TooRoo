import { DEMO_NOTIFICATION_DELAY_SECONDS } from '../config/rules';

export const NOTIFICATION_TEST_COPY = {
  button: `Tes notifikasi ${DEMO_NOTIFICATION_DELAY_SECONDS} detik`,
  pending: 'Menyiapkan notifikasi…',
  title: 'Tes notifikasi TooRoo',
  body: 'Ketuk notifikasi ini atau pilih salah satu aksi.',
  scheduled: `Notifikasi dijadwalkan sekitar ${DEMO_NOTIFICATION_DELAY_SECONDS} detik lagi.`,
  denied: 'Izinkan notifikasi Expo Go di pengaturan HP, lalu coba lagi.',
  unavailable: 'Tes notifikasi tersedia di Expo Go pada iPhone atau Android.',
  setupFailed: 'Expo Go belum bisa menyiapkan notifikasi. Coba muat ulang TooRoo.',
  permissionFailed: 'Expo Go belum bisa memeriksa izin notifikasi. Cek izin di pengaturan HP, lalu coba lagi.',
  failed: 'Notifikasi belum bisa dijadwalkan. Coba lagi, ya.',
  responseTitle: 'Respons notifikasi',
} as const;

export const RULES = {
  IDEAL_SLEEP_MIN: 480,            // 8 jam [Sumber] NSF 2015, dikonfirmasi ulang 2026: dewasa muda 7–9 jam; diambil titik tengah
  WIND_DOWN_LEAD_MIN: 30,          // reminder 30 menit sebelum target [Laporan KF-06]
  SNOOZE_OPTIONS_MIN: [15, 30],    // pilihan "Nanti dulu" [Keputusan]
  MAX_NUDGES_PER_NIGHT: 2,         // [Laporan KF-09]
  NUDGE_NO_REPEAT_NIGHTS: 2,       // pesan nudge tidak sama dengan 2 malam terakhir [Laporan UC-06]
  HIT_TOLERANCE_MIN: 10,           // tidur <= target + 10 menit dihitung tercapai [Keputusan]
  FIRST_TARGET_ADVANCE_MIN: 15,    // target minggu 1 = baseline maju 15 menit [Keputusan]
  FIRST_TARGET_FASTER_MIN: 30,     // tombol "Bisa lebih cepat" = baseline maju 30 menit [Keputusan]
  LARGE_GAP_NOTE_MIN: 120,         // jika baseline - target akhir > 120 menit, tampilkan catatan "butuh waktu" [Keputusan, dari UC-03 6b]
  RETREAT_MIN: 15,                 // mundur 15 menit pada pita bawah [Laporan UC-13]
  // langkah maju berdasarkan jarak ke target akhir [Laporan UC-13]
  ADVANCE_STEP: { over60: 30, from30to60: 15, under30: 10 },
  BAND_LOW_BELOW: 0.4,             // rasio < 0.4 = pita bawah [Keputusan, setara 0–2 dari 7]
  BAND_HIGH_ABOVE: 0.7,            // rasio > 0.7 = pita atas [Keputusan, setara 5–7 dari 7]
  MIN_VALID_NIGHTS: 4,             // minimal malam valid agar minggu bisa ditutup [Keputusan, dari UC-10 1d]
  HARD_TRIGGER_SHARE: 0.5,         // > 50% pemicu "sulit dikendalikan" → target ditahan [Keputusan, dari UC-13 1b]
  LOW_WEEKS_FOR_DIAGNOSTIC: 2,     // 2 minggu berturut-turut di pita bawah → pertanyaan diagnostik [Laporan KF-19]
  MORNING_LOG_OFFSET_MIN: 15,      // notifikasi log pagi = jam bangun + 15 menit [Keputusan]
  NIGHT_START_HOUR: 18,            // "satu malam" dimulai 18:00 ... [Keputusan]
  NIGHT_END_HOUR: 12,              // ... dan berakhir 12:00 hari berikutnya [Keputusan, selaras UC-07 3f "lewat tengah hari"]
  SLEEP_WINDOW_MIN: 240,           // validasi baseline: jarak tidur→bangun minimal 4 jam [Keputusan]
  SLEEP_WINDOW_MAX: 720,           // ... maksimal 12 jam [Keputusan]
  WEEK_LENGTH_NIGHTS: 7,           // [Laporan]
  MAX_WEEK_EXTENSION_NIGHTS: 7,    // perpanjangan maksimal bila malam valid < 4 [Keputusan]
} as const;

export const DEMO_NOTIFICATION_DELAY_SECONDS = 10;
export const NOTIFICATION_LOOKAHEAD_NIGHTS = 3;

export const HOME_RULES = {
  CARD_AFTER_TARGET_MIN: 120,      // kartu malam tampil sampai target + 2 jam (docs/02 §5.4)
  CARD_MIN_OPACITY: 0.6,           // kartu meredup dari 1.0 (reminder) ke 0.6 (target)
  NIGHT_MODE_END_HOUR: 4,          // chip "Mode Malam" tampil 18.00–04.00 (docs/03 H)
  REFRESH_MS: 10_000,              // seberapa sering hitung mundur diperbarui
} as const;

export const MORNING_RULES = {
  LOG_FROM_HOUR: 4,                // kartu log pagi tampil 04.00–12.00 (docs/02 §6)
  NOTIFY_LATEST_MIN_OF_DAY: 705,   // notifikasi log pagi paling siang 11.45, sebelum batas 12.00
  EDIT_MINUTE_STEP: 5,             // picker koreksi jam tidur (docs/02 §2)
  DEMO_LATE_MIN: 30,               // dugaan demo = target + 30 menit (docs/03 D)
  DEMO_LATEST_HOUR: 11,            // jam aplikasi demo paling siang, sebelum batas 12.00
} as const;

export const ONBOARDING_RULES = {
  BEDTIME_DEFAULT_MIN: 360,
  BEDTIME_FIRST_HOUR: 20,
  BEDTIME_LAST_HOUR: 4,
  BEDTIME_MINUTE_STEP: 15,
  WAKE_DEFAULT_MIN: 420,
  WAKE_PRESETS: [300, 360, 420],
  WAKE_FIRST_HOUR: 3,
  WAKE_LAST_HOUR: 11,
  WAKE_MINUTE_STEP: 5,
  BPS_REVERSE_SUM: 6,
  BPS_MID_FROM: 2.5,
  BPS_HIGH_FROM: 3.5,
} as const;

export const ADAPTATION_RULES = {
  FAR_DISTANCE_ABOVE_MIN: 60,      // jarak > 60 menit ke target akhir → ADVANCE_STEP.over60 (docs/02 §7.4)
  MID_DISTANCE_FROM_MIN: 30,       // jarak 30–60 → from30to60; di bawahnya → under30
} as const;

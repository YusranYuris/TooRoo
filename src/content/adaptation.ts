export const ADAPTATION_MESSAGES = {
  advance: { chip: "−{delta} Menit Lebih Awal", reason: "Kamu berhasil mencapai target {hits} dari {valid} malam, jadi ritme tidur dimajukan {delta} menit secara bertahap menuju target ideal {final}." },
  retreat: { chip: "+{delta} Menit Lebih Longgar", reason: "Pekan ini terasa berat ({hits} dari {valid} malam), jadi target dimundurkan {delta} menit supaya lebih realistis." },
  mid_band: { chip: "Target Tetap", reason: "Kamu sudah cukup stabil ({hits} dari {valid} malam). Kita kuatkan dulu sebelum maju." },
  hard_triggers: { chip: "Target Tetap", reason: "Kebanyakan malam molor karena hal yang sulit kamu kendalikan, jadi target tidak diubah." },
  at_baseline: { chip: "Target Tetap", reason: "Target sudah di jam tidur awalmu, jadi tidak dimundurkan lagi." },
  at_goal: { chip: "Target Tercapai", reason: "Kamu sudah di target ideal {final}. Tinggal dijaga." },
  diagnostic: { chip: "Mari Cari Tahu Dulu", reason: "Dua pekan terakhir terasa berat. Sebelum mengubah angka, TooRoo ingin tahu hambatannya." },
} as const;

export const ADAPTATION_ACTIONS = {
  accept: "Setuju & Terapkan {to}",
  reject: "Tetap Pakai Target Lama ({from})",
  acknowledge: "Oke",
} as const;

export const DIAGNOSTIC_OPTIONS = [
  { id: "d_busy", label: "Jadwal dan tugas lagi padat banget" },
  { id: "d_too_fast", label: "Targetnya masih terasa terlalu cepat" },
  { id: "d_missed", label: "Pengingatnya sering kelewat" },
  { id: "d_other", label: "Ada hal lain di luar kendaliku" },
] as const;

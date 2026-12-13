export const INTENTIONS = {
  scroll: {
    situation: "mulai scroll saat wind-down",
    options: [
      { id: "i_scroll_1", title: "Taruh HP di luar jangkauan kasur", subtitle: "Letakkan di meja belajar atau dekat colokan pintu" },
      { id: "i_scroll_2", title: "Aktifkan mode fokus / grayscale otomatis", subtitle: "Layar monokromatik mengurangi rangsang visual" },
      { id: "i_scroll_3", title: "Pindah ke kasur hanya saat kantuk datang", subtitle: "Rebahan di karpet atau kursi santai lebih dulu" },
    ],
  },
  tugas: {
    situation: "tugas masih menumpuk menjelang malam",
    options: [
      { id: "i_tugas_1", title: "Cicil tugas di sore hari", subtitle: "Sisihkan satu blok fokus sebelum magrib" },
      { id: "i_tugas_2", title: "Catat sisa tugas, lanjut besok pagi", subtitle: "Tulis langkah berikutnya supaya pikiran tenang" },
      { id: "i_tugas_3", title: "Tentukan jam berhenti belajar", subtitle: "Pasang alarm 30 menit sebelum target tidur" },
    ],
  },
  nonton: {
    situation: "mulai nonton menjelang tidur",
    options: [
      { id: "i_nonton_1", title: "Pilih satu episode dari awal", subtitle: "Putuskan sebelum menekan play" },
      { id: "i_nonton_2", title: "Matikan autoplay", subtitle: "Episode berikutnya tidak jalan sendiri" },
      { id: "i_nonton_3", title: "Nonton di luar kasur", subtitle: "Kasur khusus untuk tidur" },
    ],
  },
  ngobrol: {
    situation: "obrolan masih seru saat reminder bunyi",
    options: [
      { id: "i_ngobrol_1", title: "Pamit duluan saat reminder bunyi", subtitle: "Kirim satu pesan penutup" },
      { id: "i_ngobrol_2", title: "Lanjutkan obrolan besok", subtitle: "Simpan topik seru untuk siang hari" },
      { id: "i_ngobrol_3", title: "Bisukan grup setelah jam target", subtitle: "Notifikasi grup tidak memanggil lagi" },
    ],
  },
  main: {
    situation: "masih main game saat reminder bunyi",
    options: [
      { id: "i_main_1", title: "Selesaikan ronde ini lalu berhenti", subtitle: "Jangan mulai ronde baru setelah reminder" },
      { id: "i_main_2", title: "Main lebih awal di malam hari", subtitle: "Geser sesi main sebelum jam 21.00" },
      { id: "i_main_3", title: "Simpan perangkat game di luar kamar", subtitle: "Jarak kecil bantu berhenti" },
    ],
  },
  general: {
    situation: "reminder malam bunyi",
    options: [
      { id: "i_gen_1", title: "Langsung mulai siap-siap tidur", subtitle: "Cuci muka dan redupkan lampu" },
      { id: "i_gen_2", title: "Taruh HP di luar jangkauan kasur", subtitle: "Letakkan di meja atau dekat pintu" },
      { id: "i_gen_3", title: "Tekan \"Siap tidur\" sekali saja", subtitle: "Biarkan keputusan kecil itu memulai" },
    ],
  },
} as const;

export const UNKNOWN_INTENTION = { id: "unknown", title: "Belum tahu, amati dulu ritme minggu ini", subtitle: "Cukup sadari tanpa perlu langsung memaksakan trik baru" } as const;

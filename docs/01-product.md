# 01 — Produk dan Scope MVP

## Satu kalimat

TooRoo adalah aplikasi regulasi diri berbasis goal-setting adaptif yang membantu mahasiswa berhenti menunda tidur: pengingat dan pertanyaan reflektif di malam hari, konfirmasi jam tidur dan penyebab terlambat di pagi hari, lalu target jam tidur yang disesuaikan setiap minggu.

## Pengguna

Mahasiswa 18–24 tahun yang tinggal mandiri (kos, kontrakan, asrama), jadwal kuliah padat, intens memakai HP di malam hari. Mereka sudah tahu pola tidurnya buruk tetapi tidak punya sistem eksternal untuk mengendalikannya. Interaksi terjadi saat mengantuk, dengan satu tangan, di layar redup. Karena itu semua aksi berupa **konfirmasi dan pemilihan**, bukan pengisian.

## Masalah yang dijawab (kode dari laporan)

| Kode | Masalah | Fitur |
|---|---|---|
| M1 | Penundaan tidur tidak disadari sebagai keputusan | Wind-Down Reminder, penundaan dicatat sebagai pilihan |
| M2 | Tidak ada intervensi setelah pengingat diabaikan | Micro-Intervention Nudge |
| M3 | Pemicu penundaan tidak tercatat | Log pagi + chip pemicu |
| M4 | Umpan balik deskriptif, bukan reflektif | Refleksi mingguan + Progress Reflection |
| M5 | Target generik dan tidak realistis | Target adaptif mingguan |
| M6 | Konteks akademik tidak diakomodasi | Pemicu "sulit dikendalikan" menahan target (Context-Aware Adaptation) |

## Tiga lapisan alur

1. **Onboarding (sekali):** Selamat datang + izin → Asesmen (9 item) → Baseline (jam tidur & jam bangun) → Target awal.
2. **Siklus harian:** Malam: Wind-down reminder (H-30 menit) → jika ditunda/diabaikan: Nudge (maks 2x). Pagi: Log pagi (konfirmasi dugaan jam tidur) → jika lewat target: pilih Pemicu.
3. **Siklus mingguan (7 malam):** Dashboard (capaian + pita) → Progress Reflection (mulai minggu ke-2) → Refleksi (temuan + 1 niat) → Adaptasi target (maju/tetap/mundur/diagnostik). Target baru dipakai pada minggu berikutnya.

## Scope MVP (build 1 hari)

### Masuk (wajib dibangun)

| Use case laporan | Fitur | Catatan MVP |
|---|---|---|
| UC-01 (sebagian) | Layar selamat datang + ringkasan data + izin notifikasi | **Tanpa login/akun** |
| UC-02 | Asesmen Bedtime Procrastination Scale (9 item) | Boleh dilewati |
| UC-03 | Baseline capture | |
| UC-04 | Target awal | |
| UC-05 | Wind-down reminder | Notifikasi lokal + kartu di Beranda |
| UC-06 | Micro-intervention nudge | Maks 2x semalam |
| UC-07 | Log pagi | Dugaan jam tidur = perkiraan sederhana (lihat 02) |
| UC-08 | Chip pemicu | |
| UC-10 | Dashboard mingguan (Insight) | |
| UC-11 | Progress Reflection | Termasuk tombol Bagikan (share sheet bawaan OS) |
| UC-12 | Weekly Reflection Prompt | |
| UC-13 | Adaptasi target + pertanyaan diagnostik | Inti pembeda TooRoo |
| UC-15 (sebagian) | Profil: sakelar notifikasi & nudge, "Data saya" | |
| UC-16 | Lewati malam ini | |
| UC-17 (sebagian) | Hapus semua data | Lokal saja; tanpa unduh data |
| — | **Mode Demo** | Tambahan khusus demo kelas (ADR-005) |

### Tidak masuk (sebut sebagai "pengembangan lanjutan" saat presentasi)

| Use case | Fitur | Alasan |
|---|---|---|
| UC-01 | Login/autentikasi | Tidak perlu untuk demo; data lokal (ADR-002) |
| UC-09 | Schedule-aware adjustment (kalender) | Butuh izin & integrasi kalender |
| UC-14 | Ekstensi peramban | Butuh komponen terpisah |
| UC-17 | Unduh data saya | Prioritas rendah |
| UC-18, UC-19 | Konsol admin web | Konten di-hardcode di `src/content/` |
| — | Deteksi "tidak aktif > 20 menit" sebelum nudge | Tidak bisa dideteksi di Expo Go |

## Yang sengaja TIDAK ada (bagian dari desain, bukan kekurangan)

Leaderboard, berbagi data antarpengguna, mitra akuntabilitas, chat, poin, lencana, streak, hadiah acak, skor kualitas tidur, wearable, mikrofon, lokasi, data medis. Alasannya ada di laporan Bab 5.2 dan 6.4.

## Prinsip emosional (dari laporan Bab 5)

- Tujuan emosinya **rasa terkendali, bukan rasa bersalah**.
- Nudge **bertanya, tidak menyuruh**.
- Sistem **tidak mengklaim lebih tahu** dari pengguna: jam tidur ditampilkan sebagai dugaan untuk dikonfirmasi.
- Setiap perubahan target **disertai satu kalimat alasan** dan **perlu persetujuan**.
- Kegagalan dibebankan ke angka target, bukan ke pengguna: target mundur otomatis setelah minggu yang berat.

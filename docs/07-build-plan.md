# 07 — Rencana Build 1 Hari dan Checklist

## Pembagian peran
- **Builder (1 orang):** membangun seluruh aplikasi bersama Codex, mengikuti urutan prompt di `docs/09-panduan-codex.md`.
- **Anggota 2 & 3:** laporan, PPT konsep, dan poster. Mereka juga jadi **penguji di HP** pada checkpoint (iPhone dan Android) dan ikut latihan demo.

## Prinsip
- **Jam pertama untuk risiko terbesar:** notifikasi lokal harus terbukti muncul di iPhone dan Android lewat Expo Go (Prompt 2).
- **Logika dulu, layar kemudian, per fitur:** setiap fitur dibangun sebagai fungsi domain + test, baru UI-nya.
- **Satu prompt = satu chat Codex = satu commit** setelah dicek di HP.

## Jadwal builder (±9 jam termasuk istirahat)

| Waktu | Prompt (`docs/09`) | Hasil | Checkpoint dengan anggota 2 & 3 |
|---|---|---|---|
| 0:00–0:30 | Setup (Tahap 1) | Project jalan di Expo Go | — |
| 0:30–1:15 | Prompt 1 Fondasi | Struktur, store, tema, navigasi, konten | — |
| 1:15–1:45 | Prompt 2 Tes notifikasi | Notifikasi terbukti muncul | **Tes di iPhone & Android** |
| 1:45–2:30 | Prompt 3 Onboarding | O1–O4 jalan | — |
| 2:30–3:30 | Prompt 4–5 Malam | Reminder, nudge, Jeda Sadar, Beranda malam | **Tes alur malam** |
| 3:30–4:00 | Istirahat | | |
| 4:00–5:00 | Prompt 6–7 Pagi & Log | Log pagi, pemicu, tab Log | — |
| 5:00–6:30 | Prompt 8–9 Mingguan | Logika mingguan + Insight, Refleksi, Adaptasi | — |
| 6:30–7:15 | Prompt 10 Integrasi | Alur penuh tersambung | — |
| 7:15–8:00 | Prompt 11 Profil + Mode Demo | Semua skenario demo | **Tes semua skenario demo** |
| 8:00–8:30 | Prompt 12 Polish visual | Mirip Figma | Ambil screenshot untuk PPT/poster |
| 8:30–9:00 | Prompt 13 Review + perbaikan | Checklist hijau | **Latihan demo + rekam video cadangan** |

Kalau waktu mepet, urutan yang boleh dipotong (dari yang paling aman dipotong): polish visual detail → Progress Reflection → detail malam di tab Log → asesmen (pakai "Lewati"). **Jangan potong** adaptasi mingguan dan Mode Demo, karena keduanya inti demo.

## Checklist penerimaan

### Onboarding
- [ ] Bisa selesai tanpa mengetik apa pun
- [ ] Asesmen otomatis maju, bisa kembali, bisa dilewati, lanjut dari item terakhir setelah app ditutup
- [ ] Baseline 04:30 + bangun 07:00 ditolak dengan pesan
- [ ] Baseline 01:00 + bangun 07:00 → target akhir 23:00, target minggu 1 00:45; "Terlalu cepat" → 01:00; "Bisa lebih cepat" → 00:30

### Malam
- [ ] Reminder muncul 30 menit sebelum target (uji dengan Mode Demo)
- [ ] "Siap tidur" membatalkan nudge malam itu
- [ ] "Nanti dulu" → sheet Jeda Sadar → ketuk 15/30 menit (total 2 ketukan) → nudge muncul setelah 15/30 menit dengan pesan berbeda dari reminder
- [ ] Tidak pernah lebih dari 2 nudge dalam satu malam
- [ ] Pesan nudge tidak sama dengan 2 malam sebelumnya
- [ ] Ketukan notifikasi membuka Beranda dengan kartu yang benar (berlaku juga tanpa tombol aksi)
- [ ] "Lewati malam ini" membatalkan pengingat; "Batalkan" memulihkannya
- [ ] Kartu malam meredup mendekati target

### Pagi
- [ ] Log pagi: "Ya, tepat" = 1 ketukan; "Ubah" = maks 3 ketukan
- [ ] Sheet pemicu hanya muncul jika tidak tercapai; pilih chip + "Simpan Pilihan" = 2 ketukan; ada "Lewati"
- [ ] Malam yang tidak dikonfirmasi sampai 12:00 jadi "Sementara" dan tidak dihitung di pita
- [ ] Tidur 23:30 dan 01:00 dicatat di `nightDate` yang sama

### Mingguan
- [ ] Semua baris tabel 02 §8 lolos sebagai unit test
- [ ] Skenario Lancar → usulan maju; Sedang → tetap; Berat (kebiasaan) → mundur 15 menit; Berat (tugas) → tetap karena pemicu sulit dikendalikan
- [ ] Dua minggu berturut-turut pita bawah → pertanyaan diagnostik, target tidak berubah
- [ ] Skenario Progress → kartu Progress Reflection tampil dengan kalimat niat + tombol Bagikan
- [ ] Usulan yang ditolak tidak mengubah target; target baru baru berlaku di minggu berikutnya

### Umum
- [ ] Tidak ada warna merah, poin, lencana, streak, leaderboard
- [ ] Tidak ada izin selain notifikasi yang diminta
- [ ] Data tetap ada setelah app ditutup dan dibuka lagi
- [ ] Hapus semua data → kembali ke onboarding dan tidak ada notifikasi tersisa
- [ ] Teks di semua layar sesuai `05-content-id.md` (tanpa kalimat yang menghakimi)
- [ ] Semua poin "Beda dari Figma" di `03-screens-and-flows.md` sudah diikuti (tanpa login, tanpa nama/email, tanpa "kualitas pemulihan", tanpa klaim "terenkripsi")

### Kualitas (AGENTS.md §4)
- [ ] Tidak ada error TypeScript, semua test lulus, `npx expo-doctor` bersih
- [ ] Tidak ada layar kosong tanpa penjelasan; semua tombol punya state tekan dan label aksesibilitas
- [ ] Animasi sheet dan transisi halus, tidak patah-patah
- [ ] Tidak ada crash saat izin notifikasi ditolak

# 08 — Skenario Demo Live di Kelas (±6 menit)

Urutan sesi: **PPT konsep → demo live → poster**. Demo ini menunjukkan bahwa seluruh loop (onboarding → malam → pagi → mingguan → target baru) benar-benar berjalan.

## Persiapan
- **HP A (bersih):** belum onboarding. Dipakai untuk bagian 1–3.
- **HP B (data siap):** sudah onboarding (baseline 01:00, bangun 07:00). Dipakai untuk bagian 4–6.
- **Mirroring ke proyektor:** iPhone → Mac lewat kabel + QuickTime (New Movie Recording, pilih iPhone) atau AirPlay. Android → laptop lewat `scrcpy` (Windows/Mac/Linux).
- Jalankan `npx expo start --tunnel` kalau Wi-Fi kampus memblokir koneksi lokal. Buka aplikasi di Expo Go **sebelum** sesi dimulai.
- Matikan mode senyap/fokus supaya notifikasi terlihat.
- **Rekam video cadangan** seluruh demo sehari sebelumnya, untuk dipakai kalau demo live gagal.

## Alur

| # | Durasi | Aksi | Poin yang diucapkan |
|---|---|---|---|
| 1 | 1 mnt | HP A: onboarding lengkap. Asesmen satu per layar, baseline, target awal. Tekan "Terlalu cepat" lalu "Pakai target ini" | Tanpa mengetik. Target pertama diturunkan dari kebiasaan sekarang, bukan langsung 8 jam ideal (teori penetapan tujuan) |
| 2 | 1,5 mnt | Mode Demo → "Kirim reminder dalam 10 detik" → kunci HP → notifikasi muncul → "Nanti dulu" → sheet Jeda Sadar → "15 menit". Lalu "Kirim nudge dalam 10 detik" → nudge berupa pertanyaan → "Siap tidur" | Menunda dicatat sebagai keputusan sadar (M1). Nudge bertanya, tidak menyuruh (M2). Maksimal 2 per malam |
| 3 | 1 mnt | Mode Demo → "Simulasikan log pagi" → ketuk notifikasi → "Semalam kamu tidur sekitar …, benar?" → "Ya, tepat" → sheet pemicu → pilih "Scroll" → "Simpan Pilihan" | Dua ketukan per pagi. Sistem menebak, pengguna mengonfirmasi (self-monitoring). Pemicu dipisah bisa/sulit dikendalikan (M3, M6) |
| 4 | 1 mnt | HP B: Mode Demo → "Isi minggu dummy: Berat (kebiasaan)" → "Tutup minggu sekarang" → Insight → Refleksi (Benar → pilih niat) → Adaptasi: **mundur 15 menit** | Pembeda utama TooRoo: kalau gagal, targetnya yang menyesuaikan, bukan penggunanya yang disalahkan (M5) |
| 5 | 0,5 mnt | Mode Demo → "Berat (tugas)" → tutup minggu → Adaptasi: **target tetap** karena pemicu sulit dikendalikan | Context-aware: telat karena tugas tidak dihukum (M6) |
| 6 | 1 mnt | Mode Demo → "Isi 2 minggu: Progress" → tutup minggu → kartu Progress Reflection → usulan **maju** → "Setuju" | Penguatan lewat bukti kemajuan diri, bukan poin/streak (efikasi diri, M4) |
| — | penutup | Sebut fitur yang ada di Figma tapi belum dibangun: login, kalender, ekstensi peramban, konsol admin | Pengembangan lanjutan sesuai Agile UCD |

## Kalau ada yang gagal saat demo
- Notifikasi tidak muncul → buka aplikasi; kartu yang sama ada di Beranda (desainnya memang begitu).
- Expo Go terputus → pakai video cadangan, lanjutkan narasi.

# ADR-006 — Representasi waktu malam dan dugaan jam tidur

**Status:** Diterima

## Konteks
Jam tidur sering melewati tengah malam, sehingga perbandingan jam biasa (23:30 vs 01:00) mudah salah. Laporan juga meminta sistem menebak jam tidur dari "waktu terakhir perangkat digunakan" (KF-10), sesuatu yang tidak bisa dibaca dari Expo Go.

## Keputusan
1. Setiap malam diidentifikasi dengan `nightDate` (tanggal saat malam dimulai pukul 18:00). Jam dalam malam itu disimpan sebagai `nightMin` (menit sejak 18:00). Satu malam berlaku sampai 12:00 hari berikutnya.
2. Dugaan jam tidur = yang paling lambat antara waktu "Siap tidur" dan waktu terakhir aplikasi TooRoo masuk background pada malam itu. Jika tidak ada, dugaan = target malam itu.

## Konsekuensi
- Perbandingan dan selisih cukup dengan pengurangan angka. "Maju" berarti angka mengecil.
- Dugaan bisa meleset, tetapi pengguna selalu mengonfirmasi atau mengoreksi. Ini selaras dengan prinsip self-monitoring di laporan: sistem tidak mengklaim lebih tahu dari pengguna.

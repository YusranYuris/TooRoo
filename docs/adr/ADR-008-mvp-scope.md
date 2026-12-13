# ADR-008 — Pemangkasan scope MVP

**Status:** Diterima

## Konteks
Laporan memuat 19 use case termasuk login, kalender, ekstensi peramban, dan konsol admin. Waktu build 1 hari.

## Keputusan
Dibangun: UC-02 s.d. UC-08, UC-10 s.d. UC-13, UC-16, sebagian UC-01 (layar izin tanpa login), sebagian UC-15 (sakelar notifikasi & nudge, Data saya), sebagian UC-17 (hapus data lokal), plus Mode Demo.
Tidak dibangun: login (UC-01), schedule-aware/kalender (UC-09), ekstensi peramban (UC-14), unduh data (UC-17), konsol admin (UC-18, UC-19).

## Konsekuensi
Seluruh loop inti (onboarding → harian → mingguan → target baru) berjalan utuh. Fitur yang dipotong dipresentasikan sebagai pengembangan lanjutan dan tetap terlihat di rancangan Figma.

# ADR-001 — Expo + Expo Go sebagai platform

**Status:** Diterima

## Konteks
Waktu build 1 hari. Tim punya perangkat Windows, Mac, iPhone, dan Android, dan pernah memakai React/JavaScript. Inti TooRoo adalah notifikasi terjadwal di malam hari (Wind-Down Reminder dan nudge), jadi notifikasi harus benar-benar muncul di HP saat demo.

## Keputusan
Memakai Expo (React Native, TypeScript), dijalankan lewat aplikasi Expo Go. Notifikasi memakai `expo-notifications` mode lokal.

## Konsekuensi
- Laptop apa pun bisa menjadi mesin develop; tidak perlu Xcode atau Android Studio.
- Satu kode untuk iPhone dan Android.
- Notifikasi lokal didukung di Expo Go; push remote tidak (dan memang tidak dibutuhkan).
- Aplikasi tidak dipublikasikan ke store; demo dijalankan dari Expo Go.

## Alternatif yang ditolak
- **PWA / web:** paling ringan, tetapi notifikasi terjadwal di web tidak andal, terutama di iPhone. Inti aplikasi jadi hanya bisa disimulasikan.
- **Native (Swift/Kotlin) atau Flutter:** setup lebih berat dan dua basis kode (native) atau stack yang belum dikuasai tim.

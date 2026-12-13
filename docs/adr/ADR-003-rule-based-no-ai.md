# ADR-003 — Rule-based, tanpa AI/ML

**Status:** Diterima

## Konteks
Beberapa fitur terlihat seperti "pintar": pesan nudge, temuan pemicu mingguan, pilihan niat, adaptasi target. Laporan tidak menyebut AI/ML.

## Keputusan
Semua perilaku memakai aturan eksplisit dan daftar konten tetap:
- Nudge: dipilih acak dari pustaka dengan aturan tidak berulang.
- Temuan: pemicu dengan frekuensi terbanyak.
- Niat: dipetakan per pemicu.
- Adaptasi: pohon keputusan di 02 §7.4.

## Konsekuensi
- Perilaku bisa diprediksi, diuji dengan tabel, dan dijelaskan ke dosen.
- Konten yang sampai ke pengguna sudah ditinjau manusia. Ini penting untuk aplikasi kesehatan karena kalimat yang menghakimi bisa memicu rasa bersalah (laporan Bab 5.4).
- AI generatif (misalnya variasi kalimat nudge) dapat disebut sebagai pengembangan lanjutan.

## Alternatif yang ditolak
- LLM untuk menyusun nudge: butuh jaringan dan API key, output tidak bisa dijamin bebas penilaian negatif.

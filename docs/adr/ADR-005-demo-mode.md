# ADR-005 — Mode Demo dengan data dummy

**Status:** Diterima

## Konteks
Nilai utama TooRoo (adaptasi target) baru terlihat setelah 7 malam. Demo di kelas berlangsung beberapa menit, di siang hari.

## Keputusan
Membuat layar Mode Demo (03 §D) yang dapat: mengirim reminder/nudge/log pagi dalam 10 detik, mengisi minggu dummy dengan beberapa skenario, mengisi 2 minggu untuk Progress Reflection, menutup minggu seketika, dan reset. Data dummy dimasukkan sebagai data mentah (malam, jam, pemicu) lalu diproses oleh fungsi domain yang sama dengan penggunaan nyata.

## Konsekuensi
- Semua jalur logika dapat diperlihatkan secara live dan diulang.
- Mode Demo diberi label jelas agar tidak dikira fitur pengguna.

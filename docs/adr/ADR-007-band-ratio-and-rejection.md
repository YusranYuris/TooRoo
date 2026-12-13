# ADR-007 — Pita capaian berbasis rasio dan penolakan usulan mundur

**Status:** Diterima

## Konteks
Laporan mendefinisikan pita 0–2 / 3–4 / 5–7 malam dari tujuh, tetapi malam yang dilewati dikeluarkan dari penyebut. Akibatnya jumlah malam valid bisa kurang dari 7. Laporan juga hanya menyebut penolakan untuk usulan maju (UC-13 4a).

## Keputusan
1. Pita dihitung dari rasio `hits / valid`: < 0.4 bawah, 0.4–0.7 tengah, > 0.7 atas. Untuk 7 malam valid hasilnya identik dengan laporan.
2. Minimal 4 malam valid agar minggu ditutup; jika kurang, minggu diperpanjang (maks 7 malam) lalu dianggap jeda.
3. Usulan mundur juga boleh ditolak, konsisten dengan prinsip otonomi (laporan G-7: setiap perubahan target butuh persetujuan).

## Konsekuensi
Aturan tetap konsisten untuk minggu dengan malam yang dilewati, tanpa mengubah makna pita di laporan.

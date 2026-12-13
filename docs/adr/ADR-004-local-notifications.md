# ADR-004 — Notifikasi lokal terjadwal di muka + fallback kartu Beranda

**Status:** Diterima

## Konteks
Saat malam hari aplikasi biasanya tertutup, sehingga JavaScript tidak berjalan untuk memutuskan kapan nudge dikirim. Dukungan tombol aksi notifikasi di Expo Go bisa berbeda antara iOS dan Android.

## Keputusan
1. Reminder, nudge cadangan (untuk reminder yang diabaikan), dan log pagi dijadwalkan **di muka** untuk malam ini dan 2 malam berikutnya oleh `rescheduleAll()` yang idempoten.
2. Respons "Siap tidur" membatalkan nudge cadangan. Respons "Nanti dulu" menjadwalkan nudge baru di `now + durasi`.
3. Semua tombol aksi memakai `opensAppToForeground: true` supaya respons pasti tercatat.
4. Setiap notifikasi yang diketuk membuka Beranda, dan Beranda selalu menampilkan kartu dengan tombol yang sama (UC-05 2b). Jalur ini wajib berfungsi walaupun tombol aksi tidak tersedia.

## Konsekuensi
- Kuota 2 nudge per malam dihitung dari jadwal yang tersimpan.
- Aturan "batalkan nudge jika pengguna tidak aktif > 20 menit" (UC-06 2e) tidak dibangun karena aktivitas HP tidak bisa dibaca.

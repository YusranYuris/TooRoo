# ADR-002 — Data lokal saja, tanpa backend dan tanpa login

**Status:** Diterima

## Konteks
Laporan (UC-01) memakai layanan autentikasi dan sinkronisasi, plus konsol admin (UC-18, UC-19). Untuk demo 1 hari, backend menambah risiko besar tanpa menambah nilai yang terlihat. Laporan juga menekankan minimalisasi data (KNF-02) dan tidak ada data antarpengguna (KNF-03).

## Keputusan
Semua data disimpan di perangkat (zustand + AsyncStorage). Tidak ada akun, login, server, atau admin console. Konten (pesan nudge, chip, niat) di-hardcode di `src/content/`.

## Konsekuensi
- Data hilang jika aplikasi dihapus. Ini dapat diterima untuk prototipe.
- Bisa dipresentasikan sebagai nilai privasi: "semua data hanya ada di HP kamu".
- UC-01, UC-18, UC-19 disebut sebagai pengembangan lanjutan.

## Alternatif yang ditolak
- Firebase/Supabase dengan login: waktu setup dan risiko demo (jaringan kampus) tidak sebanding.

# TooRoo

TooRoo membantu mahasiswa membentuk ritme tidur secara bertahap. Proyek ini memakai Expo Go dan menyimpan data di HP.

## Menjalankan di HP

1. Jalankan `npm ci`, lalu `npx expo start --go`.
2. Hubungkan HP dan komputer ke jaringan yang sama. Pindai QR lewat Expo Go di Android atau Kamera di iOS.
3. Pada instalasi baru, TooRoo membuka layar Selamat Datang. Ketuk **Lanjut**, **Lewati asesmen**, lalu **Lanjut** untuk memeriksa navigasi placeholder sampai Target Awalmu.

## Pemeriksaan

```sh
npx tsc --noEmit
npx jest
npx expo lint
npx expo-doctor
```

Lihat [AGENTS.md](AGENTS.md) untuk aturan kerja dan urutan dokumen.

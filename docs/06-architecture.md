# 06 — Arsitektur dan Tech Stack

## Stack

| Bagian | Pilihan | Catatan |
|---|---|---|
| Framework | **Expo (React Native) + TypeScript** | SDK terbaru dari `create-expo-app` |
| Runtime demo | **Expo Go** (App Store / Play Store) | Tanpa Xcode/Android Studio. Scan QR dari `npx expo start` |
| Navigasi | `expo-router` (template default sudah tab-based) | |
| State + simpan | `zustand` + `persist` ke `@react-native-async-storage/async-storage` | Satu store, key `tooroo-store-v1` |
| Notifikasi | `expo-notifications` (**lokal saja**) | Push remote tidak didukung di Expo Go; MVP tidak butuh push |
| Picker jam | `@react-native-community/datetimepicker` | Mode `time`, interval 5 menit |
| Grafik | `react-native-svg` | Grafik garis Insight (Figma 4.11) digambar manual dengan `Path`/`Circle`, tanpa library chart |
| Font | `@expo-google-fonts/outfit` + `expo-font` | Figma terlihat memakai font geometris mirip **Outfit**. Kalau tim tahu nama font aslinya di Figma, pakai itu |
| Share | `Share` dari `react-native` | Untuk Progress Reflection |
| Animasi | `react-native-reanimated` (sudah termasuk template) | Bottom sheet, kartu meredup, transisi |
| Haptic | `expo-haptics` | Umpan balik ringan (AGENTS.md §4.9) |
| Safe area | `react-native-safe-area-context` | Semua layar |
| Test | `jest-expo` (+ React Native Testing Library opsional) | Wajib untuk semua fungsi `src/domain/` memakai tabel 02 §8 |

Setup:
```bash
npx create-expo-app@latest tooroo
cd tooroo
npx expo install expo-notifications @react-native-async-storage/async-storage @react-native-community/datetimepicker react-native-svg expo-font @expo-google-fonts/outfit expo-haptics react-native-reanimated react-native-safe-area-context
npm install zustand
npx expo install jest-expo jest @types/jest -- --save-dev   # test
npx expo-doctor            # cek kecocokan versi
npx expo start            # kalau HP dan laptop beda jaringan / Wi-Fi kampus memblokir: npx expo start --tunnel
```
Selalu pakai `npx expo install` (bukan `npm install`) untuk paket Expo/React Native supaya versinya cocok dengan SDK.

## Struktur folder

```
app/
  _layout.tsx                 # root: load store, gate onboarding, setup notifikasi, AppState listener
  onboarding/
    welcome.tsx  assessment.tsx  baseline.tsx  target.tsx
  (tabs)/
    _layout.tsx               # 4 tab: Beranda, Log, Insight, Profil
    index.tsx  log.tsx  insight.tsx  profile.tsx
  log/[nightDate].tsx
  insight/reflection.tsx  insight/adaptation.tsx
  profile/data.tsx  profile/demo.tsx
src/
  config/rules.ts             # SEMUA angka (02 §1)
  domain/                     # fungsi murni, tanpa React (04 §Fungsi domain)
    types.ts clock.ts time.ts onboarding.ts nights.ts nudge.ts weekly.ts adaptation.ts progress.ts
  store/useAppStore.ts        # state + actions; memanggil domain lalu rescheduleAll()
  notifications/
    setup.ts                  # handler, channel Android, kategori aksi, izin
    scheduler.ts              # rescheduleAll(state) → jadwal ulang semua
    responses.ts              # terjemahkan respons notifikasi → action store
  content/                    # teks dari 05 (triggers, nudges, intentions, bps, copy)
  demo/seed.ts                # generator data dummy (03 §D)
  hooks/                      # custom hook (useTonight, useWeekSummary, ...) — logika keluar dari komponen
  ui/
    theme.ts                  # token warna/tipografi
    components/               # Card, PrimaryButton, Chip, TimePickerField, BarChart, Toggle, ...
docs/                         # dokumen ini
```

## Aliran data

```
UI (layar) → action store → fungsi domain murni → state baru (persist) → rescheduleAll() → expo-notifications
Notifikasi diketuk / tombol aksi → responses.ts → action store → (sama)
App dibuka / kembali ke foreground → tick(): promoteProvisional, tutup minggu jika siap, buat Night malam ini, rescheduleAll()
```
`tick()` adalah satu-satunya tempat transisi berbasis waktu dijalankan. Panggil saat app start, saat `AppState` jadi `active`, dan sesudah aksi Mode Demo.

## Notifikasi: detail penting

1. **Setup sekali di root layout**
   - `Notifications.setNotificationHandler(...)` supaya notifikasi tetap tampil saat app di foreground. Isi field-nya ikuti dokumentasi versi SDK yang terpasang.
   - Android: `setNotificationChannelAsync('default', { importance: HIGH })`.
   - Kategori aksi `night` dengan 2 tombol sesuai Figma 4.6: `READY` ("Siap tidur") dan `LATER` ("Nanti dulu"). Kategori `night_last` hanya `READY`. Set `opensAppToForeground: true` di kedua aksi. `LATER` membuka app langsung ke sheet Jeda Sadar (pilih 15/30 menit).
2. **Menjadwalkan** memakai trigger tanggal (`SchedulableTriggerInputTypes.DATE` di SDK baru). Simpan `id` hasil schedule ke `Night.scheduled`. Isi `data` notifikasi dengan `{ kind, nightDate, messageId? }`.
3. **Menerima respons:** `addNotificationResponseReceivedListener` untuk app yang berjalan + `getLastNotificationResponseAsync()` saat cold start. `actionIdentifier` = `READY` (catat siap tidur) / `LATER` (buka Beranda + sheet Jeda Sadar) / default (ketukan biasa → buka Beranda).
4. **`rescheduleAll()` bersifat idempoten:** batalkan semua yang terjadwal (`cancelAllScheduledNotificationsAsync`), lalu jadwalkan ulang dari state (02 §5.1).
5. **Fallback wajib:** kalau tombol aksi tidak muncul atau tidak bekerja di salah satu perangkat Expo Go, ketukan notifikasi tetap membuka Beranda yang berisi kartu dengan tombol yang sama.
6. **Uji di HP sungguhan sejak jam pertama** (iPhone dan Android). Notifikasi tidak bisa diuji dengan baik di simulator/web.
7. Izin: minta lewat `requestPermissionsAsync()` di O1. Android 13+ memunculkan dialog izin sistem.

## Mencatat aktivitas untuk dugaan jam tidur

Di root layout, dengarkan `AppState`. Saat berubah ke `background` dan waktunya ada di jendela malam (18:00–12:00), simpan ke `nights[nightDate].lastAppBackgroundAt`. Lihat 02 §4.1 dan ADR-006.

## Jam dan Mode Demo

`src/domain/clock.ts`:
```ts
let offsetMs = 0;
export const setClockOffset = (ms: number) => { offsetMs = ms; };
export const now = () => new Date(Date.now() + offsetMs);
```
Semua kode (domain, store, scheduler) memakai `now()`. Mode Demo terutama memakai data dummy (03 §D). Offset jam hanya alat bantu cadangan untuk menguji transisi waktu.

## Desain visual (`src/ui/theme.ts`)

Acuan utama: screenshot di `docs/figma/`. Token di bawah diambil (sampling piksel) dari Figma: latar navy gelap, kartu navy sedikit lebih terang, aksen amber. Laporan meminta cahaya biru rendah dan tanpa merah; aksen hangat amber memenuhi itu.

```ts
export const theme = {
  color: {
    bg: '#0A122A',          // latar (Figma)
    surface: '#131A33',     // kartu (Figma)
    surfaceAlt: '#212942',  // tombol sekunder, track progress, opsi (Figma)
    tabBar: '#121932',
    border: '#252E4A',
    text: '#E8EAF4',        // putih kebiruan lembut, bukan putih murni
    textMuted: '#9AA3BF',
    accent: '#F59E0B',      // tombol utama, opsi terpilih, progress (Figma)
    accentSoft: '#FFC174',  // angka target, teks highlight, tombol utama di onboarding (Figma)
    accentText: '#2A1A05',  // teks di atas tombol amber
    chipWarm: '#413730',    // latar chip hangat (mis. "Mode Malam")
    neutralBar: '#3A4363',  // segmen/bar "belum tercapai" (bukan merah)
  },
  font: { family: 'Outfit', display: 44, title: 28, heading: 20, body: 16, small: 13 },
  radius: { card: 20, button: 16, chip: 999, sheet: 28 },
  space: (n: number) => n * 4,
  tapTarget: 52,
  motion: { slow: 450, fade: 600 },
};
```
- Paksa tema gelap (`userInterfaceStyle: "dark"` di `app.json`).
- Tombol utama besar di bagian bawah (lihat Figma), sheet dari bawah untuk Jeda Sadar, Pemicu, dan Adaptasi.
- Tidak ada warna merah, ikon peringatan, atau konfeti.
- Foto dekoratif di Figma (kamar tidur) opsional. Kalau dipakai, simpan sebagai aset lokal di `assets/`.

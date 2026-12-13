# AGENTS.md — TooRoo

File ini adalah aturan kerja untuk AI coding assistant (Codex membacanya otomatis dari root project) dan untuk builder. Isinya dua bagian: **aturan proyek TooRoo** (apa yang dibangun dan batasannya) dan **aturan teknis React Native / Expo** (cara menulis kodenya). Kalau tool lain membaca nama file berbeda (`CLAUDE.md`, `.cursorrules`), salin isi file ini ke sana.

---

## 1. Apa yang sedang dibangun

**TooRoo** adalah aplikasi HP untuk mahasiswa (18–24 tahun) yang suka menunda tidur karena main HP (*revenge bedtime procrastination*):
- Setiap malam: aplikasi mengingatkan dan mengajak berpikir sebelum pengguna menunda tidur.
- Setiap pagi: aplikasi menanyakan jam tidur dan penyebab terlambat.
- Setiap minggu: target jam tidur disesuaikan otomatis, maju kalau berhasil dan mundur kalau sedang berat, sampai mencapai jam tidur ideal.

Konteks: tugas mata kuliah **Perencanaan Sistem Interaksi E-Health** (SII317, Universitas Airlangga). Hasilnya dipakai untuk **demo live di kelas** setelah presentasi PPT. Dibangun oleh **1 orang dalam 1 hari** dengan bantuan AI.

## 2. Urutan membaca dokumen

| Urutan | File | Isi |
|---|---|---|
| 1 | `docs/01-product.md` | Ringkasan produk, scope MVP (masuk/tidak) |
| 2 | `docs/02-business-rules.md` | **Semua angka dan aturan logika.** Sumber kebenaran untuk perilaku |
| 3 | `docs/03-screens-and-flows.md` | Layar, isi, state, alur, dan "Beda dari Figma" |
| 4 | `docs/04-data-model.md` | Tipe TypeScript dan struktur penyimpanan |
| 5 | `docs/05-content-id.md` | Semua teks UI (Bahasa Indonesia) |
| 6 | `docs/06-architecture.md` | Tech stack, struktur folder, notifikasi, tema |
| 7 | `docs/07-build-plan.md` | Jadwal build dan checklist penerimaan |
| 8 | `docs/08-demo-script.md` | Skenario demo live |
| 9 | `docs/09-panduan-codex.md` | Langkah setup + urutan prompt (untuk builder manusia) |
| — | `docs/adr/` | Keputusan arsitektur beserta alasannya |
| — | `docs/figma/` | Screenshot Figma + daftar perbedaan Figma vs spesifikasi |
| — | `docs/source/laporan-tugas2-tooroo.md` | Laporan asli (teks lengkap) |

Kalau sumber berbeda, prioritasnya: `02-business-rules.md` > `03-screens-and-flows.md` > screenshot Figma > laporan asli. Laporan asli mendeskripsikan sistem lengkap; `docs/0x` mendeskripsikan **MVP yang benar-benar dibangun**.

---

## 3. Aturan proyek TooRoo (wajib)

1. **Figma adalah acuan visual, bukan kontrak.** Ikuti layout, warna, dan komponennya sebisa mungkin. Elemen yang sengaja diubah atau tidak dibangun tercatat di `docs/figma/README.md` dan di bagian "Beda dari Figma" pada `docs/03`. Data contoh di screenshot (nama, tanggal, jam) jangan di-hardcode.
2. **Semua angka aturan ada di `src/config/rules.ts`.** Jangan menulis 15, 30, 0.4, dan sejenisnya langsung di komponen.
3. **Logika domain berupa fungsi murni** di `src/domain/`: tanpa React, tanpa AsyncStorage, tanpa `Date.now()` atau `Math.random()` langsung. Waktu selalu dari `now()` di `src/domain/clock.ts`; keacakan diterima sebagai parameter.
4. **Rule-based, tanpa AI/ML, tanpa backend, tanpa login.** Semua data lokal di perangkat (ADR-002, ADR-003).
5. **Hanya Expo Go.** Jangan memakai `expo-dev-client`, EAS Build, push notification remote, atau library native yang tidak ada di Expo Go.
6. **Teks UI dari `src/content/`** (sumber: `docs/05-content-id.md`). Bahasa Indonesia, sapaan "kamu", nada tenang. Jangan mengarang kalimat yang menyalahkan pengguna, dan jangan membuat klaim yang tidak benar (misalnya "terenkripsi", "sensor", "kualitas tidur").
7. **Beban interaksi (KNF-01):** setiap interaksi selesai dalam 1 ketukan, maksimal 3 untuk yang terpanjang, dan tidak ada pengetikan wajib.
8. **Privasi (KNF-02, KNF-03):** izin yang boleh diminta hanya notifikasi. Tidak ada fitur sosial, leaderboard, poin, lencana, streak, skor kualitas tidur, atau warna merah peringatan.
9. **Istilah waktu:** "maju" = target **lebih awal**, "mundur" = target **lebih malam**. Waktu malam disimpan sebagai `nightMin` (menit sejak 18:00), jadi **maju = angka mengecil**. Format tampilan jam `HH.mm` (contoh `00.15`).
10. **Batas perubahan:** hanya ubah file yang terkait tugas di prompt. Jangan mengubah isi `docs/` kecuali diminta. Kalau menemukan kasus yang belum diatur, pilih opsi paling sederhana yang konsisten dengan aturan ini, lalu catat di `docs/02-business-rules.md` §9 "Asumsi tambahan".

---

## 4. Aturan teknis React Native / Expo

Diadaptasi dari template React Native di agentrulegen.com, lalu disesuaikan dengan batasan TooRoo (Expo Go, tanpa server, data lokal).

### 4.1 Konteks proyek
- Expo SDK terbaru (dari `create-expo-app@latest`) dengan New Architecture default. TypeScript dengan `"strict": true`.
- Navigasi memakai `expo-router` (file-based routing di `app/`).

### 4.2 Gaya kode & struktur
- Satu komponen satu file. Style ditulis dengan `StyleSheet.create` **di file yang sama** dengan komponennya, memakai token dari `src/ui/theme.ts` (tanpa warna/angka acak).
- Komponen pendek (±150 baris). Logika, efek, dan akses store dipindahkan ke custom hook (`useXxx`) di `src/hooks/` atau di samping komponennya.
- **Named export** untuk semua komponen, hook, dan util. **Default export hanya untuk file route** di `app/` (wajib untuk expo-router).
- File khusus platform (`.ios.tsx` / `.android.tsx`) hanya jika perilakunya memang berbeda. Untuk perbedaan kecil pakai `Platform.select`.
- Nama: komponen `PascalCase`, hook `useCamelCase`, konstanta `UPPER_SNAKE_CASE`, file domain `camelCase.ts`.
- Jangan ada `any`. Kalau terpaksa, beri komentar alasannya.

### 4.3 List
- Daftar yang bisa bertambah (riwayat Log) memakai `FlatList` dengan `keyExtractor` yang stabil (`nightDate`), bukan `.map()` di dalam `ScrollView`.
- `renderItem` dan item list di-memo (`useCallback`, `React.memo`). Daftar pendek yang tetap (chip pemicu, opsi asesmen) boleh `.map()`.

### 4.4 Navigasi
- Setiap layar adalah file di `app/`. Parameter route hanya nilai sederhana (mis. `nightDate` string), bukan objek.
- Penjagaan alur (onboarding belum selesai → arahkan ke onboarding) dilakukan **di layout** (`app/_layout.tsx`), bukan di setiap layar.
- Pakai `router` / `<Link>` dari expo-router. Hindari navigation ref imperatif.

### 4.5 State & penyimpanan
- State aplikasi: **zustand** + `persist` ke **AsyncStorage** (satu store, slice per area).
- Komponen membaca store lewat **selector yang sempit** (`useAppStore(s => s.goal?.currentTargetMin)`), bukan seluruh state, supaya tidak re-render berlebihan.
- Tidak memakai TanStack Query (tidak ada server), MMKV (butuh native build, tidak ada di Expo Go), atau secure storage (tidak ada token/rahasia).
- Nilai turunan (pita, usulan, statistik) dihitung oleh fungsi domain, lalu di-memo (`useMemo`) di hook, bukan dihitung ulang di setiap render.

### 4.6 Native API & modul Expo
- **Notifikasi:** selalu cek/minta izin sebelum menjadwalkan. Semua penjadwalan lewat `rescheduleAll()` (lihat `docs/06`).
- Pakai `react-native-safe-area-context` (`useSafeAreaInsets` / `SafeAreaView`) di setiap layar supaya aman di notch dan home indicator.
- Pakai `expo-haptics` untuk umpan balik ringan (lihat 4.9).
- Kalau memakai gambar dekoratif, gunakan `expo-image`.

### 4.7 Penanganan error
- Root layout dibungkus **error boundary** (`ErrorBoundary` dari expo-router) dengan layar fallback yang tenang dan tombol "Coba lagi".
- Semua pemanggilan native (notifikasi, izin, AsyncStorage, Share) dibungkus `try/catch`. Kegagalan tidak boleh membuat app crash; tampilkan pesan singkat yang ramah atau diam-diam pakai fallback (contoh: notifikasi gagal → kartu di Beranda tetap ada).
- Setiap promise ditangani (`await` di dalam `try`, atau `.catch`). Tidak ada unhandled rejection.
- `LogBox.ignoreLogs()` hanya untuk warning library pihak ketiga, jangan untuk menyembunyikan error sendiri.

### 4.8 Performa
- Animasi memakai `useNativeDriver: true` (Animated) atau **Reanimated** (sudah tersedia di Expo Go), untuk bottom sheet, efek kartu meredup, dan transisi.
- Kerja berat (menghitung minggu, menjadwal ulang notifikasi) tidak dijalankan di tengah animasi transisi. Pakai `InteractionManager.runAfterInteractions` bila perlu.
- Selector store di-memo, komponen list di-memo, dan hindari membuat fungsi/objek baru di props tanpa alasan.

### 4.9 Kualitas UX: terasa manusiawi dan rapi
- **Setiap aksi ada umpan balik:** tombol punya state tekan (opacity/scale), haptic ringan (`Haptics.selectionAsync()` saat memilih opsi; `impactAsync(Light)` saat "Siap tidur" atau simpan). Tidak ada haptic yang mengagetkan di malam hari.
- **Gerak pelan dan lembut:** durasi 300–600 ms, easing halus, tanpa animasi memantul berlebihan. Hormati pengaturan "Reduce Motion" (`AccessibilityInfo.isReduceMotionEnabled`).
- **Semua state dipikirkan:** kosong (belum ada data), sebagian (tengah minggu), selesai, dan gagal. Tidak ada layar kosong tanpa penjelasan.
- **Aksesibilitas:** setiap tombol/ikon punya `accessibilityLabel` dan `accessibilityRole`. Area sentuh minimal 48×48. Teks boleh membesar mengikuti pengaturan sistem tanpa merusak layout.
- **Kalimat UI** pendek dan hangat, mengikuti `docs/05`. Angka dan jam diformat konsisten.
- **Keyboard** tidak menutupi field teks opsional (`KeyboardAvoidingView` di sheet pemicu).

### 4.10 Testing & pengecekan
- **Jest** (`jest-expo`) untuk semua fungsi di `src/domain/`, memakai tabel contoh di `docs/02` §8. Logika baru harus punya test.
- **React Native Testing Library** opsional untuk komponen yang punya logika tampilan rumit (mis. urutan kartu Beranda).
- Native module (`expo-notifications`, AsyncStorage) di-mock di test.
- Uji end-to-end (Maestro/Detox) **tidak dipakai** di proyek 1 hari ini; alur penuh diuji manual di HP mengikuti checklist `docs/07`.
- Jalankan `npx expo-doctor` setelah memasang library atau sebelum demo.

---

## 5. Definisi selesai (setiap tugas)

1. `npx tsc --noEmit` tanpa error.
2. `npx jest` lulus semua.
3. App tetap bisa dibuka di Expo Go tanpa layar merah.
4. Tidak ada `console.log` sisa debug.
5. Laporkan singkat: file apa saja yang dibuat/diubah, dan cara mengetes hasilnya di HP.

## 6. Ringkasan teknis

Expo (React Native) + TypeScript strict + expo-router + zustand (persist ke AsyncStorage) + expo-notifications (lokal) + react-native-svg + Reanimated + expo-haptics. Dijalankan di **Expo Go** (iPhone/Android) dengan scan QR. Detail di `docs/06-architecture.md`.

## 7. Referensi Expo (bawaan create-expo-app)
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

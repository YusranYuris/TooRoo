# 09 — Panduan Step by Step: Build TooRoo Sendirian dengan Codex

Panduan ini untuk **1 builder**. Anggota lain mengerjakan laporan, PPT, dan poster, dan hanya dipanggil di **checkpoint** untuk mengetes di HP mereka. Ikuti berurutan: setiap prompt dibangun di atas hasil prompt sebelumnya.

---

## Tahap 0 — Install (bisa dari malam sebelumnya, ±20 menit)

### Laptop builder
1. **Node.js LTS** (22 atau lebih baru) dari nodejs.org. Cek:
   ```bash
   node -v
   npm -v
   ```
2. **Git**: git-scm.com (Windows); di Mac cek `git --version` dan setujui install Command Line Tools kalau diminta.
3. **VS Code**: code.visualstudio.com.
4. **Ekstensi Codex**: VS Code → Extensions → cari "Codex" (penerbit **OpenAI**) → Install → buka panel Codex → **Sign in with ChatGPT**. Pastikan bisa mengirim satu pesan percobaan.
5. (Opsional) Akun **GitHub** untuk backup kode.

Ikuti definisi selesai di AGENTS.md §5.
```
Commit.

### Prompt 8 — Logika mingguan (paling penting)
```
Baca AGENTS.md, docs/02-business-rules.md §7 dengan teliti, dan docs/adr/ADR-007.
Implementasikan sebagai fungsi murni:
- src/domain/weekly.ts: weekReadiness (termasuk perpanjangan dan minggu jeda), computeBand, hardShare, findTriggers (temuan 1 & 2, tanpa "lainnya", seri = paling baru)
- src/domain/adaptation.ts: proposeNextTarget persis pseudocode §7.4, applyDecision sesuai §7.5 (termasuk expired dan reset consecutiveLowWeeks)
- src/domain/progress.ts: progressReflection sesuai §7.6
Unit test untuk SEMUA baris tabel §8 terkait pita dan adaptasi, plus perpanjangan minggu, minggu jeda, dan diagnostik dua minggu berturut-turut.
Belum membuat UI. Tampilkan ringkasan hasil test.
```
Commit.

### Prompt 9 — Insight, Refleksi, Adaptasi
```
Baca AGENTS.md. Kerjakan:
- Tab Insight (docs/03 bagian I, visual docs/figma/4.11): kartu capaian + segmen pita 3 kolom, grafik garis selisih dengan react-native-svg, pemicu per kelompok dengan bar, tip, kartu Kemajuan Bertahap, tombol "Lanjut ke Refleksi" dan "Bagikan Progres Mingguan" (Share).
- Layar Refleksi (bagian R, visual 4.12).
- Bottom sheet Adaptasi termasuk varian hold dan diagnostik, plus accordion "Bagaimana TooRoo Menyesuaikan Target?" (bagian A, visual 4.13).
- Slice weekly di store: tutup minggu, simpan temuan/niat/keputusan, mulai minggu baru dengan target yang berlaku, lalu rescheduleAll().
Pakai fungsi dari src/domain/; kalkulasi tidak boleh diulang di komponen (pakai hook src/hooks/useWeekSummary.ts).
Ikuti definisi selesai di AGENTS.md §5.
```
Commit.

### Prompt 10 — Integrasi
```
Baca AGENTS.md. Tugas integrasi:
1. Implementasikan tick() sesuai docs/06 "Aliran data" (promoteProvisional, tutup minggu bila siap, buat Night malam ini, rescheduleAll) dan panggil saat app start dan saat AppState menjadi active.
2. Pastikan banner "Ringkasan minggumu sudah siap" di Beranda membuka Insight, dan ketukan notifikasi membuka Beranda dengan kartu/sheet yang tepat.
3. Telusuri alur lengkap onboarding → malam → pagi → mingguan → minggu baru, perbaiki bagian yang belum tersambung, dan laporkan apa saja yang diperbaiki.
Ikuti definisi selesai di AGENTS.md §5.
```
Commit.

### Prompt 11 — Profil + Mode Demo lengkap (checkpoint HP)
```
Baca AGENTS.md. Kerjakan:
- Tab Profil, halaman Data saya, dan Hapus Semua Data sesuai docs/03 bagian P (visual docs/figma/4.14, termasuk baris "Segera hadir" yang nonaktif).
- Mode Demo lengkap sesuai docs/03 bagian D dan ADR-005. src/demo/seed.ts memasukkan data MENTAH lalu diproses fungsi domain yang sama. Tambahkan test: Lancar → usulan maju; Sedang → tetap; Berat (kebiasaan) → mundur; Berat (tugas) → tetap karena pemicu sulit; Progress → kartu Kemajuan Bertahap + usulan maju.
Ikuti definisi selesai di AGENTS.md §5.
```
**Checkpoint:** anggota 2 & 3 menjalankan semua skenario demo di HP masing-masing sambil membaca `docs/08-demo-script.md`. Commit.

### Prompt 12 — Polish visual & rasa
```
Baca AGENTS.md (terutama §4.9). Bandingkan setiap layar dengan screenshot di docs/figma/ dan rapikan agar semirip mungkin (spasi, ukuran font, radius, warna, ikon), kecuali poin di docs/figma/README.md "Perbedaan Figma vs spesifikasi".
Periksa juga: state tekan + haptic di semua tombol, animasi sheet halus, layar kosong punya penjelasan, accessibilityLabel lengkap, teks tidak terpotong saat ukuran font sistem diperbesar. Jangan mengubah logika. Laporkan perbedaan yang tersisa.
```
**Setelah ini:** ambil screenshot semua layar untuk PPT/poster dan kirim ke anggota 2 & 3. Commit.

### Prompt 13 — Review akhir
```
Baca AGENTS.md dan docs/07-build-plan.md "Checklist penerimaan". Periksa kode untuk setiap item dan beri status OK / BELUM / CEK MANUAL DI HP beserta alasannya. Jalankan npx tsc --noEmit, npx jest, dan npx expo-doctor. Jangan mengubah kode dulu.
```
Perbaiki setiap item BELUM satu per satu (chat baru per item):
```
Perbaiki item checklist: "<item>". Ikuti docs/02 dan docs/03. Jangan ubah perilaku lain. Tambah test kalau menyangkut logika.
```
**Checkpoint terakhir:** latihan demo 2 kali bersama tim, lalu rekam video cadangan.

---

## Template prompt saat ada masalah

**Error di HP / terminal**
```
Error ini muncul saat <aksi>:
<tempel error lengkap / lampirkan screenshot>
Perbaiki penyebabnya. Jangan ubah perilaku lain.
```

**Tampilan tidak sesuai Figma**
```
Layar <nama> tidak sesuai docs/figma/<file>.png: <jelaskan bedanya, lampirkan screenshot HP>. Rapikan visualnya saja.
```

**Perilaku tidak sesuai aturan**
```
Di layar <nama>, saat <kondisi>, yang terjadi <X>, padahal menurut docs/02 §<nomor> harusnya <Y>. Perbaiki dan tambahkan test untuk kasus ini.
```

**Codex mengubah terlalu banyak / mengarang fitur:** hentikan, jalankan `git restore .`, buka chat baru, dan beri prompt yang lebih sempit.

---

## Ringkasan

| # | Prompt | Checkpoint HP |
|---|---|---|
| 1 | Fondasi | |
| 2 | Tes notifikasi | ✔ iPhone + Android |
| 3 | Onboarding | |
| 4 | Logika malam + scheduler | |
| 5 | Beranda malam + Jeda Sadar | ✔ alur malam |
| 6 | Pagi: log + pemicu | |
| 7 | Tab Log | |
| 8 | Logika mingguan | |
| 9 | Insight, Refleksi, Adaptasi | |
| 10 | Integrasi | |
| 11 | Profil + Mode Demo | ✔ semua skenario demo |
| 12 | Polish visual | screenshot untuk PPT/poster |
| 13 | Review + perbaikan | ✔ latihan demo + video cadangan |

### HP
6. **Expo Go** dari App Store / Play Store, di HP builder **dan** HP penguji (minimal 1 iPhone + 1 Android).

### Jaringan
- Laptop dan HP di **Wi-Fi yang sama**. Kalau Wi-Fi kampus bermasalah, pakai hotspot HP atau `npx expo start --tunnel`.

---

## Tahap 1 — Bikin project (±20 menit)

```bash
npx create-expo-app@latest tooroo
cd tooroo
```
Pilih template default kalau ditanya.

Pasang library (paket React Native **selalu** lewat `npx expo install`):
```bash
npx expo install expo-notifications @react-native-async-storage/async-storage @react-native-community/datetimepicker react-native-svg expo-font @expo-google-fonts/outfit expo-haptics react-native-reanimated react-native-safe-area-context
npm install zustand
npx expo install jest-expo jest @types/jest -- --save-dev
npx expo-doctor
```

Masukkan dokumen:
1. Extract `tooroo-docs.zip`.
2. Salin **`AGENTS.md`** ke root `tooroo/` (sejajar `package.json`).
3. Salin folder **`docs/`** ke `tooroo/docs/`.

```
tooroo/
  AGENTS.md        ← aturan untuk Codex (dibaca otomatis)
  docs/            ← spesifikasi, Figma, ADR, panduan ini
  app/
  package.json
```

Coba jalankan:
```bash
npx expo start
```
Scan QR (kamera iPhone, atau dari dalam Expo Go di Android). App contoh Expo muncul → setup berhasil.

Simpan titik awal:
```bash
git init
git add .
git commit -m "chore: init expo project + docs"
```
(Opsional) Buat repo private di GitHub lalu `git remote add origin …` dan `git push -u origin main` supaya ada backup.

---

## Tahap 2 — Cara kerja dengan Codex (baca sekali)

**Agent rules.** `AGENTS.md` sudah berisi dua lapis aturan: aturan proyek TooRoo dan aturan teknis React Native/Expo (diadaptasi dari template agentrulegen.com: struktur kode, list, navigasi, state, error handling, performa, kualitas UX, testing). Codex membacanya otomatis setiap chat, jadi prompt tidak perlu mengulang aturan itu.

**Ritme kerja untuk setiap prompt:**
1. Buka **chat baru** di Codex (satu prompt = satu chat, supaya konteksnya bersih).
2. Tempel prompt dari panduan ini.
3. Kalau Codex minta izin menjalankan perintah atau memasang paket dari daftar di `docs/06`, setujui. Kalau ia mau memasang library di luar daftar, tolak dan tanya alasannya.
4. Setelah selesai: lihat hasilnya di HP (biarkan `npx expo start` jalan di terminal terpisah; app reload otomatis).
5. Kalau sudah benar, commit:
   ```bash
   git add .
   git commit -m "feat: <nama prompt>"
   ```
6. Kalau hasilnya kacau: `git restore .` untuk membuang perubahan, buka chat baru, dan ulangi dengan prompt yang lebih sempit.

**Mode izin Codex:** pakai mode agent default (boleh mengedit dan menjalankan perintah di folder project, minta izin untuk hal di luar itu). Jangan pakai akses penuh tanpa batas.

---

## Tahap 3 — Urutan prompt

### Prompt 1 — Fondasi
```
Baca AGENTS.md, lalu semua file di docs/ sesuai urutan di AGENTS.md, termasuk screenshot di docs/figma/.

Tugas: siapkan FONDASI project TooRoo. Belum membuat fitur.
1. Hapus contoh bawaan template create-expo-app yang tidak dipakai.
2. Pastikan tsconfig "strict": true. Buat struktur folder persis docs/06-architecture.md "Struktur folder" (termasuk src/hooks/).
3. Tulis src/config/rules.ts persis dari docs/02-business-rules.md §1.
4. Tulis src/domain/types.ts (docs/04), src/domain/clock.ts, dan src/domain/time.ts (toNight, fromNight, formatNightMin "HH.mm", finalTarget) sesuai docs/02 §2, plus unit test dari baris "Konversi" di tabel docs/02 §8. Siapkan konfigurasi jest-expo dan mock untuk expo-notifications dan AsyncStorage.
5. Buat store zustand + persist AsyncStorage (src/store/useAppStore.ts) dengan state awal sesuai AppState di docs/04, dipecah per slice di src/store/slices/ (onboarding, nights, weekly, settings, demo). Action boleh TODO dulu.
6. Buat src/ui/theme.ts dari docs/06 "Desain visual", load font Outfit, paksa dark mode di app.json.
7. Buat navigasi: app/_layout.tsx (ErrorBoundary, SafeAreaProvider, gate onboarding: profile null → /onboarding/welcome), 4 tab (Beranda, Log, Insight, Profil) dengan tab bar seperti Figma, dan semua route di docs/03 "Peta navigasi" sebagai placeholder.
8. Isi src/content/ dengan SEMUA teks dari docs/05-content-id.md sebagai konstanta TypeScript bertipe.
9. Buat komponen dasar di src/ui/components/: Card, PrimaryButton, SecondaryButton (state tekan + haptic + accessibilityLabel), Chip, BottomSheet (Reanimated, gestur tutup), SectionLabel, ScreenContainer (safe area), mengikuti gaya Figma.

Ikuti definisi selesai di AGENTS.md §5.
```
**Cek:** app membuka layar onboarding placeholder; tab bar tampil setelah melewatinya. Commit.

### Prompt 2 — Tes notifikasi (checkpoint HP)
```
Baca AGENTS.md, docs/06-architecture.md bagian "Notifikasi: detail penting", dan docs/adr/ADR-004.

Tugas:
1. Buat src/notifications/setup.ts: handler foreground, channel Android, kategori aksi "night" (READY "Siap tidur", LATER "Nanti dulu", opensAppToForeground true) dan "night_last" (READY saja), fungsi minta izin. Panggil dari app/_layout.tsx. Semua dalam try/catch.
2. Di app/profile/demo.tsx buat tombol sementara "Tes notifikasi 10 detik" yang menjadwalkan notifikasi lokal kategori "night" 10 detik dari sekarang.
3. Tambahkan listener respons notifikasi (termasuk getLastNotificationResponseAsync untuk cold start) yang sementara menampilkan Alert berisi actionIdentifier.

Ikuti definisi selesai di AGENTS.md §5, lalu jelaskan langkah mengetesnya di HP.
```
**Checkpoint (panggil anggota 2 & 3):** di setiap HP (iPhone dan Android), buka Profil → Mode Demo → tekan tombol → **kunci HP** → tunggu notifikasi → tekan "Siap tidur" dan "Nanti dulu".
- Notifikasi muncul dan tombolnya jalan → lanjut.
- Notifikasi muncul **tanpa tombol** → tetap lanjut. Spec sudah menyiapkan cadangan: ketukan notifikasi membuka Beranda.
- **Tidak muncul sama sekali** → cek izin notifikasi Expo Go di pengaturan HP dan matikan mode senyap/fokus. Masih gagal? Tempel ke Codex: "Notifikasi tidak muncul di [iPhone/Android]. Yang sudah saya cek: … Bantu diagnosa."

Commit.

### Prompt 3 — Onboarding
```
Baca AGENTS.md. Kerjakan onboarding O1–O4 sesuai docs/03-screens-and-flows.md (termasuk semua poin "Beda dari Figma"), logika docs/02-business-rules.md §3, teks dari src/content/, visual docs/figma/4.01–4.04.
- Logika di src/domain/onboarding.ts (scoreBps, validateBaseline, firstTarget) sebagai fungsi murni + unit test dari baris tabel docs/02 §8 yang terkait onboarding.
- Asesmen: satu item per layar, auto-advance dengan animasi halus, bisa kembali, bisa dilewati, lanjut dari item terakhir bila app ditutup.
- Setelah target disimpan: buat Week pertama dan GoalState (docs/02 §3.3, docs/04), lalu ke tab Beranda.
Ikuti definisi selesai di AGENTS.md §5.
```
**Cek:** baseline 01.00 + bangun 07.00 → target akhir 23.00, minggu ini 00.45; "Terlalu cepat" → 01.00; "Bisa lebih cepat" → 00.30. Commit.

### Prompt 4 — Logika malam + penjadwalan notifikasi
```
Baca AGENTS.md dan docs/02-business-rules.md §4–§5.
1. src/domain/nights.ts: pembuatan record Night (target dibekukan), guessBedtime, isHit. src/domain/nudge.ts: pickNudgeMessage (tidak mengulang 2 malam terakhir dan pesan malam ini), canSendAnotherNudge (maks 2). Unit test untuk semuanya, termasuk baris "Hit" di tabel §8.
2. src/notifications/scheduler.ts: rescheduleAll() idempoten (batalkan semua, jadwalkan reminder + nudge cadangan + log pagi untuk malam ini dan 2 malam berikutnya), sesuai §5.1. Simpan id jadwal ke Night.scheduled.
3. src/notifications/responses.ts: READY → catat siap tidur & batalkan nudge; LATER → buka Beranda dengan sheet Jeda Sadar; ketukan biasa → Beranda. Hapus Alert sementara dari Prompt 2.
4. Catat lastAppBackgroundAt lewat AppState sesuai docs/06.
Belum membuat UI Beranda. Ikuti definisi selesai di AGENTS.md §5.
```
Commit.

### Prompt 5 — Beranda malam + Jeda Sadar (checkpoint HP)
```
Baca AGENTS.md. Kerjakan Beranda versi malam sesuai docs/03 bagian H dan N, visual docs/figma/4.05 dan 4.06:
header (target malam ini, target ideal, pacing), kartu hitung mundur yang meredup bertahap, kartu tips, tombol "Siap tidur" / "Nanti dulu" / "Lewati malam ini tanpa catatan", sheet Jeda Sadar (ketuk 15 atau 30 menit langsung memasang jeda), kartu Selamat istirahat, kartu malam dilewati + Batalkan, ajakan notifikasi.
Logika di hook (src/hooks/useTonight.ts), bukan di komponen. Semua aksi memanggil rescheduleAll().
Di Mode Demo, ganti tombol tes dengan "Kirim reminder dalam 10 detik" dan "Kirim nudge dalam 10 detik" (docs/03 bagian D).
Ikuti definisi selesai di AGENTS.md §5.
```
**Checkpoint:** di kedua HP, Mode Demo → kirim reminder → "Nanti dulu" → 15 menit; kirim nudge → pesannya berupa pertanyaan → "Siap tidur". Commit.

### Prompt 6 — Pagi: log + pemicu
```
Baca AGENTS.md. Kerjakan alur pagi sesuai docs/02 §4.2 dan §6, docs/03 bagian HL dan HT, visual docs/figma/4.07 dan 4.08:
- promoteProvisional di src/domain/nights.ts + test (malam pending lewat 12.00 → provisional).
- Beranda versi pagi: sapaan, kartu log ("Ya, tepat" / "Ubah" dengan time picker / "Tandai dilewati"), kartu target malam ini, Catatan Tenang. Ikuti semua poin "Beda dari Figma" (tanpa nama, tanpa kualitas pemulihan).
- Sheet pemicu: grid 3×2, catatan opsional (KeyboardAvoidingView), "Simpan Pilihan" aktif setelah memilih, tautan "Lewati". Muncul hanya bila tidak tercapai.
- Urutan prioritas kartu Beranda sesuai tabel docs/03 bagian H.
- Mode Demo: aksi "Simulasikan log pagi".
Ikuti definisi selesai di AGENTS.md §5.
```
Commit.

### Prompt 7 — Tab Log
```
Baca AGENTS.md. Kerjakan tab Log dan detail malam (app/(tabs)/log.tsx, app/log/[nightDate].tsx) sesuai docs/03 bagian L, visual docs/figma/4.10, label docs/05 §7. Pakai FlatList dengan keyExtractor nightDate. Kartu ringkasan dengan 7 segmen. Edit hanya untuk minggu berjalan. "Konfirmasi Log" pada malam pending membuka alur log pagi.
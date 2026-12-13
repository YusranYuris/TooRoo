# 02 — Aturan Bisnis dan Parameter

Dokumen ini adalah **sumber kebenaran untuk perilaku aplikasi**. Semua angka di sini dimasukkan ke `src/config/rules.ts` dan tidak boleh ditulis langsung di komponen.

Label asal setiap aturan:
- **[Laporan]** diambil langsung dari laporan Tugas 2.
- **[Sumber]** diambil dari referensi ilmiah.
- **[Keputusan]** keputusan tim untuk MVP (laporan tidak menentukan angkanya).

---

## 1. Parameter (`src/config/rules.ts`)

```ts
export const RULES = {
  IDEAL_SLEEP_MIN: 480,            // 8 jam [Sumber] NSF 2015, dikonfirmasi ulang 2026: dewasa muda 7–9 jam; diambil titik tengah
  WIND_DOWN_LEAD_MIN: 30,          // reminder 30 menit sebelum target [Laporan KF-06]
  SNOOZE_OPTIONS_MIN: [15, 30],    // pilihan "Nanti dulu" [Keputusan]
  MAX_NUDGES_PER_NIGHT: 2,         // [Laporan KF-09]
  NUDGE_NO_REPEAT_NIGHTS: 2,       // pesan nudge tidak sama dengan 2 malam terakhir [Laporan UC-06]
  HIT_TOLERANCE_MIN: 10,           // tidur <= target + 10 menit dihitung tercapai [Keputusan]
  FIRST_TARGET_ADVANCE_MIN: 15,    // target minggu 1 = baseline maju 15 menit [Keputusan]
  FIRST_TARGET_FASTER_MIN: 30,     // tombol "Bisa lebih cepat" = baseline maju 30 menit [Keputusan]
  LARGE_GAP_NOTE_MIN: 120,         // jika baseline - target akhir > 120 menit, tampilkan catatan "butuh waktu" [Keputusan, dari UC-03 6b]
  RETREAT_MIN: 15,                 // mundur 15 menit pada pita bawah [Laporan UC-13]
  // langkah maju berdasarkan jarak ke target akhir [Laporan UC-13]
  ADVANCE_STEP: { over60: 30, from30to60: 15, under30: 10 },
  BAND_LOW_BELOW: 0.4,             // rasio < 0.4 = pita bawah [Keputusan, setara 0–2 dari 7]
  BAND_HIGH_ABOVE: 0.7,            // rasio > 0.7 = pita atas [Keputusan, setara 5–7 dari 7]
  MIN_VALID_NIGHTS: 4,             // minimal malam valid agar minggu bisa ditutup [Keputusan, dari UC-10 1d]
  HARD_TRIGGER_SHARE: 0.5,         // > 50% pemicu "sulit dikendalikan" → target ditahan [Keputusan, dari UC-13 1b]
  LOW_WEEKS_FOR_DIAGNOSTIC: 2,     // 2 minggu berturut-turut di pita bawah → pertanyaan diagnostik [Laporan KF-19]
  MORNING_LOG_OFFSET_MIN: 15,      // notifikasi log pagi = jam bangun + 15 menit [Keputusan]
  NIGHT_START_HOUR: 18,            // "satu malam" dimulai 18:00 ... [Keputusan]
  NIGHT_END_HOUR: 12,              // ... dan berakhir 12:00 hari berikutnya [Keputusan, selaras UC-07 3f "lewat tengah hari"]
  SLEEP_WINDOW_MIN: 240,           // validasi baseline: jarak tidur→bangun minimal 4 jam [Keputusan]
  SLEEP_WINDOW_MAX: 720,           // ... maksimal 12 jam [Keputusan]
  WEEK_LENGTH_NIGHTS: 7,           // [Laporan]
  MAX_WEEK_EXTENSION_NIGHTS: 7,    // perpanjangan maksimal bila malam valid < 4 [Keputusan]
} as const;
```

---

## 2. Representasi waktu (penting, sering bikin bug)

- **`nightDate`** (`"YYYY-MM-DD"`): tanggal saat malam itu dimulai pukul 18:00. Tidur pukul 01:00 tanggal 15 termasuk `nightDate` tanggal 14.
- **`nightMin`** (angka 0–1079): menit sejak 18:00 pada `nightDate`. Contoh: 22:00 = 240, 23:30 = 330, 00:00 = 360, 01:00 = 420, 03:00 = 540.
- Konversi jam dinding → `nightDate` + `nightMin`:
  - jam ≥ 18:00 → `nightDate` = hari itu, `nightMin` = (jam − 18:00)
  - jam < 12:00 → `nightDate` = hari sebelumnya, `nightMin` = (jam + 24:00 − 18:00)
  - jam 12:00–17:59 → bukan jam tidur malam yang valid (tidak boleh dipilih di picker jam tidur)
- **Jam bangun** disimpan sebagai `wakeMinOfDay` (menit sejak 00:00, contoh 07:00 = 420).
- **Target akhir** dalam `nightMin`: `finalTargetMin = (wakeMinOfDay + 360) − IDEAL_SLEEP_MIN`. Angka 360 = 6 jam dari 18:00 ke 00:00.
  Contoh: bangun 07:00 → (420 + 360) − 480 = 300 → **23:00**.
- **Maju** = target lebih awal = `nightMin` **mengecil**. **Mundur** = lebih malam = `nightMin` **membesar**.
- Semua "sekarang" diambil dari `clock.now()` (lihat 06-architecture), bukan `Date.now()` langsung.
- Picker jam tidur baseline: rentang 20:00–04:45, menit kelipatan 15 (wheel di Figma 4.3). Jam bangun: preset 05.00/06.00/07.00 atau Kustom (03:00–11:55, kelipatan 5). Picker koreksi log pagi: kelipatan 5 menit.
- Tampilan di UI memakai format `HH.mm` (titik), contoh `00.15`.

---

## 3. Onboarding

### 3.1 Asesmen (UC-02)
- 9 pernyataan Bedtime Procrastination Scale (teks di `05-content-id.md`), skala 1–5, satu per layar, otomatis maju setelah memilih.
- Item yang ditandai *reverse* diskor `6 − jawaban`.
- `bpsScore` = rata-rata 9 item (1.0–5.0), dibulatkan 1 desimal.
- Kalau dilewati: `bpsSkipped = true`, `bpsScore = null`. Tidak ada nilai lain yang bergantung pada skor ini.
- **Skor hanya untuk evaluasi sebelum vs sesudah** dan satu kalimat interpretasi. Skor **tidak** mempengaruhi target. [Keputusan]
- Jawaban disimpan per item, jadi kalau aplikasi ditutup di tengah, asesmen lanjut dari item terakhir (UC-02 3c).

### 3.2 Baseline (UC-03)
- Input: `baselineBedtimeMin` (nightMin, default 00:00 = 360) dan `wakeMinOfDay` (default 07:00).
- Tautan "Jam bangun saya berubah-ubah" → judul picker berganti jadi "Jam bangun paling pagi dalam seminggu"; nilainya disimpan ke field yang sama.
- Validasi: `sleepDuration = (wakeMinOfDay + 360) − baselineBedtimeMin` harus berada di antara `SLEEP_WINDOW_MIN` dan `SLEEP_WINDOW_MAX`. Kalau di luar rentang, tampilkan pesan dan jangan lanjut (UC-03 5c).
- Hitung `finalTargetMin` (rumus di bagian 2).
- Kalau `baselineBedtimeMin − finalTargetMin > LARGE_GAP_NOTE_MIN`, tampilkan catatan: penyesuaian akan bertahap dan butuh beberapa minggu (UC-03 6b).

### 3.3 Target awal (UC-04)
```
if baseline <= final:            // sudah tidur cukup awal
    proposal = final             // tampilkan sebagai "pertahankan"
else:
    proposal = max(final, baseline - FIRST_TARGET_ADVANCE_MIN)
Tombol:
  "Pakai target ini"   → simpan proposal
  "Terlalu cepat"      → proposal = baseline, beri keterangan pengetatan mulai minggu ke-2, tetap di layar
  "Bisa lebih cepat"   → proposal = max(final, baseline - FIRST_TARGET_FASTER_MIN), tetap di layar
Target tidak pernah < final (lebih awal dari target akhir). Kalau terpotong, jelaskan (UC-04 4c).
```
Setelah disimpan: minggu 1 dimulai dengan `startNightDate` = nightDate hari ini (kalau sekarang < 12:00, pakai hari ini sebagai nightDate pertama, bukan kemarin). Notifikasi dijadwalkan (bagian 5).

`retreatCapMin = max(baselineBedtimeMin, finalTargetMin)`: target tidak boleh mundur melewati angka ini. [Keputusan]

---

## 4. Status satu malam

Setiap `nightDate` punya record `Night` (lihat 04-data-model). Status:

| Status | Arti | Dihitung di pita? |
|---|---|---|
| `pending` | Belum dikonfirmasi | Tidak (belum) |
| `confirmed` | Pengguna menekan "Ya" atau menyimpan jam yang diubah | **Ya** |
| `provisional` | Tidak dikonfirmasi sampai 12:00 hari berikutnya; jam = dugaan | Tidak (UC-07 3f) |
| `skipped` | "Lewati malam ini" (malam hari) atau "Dilewati" (saat log pagi) | Tidak, dan dikeluarkan dari penyebut |

**Tercapai (hit):** `actualMin <= night.targetMin + HIT_TOLERANCE_MIN`. Hanya untuk malam `confirmed`.

### 4.1 Dugaan jam tidur (UC-07 langkah 1)
Kandidat dalam jendela malam tersebut (18:00 → 12:00):
1. `readyAt`: waktu pengguna menekan "Siap tidur".
2. `lastAppBackgroundAt`: waktu terakhir aplikasi TooRoo masuk ke background (dicatat lewat `AppState`).

`guessMin` = kandidat **paling lambat**. Kalau tidak ada kandidat, `guessMin = night.targetMin` (UC-07 1e).

Catatan jujur untuk presentasi: laporan menyebut "waktu terakhir perangkat digunakan". Expo Go tidak bisa membaca aktivitas HP secara umum, jadi MVP memakai aktivitas aplikasi TooRoo sendiri dan waktu "Siap tidur". Pengguna selalu bisa mengoreksi. (ADR-006)

### 4.2 Pemicu (UC-08)
- Ditanyakan **hanya** jika malam itu `confirmed` dan **tidak tercapai**.
- Satu chip per malam. Setiap chip punya `control: 'controllable' | 'hard'`. Chip "Lainnya" → `control: 'unclassified'` + teks opsional.
- "Lewati" → `triggerSkipped = true`, tidak ditanyakan lagi.

---

## 5. Siklus malam: reminder dan nudge (UC-05, UC-06, UC-16)

Waktu-waktu malam ini (wall clock) dihitung dari `night.targetMin`:
- `reminderAt = target − WIND_DOWN_LEAD_MIN`
- `targetAt = target`

### 5.1 Penjadwalan
Karena JavaScript tidak berjalan saat aplikasi tertutup, notifikasi **dijadwalkan di muka**. Fungsi `rescheduleAll()` dipanggil saat: target berubah, aplikasi dibuka, setelah respons notifikasi, setelah "Lewati malam ini", dan setelah sakelar di Profil berubah. Fungsi ini:
1. Membatalkan semua notifikasi TooRoo yang terjadwal.
2. Untuk malam ini dan **2 malam berikutnya** (yang belum lewat dan tidak `skipped`):
   - jika notifikasi aktif: jadwalkan **reminder** pada `reminderAt`;
   - jika nudge aktif dan malam itu belum ada respons "Siap tidur" atau "Nanti dulu": jadwalkan **nudge cadangan (#1)** pada `targetAt`. Ini nudge untuk kasus reminder diabaikan (UC-05 2c);
   - jadwalkan **log pagi** pada (hari berikutnya) `wakeMinOfDay + MORNING_LOG_OFFSET_MIN`.
3. Pesan nudge dipilih saat dijadwalkan (bagian 5.3), lalu disimpan ke record malam supaya aturan tidak-berulang bisa dicek.

### 5.2 Respons
| Respons | Efek |
|---|---|
| "Siap tidur" (tombol notifikasi atau Beranda) | `readyAt = now`, `reminderResponse = 'ready'` (jika dari reminder), batalkan semua nudge malam itu yang belum terkirim |
| "Nanti dulu" → pilih 15 / 30 menit di sheet Jeda Sadar | `snoozeCount += 1`, catat sebagai keputusan sadar (`deferrals.push({at, minutes})`), batalkan nudge cadangan, lalu **jika `nudgesFired < MAX_NUDGES_PER_NIGHT`** jadwalkan nudge baru di `now + menit` |
| Tidak ada respons sampai `targetAt` | Nudge cadangan terkirim. `reminderResponse = 'none'` |
| Nudge terakhir diabaikan / sudah 2 nudge | Tidak ada nudge lagi. Pencatatan diserahkan ke log pagi (UC-06 1b) |
| "Lewati malam ini" | `status = 'skipped'`, batalkan reminder & nudge malam itu. Bisa dibatalkan ("Batalkan lewati") sebelum `reminderAt` → kembalikan ke `pending` lalu `rescheduleAll()` (UC-16) |

`nudgesFired` = jumlah nudge malam itu yang waktu kirimnya sudah lewat (dihitung dari jadwal yang disimpan). Maksimal 2 nudge per malam dalam semua kasus.

### 5.3 Pemilihan pesan nudge
- Ambil acak dari daftar pesan aktif di `05-content-id.md`.
- Kecualikan pesan yang dipakai pada `NUDGE_NO_REPEAT_NIGHTS` malam sebelumnya dan pesan nudge lain yang sudah dipakai malam ini.
- Teks reminder selalu berbeda dari semua teks nudge (UC-06 langkah 1).

### 5.4 Kartu malam di Beranda
- Muncul dari 18:00 sampai `targetAt + 120 menit`, kecuali malam `skipped` atau sudah "Siap tidur".
- Isi: hitung mundur ke target, tombol "Siap tidur", "Nanti dulu" (→ pilih 15/30), dan "Lewati malam ini".
- Visual: kartu **meredup bertahap** dari opacity 1.0 di `reminderAt` sampai 0.6 di `targetAt` (laporan Tabel 5.3).
- Setelah "Siap tidur": ganti dengan kartu tenang "Selamat istirahat" tanpa tombol.

---

## 6. Siklus pagi: log (UC-07, UC-08)

- Kartu log pagi muncul di Beranda bila **malam sebelumnya `pending`** dan sekarang ≥ 04:00. Ketukan pada notifikasi log pagi membuka Beranda.
- Kartu: "Semalam kamu tidur sekitar **{guess}**, benar?" Tombol: **Ya** | **Ubah** | tautan **Lewati malam itu**.
  - Ya → `actualMin = guessMin`, `confirmed`.
  - Ubah → picker jam (nilai awal = guess) → Simpan → `confirmed`.
  - Lewati → `skipped`.
- Jika `confirmed` dan tidak tercapai → kartu pemicu muncul langsung (UC-08).
- Pada 12:00 hari berikutnya, malam yang masih `pending` menjadi `provisional` dengan `actualMin = guessMin`. Transisi ini dijalankan setiap aplikasi dibuka atau saat waktu berganti (cek berbasis `clock.now()`, tanpa timer background).
- Malam di tab Log yang masih dalam minggu berjalan boleh diedit (jam dan pemicu). Edit pada malam `provisional` mengubahnya menjadi `confirmed`.

---

## 7. Siklus mingguan (UC-10 s.d. UC-13)

### 7.1 Batas minggu
- Minggu ke-n berisi 7 `nightDate` berurutan mulai `startNightDate`.
- Minggu **siap ditutup** begitu malam terakhirnya tidak lagi `pending`: sudah dikonfirmasi/dilewati pagi itu, atau otomatis jadi `provisional` pada 12:00. Malam-malam sebelumnya yang masih `pending` ikut dipromosikan jadi `provisional` saat minggu ditutup.
- Saat siap ditutup, hitung:
  - `valid` = malam `confirmed`
  - `hits` = malam valid yang tercapai
  - `rate = hits / valid.length`
- Kasus khusus (UC-10 1d, 1e):
  - Semua malam `skipped` → **minggu jeda**: target tetap, tidak ada refleksi/adaptasi, minggu berikutnya langsung mulai.
  - `0 < valid.length < MIN_VALID_NIGHTS` → **perpanjang minggu 1 malam**, ulangi setiap hari. Maksimal `MAX_WEEK_EXTENSION_NIGHTS`; jika masih kurang, perlakukan sebagai minggu jeda. Tampilkan satu kalimat penjelasan di Insight.

### 7.2 Pita capaian
```
band = rate < BAND_LOW_BELOW ? 'low' : rate > BAND_HIGH_ABOVE ? 'high' : 'mid'
```
Jika 7 malam valid semua: 0–2 = low, 3–4 = mid, 5–7 = high. Persis sama dengan laporan.

### 7.3 Temuan pemicu (UC-12)
- Hitung frekuensi chip pada malam-malam minggu itu, **tanpa** "Lainnya". Seri → pilih yang paling baru muncul.
- Temuan 1 = chip terbanyak. "Benar" → lanjut ke pertanyaan niat dengan opsi untuk chip itu.
- "Kurang tepat" → tawarkan temuan 2 (chip terbanyak kedua) jika ada. Ditolak lagi, atau tidak ada temuan 2 → simpan penolakan, lanjut ke pertanyaan niat dengan **opsi umum**.
- Tidak ada pemicu sama sekali → langsung ke pertanyaan niat dengan opsi umum (UC-12 1c).
- Niat yang dipilih disimpan sebagai `intention = { id, triggerId | null }`. "Belum tahu" valid dan tidak ditanya alasannya.

### 7.4 Adaptasi target (UC-13). Fungsi murni `proposeNextTarget()`
Input: `band`, `current`, `final`, `retreatCap`, `hardShare`, `consecutiveLowWeeks` (sebelum minggu ini).

`hardShare` = jumlah pemicu `hard` ÷ jumlah pemicu yang terklasifikasi (`controllable` + `hard`) minggu ini. Jika penyebut 0, `hardShare = 0`.

```
if band == 'low':
    lowWeeks = consecutiveLowWeeks + 1
    if lowWeeks >= LOW_WEEKS_FOR_DIAGNOSTIC: return { kind: 'diagnostic', target: current }
    if hardShare > HARD_TRIGGER_SHARE:       return { kind: 'hold', reason: 'hard_triggers', target: current }
    if current >= retreatCap:                return { kind: 'hold', reason: 'at_baseline', target: current }
    return { kind: 'retreat', target: min(retreatCap, current + RETREAT_MIN) }

lowWeeks = 0
if band == 'mid': return { kind: 'hold', reason: 'mid_band', target: current }

// band == 'high'
if current <= final: return { kind: 'hold', reason: 'at_goal', target: current }
distance = current - final
step = distance > 60 ? 30 : distance >= 30 ? 15 : 10
return { kind: 'advance', target: max(final, current - step) }
```
`consecutiveLowWeeks` diperbarui saat minggu ditutup (bukan saat pengguna merespons). Minggu jeda tidak mengubahnya.

### 7.5 Respons pengguna atas usulan
| Jenis | Tombol | Efek |
|---|---|---|
| advance / retreat | "Setuju" | target baru berlaku mulai minggu berikutnya |
| advance / retreat | "Tetap pakai target lama" | target tidak berubah, penolakan dicatat, tidak ditawarkan ulang minggu itu (UC-13 4a; mundur juga boleh ditolak, ADR-007) |
| hold | "Oke" | target tidak berubah |
| diagnostic | pilih 1 jawaban | jawaban disimpan, target tidak berubah (UC-13 3d–4d) |
| apa pun | tidak dijawab | saat minggu berikutnya mulai, usulan `expired`, target lama dipakai (UC-13 5e) |

Mode diagnostik berhenti otomatis saat ada minggu dengan pita mid/high (counter direset). [Keputusan]

### 7.6 Progress Reflection (UC-11)
Tampil jika ada minimal 2 minggu tertutup **dan** minggu sebelumnya punya `intention.triggerId`.
- `avgShift` = rata-rata `actualMin` malam valid minggu ini − `baselineBedtimeMin` (negatif = lebih awal = membaik).
- `prevCount`, `currCount` = frekuensi chip sasaran niat di minggu lalu vs minggu ini.
- `prevCount` dan `currCount` adalah jumlah malam mentah (tidak dinormalisasi), supaya kalimatnya mudah dibaca ("turun dari 4 jadi 2 malam").
- Pilih template (teks di 05):
  - `currCount < prevCount` → kalimat **niat berdampak** + pergeseran rata-rata.
  - selain itu → **pergeseran rata-rata saja** (UC-11 3a).
  - jika `avgShift < 0` tetapi band low → tonjolkan pergeseran rata-rata (UC-11 3b).
- Tombol "Bagikan" → `Share.share()` bawaan React Native dengan teks ringkasan. Tidak ada data yang dikirim lewat sistem.

### 7.7 Urutan layar akhir minggu
Insight (dashboard, minggu tertutup) → [kartu Progress Reflection jika ada] → tombol "Lanjut ke refleksi" → Refleksi (temuan + niat) → Adaptasi (usulan) → kembali ke Beranda, minggu baru dimulai dengan target yang berlaku.

---

## 8. Contoh perhitungan (dipakai sebagai unit test)

Baseline 01:00 (`420`), bangun 07:00 → final `300` (23:00), retreatCap `420`.

| Kasus | Input | Output yang diharapkan |
|---|---|---|
| Target awal | baseline 420, final 300 | 405 (00:45) |
| "Terlalu cepat" | | 420 (01:00) |
| "Bisa lebih cepat" | | 390 (00:30) |
| Baseline sudah awal | baseline 270, final 300 | 300, label "pertahankan" |
| Validasi gagal | baseline 04:30 (630), bangun 07:00 | durasi 150 < 240 → tolak |
| Pita | 5 hit dari 7 valid | rate 0.714 → high |
| Pita | 4 hit dari 7 | 0.571 → mid |
| Pita | 2 hit dari 5 valid (2 skipped) | 0.4 → mid |
| Pita | 1 hit dari 4 valid | 0.25 → low |
| Maju jauh | high, current 405, final 300 | advance → 375 |
| Maju sedang | high, current 345 | jarak 45 → 330 |
| Maju tepat 30 | high, current 330 | jarak 30 → 315 |
| Maju dekat | high, current 305 | jarak 5 → max(300, 295) = 300 |
| Sudah di tujuan | high, current 300 | hold `at_goal` |
| Mundur | low, current 375, lowWeeks 0, hardShare 0.2 | retreat → 390 |
| Mundur dibatasi | low, current 410 | min(420, 425) = 420 |
| Sudah di batas | low, current 420 | hold `at_baseline` |
| Pemicu sulit | low, hardShare 0.6, lowWeeks 0 | hold `hard_triggers` |
| Diagnostik | low, lowWeeks sebelumnya 1 | diagnostic |
| Pita tengah | mid | hold `mid_band`, lowWeeks → 0 |
| Konversi | 01:00 tgl 15 | nightDate tgl 14, nightMin 420 |
| Konversi | 23:30 tgl 14 | nightDate tgl 14, nightMin 330 |
| Hit | target 330, actual 340 | tercapai (≤ 340) |
| Hit | target 330, actual 341 | tidak tercapai |

---

## 9. Asumsi tambahan

(Isi di sini jika menemukan kasus yang belum diatur. Format: tanggal — aturan — alasan.)

- 2026-12-13 — `toNight()` mengembalikan `null` di luar jendela malam — pemanggil bisa melewati waktu yang tidak valid.
- 2026-12-13 — Notifikasi mulai nonaktif dan preferensi nudge mulai aktif — nudge baru bisa dikirim setelah notifikasi diaktifkan.
- 2026-12-13 — Jika asesmen dilewati, jawaban parsial tetap tersedia saat kembali selama onboarding dan dibuang ketika target disimpan — profil hanya menyimpan jawaban asesmen yang diselesaikan.
- 2026-12-13 — Nudge yang dibatalkan sebelum waktu kirim tidak menghabiskan kuota atau masuk riwayat pesan yang dipakai. Jika semua pesan sudah dipakai dalam jendela pengecualian, nudge tidak dijadwalkan.
- 2026-12-13 — Jika aksi dari notifikasi sudah di luar jendela malam yang dituju, TooRoo hanya membuka Beranda. Perpindahan aplikasi ke latar dicatat untuk malam berstatus `pending`.
- 2026-12-13 — Sampai 04.00, malam yang kartunya sudah lewat (target + 2 jam) menampilkan "Selamat istirahat"; malam dilewati tetap menampilkan keterangannya, tanpa "Batalkan" setelah waktu reminder — Beranda tidak boleh kosong tanpa penjelasan.
- 2026-12-13 — Tombol notifikasi di Mode Demo yang ditekan di luar jam kartu malam menggeser jam aplikasi (`clockOffsetMs`) ke waktu reminder atau target, lalu menyiapkan ulang record malam itu; "Kembali ke jam asli" membatalkannya — demo kelas berlangsung siang hari, sedangkan aksi notifikasi hanya diterima pada malam hari.
- 2026-12-13 — Mulai 04.00 sampai 12.00 Beranda memakai versi pagi, dan perpindahan app ke latar tidak lagi dicatat sebagai dugaan jam tidur — membuka TooRoo di pagi hari akan menggeser dugaan ke pagi.
- 2026-12-13 — "Malam lalu" untuk sheet pemicu berganti setiap 04.00. Sheet yang ditutup tanpa memilih dan tanpa "Lewati" muncul lagi saat app dibuka ulang — geseran tidak sengaja tidak menghilangkan data.
- 2026-12-13 — "Simulasikan log pagi" menggeser jam aplikasi ke pagi bila di luar 04.00–12.00; kalau onboarding baru hari ini, ke besok pagi — belum ada "malam kemarin" yang tercatat.
- 2026-12-13 — Di tab Log, "malam ini" berganti pukul 04.00. Malam tanpa record yang sudah lewat 12.00 tampil sebagai "Sementara" dengan jam = target. Malam yang belum terjadi tidak ditampilkan — daftar selalu konsisten dengan kartu log pagi.
- 2026-12-13 — Yang bisa diedit hanya malam lampau pada minggu berstatus `running`, termasuk yang `skipped` (menjadi `confirmed`). Malam yang masih menunggu konfirmasi diisi lewat kartu pagi. Jika koreksi membuat malam tercapai, pemicunya dihapus — pemicu hanya berlaku untuk malam tidak tercapai.
- 2026-12-13 — Ringkasan Log menghitung malam tercapai dari seluruh malam minggu itu; bila minggu diperpanjang, jumlah segmen mengikuti jumlah malam. Label ujung memakai nama hari sebenarnya, bukan selalu "Senin … Minggu" — minggu mulai pada hari onboarding.
- 2026-12-13 — Minggu tanpa satu pun malam `confirmed` (semua dilewati dan/atau sementara) menjadi minggu jeda tanpa perpanjangan — §7.1 hanya memperpanjang bila `valid > 0`, dan rasio tidak bisa dihitung.
- 2026-12-13 — Malam terakhir yang `skipped` baru dianggap final mulai 04.00 keesokan harinya — "Lewati malam ini" masih bisa dibatalkan pada malam itu.
- 2026-12-13 — Status minggu: `running` → `ready` (statistik dan usulan sudah dihitung) → `reflected` (usulan dijawab/kedaluwarsa; minggu baru dibuat saat itu juga). Minggu baru mulai pada malam setelah minggu lama, atau malam terakhir bila pengguna baru kembali belakangan. Malam yang sudah lewat tetap memakai target lama — riwayat tidak berubah.
- 2026-12-13 — Usulan yang tidak dijawab kedaluwarsa setelah satu malam sesudah penutupan berakhir (12.00) — "saat minggu berikutnya mulai" (§7.5) butuh batas waktu yang pasti.
- 2026-12-13 — Pemicu yang dipilih setelah minggu ditutup menghitung ulang temuan, `hardShare`, dan usulan, selama refleksi belum dimulai — sheet pemicu malam terakhir muncul setelah konfirmasi.
- 2026-12-13 — Kemajuan Bertahap: bila rata-rata jam tidur lebih malam dari awal, kalimatnya menyebut "lebih malam" dan teks Bagikan mengikuti kalimat itu — template "masih mirip" atau "lebih awal" akan jadi klaim yang tidak benar.
- 2026-12-13 — Tip Insight "Mengurangi 15 menit" hanya menyebut pemicu yang bisa dikendalikan. Bar pemicu = jumlah malam ÷ malam tidak tercapai.
- 2026-12-13 — Notifikasi log pagi dijadwalkan paling awal 04.00 dan paling siang 11.45 — jam bangun 03.00 atau 11.55 akan membuatnya jatuh di luar jendela kartu log pagi (04.00–12.00).
- 2026-12-13 — Mode Demo: "target awal" = target minggu pertama, tetapi tidak lebih malam dari usulan standar (§3.3). Data dummy mengisi malam-malam yang sudah lewat, sehingga minggunya langsung tertutup oleh logika biasa; jam aplikasi dikembalikan ke jam HP — skenario "Berat" harus selalu punya ruang untuk mundur, termasuk bila onboarding memakai "Terlalu cepat".
- 2026-12-13 — "Tutup minggu sekarang" hanya menghitung malam yang sudah lewat atau terkonfirmasi (malam `pending` → `provisional`) dan tidak memperpanjang minggu; tanpa malam `confirmed` menjadi minggu jeda. Kalau belum ada malam yang lewat, tidak terjadi apa-apa — demo tidak boleh menunggu tujuh malam.

# 03 — Layar dan Alur

Screenshot Figma ada di `docs/figma/`. Screenshot adalah **acuan visual** (layout, warna, komponen, hierarki). Perilaku dan teks mengikuti dokumen ini, `02-business-rules.md`, dan `05-content-id.md`. Bagian **"Beda dari Figma"** di tiap layar menjelaskan apa yang sengaja diubah dan alasannya. Daftar lengkapnya juga ada di `docs/figma/README.md`.

## Elemen global (semua tab)
- Top bar: ikon bulan + **judul sesuai tab** (Beranda / Log / Insight / Profil). Di Figma semua tab berjudul "Beranda"; itu salah ketik.
- Avatar kanan atas → buka tab Profil. Avatar berupa ikon orang (tidak ada foto/nama).
- **Ikon lonceng tidak dibangun.** Tidak ada pusat notifikasi di MVP.
- Tab bar 4 item: Beranda, Log, Insight, Profil (ikon seperti Figma).
- Format jam di UI: **`HH.mm`** dengan titik (contoh `00.15`), sesuai Figma. Label "WIB" boleh ditampilkan di samping angka besar.

## Peta navigasi

```
App start
 ├─ belum onboarding → /onboarding/welcome → /assessment → /baseline → /target → (tabs)
 └─ sudah onboarding → (tabs)
        ├─ Beranda      /(tabs)/index        (+ bottom sheet: Jeda Sadar, Pemicu)
        ├─ Log          /(tabs)/log      → /log/[nightDate]
        ├─ Insight      /(tabs)/insight  → /insight/reflection → bottom sheet Adaptasi
        └─ Profil       /(tabs)/profile  → /profile/data, /profile/demo
```
Ketukan notifikasi apa pun membuka Beranda, yang menampilkan kartu atau sheet sesuai keadaan.

## Daftar layar

| ID | Layar | File Figma | Use case | Status MVP |
|---|---|---|---|---|
| O1 | Selamat datang & izin | `4.01-masuk-izin.png` | UC-01 | Masuk, **tanpa login** |
| O2 | Asesmen | `4.02-asesmen.png` | UC-02 | Masuk |
| O3 | Baseline | `4.03-baseline.png` | UC-03 | Masuk |
| O4 | Target awal | `4.04-target-awal.png` | UC-04 | Masuk |
| H | Beranda (malam) | `4.05-beranda-malam.png` | UC-05, UC-16 | Masuk |
| N | Notifikasi + sheet Jeda Sadar | `4.06-notifikasi-malam.png` | UC-05, UC-06 | Masuk |
| HL | Beranda (pagi) + kartu log | `4.07-beranda-pagi-log.png` | UC-07 | Masuk |
| HT | Sheet pemicu | `4.08-pemicu.png` | UC-08 | Masuk |
| — | Usulan penyesuaian jadwal | `4.09-schedule-aware.png` | UC-09 | **Tidak dibangun** |
| L | Log | `4.10-log.png` | UC-07, UC-08 | Masuk |
| I | Insight | `4.11-insight.png` | UC-10, UC-11 | Masuk |
| R | Refleksi mingguan | `4.12-refleksi.png` | UC-12 | Masuk |
| A | Sheet adaptasi target | `4.13-adaptasi.png` | UC-13 | Masuk |
| P | Profil | `4.14-profil.png` | UC-15, UC-17 | Masuk (sebagian) |
| — | Perangkat tertaut | `4.15-perangkat.png` | UC-14 | **Tidak dibangun** |
| D | Mode Demo | (tidak ada di Figma) | — | Tambahan |

Kolom "ketukan" di bawah = jumlah ketukan maksimal sebagai kriteria penerimaan (KNF-01: maksimal 3, tanpa mengetik wajib).

---

## O1 — Selamat datang & izin
- Ikon bulan, "TooRoo", tagline, kartu **Data yang kami simpan** (3 item) dan kartu **Tidak pernah diakses** (Mikrofon, Lokasi GPS, Aplikasi lain, Data medis), persis Figma.
- Tombol "Izinkan notifikasi" → minta izin OS → O2. Tautan "Lewati" → `notificationsEnabled = false`, tampilkan `ob.welcome.skipNote` → O2.
- Ketukan: 1.
- **Beda dari Figma:**
  - Tautan "Sudah punya akun? Masuk" **dihapus** (tidak ada akun, ADR-002).
  - Teks "Tersimpan aman di perangkat secara terenkripsi" diganti `ob.welcome.footer` ("Tersimpan hanya di HP ini"), karena AsyncStorage **tidak** terenkripsi dan aplikasi tidak boleh mengklaim hal yang tidak benar.

## O2 — Asesmen
- Ikuti Figma: tombol kembali, "Lewati asesmen", progress "TAHAP ASESMEN · n dari 9", kartu konteks "Pola Rehat Malam", label "Pernyataan 0n", teks pernyataan, 5 opsi frekuensi, catatan "Otomatis lanjut setelah memilih pilihanmu".
- Memilih opsi → highlight ±300 ms → item berikutnya. Setelah item 9 → satu kalimat interpretasi + tombol "Lanjut".
- Ketukan: 1 per item.
- **Beda dari Figma:** dua foto dekoratif ("Kamar tenang", "Bebas distraksi") opsional. Kalau tidak ada aset gambar, ganti dengan dua kartu gelap berikon atau hilangkan saja. Di Figma, teks item 1 muncul dengan label "Pernyataan 03"; itu hanya contoh. Urutan item mengikuti 05 §6.

## O3 — Baseline (satu layar)
- Chip "Langkah 2 dari 4 · Ritme Dasar" (asesmen = langkah 1, target = langkah 3; langkah 4 = selesai).
- **Jam tidur:** wheel jam & menit besar (amber), menit kelipatan **15**, default **00.00** (UC-03). Teks bantu "Ketuk angka untuk menggeser jam & menit".
- **Jam bangun:** chip preset `05.00`, `06.00`, `07.00`, dan `Kustom` (buka time picker, chip menampilkan jam yang dipilih). Default `07.00`. Tautan "Jam bangun saya berubah-ubah setiap hari" → ganti pertanyaan menjadi jam bangun paling pagi (02 §3.2).
- Info card "Target awalmu akan disesuaikan bertahap…".
- Tombol "Lanjut" → validasi (02 §3.2). Pesan error tampil di atas tombol, bukan alert.
- **Beda dari Figma:** tautan "Atur nanti" **tidak dibangun**, karena baseline wajib untuk menghitung target. Label chip preset cukup jamnya (label "Subuh/Pagi/Siap" opsional).

## O4 — Target awal
- Ikuti Figma: kartu "Target minggu ini" dengan angka besar + chip selisih ("−15 Menit"), **jalur transisi** 3 titik (kebiasaan → minggu ini → target akhir), kartu alasan, info "Bebas rasa bersalah jika mundur sekali waktu", tombol "Pakai target ini →", "Terlalu cepat", "Bisa lebih cepat".
- Logika tombol di 02 §3.3. Saat "Terlalu cepat"/"Bisa lebih cepat" ditekan, angka, chip selisih, dan jalur transisi ikut berubah.
- Ketukan: 1.
- **Beda dari Figma:** chip "Fase 1/4" boleh dihilangkan.

---

## H — Beranda (malam)
Header (ikuti Figma): tanggal + chip "Mode Malam" (tampil 18.00–04.00); judul "Target malam ini **00.15**"; sub "Menuju target ideal **23.00** · Pacing bertahap (−15m)" (selisih target sekarang terhadap baseline).

**Kartu & sheet** (hanya yang relevan; prioritas dari atas):

| Prio | Komponen | Kapan | Isi | Ketukan |
|---|---|---|---|---|
| 1 | Sheet pemicu (HT) | malam lalu `confirmed`, tidak tercapai, belum ada pemicu, belum dilewati | lihat HT | 2 |
| 2 | Kartu log pagi (HL) | malam lalu `pending` dan sekarang ≥ 04.00 | lihat HL | 1 (3 jika Ubah) |
| 3 | Banner minggu selesai | minggu siap ditutup & belum direfleksikan | "Ringkasan minggumu sudah siap." → Insight | 1 |
| 4 | Kartu hitung mundur | 18.00 s.d. target + 2 jam, malam tidak `skipped`, belum "Siap tidur" | chip "Fase Rileksasi", "**24** menit lagi" (lewat target: `home.night.titlePassed`), kalimat tenang, + kartu tips statis | — |
| 4b | Kartu "Selamat istirahat" | sudah "Siap tidur" | kalimat tenang tanpa tombol | 0 |
| 4c | Kartu malam dilewati | `skipped` dan sebelum reminderAt | teks + "Batalkan" | 1 |
| 5 | Ajakan notifikasi | notifikasi mati | teks + "Aktifkan" | 1 |

Tombol bawah (saat kartu 4 aktif), sesuai Figma: **"Siap tidur"** (utama, ikon bulan), **"Nanti dulu"** (sekunder) → buka sheet Jeda Sadar (N), dan tautan **"Lewati malam ini tanpa catatan"**.

Kartu hitung mundur **meredup bertahap** mendekati target (02 §5.4). Kartu tips ("Redupkan lampu kamar", "Tarik napas perlahan") dan kutipan boleh statis dari 05 §4. Foto kamar opsional.

**Beda dari Figma:** label tombol di Figma "Nanti dulu (+10 menit)" diganti **"Nanti dulu"**, karena pilihan durasi ada di sheet (15/30 menit, sesuai Figma 4.6).

## N — Notifikasi & sheet Jeda Sadar
| Notifikasi | Judul | Isi | Tombol aksi |
|---|---|---|---|
| Reminder | `Target tidurmu 30 menit lagi ({target})` | `notif.reminder.body` | "Siap tidur", "Nanti dulu" |
| Nudge | sebelum target: `Sebentar, cek dulu` · sesudah target: `Sudah lewat dari targetmu` | satu pesan dari pustaka nudge | "Siap tidur", "Nanti dulu" (nudge ke-2: hanya "Siap tidur") |
| Log pagi | `Selamat pagi` | `notif.morning.body` | (tanpa tombol) |

- "Siap tidur" dari notifikasi → langsung tercatat (1 ketukan).
- "Nanti dulu" dari notifikasi atau Beranda → app terbuka dengan **sheet Jeda Sadar**: judul "Beri waktu tunda", dua kartu **15 menit** / **30 menit** dengan sub "Tunda hingga {jam}", catatan "Pengingat lembut akan menyapa kembali setelah jeda usai."
- **Beda dari Figma:** di Figma ada tombol konfirmasi "Pasang jeda 15 menit". Di MVP, **mengetuk kartu 15/30 langsung memasang jeda** dan menutup sheet. Total 2 ketukan, sesuai laporan Gambar 4.6 ("dua ketukan bila memilih menunda").
- Kalau tombol aksi notifikasi tidak muncul di salah satu perangkat, ketukan notifikasi tetap membuka Beranda dengan tombol yang sama (ADR-004). Ini **wajib berfungsi**.

## HL — Beranda (pagi) + kartu log
- Sapaan "Selamat pagi" + sub "Ruang hening untuk memulai harimu tanpa terburu-buru."
- Kartu log (ikuti Figma): chip "Perkiraan TooRoo", "Tidur sekitar **00.45** tadi malam?", angka besar, baris "Target malam tadi: 00.15 · +30 mnt dari target", tombol **"Ya, tepat"** + **"Ubah"**, tautan **"Tandai dilewati untuk hari ini"**.
  - Ubah → time picker (menit kelipatan 5, default = dugaan) → "Simpan".
- Di bawahnya: kartu kecil "Target malam ini {target}" dan kartu "Catatan Tenang" (teks 05).
- **Beda dari Figma:**
  - Nama pengguna ("Dimas") dihapus, karena tidak ada akun.
  - Chip "Kampus 08.00 WIB" dihapus, karena kalender (UC-09) tidak dibangun.
  - Chip "Perkiraan Aktivitas HP" diganti "Perkiraan TooRoo", karena dugaan memakai aktivitas aplikasi TooRoo, bukan seluruh HP (ADR-006).
  - Kartu "Rencana Hari Ini" dengan **"Kualitas pemulihan: Cukup"**, "Durasi tidur efektif", dan "Target berikutnya: 23.30" **tidak dibangun**. Laporan (Tabel 5.4 dan 6.2) melarang skor kualitas tidur, aplikasi tidak bisa mengukur durasi tidur efektif, dan target hanya berubah mingguan.

## HT — Sheet pemicu
- Bottom sheet (ikuti Figma): ikon bulan, "Apa yang membuatmu tidur lebih larut?", sub "Satu ketukan untuk mencatat pemicu tanpa beban…", grid 3×2 chip ikon (05 §1), field "Catatan tambahan opsional…", tombol "Simpan Pilihan ✓".
- Alur: ketuk chip (ter-highlight) → "Simpan Pilihan". Total 2 ketukan. Catatan boleh diisi untuk chip apa pun dan tidak wajib.
- **Beda dari Figma:** tambahkan tautan kecil **"Lewati"** di bawah tombol (UC-08 2b). Tombol "Simpan Pilihan" nonaktif sampai satu chip dipilih.

## L — Log
- Ikuti Figma: label "ARSIP WAKTU REHAT", judul "Pekan Ini", chip rentang tanggal; kartu ringkasan "Pekan Berjalan · **5 dari 7 Malam**" + chip target + 7 segmen (amber = tercapai, abu = belum/dilewati/belum terjadi), label "Senin … Minggu".
- "Riwayat Harian": satu baris per malam:
  - tercapai → jam + chip **"Sesuai target"**
  - tidak tercapai → jam + selisih (`+30m`) + chip pemicu (ikon + label), atau chip "Tanpa pemicu"
  - `pending` → "00.40?" + "(perkiraan)" + tombol **"Konfirmasi Log"** (membuka alur HL)
  - `provisional` → jam + chip "Sementara"
  - `skipped` → chip "Dilewati"
  - malam ini → "Malam Ini · Target tidur 00.15" + chip "Menunggu"
- Kartu "Tanpa Beban & Rasa Bersalah" + teks "Sentuh tanggal mana pun untuk detail".
- Ketuk baris → `/log/[nightDate]`: ubah jam dan pemicu (hanya minggu berjalan).
- **Beda dari Figma:**
  - Figma memakai dua label untuk malam tercapai ("Tepat Waktu" dan "Sesuai Target"); MVP memakai satu label, "Sesuai target".
  - "(Sensor)" diganti "(perkiraan)".
  - Dropdown rentang tanggal boleh **tampilan saja**. Kalau sempat, buat bisa memilih minggu sebelumnya (read-only).

## I — Insight
Ikuti Figma (urutan dari atas):
1. Label "EVALUASI PEKAN INI", judul "Insight & Refleksi", chip rentang tanggal.
2. Kartu **"{hits} dari {valid} malam tercapai"** + **segmen pita 3 kolom**: `0–2 Penyesuaian` · `3–4 Sedang Bertahan` · `5–7 Siap Maju`, dengan pita aktif ter-highlight dan penanda titik. Kalimat di bawahnya sesuai pita (05 §7). Di tengah minggu: tanpa highlight pita, tampilkan `ins.running`.
3. Kartu **"Selisih Waktu dari Target"**: grafik **garis** 7 titik (Sen–Min), garis putus-putus = target (0m), label `+30m` / `−5m` / `0m` per titik, area di bawah garis diarsir tipis, sumbu bantu "+60m terlambat" dan "−15m lebih awal". Malam tanpa data = titik kosong/terputus. Catatan info di bawah grafik.
4. Kartu **"Pemicu Keterlambatan"**: grup "Bisa Dikendalikan" (total malam) dan "Sulit Dikendalikan" (total), setiap chip satu baris dengan bar horizontal dan "n malam" (termasuk 0). Tip satu kalimat dari chip terbanyak (`ins.tip`).
5. Kartu **"Kemajuan Bertahap"** (Progress Reflection; hanya jika memenuhi 02 §7.6): badge "−25m AWAL", kalimat pergeseran, sub-kartu "Evaluasi Niat Pekan Lalu" (kutipan niat + hasil "Malam dengan pemicu scroll turun dari 4 menjadi 2").
6. Tombol **"Lanjut ke Refleksi →"** (hanya saat minggu siap ditutup) dan **"Bagikan Progres Mingguan"** (Share sheet OS, hanya jika kartu 5 tampil).
- Minggu diperpanjang/jeda: satu kalimat (05 §7) menggantikan kartu 2.
- Grafik memakai `react-native-svg` (06).

## R — Refleksi mingguan
Ikuti Figma: header "Refleksi Mingguan" + "Pekan {n}", label "LANGKAH 1 & 2 DARI 2", judul "Refleksi Akhir Pekan".
1. Kartu **"TEMUAN PEKAN INI"**: "Minggu ini, keterlambatan paling sering terjadi setelah **{chip}**." + detail "Dari {missed} malam yang terlewat, {n} di antaranya karena {chip}." Pertanyaan "Apakah temuan ini sesuai dengan yang kamu rasakan?" + **"Benar, pas"** / **"Kurang tepat"**. Logika temuan ke-2 ada di 02 §7.3.
2. Kartu **"LANGKAH RINGAN"**: "Minggu depan, kalau {situasi}, kamu akan…" + 3 opsi (judul + sub) + "Belum tahu, amati dulu ritme minggu ini" (05 §8). Opsi umum dipakai jika tidak ada temuan yang dikonfirmasi.
3. Catatan "Tidak ada sanksi jika belum berhasil…".
4. Tombol **"Lanjut ke Adaptasi Target →"** (aktif setelah niat dipilih) → sheet A.
- Ketukan: 3 (Benar, pilih niat, Lanjut).
- **Beda dari Figma:** tautan "Simpan draf refleksi" tidak dibangun, karena jawaban otomatis tersimpan setiap ketukan.

## A — Sheet adaptasi target
Bottom sheet di atas Insight (ikuti Figma): chip "ADAPTASI SIRKADIAN PEKAN DEPAN", judul "Target Minggu Depan", kartu "Target Pekan Ini ~~00.15~~ → Usulan Pekan Depan **23.45**", chip "−30 Menit Lebih Awal", kotak alasan (05 §9), kartu "Prinsip Alami TooRoo", accordion **"Bagaimana TooRoo Menyesuaikan Target?"** (isi dari 05 §9), lalu tombol.

| Jenis usulan | Tampilan | Tombol |
|---|---|---|
| advance / retreat | lama dicoret → baru, chip ±menit | "Setuju & Terapkan {to}" · "Tetap Pakai Target Lama ({from})" |
| hold | angka lama saja, chip "Tetap" | "Oke" |
| diagnostic | tanpa angka; pertanyaan + 4 pilihan (05 §9) | pilih satu → konfirmasi singkat → tutup |

Setelah selesai → tutup sheet → Beranda. Minggu baru dimulai. Ketukan: 1.

## P — Profil
Ikuti layout Figma:
- **Kartu header:** inisial/ikon, judul "Profil TooRoo", chip "Mode Adaptif Aktif", ringkasan "Target {current} · Tujuan {final} · Kebiasaan awal {baseline}".
- **PENGATURAN RITME:**
  - Notifikasi Pengingat (toggle, sub "Pengingat 30 menit sebelum target tidur"). Kalau izin OS dicabut, toggle mati + tautan "Buka pengaturan".
  - Pengingat Lanjutan (Nudge) (toggle, sub "Refleksi lembut jika target terlewati (maks 2x)"). Saat dimatikan, tampilkan `prof.nudgeOff`.
  - Akses Kalender Kampus → baris **nonaktif** dengan chip **"Segera hadir"**.
  - Perangkat Tertaut → baris **nonaktif** dengan chip **"Segera hadir"**.
- **PRIVASI & KONTROL DATA:**
  - Data Saya → `/profile/data`.
  - Unduh Data Saya → baris **nonaktif** dengan chip **"Segera hadir"**.
  - Hapus Semua Data → dialog konfirmasi (05 §10) → reset → O1.
- Kartu privasi + versi aplikasi (teks 05 §10).
- **Mode Demo** → `/profile/demo` (baris paling bawah, ikon kecil).
- **Beda dari Figma:** nama, email, "Semester 6" dihapus (tidak ada akun). Kalender dan Perangkat Tertaut tampil sebagai "Segera hadir", tidak bisa diketuk. Hal ini sengaja, supaya roadmap terlihat saat demo. Label "Hapus Akun" diganti "Hapus Semua Data".

## D — Mode Demo (khusus presentasi)
Diberi label jelas "Mode Demo — untuk presentasi". Semua aksi "Isi … dummy" **mempertahankan profil** (baseline, target akhir), lalu mengganti seluruh `weeks` dan `nights`, mengembalikan `goal.currentTargetMin` ke target awal, dan mereset `consecutiveLowWeeks` ke 0. Dengan begitu skenario bisa diganti-ganti saat demo tanpa onboarding ulang. Data dummy dibuat oleh `src/demo/seed.ts` dan harus melewati logika domain yang sama (jangan hardcode hasil pita/usulan).

| Aksi | Efek |
|---|---|
| Kirim reminder dalam 10 detik | Jadwalkan notifikasi reminder malam ini pada now + 10 s |
| Kirim nudge dalam 10 detik | Jadwalkan nudge (mengikuti aturan pemilihan pesan) |
| Simulasikan log pagi | Buat malam kemarin `pending` dengan dugaan = target + 30 menit, lalu kirim notifikasi log pagi dalam 10 s |
| Isi minggu dummy: Lancar | 7 malam: 6 tercapai, 1 terlambat (pemicu `scroll`) |
| Isi minggu dummy: Sedang | 4 tercapai, 3 terlambat (`scroll` ×2, `tugas` ×1) — mirip contoh Figma 4.10/4.11 |
| Isi minggu dummy: Berat (kebiasaan) | 1 tercapai, 6 terlambat, mayoritas `scroll`/`nonton`/`main` |
| Isi minggu dummy: Berat (tugas) | 1 tercapai, 6 terlambat, mayoritas `tugas` |
| Isi 2 minggu: Progress | Minggu lalu tertutup (pita tengah, 4 malam `scroll`, niat `i_scroll_1`, target tetap); minggu ini 5 dari 7 tercapai, hanya 2 malam `scroll`, rata-rata ±25 menit lebih awal dari baseline → saat ditutup muncul Kemajuan Bertahap + usulan maju (mirip Figma 4.11 dan 4.13) |
| Tutup minggu sekarang | Tandai minggu berjalan siap ditutup (malam yang `pending` → `provisional`) |
| Reset semua data | Sama seperti Hapus Semua Data |

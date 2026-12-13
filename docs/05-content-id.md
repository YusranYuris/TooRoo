# 05 — Konten dan Teks UI (Bahasa Indonesia)

Semua teks di sini dimasukkan ke `src/content/` sebagai konstanta. Sebagian besar mengikuti teks di Figma. Pedoman bahasa (laporan Bab 5.3):
1. **Nudge bertanya, tidak menyuruh.** Hindari "gagal", "harusnya", "malas", atau tanda seru yang menegur.
2. **Sistem tidak mengklaim lebih tahu.** Pakai kata "sekitar", "perkiraan", dan "?" untuk dugaan.
3. **Setiap perubahan target disertai satu kalimat alasan.**
4. Sapaan "kamu", kalimat pendek. Teks notifikasi maksimal ±90 karakter.
5. **Tidak ada klaim yang tidak benar** (misalnya "terenkripsi", "sensor", "kualitas tidur").

Placeholder ditulis `{nama}`. Jam ditampilkan **`HH.mm`** dengan titik (contoh `00.15`), sesuai Figma.

---

## 1. Chip pemicu (`src/content/triggers.ts`), mengikuti Figma 4.8

| id | Label chip (4.8) | Label panjang (Insight 4.11) | Ikon | control |
|---|---|---|---|---|
| `scroll` | Scroll | Scroll Media Sosial | ponsel | controllable |
| `tugas` | Tugas | Tugas & Deadline Kuliah | laptop | **hard** |
| `nonton` | Nonton | Nonton Serial / Film | play | controllable |
| `ngobrol` | Ngobrol | Ngobrol / Chat | balon chat | controllable |
| `main` | Main | Main Game | gamepad | controllable |
| `lainnya` | Lainnya | Lainnya | daftar + pensil | unclassified |

Kolom `control` dipakai untuk Context-Aware Adaptation (02 §7.4) dan pengelompokan di Insight. `lainnya` tidak dihitung di temuan maupun `hardShare`.

## 2. Notifikasi

| Kunci | Teks |
|---|---|
| `notif.reminder.title` | Target tidurmu 30 menit lagi ({target}) |
| `notif.reminder.body` | Mulai redupkan layar dan tenangkan pikiran. |
| `notif.nudge.titleBefore` | Sebentar, cek dulu |
| `notif.nudge.titleAfter` | Sudah lewat dari targetmu |
| `notif.morning.title` | Selamat pagi |
| `notif.morning.body` | Semalam kamu tidur jam berapa? Cukup satu ketukan. |
| `notif.action.ready` | Siap tidur |
| `notif.action.later` | Nanti dulu |

## 3. Pustaka pesan nudge (`src/content/nudges.ts`)

Semua berupa pertanyaan. n00 adalah contoh dari Figma 4.6.

| id | Pesan |
|---|---|
| n00 | Apa yang masih ingin kamu selesaikan malam ini? Tubuhmu siap diajak istirahat kapan pun kamu mau. |
| n01 | Yang lagi kamu lakukan sekarang, masih kamu pilih atau udah jalan sendiri? |
| n02 | Kalau berhenti sekarang, kira-kira besok pagi kamu bakal berterima kasih nggak? |
| n03 | Apa yang sebenarnya lagi kamu cari dari layar malam ini? |
| n04 | Sudah dapat yang kamu mau dari waktu santai ini? |
| n05 | Satu hal kecil apa yang bisa bikin kamu siap tidur sekarang? |
| n06 | Kalau malam ini ditutup di sini, apa yang nggak akan hilang? |
| n07 | Badanmu lagi bilang apa sekarang? |
| n08 | Mau pakai sisa malam ini untuk lanjut, atau untuk istirahat? |
| n09 | Konten berikutnya masih bisa ditonton besok. Mau disimpan dulu? |
| n10 | Jam berapa kamu mau bangun besok, dan masih cukup nggak waktunya? |
| n11 | Kalau temanmu ada di posisimu sekarang, kamu bakal kasih saran apa? |
| n12 | Hari ini sudah cukup panjang. Mau dikasih penutup yang tenang? |

## 4. Beranda

| Kunci | Teks |
|---|---|
| `home.chip.night` | Mode Malam |
| `home.title` | Target malam ini {target} |
| `home.sub` | Menuju target ideal {final} · Pacing bertahap ({pace}) |
| `home.night.phase` | Fase Rileksasi |
| `home.night.countdown` | {mm} menit lagi |
| `home.night.body` | Waktu untuk mematikan layar dan bersiap istirahat. Biarkan pikiranmu tenang. |
| `home.night.titlePassed` | Target {target} sudah lewat. Masih ada waktu untuk istirahat. |
| `home.tip1.title` / `.sub` | Redupkan lampu kamar / Bantu tubuhmu bersiap tidur |
| `home.tip2.title` / `.sub` | Tarik napas perlahan / Tutup aplikasi saat matamu mulai berat. |
| `home.quote` | "Tidur malam ini adalah hadiah untuk tubuhmu besok." |
| `home.ready` | Siap tidur |
| `home.later` | Nanti dulu |
| `home.skip` | Lewati malam ini tanpa catatan |
| `home.skipped` | Malam ini dilewati. Pengingat tidak akan dikirim. |
| `home.unskip` | Batalkan |
| `home.restful` | Selamat istirahat. Sampai besok pagi. |
| `home.morning.title` | Selamat pagi |
| `home.morning.sub` | Ruang hening untuk memulai harimu tanpa terburu-buru. |
| `home.log.chip` | Perkiraan TooRoo |
| `home.log.question` | Tidur sekitar {guess} tadi malam? |
| `home.log.targetLine` | Target malam tadi: {target} |
| `home.log.delta` | {sign}{n} mnt dari target |
| `home.log.yes` | Ya, tepat |
| `home.log.edit` | Ubah |
| `home.log.skip` | Tandai dilewati untuk hari ini |
| `home.log.save` | Simpan |
| `home.calmNote.title` | Catatan Tenang |
| `home.calmNote.body` | Konfirmasi catatan tidurmu membantumu melihat pola mingguan tanpa tekanan dan tanpa rasa bersalah. Setiap malam adalah awal yang baru. |
| `home.week.ready` | Ringkasan minggumu sudah siap. |
| `home.week.open` | Lihat |
| `home.notifOff` | Notifikasi masih mati, jadi pengingat belum bisa dikirim. |
| `home.notifOff.cta` | Aktifkan |
| `home.empty` | Nikmati harimu. Pengingat akan muncul pukul {reminder}. |

Sheet **Jeda Sadar** (Figma 4.6):
| Kunci | Teks |
|---|---|
| `defer.chip` | Jeda Sadar |
| `defer.title` | Beri waktu tunda |
| `defer.body` | Pilih waktu jeda agar kamu tetap sadar dengan keputusanmu tanpa rasa bersalah. |
| `defer.option` | {n} menit |
| `defer.until` | Tunda hingga {time} |
| `defer.foot` | Pengingat lembut akan menyapa kembali setelah jeda usai. |
| `defer.lastNote` | Ini jeda terakhir malam ini. Setelah ini TooRoo tidak akan menyapa lagi. |

Sheet **pemicu** (Figma 4.8):
| Kunci | Teks |
|---|---|
| `trigger.title` | Apa yang membuatmu tidur lebih larut? |
| `trigger.sub` | Satu ketukan untuk mencatat pemicu tanpa beban. Membantu refleksi akhir pekanmu. |
| `trigger.notePlaceholder` | Catatan tambahan opsional… |
| `trigger.noteHint` | Hanya jika kamu ingin menambahkan konteks |
| `trigger.save` | Simpan Pilihan |
| `trigger.skip` | Lewati |

## 5. Onboarding

| Kunci | Teks |
|---|---|
| `ob.welcome.tagline` | Bantu kamu berhenti menunda tidur. |
| `ob.welcome.storedTitle` / `.storedSub` | Data yang kami simpan / Hanya untuk menyesuaikan ritme istirahatmu |
| `ob.welcome.item1` | Jam tidur & jam bangun — Target jadwal yang ingin kamu bentuk setiap malam |
| `ob.welcome.item2` | Pemicu keterlambatan — Catatan singkat alasan menunda (tugas, scrolling, dll.) |
| `ob.welcome.item3` | Respons pengingat — Waktu respons saat pengingat malam berbunyi |
| `ob.welcome.neverTitle` / `.neverSub` | Tidak pernah diakses / Privasi kamar tidurmu sepenuhnya terjaga |
| `ob.welcome.never` | Mikrofon · Lokasi GPS · Aplikasi lain · Data medis |
| `ob.welcome.footer` | Tersimpan hanya di HP ini, tanpa akun dan tanpa server |
| `ob.welcome.allow` | Izinkan notifikasi |
| `ob.welcome.skip` | Lewati |
| `ob.welcome.skipNote` | Oke. Pengingat dan nudge tidak akan dikirim sampai notifikasi diizinkan. |
| `ob.bps.stage` | TAHAP ASESMEN |
| `ob.bps.count` | {n} dari 9 |
| `ob.bps.contextTitle` / `.contextSub` | Pola Rehat Malam / Jawablah berdasarkan ritme tidurmu sepekan terakhir. |
| `ob.bps.label` | Pernyataan {nn} |
| `ob.bps.auto` | Otomatis lanjut setelah memilih pilihanmu |
| `ob.bps.skip` | Lewati asesmen |
| `ob.base.step` | Langkah 2 dari 4 · Ritme Dasar |
| `ob.base.bedQ` | Biasanya kamu tidur jam berapa? |
| `ob.base.bedSub` | Jujur saja dengan kebiasaanmu saat ini. Tidak ada penilaian benar atau salah. |
| `ob.base.bedCard` | PERKIRAAN WAKTU TERLELAP |
| `ob.base.bedHint` | Ketuk angka untuk menggeser jam & menit |
| `ob.base.wakeQ` | Jam berapa kamu wajib bangun saat kuliah? |
| `ob.base.wakeSub` | Patokan jadwal kuliah atau aktivitas paling pagimu. |
| `ob.base.wakeCustom` | Kustom |
| `ob.base.wakeVaries` | Jam bangun saya berubah-ubah setiap hari |
| `ob.base.wakeQEarliest` | Dalam seminggu, jam bangun paling pagimu jam berapa? |
| `ob.base.info` | Target awalmu akan disesuaikan bertahap dari jam kebiasaan ini tanpa paksaan tiba-tiba. |
| `ob.base.invalid` | Jarak jam tidur dan jam bangunnya kurang pas. Coba cek lagi, ya. |
| `ob.base.largeGap` | Jarak ke jam tidur idealmu cukup jauh. Kita geser pelan-pelan, jadi butuh beberapa minggu. Itu wajar. |
| `ob.base.next` | Lanjut |
| `ob.target.header` | RENCANA RITME TIDUR |
| `ob.target.title` / `.sub` | Target Awalmu / Langkah bertahap yang realistis untuk tubuhmu. |
| `ob.target.week` | Target minggu ini |
| `ob.target.delta` | −{n} Menit |
| `ob.target.path` | JALUR TRANSISI BERTAHAP |
| `ob.target.pathLabels` | kebiasaan · minggu ini · target akhir |
| `ob.target.reasonTitle` | Dimulai {n} menit lebih awal dari kebiasaanmu. |
| `ob.target.reasonBody` | Pergeseran perlahan lebih mudah dijalani daripada perubahan mendadak. |
| `ob.target.reasonKeep` | Jam tidurmu sudah sesuai tujuan. TooRoo bantu menjaganya. |
| `ob.target.noGuilt` | Bebas rasa bersalah jika mundur sekali waktu |
| `ob.target.use` | Pakai target ini |
| `ob.target.slower` | Terlalu cepat |
| `ob.target.slowerNote` | Oke, minggu pertama pakai jam tidurmu sekarang. Pengetatan mulai minggu kedua. |
| `ob.target.faster` | Bisa lebih cepat |
| `ob.target.capped` | Target tidak bisa lebih awal dari tujuan jangka panjangmu. |
| `ob.target.foot` | Target akan menyesuaikan setiap minggu sesuai capaianmu. |

## 6. Asesmen: Bedtime Procrastination Scale (Kroese et al., 2014)

**Sudah dicocokkan dengan Appendix artikel asli** (Kroese, De Ridder, Evers, & Adriaanse, 2014, *Frontiers in Psychology*, 5, 611; lisensi CC BY, boleh dipakai dan diadaptasi dengan menyebut sumber). Urutan item, item reverse (2, 3, 7, 9), dan rentang skala 1–5 sama dengan aslinya. Gaya "Saya" mengikuti Figma.

Skala respons: **1 Hampir tidak pernah · 2 Jarang · 3 Kadang-kadang · 4 Sering · 5 Hampir selalu**. Versi asli hanya memberi label di kedua ujung, yaitu "(almost) never" dan "(almost) always". Label 2–4 adalah tambahan dari Figma supaya mudah dipilih dengan satu ketukan.

| # | Asli (Kroese et al., 2014) | Adaptasi Indonesia | R |
|---|---|---|---|
| 1 | I go to bed later than I had intended. | Saya tidur lebih larut dari yang saya niatkan. | |
| 2 | I go to bed early if I have to get up early in the morning. | Saya tidur lebih awal jika besok harus bangun pagi. | R |
| 3 | If it is time to turn off the lights at night I do it immediately. | Saat sudah waktunya mematikan lampu, saya langsung melakukannya. | R |
| 4 | Often I am still doing other things when it is time to go to bed. | Sering kali saya masih melakukan hal lain saat sudah waktunya tidur. | |
| 5 | I easily get distracted by things when I actually would like to go to bed. | Saya mudah teralihkan oleh hal lain padahal sebenarnya ingin tidur. | |
| 6 | I do not go to bed on time. | Saya tidak tidur tepat waktu. | |
| 7 | I have a regular bedtime which I keep to. | Saya punya jam tidur yang teratur dan saya menepatinya. | R |
| 8 | I want to go to bed on time but I just don't. | Saya ingin tidur tepat waktu, tetapi akhirnya tidak juga. | |
| 9 | I can easily stop with my activities when it is time to go to bed. | Saya bisa dengan mudah menghentikan aktivitas saat sudah waktunya tidur. | R |

Dua catatan untuk presentasi:
- Instruksi "berdasarkan ritme tidurmu sepekan terakhir" (dari Figma) adalah adaptasi. Versi asli mengukur kecenderungan umum. Untuk evaluasi sebelum vs sesudah, rentang sepekan justru lebih cocok, tetapi tetap disebut sebagai adaptasi.
- Terjemahan ini belum diuji validitasnya. Sebut sebagai "adaptasi Bahasa Indonesia dari BPS (Kroese et al., 2014)".

Kalimat interpretasi (rata-rata skor; **bukan diagnosis**):
- `< 2.5`: `Kamu jarang menunda tidur. TooRoo bantu menjaga ritmemu.`
- `2.5–3.4`: `Kadang kamu menunda tidur. Kita mulai dari langkah kecil.`
- `≥ 3.5`: `Kamu cukup sering menunda tidur, dan itu umum di kalangan mahasiswa. Kita mulai pelan-pelan.`
- dilewati: (tidak ada kalimat)

## 7. Log & Insight

| Kunci | Teks |
|---|---|
| `log.kicker` / `log.title` | ARSIP WAKTU REHAT / Pekan Ini |
| `log.summary` | {hits} dari {total} Malam |
| `log.running` | Pekan Berjalan |
| `log.history` | Riwayat Harian |
| `log.status.hit` | Sesuai target |
| `log.status.skipped` | Dilewati |
| `log.status.provisional` | Sementara |
| `log.status.noTrigger` | Tanpa pemicu |
| `log.status.waiting` | Menunggu |
| `log.pendingHint` | (perkiraan) |
| `log.confirm` | Konfirmasi Log |
| `log.tonight` | Malam Ini · Target tidur {target} |
| `log.card.title` / `.body` | Tanpa Beban & Rasa Bersalah / Tidur bukan kompetisi kaku. Target bergeser saat pekan berat adalah hal manusiawi. Ketuk baris kapan saja untuk menyesuaikan catatan. |
| `log.tapHint` | Sentuh tanggal mana pun untuk detail |
| `ins.kicker` / `ins.title` | EVALUASI PEKAN INI / Insight & Refleksi |
| `ins.card.label` | Target Ketercapaian Tidur |
| `ins.card.value` | {hits} dari {valid} malam tercapai |
| `ins.band.low` | 0–2 · Penyesuaian |
| `ins.band.mid` | 3–4 · Sedang Bertahan |
| `ins.band.high` | 5–7 · Siap Maju |
| `ins.bandMsg.low` | Pekan yang berat. Targetnya yang akan menyesuaikan, bukan kamu. |
| `ins.bandMsg.mid` | Konsistensimu terjaga dengan baik di tengah jadwal kuliah yang padat. |
| `ins.bandMsg.high` | Pekan yang konsisten. Kamu siap melangkah sedikit lebih awal. |
| `ins.running` | Pekan ke-{n} berjalan: {hits} dari {valid} malam sesuai target. {left} malam lagi. |
| `ins.chart.title` / `.sub` | Selisih Waktu dari Target / Base target jam {target} |
| `ins.chart.axisLate` / `.axisEarly` | +60m terlambat / −15m lebih awal |
| `ins.chart.note` | Garis tengah adalah targetmu. Deviasi wajar terjadi saat tugas menumpuk dan ritme kampus berubah. |
| `ins.triggers.title` / `.sub` | Pemicu Keterlambatan / Faktor sebelum tidur pekan ini |
| `ins.triggers.controllable` | Bisa Dikendalikan |
| `ins.triggers.hard` | Sulit Dikendalikan |
| `ins.triggers.count` | {n} malam |
| `ins.tip` | Sebagian besar keterlambatan pekan ini berasal dari {trigger}. Mengurangi 15 menit saja sudah sangat membantu. |
| `ins.tipHard` | Sebagian besar keterlambatan pekan ini karena hal yang sulit dikendalikan. Itu bukan salahmu. |
| `ins.extended` | Belum cukup malam yang terkonfirmasi, jadi pekan ini diperpanjang sedikit. |
| `ins.paused` | Pekan ini dianggap jeda. Targetmu tetap. |
| `ins.toReflection` | Lanjut ke Refleksi |
| `ins.share` | Bagikan Progres Mingguan |

Kartu **Kemajuan Bertahap** (Progress Reflection):
- Judul/sub: `Kemajuan Bertahap` / `Refleksi mingguan kamu`
- Badge: `{sign}{n}m` + `AWAL`
- `prog.shift.earlier`: `Rata-rata jam tidurmu bergeser {n} menit lebih awal sejak pertama kali mulai.`
- `prog.shift.same`: `Rata-rata jam tidurmu masih mirip dengan awal. Itu titik awal yang jujur.`
- `prog.intention.label`: `Evaluasi Niat Pekan Lalu`
- `prog.intention.result`: `Malam dengan pemicu {trigger} turun dari {prev} menjadi {curr}.`
- `prog.shareText`: `Pakai TooRoo: rata-rata jam tidurku bergeser {n} menit lebih awal dari sebelumnya.`

## 8. Refleksi mingguan (Figma 4.12)

| Kunci | Teks |
|---|---|
| `ref.chip` / `ref.week` | Refleksi Mingguan / Pekan {n} |
| `ref.step` | LANGKAH 1 & 2 DARI 2 · 1–2 menit santai |
| `ref.title` / `.sub` | Refleksi Akhir Pekan / Kenali pola rehatmu agar target pekan depan terasa ringan dijalani tanpa beban. |
| `ref.findingLabel` | TEMUAN PEKAN INI |
| `ref.finding` | Minggu ini, keterlambatan paling sering terjadi setelah {trigger}. |
| `ref.findingDetail` | Dari {missed} malam yang terlewat, {n} di antaranya karena {trigger}. |
| `ref.finding2` | Atau mungkin karena {trigger} ({n} malam)? |
| `ref.ask` | Apakah temuan ini sesuai dengan yang kamu rasakan? |
| `ref.yes` / `ref.no` | Benar, pas / Kurang tepat |
| `ref.stepLabel` | LANGKAH RINGAN |
| `ref.intentionQ` | Minggu depan, kalau {situasi}, kamu akan… |
| `ref.intentionSub` | Pilih satu langkah paling minim usaha untuk membantumu melambat. |
| `ref.noSanction` | Tidak ada sanksi jika belum berhasil. Refleksi ini kompas untuk dirimu sendiri, bukan ujian. |
| `ref.next` | Lanjut ke Adaptasi Target |

### Pilihan niat per pemicu (`src/content/intentions.ts`)

Format: **judul** — sub. Selalu ditambah opsi `unknown`.

| Pemicu | `{situasi}` | id | Niat |
|---|---|---|---|
| scroll | mulai scroll saat wind-down | i_scroll_1 | **Taruh HP di luar jangkauan kasur** — Letakkan di meja belajar atau dekat colokan pintu |
| | | i_scroll_2 | **Aktifkan mode fokus / grayscale otomatis** — Layar monokromatik mengurangi rangsang visual |
| | | i_scroll_3 | **Pindah ke kasur hanya saat kantuk datang** — Rebahan di karpet atau kursi santai lebih dulu |
| tugas | tugas masih menumpuk menjelang malam | i_tugas_1 | **Cicil tugas di sore hari** — Sisihkan satu blok fokus sebelum magrib |
| | | i_tugas_2 | **Catat sisa tugas, lanjut besok pagi** — Tulis langkah berikutnya supaya pikiran tenang |
| | | i_tugas_3 | **Tentukan jam berhenti belajar** — Pasang alarm 30 menit sebelum target tidur |
| nonton | mulai nonton menjelang tidur | i_nonton_1 | **Pilih satu episode dari awal** — Putuskan sebelum menekan play |
| | | i_nonton_2 | **Matikan autoplay** — Episode berikutnya tidak jalan sendiri |
| | | i_nonton_3 | **Nonton di luar kasur** — Kasur khusus untuk tidur |
| ngobrol | obrolan masih seru saat reminder bunyi | i_ngobrol_1 | **Pamit duluan saat reminder bunyi** — Kirim satu pesan penutup |
| | | i_ngobrol_2 | **Lanjutkan obrolan besok** — Simpan topik seru untuk siang hari |
| | | i_ngobrol_3 | **Bisukan grup setelah jam target** — Notifikasi grup tidak memanggil lagi |
| main | masih main game saat reminder bunyi | i_main_1 | **Selesaikan ronde ini lalu berhenti** — Jangan mulai ronde baru setelah reminder |
| | | i_main_2 | **Main lebih awal di malam hari** — Geser sesi main sebelum jam 21.00 |
| | | i_main_3 | **Simpan perangkat game di luar kamar** — Jarak kecil bantu berhenti |
| (umum) | reminder malam bunyi | i_gen_1 | **Langsung mulai siap-siap tidur** — Cuci muka dan redupkan lampu |
| | | i_gen_2 | **Taruh HP di luar jangkauan kasur** — Letakkan di meja atau dekat pintu |
| | | i_gen_3 | **Tekan "Siap tidur" sekali saja** — Biarkan keputusan kecil itu memulai |
| — | — | unknown | **Belum tahu, amati dulu ritme minggu ini** — Cukup sadari tanpa perlu langsung memaksakan trik baru |

Tampilkan 3 niat untuk pemicu yang dikonfirmasi (atau 3 niat umum) + `unknown`.

## 9. Adaptasi target (Figma 4.13)

Teks tetap: chip `ADAPTASI SIRKADIAN PEKAN DEPAN`, judul `Target Minggu Depan`, label `Target Pekan Ini` dan `Usulan Pekan Depan`.

| Jenis | Chip | Alasan (satu kalimat) | Tombol |
|---|---|---|---|
| advance | −{delta} Menit Lebih Awal | Kamu berhasil mencapai target {hits} dari {valid} malam, jadi ritme tidur dimajukan {delta} menit secara bertahap menuju target ideal {final}. | Setuju & Terapkan {to} · Tetap Pakai Target Lama ({from}) |
| retreat | +{delta} Menit Lebih Longgar | Pekan ini terasa berat ({hits} dari {valid} malam), jadi target dimundurkan {delta} menit supaya lebih realistis. | Setuju & Terapkan {to} · Tetap Pakai Target Lama ({from}) |
| hold `mid_band` | Target Tetap | Kamu sudah cukup stabil ({hits} dari {valid} malam). Kita kuatkan dulu sebelum maju. | Oke |
| hold `hard_triggers` | Target Tetap | Kebanyakan malam molor karena hal yang sulit kamu kendalikan, jadi target tidak diubah. | Oke |
| hold `at_baseline` | Target Tetap | Target sudah di jam tidur awalmu, jadi tidak dimundurkan lagi. | Oke |
| hold `at_goal` | Target Tercapai | Kamu sudah di target ideal {final}. Tinggal dijaga. | Oke |
| diagnostic | Mari Cari Tahu Dulu | Dua pekan terakhir terasa berat. Sebelum mengubah angka, TooRoo ingin tahu hambatannya. | (pilihan di bawah) |

Kartu prinsip: `Prinsip Alami TooRoo` — `Ritme dibangun perlahan. Jika pekan depan terasa berat, target akan otomatis mundur kembali tanpa rasa bersalah.`

Accordion **"Bagaimana TooRoo Menyesuaikan Target?"**:
> Setiap akhir pekan, TooRoo menghitung berapa malam kamu tidur sesuai target.
> • 5–7 malam: target maju 10–30 menit, makin kecil saat makin dekat ke target ideal.
> • 3–4 malam: target tetap supaya kebiasaan menguat.
> • 0–2 malam: target mundur 15 menit, kecuali keterlambatan kebanyakan karena hal yang sulit dikendalikan.
> • Dua pekan berat berturut-turut: TooRoo berhenti mengubah angka dan menanyakan hambatannya.
> Kamu selalu bisa menolak usulan.

Pertanyaan diagnostik: `Apa yang paling bikin target pekan ini berat?`
| id | Pilihan |
|---|---|
| d_busy | Jadwal dan tugas lagi padat banget |
| d_too_fast | Targetnya masih terasa terlalu cepat |
| d_missed | Pengingatnya sering kelewat |
| d_other | Ada hal lain di luar kendaliku |

Setelah dijawab: `Terima kasih. Targetmu tetap {from} pekan ini.`

## 10. Profil (Figma 4.14)

| Kunci | Teks |
|---|---|
| `prof.header.title` | Profil TooRoo |
| `prof.header.chip` | Mode Adaptif Aktif |
| `prof.header.summary` | Target {current} · Tujuan {final} · Kebiasaan awal {baseline} |
| `prof.section.rhythm` | PENGATURAN RITME |
| `prof.notif` / `.sub` | Notifikasi Pengingat / Pengingat 30 menit sebelum target tidur |
| `prof.nudge` / `.sub` | Pengingat Lanjutan (Nudge) / Refleksi lembut jika target terlewati (maks 2x) |
| `prof.nudgeOff` | Nudge mati. Kalau target terlewat, TooRoo tidak akan menyapa lagi malam itu. |
| `prof.calendar` / `.sub` | Akses Kalender Kampus / Sinkronkan jadwal kuliah pagi |
| `prof.devices` / `.sub` | Perangkat Tertaut / Laptop atau ekstensi browser |
| `prof.soon` | Segera hadir |
| `prof.notifOsOff` | Izin notifikasi dimatikan di pengaturan HP. |
| `prof.openSettings` | Buka pengaturan |
| `prof.section.privacy` | PRIVASI & KONTROL DATA |
| `prof.myData` / `.sub` | Data Saya / Lihat riwayat ritme & pemicu yang disimpan |
| `prof.export` / `.sub` | Unduh Data Saya / Ekspor ringkasan dalam format JSON/CSV |
| `prof.delete` / `.sub` | Hapus Semua Data / Menghapus semua preferensi & data di HP ini |
| `prof.deleteConfirm` | Ini akan menghapus jam tidur, target, riwayat, dan jawaban asesmen dari HP ini. Lanjutkan? |
| `prof.deleteYes` / `prof.deleteNo` | Hapus / Batal |
| `prof.privacyNote` | TooRoo menjaga privasi kamarmu. Tidak ada data mikrofon, lokasi, atau aktivitas aplikasi lain yang disimpan atau dipantau. |
| `prof.version` | TooRoo · v1.0 (prototipe) |
| `prof.demo` | Mode Demo |

Halaman **Data saya**: daftar data yang disimpan (baseline, jam bangun, target dan riwayatnya, catatan per malam, pemicu, respons pengingat, jawaban asesmen) + teks `prof.privacyNote`.

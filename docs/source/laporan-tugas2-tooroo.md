Tugas Kelompok 2

**TooRoo: Aplikasi Regulasi Diri Berbasis Goal-Setting Adaptif untuk Mengatasi Revenge Bedtime Procrastination pada Mahasiswa**

Perencanaan Sistem Interaksi E-Health

![Logo Universitas Airlangga][image1]

Disusun Oleh:  
**Kelompok 3**

Kevin Azaria Farrel	187231038

Affan Fathir Damairi	187231040

Muhammad Yusran Yuris	187231054

Dosen Pengampu:  
**Ira Puspitasari, S.T., M.T., Ph.D.**

**PROGRAM STUDI SISTEM INFORMASI**  
**FAKULTAS SAINS DAN TEKNOLOGI**  
**UNIVERSITAS AIRLANGGA**  
**SURABAYA**  
**2026**

**DAFTAR ISI**

[**1\. Pendahuluan	4**](#1.-pendahuluan)

[1.1 Kesinambungan dengan Tugas 1	4](#1.1-kesinambungan-dengan-tugas-1)

[1.2 Masalah dan Mekanisme yang Menjadi Acuan	4](#1.2-masalah-dan-mekanisme-yang-menjadi-acuan)

[**2\. Identifikasi Aktor	5**](#2.-identifikasi-aktor)

[2.1 Daftar Aktor	5](#2.1-daftar-aktor)

[2.2 Deskripsi Aktor	5](#2.2-deskripsi-aktor)

[**3\. Analisis Kebutuhan	6**](#3.-analisis-kebutuhan)

[3.1 Kebutuhan Fungsional	6](#3.1-kebutuhan-fungsional)

[3.2 Kebutuhan Nonfungsional	8](#3.2-kebutuhan-nonfungsional)

[3.3 Diagram Use Case	8](#3.3-diagram-use-case)

[3.4 Skenario Use Case Onboarding dan Akun	10](#3.4-skenario-use-case-onboarding-dan-akun)

[3.5 Skenario Use Case Siklus Harian	14](#3.5-skenario-use-case-siklus-harian)

[3.6 Skenario Use Case Siklus Mingguan	20](#3.6-skenario-use-case-siklus-mingguan)

[3.7 Skenario Use Case Pengaturan dan Perangkat	24](#3.7-skenario-use-case-pengaturan-dan-perangkat)

[3.8 Skenario Use Case Administrasi	28](#3.8-skenario-use-case-administrasi)

[**4\. Model Desain Interaksi	30**](#4.-model-desain-interaksi)

[4.1 Pemilihan Model: Agile User-Centered Design	30](#4.1-pemilihan-model:-agile-user-centered-design)

[4.2 Tahapan Pengembangan	31](#4.2-tahapan-pengembangan)

[4.3 Rancangan Antarmuka	32](#4.3-rancangan-antarmuka)

[**5\. Social Interaction dan Emotional Interaction	44**](#5.-social-interaction-dan-emotional-interaction)

[5.1 Social Interaction	44](#5.1-social-interaction)

[5.2 Mekanisme Sosial yang Tidak Diterapkan	45](#5.2-mekanisme-sosial-yang-tidak-diterapkan)

[5.3 Emotional Interaction	45](#5.3-emotional-interaction)

[5.4 Pencegahan Emosi Negatif	47](#5.4-pencegahan-emosi-negatif)

[**6\. Gamifikasi	48**](#6.-gamifikasi)

[6.1 Posisi Gamifikasi pada TooRoo	48](#6.1-posisi-gamifikasi-pada-tooroo)

[6.2 Unsur Gamifikasi yang Diterapkan	48](#6.2-unsur-gamifikasi-yang-diterapkan)

[6.3 Landasan Psikologis	48](#6.3-landasan-psikologis)

[6.4 Unsur Gamifikasi yang Tidak Diterapkan	50](#6.4-unsur-gamifikasi-yang-tidak-diterapkan)

[**7\. Referensi	51**](#7.-referensi)

[**Lampiran	53**](#lampiran)

# **1\. Pendahuluan** {#1.-pendahuluan}

## **1.1 Kesinambungan dengan Tugas 1** {#1.1-kesinambungan-dengan-tugas-1}

Tugas 1 merumuskan TooRoo sebagai aplikasi regulasi diri berbasis goal-setting adaptif untuk membantu mahasiswa berusia 18–24 tahun yang tinggal mandiri mengatasi *revenge bedtime procrastination*. Tema yang dipilih adalah Goal-Setting and Adaptive Self-Regulation Apps, karena penundaan tidur dipahami sebagai bentuk kegagalan regulasi diri, bukan akibat kurangnya informasi kesehatan (Steel, 2007; Kroese et al., 2014). TooRoo tidak diposisikan sebagai pelacak tidur, melainkan sebagai sistem yang bekerja pada momen mahasiswa memutuskan menunda tidur, tanpa perangkat wearable, akses mikrofon, maupun data medis.  
Tugas 2 membawa rancangan tersebut ke tahap analisis kebutuhan dan rancangan interaksi. Dokumen ini mengidentifikasi aktor, menurunkan kebutuhan sistem ke dalam diagram dan skenario use case, menjelaskan model desain interaksi yang digunakan, lalu merinci rancangan social interaction, emotional interaction, dan gamifikasi beserta landasan psikologisnya.

## **1.2 Masalah dan Mekanisme yang Menjadi Acuan** {#1.2-masalah-dan-mekanisme-yang-menjadi-acuan}

Enam masalah yang diidentifikasi pada Tugas 1 menjadi acuan keterlacakan seluruh kebutuhan dan use case dalam dokumen ini. Kode M1 sampai M6 dipertahankan agar setiap keputusan rancangan dapat ditelusuri kembali ke masalah asalnya.

**Tabel 1.1** Masalah teridentifikasi dan mekanisme TooRoo

| Kode | Masalah | Mekanisme TooRoo |
| ----- | ----- | ----- |
| M1 | Penundaan tidur berlangsung tanpa disadari sebagai keputusan | Wind-Down Reminder dan Micro-Intervention Nudge |
| M2 | Tidak ada intervensi setelah pengingat diabaikan | Micro-Intervention Nudge |
| M3 | Pemicu penundaan tidak tercatat | Nightly Self-Monitoring Log |
| M4 | Umpan balik bersifat deskriptif, bukan reflektif | Weekly Reflection Prompt dan Progress Reflection |
| M5 | Target tidur generik dan tidak realistis | Adaptive Goal Setting |
| M6 | Konteks akademik mahasiswa tidak terakomodasi | Schedule-Aware Adjustment dan Context-Aware Adaptation |

Dua aturan dari Tugas 1 membatasi seluruh rancangan pada bab-bab berikutnya. Aturan pertama menyangkut target: target tidur mingguan maju, tetap, atau mundur mengikuti tiga pita capaian, yaitu 0–2, 3–4, dan 5–7 malam dari tujuh, sedangkan target akhir diturunkan dari jam bangun dikurangi durasi tidur ideal. Aturan kedua menyangkut beban interaksi: setiap interaksi selesai dalam satu ketukan, maksimal tiga ketukan untuk interaksi terpanjang, dengan beban harian normal dua ketukan dan tanpa kewajiban mengetik.

# **2\. Identifikasi Aktor** {#2.-identifikasi-aktor}

## **2.1 Daftar Aktor** {#2.1-daftar-aktor}

Aktor dalam dokumen ini adalah orang yang berinteraksi langsung dengan TooRoo. TooRoo memiliki dua aktor, yaitu pengguna dan administrator. Jumlah aktor sengaja kecil karena Tugas 1 menetapkan bahwa tidak ada data pribadi yang terekspos ke pengguna lain, sehingga sistem tidak memiliki peran sesama pengguna.

**Tabel 2.1** Daftar aktor TooRoo

| Kode | Aktor | Peran terhadap sistem | Use case |
| ----- | ----- | ----- | ----- |
| A1 | Pengguna (Mahasiswa) | Pemilik target tidur; menjalankan onboarding, siklus harian, siklus mingguan, dan pengaturan akun | UC-01 sampai UC-17 |
| A2 | Administrator Sistem | Mengelola pustaka pesan intervensi, daftar pemicu, dan parameter adaptasi melalui konsol pengelolaan | UC-18 dan UC-19 |

## **2.2 Deskripsi Aktor** {#2.2-deskripsi-aktor}

**A1 Pengguna (Mahasiswa).** Mahasiswa berusia 18–24 tahun yang tinggal mandiri di kos, kontrakan, atau asrama, memiliki jadwal akademik padat, dan terbiasa menggunakan ponsel secara intensif pada malam hari. Aktor ini umumnya menyadari pola tidurnya kurang baik, tetapi tetap mengulanginya karena tidak memiliki sistem eksternal yang membantu mengendalikan kebiasaan tersebut. Interaksinya berlangsung dalam kondisi mengantuk, dengan satu tangan, dan pada layar yang redup, sehingga seluruh tindakannya dibatasi pada konfirmasi dan pemilihan, bukan pengisian.  
A1 juga merupakan satu-satunya sumber kebenaran data tidur. Akurasi mekanisme adaptasi bergantung pada kejujuran log yang diisinya, sehingga rancangan interaksi tidak boleh memberi insentif untuk melaporkan data yang tidak akurat.  
**A2 Administrator Sistem.** Pengelola konten dan parameter di sisi penyedia aplikasi, bukan tenaga klinis. Tanggung jawabnya meliputi penyuntingan pustaka pesan reflektif untuk Micro-Intervention Nudge, pemeliharaan daftar chip pemicu beserta klasifikasinya (dapat dikendalikan atau sulit dikendalikan), dan pemantauan parameter aturan adaptasi target. Administrator hanya melihat data agregat, tidak pernah data tidur individual yang dapat diidentifikasi. Peran ini diperlukan karena Tugas 1 menyatakan bahwa besar langkah dan ambang pita capaian masih berupa asumsi perancangan yang perlu divalidasi.  
Layanan yang dipakai sistem, yaitu layanan autentikasi, layanan notifikasi, layanan kalender, penjadwalan berbasis waktu, dan ekstensi peramban opsional, tidak dimodelkan sebagai aktor karena bukan orang yang menggunakan sistem. Perilakunya dituliskan pada kolom Sistem dalam tabel use case, dan kegagalannya tetap ditangani sebagai skenario eksepsional. Beberapa use case karena itu dimulai oleh sistem, misalnya pengiriman Wind-Down Reminder, tetapi aktornya tetap pengguna yang menanggapinya.

# **3\. Analisis Kebutuhan** {#3.-analisis-kebutuhan}

## **3.1 Kebutuhan Fungsional** {#3.1-kebutuhan-fungsional}

Kebutuhan fungsional diturunkan dari fitur dan aturan pada Tugas 1, lalu dipetakan ke use case. Kolom masalah menunjukkan keterkaitan setiap kebutuhan dengan M1 sampai M6, sedangkan kebutuhan bertanda "Umum" menopang pengoperasian sistem tanpa menjawab satu masalah tertentu.

**Tabel 3.1** Kebutuhan fungsional TooRoo

| Kode | Kebutuhan fungsional | Masalah | Use case |
| ----- | ----- | ----- | ----- |
| KF-01 | Sistem harus memungkinkan pengguna membuat akun dan masuk melalui layanan autentikasi | Umum | UC-01 |
| KF-02 | Sistem harus mengukur tingkat penundaan tidur awal melalui kuesioner adaptasi Bedtime Procrastination Scale | M5 | UC-02 |
| KF-03 | Sistem harus merekam jam tidur rata-rata dan jam bangun sebagai baseline | M5 | UC-03 |
| KF-04 | Sistem harus menurunkan target pertama dari baseline pengguna, bukan dari durasi tidur ideal | M5 | UC-04 |
| KF-05 | Sistem harus menghitung target akhir dari jam bangun dikurangi durasi tidur ideal | M5 | UC-03 |
| KF-06 | Sistem harus mengirim Wind-Down Reminder 30 menit sebelum target tidur | M1 | UC-05 |
| KF-07 | Sistem harus mengirim pesan reflektif yang berbeda dari pengingat pertama setelah pengingat diabaikan | M2 | UC-06 |
| KF-08 | Sistem harus mencatat penundaan sebagai pilihan eksplisit ketika pengguna menunda | M1 | UC-05, UC-06 |
| KF-09 | Sistem harus membatasi nudge maksimal dua kali per malam | M2 | UC-06 |
| KF-10 | Sistem harus menebak jam tidur dari waktu terakhir perangkat digunakan dan meminta konfirmasi pengguna | M3 | UC-07 |
| KF-11 | Sistem harus menghitung selisih target dan realisasi tidur secara otomatis | M3 | UC-07 |
| KF-12 | Sistem harus menyediakan pemilihan pemicu keterlambatan sekali tekan | M3 | UC-08 |
| KF-13 | Sistem harus memisahkan pemicu yang dapat dikendalikan dari yang sulit dikendalikan | M6 | UC-08, UC-13 |
| KF-14 | Sistem harus mengusulkan pengetatan target satu malam bila jadwal esok lebih pagi | M6 | UC-09 |
| KF-15 | Sistem harus menampilkan tren tidur mingguan dan rekapitulasi pemicu | M4 | UC-10 |
| KF-16 | Sistem harus menampilkan pergeseran rata-rata jam tidur dan dampak niat yang dipilih | M4 | UC-11 |
| KF-17 | Sistem harus meminta pengguna mengonfirmasi temuan pemicu dan memilih satu niat perbaikan | M4 | UC-12 |
| KF-18 | Sistem harus mengubah target minggu berikutnya hanya setelah mendapat persetujuan pengguna | M5 | UC-13 |
| KF-19 | Sistem harus beralih ke pertanyaan diagnostik bila kegagalan berulang dua minggu berturut-turut | M5 | UC-13 |
| KF-20 | Sistem harus memungkinkan penautan ekstensi peramban opsional melalui halaman profil | Umum | UC-14 |
| KF-21 | Sistem harus menyediakan opsi melewati intervensi pada malam tertentu | Umum | UC-16 |
| KF-22 | Sistem harus memungkinkan pengguna mengatur izin notifikasi, nudge, akses kalender, dan penautan ekstensi, serta melihat rincian data yang disimpan | Umum | UC-15 |
| KF-23 | Sistem harus memungkinkan pengguna menghapus akun beserta seluruh riwayatnya | Umum | UC-17 |
| KF-24 | Sistem harus memungkinkan administrator mengelola pustaka pesan nudge dan daftar pemicu beserta klasifikasinya | M2, M6 | UC-18 |
| KF-25 | Sistem harus menampilkan sebaran capaian secara agregat dan memungkinkan administrator menyesuaikan parameter adaptasi | M5 | UC-19 |

Kebutuhan yang berkaitan dengan M5 paling banyak jumlahnya, karena target adaptif melibatkan rangkaian panjang dari asesmen awal, baseline, dan penetapan target pertama sampai penyesuaian mingguan serta pemantauan parameternya. Setiap use case memiliki sekurang-kurangnya satu kebutuhan fungsional, sehingga tidak ada fungsi dalam diagram use case yang berdiri tanpa dasar kebutuhan.

## **3.2 Kebutuhan Nonfungsional** {#3.2-kebutuhan-nonfungsional}

Tiga kebutuhan nonfungsional paling membatasi rancangan interaksi TooRoo. Ketiganya diturunkan langsung dari prinsip perancangan interaksi serta penanganan data dan privasi pada Tugas 1\.

**Tabel 3.2** Kebutuhan nonfungsional TooRoo

| Kode | Kebutuhan nonfungsional | Ukuran penerimaan |
| ----- | ----- | ----- |
| KNF-01 | Beban interaksi rendah | Setiap interaksi selesai dalam satu ketukan, maksimal tiga untuk interaksi terpanjang; beban harian normal dua ketukan; pengetikan bebas hanya opsional |
| KNF-02 | Minimalisasi data | Data terbatas pada jam tidur, jam bangun, pemicu keterlambatan, dan respons terhadap nudge; mikrofon, lokasi, isi aktivitas aplikasi lain, dan data medis tidak diakses |
| KNF-03 | Tidak ada berbagi data antarpengguna | Tidak tersedia fitur berbagi data antarpengguna maupun papan peringkat |

Ketiga kebutuhan tersebut diperlakukan sebagai kriteria penerimaan pada setiap skenario normal di subbab 3.4 sampai 3.8. Skenario yang menuntut pengetikan wajib, mengakses data di luar KNF-02, atau memperlihatkan data seorang pengguna kepada pengguna lain dianggap tidak memenuhi rancangan.

## **3.3 Diagram Use Case** {#3.3-diagram-use-case}

Gambar 3.1 menunjukkan sembilan belas use case di dalam batas sistem dan dua aktor di luarnya. Layanan pihak ketiga dan penjadwalan berbasis waktu tidak digambarkan sebagai aktor, karena keduanya bagian dari cara sistem bekerja, bukan orang yang menggunakan sistem.

![][image2] 

**Gambar 3.1** Diagram use case TooRoo

Empat use case yang diberi arsiran menutup celah yang tidak ditangani keempat aplikasi pembanding pada Tugas 1: intervensi setelah pengingat diabaikan (UC-06), pencatatan pemicu (UC-08), refleksi mingguan (UC-12), dan target adaptif (UC-13). A1 terhubung ke tujuh belas use case, sedangkan A2 hanya ke dua use case administrasi tanpa akses ke data tidur individual. Lima use case (UC-05, UC-06, UC-07, UC-09, dan UC-10) dimulai oleh sistem berdasarkan waktu; beban harian pengguna dapat ditekan menjadi dua ketukan justru karena sistem yang memulai interaksi.  
Relasi antar use case pada diagram dirangkum dalam Tabel 3.3.

**Tabel 3.3** Relasi antar use case

| Relasi | Use case | Alasan |
| ----- | ----- | ----- |
| «extend» | UC-06 memperluas UC-05 | Nudge hanya muncul bila Wind-Down Reminder tidak ditanggapi atau durasi penundaan berakhir, sehingga bersifat bersyarat terhadap use case dasarnya |
| «extend» | UC-08 memperluas UC-07 | Pemicu hanya ditanyakan bila jam tidur melewati target; log pagi tetap lengkap tanpa use case ini |
| «extend» | UC-11 memperluas UC-10 | Progress Reflection hanya ditampilkan bila tersedia data pembanding antarminggu dan niat yang dapat diuji dampaknya |
| «include» | UC-12 menyertakan UC-13 | Weekly Reflection Prompt selalu diakhiri usulan adaptasi target, sehingga keduanya tidak pernah berjalan terpisah |

Perpindahan dari UC-10 ke UC-12 tidak dimodelkan sebagai relasi. Perpindahan tersebut terjadi karena pengguna memilih menekan tombol lanjut pada dasbor, bukan karena UC-12 merupakan bagian wajib atau perluasan bersyarat dari UC-10.

## **3.4 Skenario Use Case Onboarding dan Akun** {#3.4-skenario-use-case-onboarding-dan-akun}

Setiap use case disajikan dalam satu tabel yang memuat nama, aktor, deskripsi, kondisi awal, kondisi akhir, serta skenario normal, alternatif, dan eksepsional. Langkah pada setiap skenario dibagi ke kolom Aktor dan kolom Sistem. Langkah skenario alternatif dan eksepsional diberi nomor langkah asal percabangan diikuti huruf, misalnya 5a, sehingga titik percabangannya dapat ditelusuri pada skenario normal.  
Empat use case onboarding dijalankan sekali dan berurutan. Tugas 1 menganggarkan sekitar lima belas ketukan untuk rangkaian ini, satu-satunya momen dengan beban interaksi tinggi.

**Tabel 3.4** Use case UC-01 Registrasi dan Autentikasi

| Nama Use Case | UC-01 Registrasi dan Autentikasi |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna membuat akun atau masuk ke TooRoo menggunakan akun yang sudah dimilikinya |  |
| **Kondisi Awal** | Aplikasi terpasang dan perangkat terhubung ke jaringan |  |
| **Kondisi Akhir** | Akun terbentuk, sesi aktif, dan pengguna berada pada halaman asesmen |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Membuka aplikasi untuk pertama kali |  |
|  |  | 2\. Menampilkan halaman masuk |
|  | 3\. Menekan tombol masuk dan memilih akun |  |
|  |  | 4\. Memverifikasi identitas akun melalui layanan autentikasi |
|  |  | 5\. Membuat profil baru serta menampilkan ringkasan data yang dikumpulkan dan izin yang diminta |
|  | 6\. Menekan tombol "Izinkan notifikasi" |  |
|  |  | 7\. Menyimpan izin dan menampilkan halaman asesmen |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  |  | 5a. Mengenali akun yang sudah terdaftar serta memulihkan baseline dan riwayat target |
|  |  | 6a. Menampilkan halaman beranda tanpa melalui onboarding |
|  | 6b. Menekan tombol "Lewati" pada permintaan izin notifikasi |  |
|  |  | 7b. Menyimpan mode tanpa notifikasi, memberi tahu bahwa pengingat dan nudge tidak akan dikirim sampai izin diberikan, lalu menampilkan halaman asesmen |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 4c. Tidak menerima respons layanan autentikasi dalam 15 detik dan menampilkan pesan gangguan sambungan |
|  | 5c. Menekan tombol "Coba lagi" dan kembali ke langkah 4 |  |
|  |  | 4d. Menolak token identitas yang kedaluwarsa, menghapus sesi lokal, dan kembali ke langkah 2 |

**Tabel 3.5** Use case UC-02 Mengisi Sleep & Behavior Assessment

| Nama Use Case | UC-02 Mengisi Sleep & Behavior Assessment |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna mengisi kuesioner adaptasi Bedtime Procrastination Scale (Kroese et al., 2014\) untuk mengukur tingkat penundaan tidur awal |  |
| **Kondisi Awal** | Pengguna telah masuk dan profil belum memiliki skor asesmen |  |
| **Kondisi Akhir** | Skor penundaan tidur tersimpan sebagai titik ukur awal |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menampilkan pernyataan pertama beserta lima pilihan tingkat kesesuaian |
|  | 2\. Memilih satu tingkat kesesuaian |  |
|  |  | 3\. Menyimpan jawaban dan menampilkan pernyataan berikutnya |
|  | 4\. Mengulangi langkah 2 sampai pernyataan terakhir |  |
|  |  | 5\. Menghitung dan menyimpan skor total |
|  |  | 6\. Menampilkan satu kalimat interpretasi dan halaman baseline |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 2a. Menekan tombol kembali |  |
|  |  | 3a. Menampilkan pernyataan sebelumnya beserta jawaban yang telah dipilih, lalu kembali ke langkah 2 |
|  | 2b. Menekan tautan "Lewati asesmen" |  |
|  |  | 3b. Menandai asesmen belum diisi, menetapkan nilai awal netral, dan menampilkan halaman baseline |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  | 2c. Menutup aplikasi di tengah asesmen |  |
|  |  | 3c. Mempertahankan jawaban yang tersimpan dan melanjutkan dari pernyataan terakhir saat aplikasi dibuka kembali |

**Tabel 3.6** Use case UC-03 Melakukan Baseline Capture

| Nama Use Case | UC-03 Melakukan Baseline Capture |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna memasukkan jam tidur rata-rata dan jam bangun sebagai dasar perhitungan target |  |
| **Kondisi Awal** | Asesmen telah diisi atau dilewati, dan baseline belum terbentuk |  |
| **Kondisi Akhir** | Jam tidur rata-rata, jam bangun, dan target akhir tersimpan |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menampilkan pemilih jam tidur rata-rata seminggu terakhir dengan nilai awal tengah malam |
|  | 2\. Menggeser pemilih jam dan menekan tombol "Lanjut" |  |
|  |  | 3\. Menampilkan pemilih jam bangun pada hari kuliah |
|  | 4\. Menggeser pemilih jam dan menekan tombol "Lanjut" |  |
|  |  | 5\. Memvalidasi selisih kedua jam |
|  |  | 6\. Menyimpan baseline dan menghitung target akhir dari jam bangun dikurangi durasi tidur ideal |
|  |  | 7\. Menampilkan halaman penetapan target |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 4a. Menekan tautan "Jam bangun saya berubah-ubah" |  |
|  |  | 5a. Meminta jam bangun paling pagi dalam sepekan sebagai acuan, lalu kembali ke langkah 5 |
|  |  | 6b. Mendapati selisih baseline terhadap target akhir sangat besar, menampilkan catatan bahwa penyesuaian akan berlangsung lama, lalu melanjutkan ke langkah 7 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 5c. Mendapati selisih kedua jam di luar rentang wajar, menolak nilai, dan meminta pengguna memeriksa kembali |
|  | 6c. Memperbaiki jam dan kembali ke langkah 4 |  |
|  |  | 6d. Gagal menyimpan baseline, menampilkan pesan gagal menyimpan, dan tetap berada di halaman ini |

**Tabel 3.7** Use case UC-04 Menetapkan Target Awal

| Nama Use Case | UC-04 Menetapkan Target Awal |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menyetujui target tidur minggu pertama yang dihitung bertahap dari baseline, bukan dari durasi tidur ideal |  |
| **Kondisi Awal** | Baseline tersimpan |  |
| **Kondisi Akhir** | Target minggu pertama aktif dan jadwal Wind-Down Reminder terbentuk |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menghitung usulan target pertama secara bertahap dari baseline |
|  |  | 2\. Menampilkan usulan target berdampingan dengan target akhir sebagai tujuan jangka panjang |
|  | 3\. Menekan tombol "Pakai target ini" |  |
|  |  | 4\. Menyimpan target dan menjadwalkan Wind-Down Reminder 30 menit sebelum target |
|  |  | 5\. Menampilkan halaman beranda |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 3a. Menekan tombol "Terlalu cepat" |  |
|  |  | 4a. Menawarkan baseline sebagai target minggu pertama dan menjelaskan bahwa pengetatan dimulai minggu kedua, lalu kembali ke langkah 3 |
|  | 3b. Menekan tombol "Bisa lebih cepat" |  |
|  |  | 4b. Menawarkan target satu tingkat lebih ketat yang tidak melampaui target akhir, lalu kembali ke langkah 3 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 4c. Mendapati target melampaui target akhir, mengunci target pada target akhir, dan menjelaskan batas tersebut |
|  |  | 4d. Mendapati izin notifikasi belum diberikan, menandai jadwal pengingat tidak aktif, dan menampilkan ajakan mengaktifkan notifikasi di beranda |

## **3.5 Skenario Use Case Siklus Harian** {#3.5-skenario-use-case-siklus-harian}

Lima use case berikut berulang setiap hari dan menjadi inti nilai TooRoo. Empat di antaranya dimulai oleh sistem berdasarkan waktu, sesuai anggaran beban interaksi Tugas 1 sebesar satu sampai dua ketukan pada malam hari dan dua ketukan pada log pagi.

**Tabel 3.8** Use case UC-05 Menanggapi Wind-Down Reminder

| Nama Use Case | UC-05 Menanggapi Wind-Down Reminder |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menanggapi pengingat yang dikirim sistem 30 menit sebelum target tidur |  |
| **Kondisi Awal** | Target tidur aktif dan izin notifikasi diberikan |  |
| **Kondisi Akhir** | Status malam tercatat sebagai siap tidur, ditunda, atau tanpa tanggapan |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Mengirim notifikasi Wind-Down Reminder berisi hitung mundur 30 menit sebelum target |
|  | 2\. Menekan tombol "Siap tidur" pada notifikasi |  |
|  |  | 3\. Mencatat waktu tanggapan dan membatalkan jadwal nudge malam itu |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 2a. Menekan tombol "Nanti dulu" dan memilih durasi penundaan |  |
|  |  | 3a. Mencatat penundaan sebagai keputusan sadar dan menjadwalkan Micro-Intervention Nudge pada akhir durasi penundaan (UC-06) |
|  | 2b. Membuka aplikasi alih-alih menekan notifikasi |  |
|  |  | 3b. Menampilkan kartu hitung mundur dengan tombol "Siap tidur" dan "Nanti dulu" di beranda, lalu kembali ke langkah 2 |
|  | 2c. Tidak menanggapi sampai target terlewat |  |
|  |  | 3c. Mencatat status tanpa tanggapan dan menjalankan UC-06 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1d. Gagal mengirim notifikasi, mencatat kegagalan, dan tidak menghitung malam itu sebagai malam tanpa tanggapan |
|  | 2d. Membuka aplikasi |  |
|  |  | 3d. Menampilkan kartu hitung mundur di beranda, lalu kembali ke langkah 2 |
|  |  | 1e. Mengirim notifikasi tanpa bunyi karena perangkat berada dalam mode fokus atau senyap |
|  |  | 2e. Menentukan status malam melalui UC-07 pada pagi berikutnya |

UC-06 memperluas UC-05 dan menjawab M2, yaitu ketiadaan intervensi setelah pengingat diabaikan pada seluruh aplikasi pembanding.

**Tabel 3.9** Use case UC-06 Menanggapi Micro-Intervention Nudge

| Nama Use Case | UC-06 Menanggapi Micro-Intervention Nudge |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menanggapi pesan reflektif yang dikirim setelah pengingat diabaikan atau setelah durasi penundaan berakhir |  |
| **Kondisi Awal** | Wind-Down Reminder tidak ditanggapi, atau pengguna telah memilih menunda pada UC-05 |  |
| **Kondisi Akhir** | Keputusan pengguna tercatat dan sisa kuota nudge malam itu diperbarui |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Memilih satu pesan reflektif yang berbeda dari pengingat pertama dan dari pesan dua malam terakhir |
|  |  | 2\. Mengirim nudge beserta tombol "Siap tidur" dan "Nanti dulu" |
|  | 3\. Menekan tombol "Siap tidur" |  |
|  |  | 4\. Mencatat waktu keputusan dan menutup kuota nudge malam itu |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 3a. Menekan tombol "Nanti dulu" dan memilih durasi penundaan |  |
|  |  | 4a. Mencatat penundaan berikutnya dan menjadwalkan satu nudge terakhir pada akhir durasi penundaan |
|  |  | 1b. Mendapati dua nudge telah terkirim malam itu, tidak mengirim nudge lagi, dan menyerahkan pencatatan ke UC-07 |
|  |  | 2c. Menampilkan nudge juga pada peramban karena ekstensi tertaut dan aktivitas terakhir terdeteksi di peramban, lalu melanjutkan ke langkah 3 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1d. Gagal mengakses pustaka pesan dan memakai pesan cadangan yang tersimpan di perangkat, lalu melanjutkan ke langkah 2 |
|  |  | 2e. Mendapati pengguna tidak aktif lebih dari 20 menit, membatalkan pengiriman, dan menyimpan dugaan jam tidur untuk dikonfirmasi pada UC-07 |

**Tabel 3.10** Use case UC-07 Mengisi Nightly Self-Monitoring Log

| Nama Use Case | UC-07 Mengisi Nightly Self-Monitoring Log |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna mengonfirmasi dugaan jam tidur malam sebelumnya pada pagi hari |  |
| **Kondisi Awal** | Terdapat data malam sebelumnya yang belum dikonfirmasi |  |
| **Kondisi Akhir** | Jam tidur terkonfirmasi dan selisih terhadap target tercatat |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menebak jam tidur dari waktu terakhir perangkat digunakan pada malam sebelumnya |
|  |  | 2\. Mengirim notifikasi log pagi berisi pertanyaan konfirmasi dugaan jam tidur |
|  | 3\. Menekan tombol "Ya" |  |
|  |  | 4\. Menyimpan jam tidur, menghitung selisih terhadap target, dan memperbarui capaian minggu berjalan |
|  |  | 5\. Menjalankan UC-08 bila jam tidur melewati target |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  |  | 1a. Memakai penanda waktu aktivitas terakhir yang paling lambat di antara ponsel dan peramban karena ekstensi tertaut, lalu melanjutkan ke langkah 2 |
|  | 3b. Menekan tombol "Ubah" |  |
|  |  | 4b. Menampilkan pemilih jam |
|  | 5b. Memperbaiki jam dan menekan tombol "Simpan", lalu kembali ke langkah 4 |  |
|  | 3c. Menandai malam itu sebagai "Dilewati" |  |
|  |  | 4c. Mengeluarkan malam tersebut dari penyebut perhitungan capaian mingguan |
|  | 2d. Membuka aplikasi sebelum notifikasi dikirim |  |
|  |  | 3d. Menampilkan kartu konfirmasi yang sama di beranda, lalu kembali ke langkah 3 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1e. Tidak mendeteksi aktivitas perangkat dan menampilkan pemilih jam dengan nilai awal sama dengan target tidur |
|  |  | 3f. Mendapati konfirmasi belum dilakukan sampai lewat tengah hari, menyimpan dugaan sebagai nilai sementara, dan mengecualikannya dari dasar adaptasi target |

UC-08 memperluas UC-07 dan menjawab M3, yaitu ketiadaan pencatatan penyebab keterlambatan pada aplikasi pembanding.

**Tabel 3.11** Use case UC-08 Mencatat Pemicu Keterlambatan

| Nama Use Case | UC-08 Mencatat Pemicu Keterlambatan |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna memilih penyebab keterlambatan tidur ketika jam tidur melewati target |  |
| **Kondisi Awal** | UC-07 selesai dan jam tidur melewati target |  |
| **Kondisi Akhir** | Satu pemicu beserta klasifikasinya tersimpan untuk malam tersebut |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menampilkan pertanyaan penyebab keterlambatan beserta chip ikon pemicu |
|  | 2\. Menekan satu chip pemicu |  |
|  |  | 3\. Menyimpan pemicu beserta klasifikasinya, yaitu dapat dikendalikan atau sulit dikendalikan |
|  |  | 4\. Menutup kartu pemicu |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 2a. Menekan chip "Lainnya" |  |
|  |  | 3a. Menampilkan kolom teks opsional |
|  | 4a. Mengisi atau mengosongkan kolom teks lalu menutup kartu |  |
|  |  | 5a. Menyimpan pemicu sebagai tidak terklasifikasi |
|  | 2b. Menekan tombol "Lewati" |  |
|  |  | 3b. Menyimpan malam tersebut tanpa pemicu dan tidak menanyakannya kembali |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1c. Gagal memuat daftar chip dari server dan memakai daftar chip terakhir yang tersimpan di perangkat, lalu melanjutkan ke langkah 2 |

UC-09 menjawab M6, yaitu jadwal akademik yang tidak seragam sepanjang minggu.

**Tabel 3.12** Use case UC-09 Menerima Schedule-Aware Adjustment

| Nama Use Case | UC-09 Menerima Schedule-Aware Adjustment |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menerima usulan pengetatan target satu malam ketika jadwal esok hari lebih pagi dari biasanya |  |
| **Kondisi Awal** | Izin baca kalender diberikan dan target aktif tersedia |  |
| **Kondisi Akhir** | Target malam itu diketatkan atas persetujuan pengguna tanpa mengubah target dasar |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Membaca waktu acara paling awal esok hari dari kalender pengguna, beberapa jam sebelum Wind-Down Reminder |
|  |  | 2\. Mendapati acara lebih pagi dari jam bangun pada baseline |
|  |  | 3\. Menghitung target malam ini dari waktu acara dikurangi durasi tidur ideal dan waktu persiapan |
|  |  | 4\. Mengirim notifikasi usulan pengetatan beserta alasannya |
|  | 5\. Menekan tombol "Setuju untuk malam ini" |  |
|  |  | 6\. Memajukan jadwal pengingat dan nudge malam itu saja |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 5a. Menekan tombol "Tidak" |  |
|  |  | 6a. Mempertahankan target dasar dan tidak menampilkan usulan serupa pada malam yang sama |
|  |  | 2b. Mendapati jadwal esok tidak lebih pagi dari biasanya dan tidak menampilkan apa pun, karena target tidak pernah dilonggarkan |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1c. Mendapati izin kalender dicabut, menonaktifkan fitur ini, dan menampilkan statusnya di halaman profil |
|  |  | 1d. Gagal mengakses kalender dan melewati pemeriksaan malam itu tanpa memberi tahu pengguna |

## **3.6 Skenario Use Case Siklus Mingguan** {#3.6-skenario-use-case-siklus-mingguan}

Empat use case berikut berjalan pada akhir setiap siklus tujuh hari. Pada bagian inilah mekanisme pembeda TooRoo bekerja, yaitu kemampuan memundurkan target ketika pengguna gagal.

**Tabel 3.13** Use case UC-10 Melihat Adaptive Feedback Dashboard

| Nama Use Case | UC-10 Melihat Adaptive Feedback Dashboard |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna melihat capaian, tren selisih tidur, dan rekapitulasi pemicu pada akhir siklus mingguan |  |
| **Kondisi Awal** | Terdapat malam terkonfirmasi dalam siklus berjalan |  |
| **Kondisi Akhir** | Pengguna telah melihat capaian minggu berjalan, termasuk pita capaian bila siklus telah berakhir |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menghitung jumlah malam yang mencapai target saat siklus tujuh hari berakhir |
|  |  | 2\. Menentukan pita capaian: 0–2, 3–4, atau 5–7 malam dari tujuh |
|  | 3\. Membuka halaman Insight |  |
|  |  | 4\. Menampilkan tren selisih tidur dan rekapitulasi pemicu yang dipisahkan antara dapat dan sulit dikendalikan |
|  |  | 5\. Menampilkan tombol "Lanjut ke refleksi" |
|  | 6\. Menekan tombol "Lanjut ke refleksi" |  |
|  |  | 7\. Menjalankan UC-12 |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 1a. Membuka halaman Insight di tengah minggu |  |
|  |  | 2a. Menampilkan capaian berjalan dan jumlah malam tersisa tanpa pita capaian dan tanpa tombol refleksi |
|  |  | 4b. Menghilangkan bagian pemicu karena tidak ada pemicu yang tercatat, lalu melanjutkan ke langkah 5 |
|  |  | 4c. Menjalankan UC-11 karena tersedia data pembanding antarminggu, lalu melanjutkan ke langkah 5 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1d. Mendapati malam terkonfirmasi terlalu sedikit, menunda penutupan siklus, dan menjelaskannya dalam satu kalimat |
|  |  | 1e. Mendapati seluruh malam ditandai dilewati, memperlakukan minggu itu sebagai jeda, mempertahankan target, dan tidak menjalankan UC-13 |

UC-11 memperluas UC-10 dan merupakan bentuk penguatan positif yang dipilih Tugas 1 sebagai pengganti poin, lencana, dan perayaan streak.

**Tabel 3.14** Use case UC-11 Melihat Progress Reflection

| Nama Use Case | UC-11 Melihat Progress Reflection |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna melihat pergeseran rata-rata jam tidur dan dampak niat yang dipilihnya pada minggu sebelumnya |  |
| **Kondisi Awal** | Tersedia data sekurang-kurangnya dua siklus dan satu niat perbaikan yang pernah dipilih |  |
| **Kondisi Akhir** | Pengguna melihat pergeseran rata-rata jam tidur dan dampak niatnya |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menghitung pergeseran rata-rata jam tidur dari baseline sampai minggu berjalan |
|  |  | 2\. Membandingkan frekuensi pemicu yang menjadi sasaran niat minggu lalu dengan minggu ini |
|  |  | 3\. Menampilkan pernyataan yang menghubungkan niat pengguna dengan perubahan pemicunya |
|  | 4\. Membaca dan menutup kartu Progress Reflection |  |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  |  | 3a. Menampilkan pergeseran rata-rata jam tidur saja, tanpa pernyataan sebab-akibat, karena niat tidak terbukti berdampak |
|  |  | 3b. Menonjolkan pergeseran rata-rata jam tidur karena rata-rata membaik meskipun malam yang mencapai target sedikit |
|  | 4c. Menekan tombol "Bagikan" |  |
|  |  | 5c. Menyiapkan ringkasan untuk dibagikan melalui kanal di luar aplikasi yang dipilih pengguna; tidak ada data yang dikirim ke pengguna lain melalui sistem |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1d. Mendapati sebagian malam belum terkonfirmasi dan hanya memakai malam yang terkonfirmasi |
|  |  | 2d. Tidak menampilkan Progress Reflection minggu itu bila jumlah malam tidak memadai |

UC-12 menjawab M4, yaitu umpan balik yang deskriptif tetapi tidak mendorong penarikan makna.

**Tabel 3.15** Use case UC-12 Mengisi Weekly Reflection Prompt

| Nama Use Case | UC-12 Mengisi Weekly Reflection Prompt |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna mengonfirmasi temuan pemicu mingguan dan memilih satu niat perbaikan untuk minggu berikutnya |  |
| **Kondisi Awal** | UC-10 selesai dan pita capaian telah ditentukan |  |
| **Kondisi Akhir** | Konfirmasi temuan dan niat tersimpan, lalu UC-13 dijalankan |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menampilkan satu temuan utama tentang pemicu keterlambatan minggu ini |
|  | 2\. Menekan tombol "Benar" |  |
|  |  | 3\. Menampilkan pertanyaan niat dengan beberapa pilihan tindakan konkret dan pilihan "Belum tahu" |
|  | 4\. Memilih satu niat |  |
|  |  | 5\. Menyimpan konfirmasi dan niat |
|  |  | 6\. Menjalankan UC-13 |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 2a. Menekan tombol "Kurang tepat" |  |
|  |  | 3a. Menawarkan temuan kedua dengan tingkat keyakinan lebih rendah |
|  | 4a. Menolak temuan kedua |  |
|  |  | 5a. Menyimpan penolakan sebagai umpan balik dan kembali ke langkah 3 |
|  | 4b. Memilih "Belum tahu" |  |
|  |  | 5b. Menyimpan jawaban tanpa meminta alasan, lalu menjalankan UC-13 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1c. Mendapati data tidak cukup untuk membentuk temuan dan langsung ke langkah 3 |
|  | 2d. Menutup aplikasi di tengah refleksi |  |
|  |  | 3d. Menyimpan jawaban yang sudah masuk dan menampilkan kembali bagian yang belum selesai satu kali pada pembukaan berikutnya |

UC-13 disertakan oleh UC-12 dan menjawab M5, yaitu target generik yang menumpuk kegagalan.

**Tabel 3.16** Use case UC-13 Menyetujui Adaptasi Target

| Nama Use Case | UC-13 Menyetujui Adaptasi Target |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menyetujui target minggu berikutnya yang dihitung dari pita capaian |  |
| **Kondisi Awal** | Pita capaian dan niat minggu berikutnya tersedia |  |
| **Kondisi Akhir** | Target minggu berikutnya aktif dan jadwal pengingat diperbarui |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  |  | 1\. Menentukan arah perubahan: mundur 15 menit untuk 0–2 malam, tetap untuk 3–4 malam, dan maju untuk 5–7 malam |
|  |  | 2\. Menentukan besar langkah maju dari jarak ke target akhir: 30 menit bila di atas satu jam, 15 menit bila 30–60 menit, dan 10 menit bila di bawah 30 menit |
|  |  | 3\. Menampilkan target lama, target usulan, dan alasan perubahan dalam satu kalimat |
|  | 4\. Menekan tombol "Setuju" |  |
|  |  | 5\. Menyimpan target baru, memperbarui jadwal pengingat, dan memulai siklus berikutnya |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 4a. Menekan tombol "Tetap pakai target lama" pada usulan maju |  |
|  |  | 5a. Mempertahankan target sebelumnya, mencatat penolakan, dan tidak mengulang usulan pada minggu yang sama |
|  |  | 1b. Mendapati keterlambatan didominasi pemicu yang sulit dikendalikan dan mempertahankan target alih-alih memundurkannya (Context-Aware Adaptation), lalu melanjutkan ke langkah 3 |
|  |  | 2c. Memotong langkah maju agar target baru tidak melampaui target akhir, lalu melanjutkan ke langkah 3 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 1d. Mendapati capaian 0–2 malam terjadi dua minggu berturut-turut setelah target dimundurkan dan berhenti mengubah angka |
|  |  | 2d. Menampilkan pertanyaan diagnostik tentang hambatan yang dialami |
|  | 3d. Memilih satu jawaban diagnostik |  |
|  |  | 4d. Menyimpan jawaban dan mempertahankan target |
|  | 4e. Tidak menanggapi usulan selama beberapa hari |  |
|  |  | 5e. Mempertahankan target lama, melanjutkan siklus, dan tidak menumpuk usulan dari minggu sebelumnya |

## **3.7 Skenario Use Case Pengaturan dan Perangkat** {#3.7-skenario-use-case-pengaturan-dan-perangkat}

Empat use case berikut berada di luar siklus harian dan mingguan. Tiga di antaranya (UC-14, UC-15, dan UC-16) berkaitan dengan mitigasi risiko pada Tugas 1, yaitu cakupan perangkat yang terbatas dan kemungkinan pengguna mematikan notifikasi.  
Penautan ekstensi bersifat opsional. Jika pengguna tidak pernah menautkannya, sistem tidak menanyakan atau menebak penggunaan perangkat lain, sejalan dengan prinsip bahwa pencatatan bertumpu pada kesadaran dan kejujuran pengguna.

**Tabel 3.17** Use case UC-14 Menautkan Ekstensi Peramban

| Nama Use Case | UC-14 Menautkan Ekstensi Peramban |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menautkan ekstensi peramban opsional agar aktivitas di peramban ikut diperhitungkan |  |
| **Kondisi Awal** | Pengguna telah masuk dan ekstensi terpasang pada peramban |  |
| **Kondisi Akhir** | Ekstensi tertaut dan mengirim penanda waktu aktivitas terakhir |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Membuka menu "Perangkat tertaut" di halaman profil |  |
|  |  | 2\. Menampilkan kode penautan dan penjelasan bahwa ekstensi hanya mengirim penanda waktu aktivitas terakhir |
|  | 3\. Memasukkan kode pada ekstensi peramban |  |
|  |  | 4\. Memverifikasi kode dan menandai peramban sebagai perangkat tertaut |
|  |  | 5\. Memperhitungkan aktivitas peramban dalam dugaan jam tidur dan menampilkan nudge pada peramban |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 1a. Menekan tombol "Putuskan" pada perangkat yang sudah tertaut |  |
|  |  | 2a. Berhenti menerima penanda waktu dari peramban dan kembali memakai aktivitas ponsel saja |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 4b. Menolak kode yang kedaluwarsa dan menawarkan pembuatan kode baru |
|  |  | 5c. Mendapati ekstensi tidak mengirim penanda waktu lebih dari satu minggu dan menandai perangkat sebagai tidak aktif tanpa menghapus penautan |

**Tabel 3.18** Use case UC-15 Mengatur Preferensi dan Privasi

| Nama Use Case | UC-15 Mengatur Preferensi dan Privasi |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna mengatur izin yang diberikan kepada sistem dan melihat rincian data yang disimpan |  |
| **Kondisi Awal** | Pengguna telah masuk |  |
| **Kondisi Akhir** | Preferensi tersimpan dan langsung berlaku |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Membuka halaman profil |  |
|  |  | 2\. Menampilkan sakelar izin notifikasi, Micro-Intervention Nudge, akses kalender, dan ekstensi peramban |
|  | 3\. Mengubah satu sakelar |  |
|  |  | 4\. Menyimpan perubahan dan menampilkan satu kalimat tentang konsekuensinya |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 3a. Mematikan nudge tetapi mempertahankan pengingat |  |
|  |  | 4a. Menyimpan kombinasi tersebut dan menjelaskan bahwa intervensi setelah target terlewat tidak akan dikirim |
|  | 3b. Menekan menu "Data saya" |  |
|  |  | 4b. Menampilkan daftar data yang disimpan beserta pernyataan bahwa mikrofon, lokasi, isi aktivitas aplikasi lain, dan data medis tidak diakses |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 2c. Mendeteksi izin notifikasi dicabut di tingkat sistem operasi dan menampilkan jalan pintas ke pengaturan perangkat |
|  | 3d. Mematikan seluruh notifikasi |  |
|  |  | 4d. Menjelaskan bahwa fungsi inti tidak lagi berjalan dan menawarkan UC-16 sebagai alternatif sementara |

UC-16 merupakan mitigasi risiko pengabaian notifikasi pada Tugas 1\. Pengguna mendapat jalan keluar yang sah untuk satu malam tanpa harus mematikan notifikasi secara permanen.

**Tabel 3.19** Use case UC-16 Melewati Intervensi Satu Malam

| Nama Use Case | UC-16 Melewati Intervensi Satu Malam |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna membatalkan pengingat dan nudge untuk satu malam |  |
| **Kondisi Awal** | Target aktif untuk malam berjalan |  |
| **Kondisi Akhir** | Pengingat dan nudge malam itu dibatalkan; target dasar tidak berubah |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Menekan tombol "Lewati malam ini" di beranda atau di notifikasi |  |
|  |  | 2\. Membatalkan jadwal pengingat dan nudge malam itu |
|  |  | 3\. Menandai malam itu sebagai dilewati dan mengeluarkannya dari penyebut capaian mingguan |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 1a. Melewati intervensi beberapa malam berturut-turut |  |
|  |  | 2a. Tetap mengizinkan, tetapi menunda penutupan siklus mingguan karena data tidak memadai untuk menilai capaian |
|  | 4b. Menekan tombol "Batalkan" sebelum waktu pengingat |  |
|  |  | 5b. Memulihkan jadwal pengingat dan nudge malam itu |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 2c. Mendapati pengingat sudah terkirim dan hanya membatalkan nudge yang tersisa |

**Tabel 3.20** Use case UC-17 Menghapus Akun dan Data

| Nama Use Case | UC-17 Menghapus Akun dan Data |  |
| :---- | ----- | ----- |
| **Aktor** | Pengguna |  |
| **Deskripsi** | Pengguna menghapus akun beserta seluruh riwayat tidurnya |  |
| **Kondisi Awal** | Pengguna telah masuk |  |
| **Kondisi Akhir** | Profil, riwayat tidur, dan penautan perangkat terhapus |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Menekan menu "Hapus akun" di halaman profil |  |
|  |  | 2\. Menampilkan rincian data yang akan dihapus dan meminta konfirmasi |
|  | 3\. Menekan tombol "Hapus" |  |
|  |  | 4\. Memutus penautan ekstensi peramban dan mencabut akses kalender |
|  |  | 5\. Menghapus profil beserta seluruh riwayat dan mengakhiri sesi |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 1a. Menekan menu "Unduh data saya" |  |
|  |  | 2a. Menyediakan unduhan riwayat dalam berkas terstruktur tanpa menghapus akun |
|  | 3b. Menekan tombol "Batal" |  |
|  |  | 4b. Kembali ke halaman profil tanpa perubahan |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 5c. Gagal menghapus di tengah proses, mempertahankan akun dalam keadaan utuh, dan menampilkan pesan gagal |

## **3.8 Skenario Use Case Administrasi** {#3.8-skenario-use-case-administrasi}

Dua use case berikut dijalankan Administrator Sistem pada konsol pengelolaan yang terpisah dari aplikasi pengguna. Keduanya diperlukan karena isi pesan intervensi dan parameter adaptasi pada Tugas 1 masih berstatus asumsi yang perlu divalidasi dengan data penggunaan nyata.

**Tabel 3.21** Use case UC-18 Mengelola Konten Intervensi

| Nama Use Case | UC-18 Mengelola Konten Intervensi |  |
| :---- | ----- | ----- |
| **Aktor** | Administrator |  |
| **Deskripsi** | Administrator menambah, menyunting, atau menonaktifkan pesan reflektif nudge dan daftar chip pemicu |  |
| **Kondisi Awal** | Administrator telah masuk ke konsol pengelolaan |  |
| **Kondisi Akhir** | Konten terbit dan tersedia bagi perangkat pengguna |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Membuka halaman pustaka pesan |  |
|  |  | 2\. Menampilkan daftar pesan reflektif beserta kategori pemicunya |
|  | 3\. Menekan tombol "Tambah pesan" lalu mengisi pesan dan kategori pemicu |  |
|  | 4\. Menekan tombol "Terbitkan" |  |
|  |  | 5\. Memvalidasi panjang pesan dan memeriksa kalimat yang mengandung penilaian negatif terhadap pengguna |
|  |  | 6\. Menyimpan dan mendistribusikan versi baru ke perangkat pengguna pada sinkronisasi berikutnya |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 1a. Membuka halaman daftar chip pemicu dan menambah atau menyunting chip |  |
|  |  | 2a. Meminta klasifikasi dapat dikendalikan atau sulit dikendalikan sebelum chip dapat diterbitkan |
|  | 3b. Menekan tombol "Nonaktifkan" pada satu pesan |  |
|  |  | 4b. Berhenti memilih pesan tersebut untuk dikirim dan tetap menyimpan riwayat pengirimannya |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 5c. Menolak penerbitan karena pesan gagal validasi dan menandai bagian kalimat yang bermasalah |
|  | 6c. Memperbaiki pesan dan kembali ke langkah 4 |  |
|  | 3d. Menekan tombol "Hapus" pada chip yang sudah dipakai dalam riwayat |  |
|  |  | 4d. Menolak penghapusan dan hanya mengizinkan penonaktifan agar data historis tetap dapat ditafsirkan |

**Tabel 3.22** Use case UC-19 Memantau Parameter Adaptasi

| Nama Use Case | UC-19 Memantau Parameter Adaptasi |  |
| :---- | ----- | ----- |
| **Aktor** | Administrator |  |
| **Deskripsi** | Administrator meninjau sebaran capaian agregat dan menyesuaikan parameter aturan adaptasi target bila diperlukan |  |
| **Kondisi Awal** | Administrator telah masuk dan tersedia data agregat minimal satu siklus |  |
| **Kondisi Akhir** | Parameter tetap atau diubah dengan jejak audit |  |
| **Skenario Normal** | **Aktor** | **Sistem** |
|  | 1\. Membuka halaman parameter adaptasi |  |
|  |  | 2\. Menampilkan sebaran pita capaian seluruh pengguna secara agregat |
|  |  | 3\. Menampilkan nilai parameter: batas pita, besar langkah maju, besar langkah mundur, dan ambang kegagalan berulang |
|  | 4\. Meninjau sebaran tanpa mengubah parameter |  |
|  |  | 5\. Mencatat peninjauan pada jejak audit |
| **Skenario Alternatif** | **Aktor** | **Sistem** |
|  | 4a. Memperkecil besar langkah maju dan menekan tombol "Simpan" |  |
|  |  | 5a. Menyimpan parameter baru dengan jejak audit dan menerapkannya pada siklus berikutnya |
|  | 4b. Membuka tab tingkat respons nudge |  |
|  |  | 5b. Menampilkan tingkat respons nudge sebagai indikator keterlibatan, sesuai indikator evaluasi pada Tugas 1 |
| **Skenario Eksepsional** | **Aktor** | **Sistem** |
|  |  | 5c. Menolak nilai parameter di luar rentang yang diizinkan dan menampilkan rentang yang sah |
|  |  | 2d. Menyembunyikan sebaran karena jumlah pengguna di bawah ambang privasi dan menolak perubahan parameter sampai data memadai |

# **4\. Model Desain Interaksi** {#4.-model-desain-interaksi}

## **4.1 Pemilihan Model: Agile User-Centered Design** {#4.1-pemilihan-model:-agile-user-centered-design}

TooRoo dikembangkan dengan Agile User-Centered Design (Agile UCD), yaitu integrasi prinsip perancangan berpusat pengguna dengan pengembangan perangkat lunak iteratif, sebagaimana ditetapkan pada Tugas 1\. Prinsip UCD menekankan pelibatan pengguna sejak tahap awal, pengukuran empiris terhadap penggunaan nyata, dan perancangan yang berlangsung berulang (Gould & Lewis, 1985; ISO 9241-210:2019). Agile melengkapinya dengan siklus pengembangan pendek, sehingga temuan evaluasi pengguna dapat segera diterjemahkan menjadi perubahan produk. Integrasi keduanya umumnya dijalankan dengan pola *one sprint ahead*, yaitu kegiatan perancangan dan evaluasi pengguna berjalan satu siklus lebih awal daripada implementasi (Sy, 2007; Da Silva et al., 2011).  
Model ini dipilih karena nilai inti TooRoo terletak pada kualitas interaksi, bukan pada kompleksitas teknis. Dua kelompok keputusan rancangan tidak dapat dipastikan sejak awal dan hanya dapat ditetapkan melalui pengujian berulang dengan pengguna nyata:

1. **Perumusan Micro-Intervention Nudge.** Efektivitasnya bergantung pada isi pesan, waktu kemunculan, dan jumlah pengulangan. Kesalahan kecil pada salah satunya dapat membuat nudge terasa mengganggu dan berujung pada pencabutan izin notifikasi.  
2. **Parameter adaptasi target.** Batas pita capaian, besar langkah maju, dan besar langkah mundur merupakan asumsi perancangan. Nilainya baru dapat dikoreksi setelah sebaran capaian pengguna nyata terlihat, dan kebutuhan inilah yang melatarbelakangi UC-19.

## **4.2 Tahapan Pengembangan** {#4.2-tahapan-pengembangan}

Pengembangan TooRoo dilakukan melalui empat tahap, yaitu analisis, desain, implementasi, dan evaluasi. Keempat tahap tersebut sejalan dengan aktivitas siklus desain interaksi, yaitu menemukan kebutuhan, merancang alternatif, membuat prototipe, dan mengevaluasi (Preece et al., 2019); aktivitas merancang alternatif dan membuat prototipe digabung dalam tahap desain.

**Tabel 4.1** Tahapan pengembangan TooRoo

| Tahap | Kegiatan utama | Keluaran |
| ----- | ----- | ----- |
| Analisis | Studi literatur bedtime procrastination dan teori perubahan perilaku, analisis empat aplikasi pembanding, perumusan masalah M1 sampai M6, identifikasi aktor, kebutuhan sistem, serta penyusunan use case dan skenario | Dokumen Tugas 1 serta Bab 2 dan Bab 3 dokumen ini |
| Desain | Perancangan alur tiga lapisan, aturan adaptasi target, social interaction, emotional interaction, dan gamifikasi, serta rancangan antarmuka di Figma | Prototipe interaktif Figma (subbab 4.3) serta rancangan pada Bab 5 dan Bab 6 |
| Implementasi | Pengembangan aplikasi dalam sprint pendek, dimulai dari fitur inti (assessment, goal setting, reminder, nudge, log harian), lalu fitur pendukung (dashboard, refleksi mingguan, adaptasi kontekstual), dan terakhir komponen opsional (ekstensi peramban) | Aplikasi fungsional |
| Evaluasi | Pengujian usabilitas dengan metode think-aloud, pengukuran jumlah ketukan aktual, uji kejelasan pesan nudge, dan uji coba lapangan | Daftar perbaikan rancangan dan parameter adaptasi yang terkoreksi oleh data |

Tahapan tersebut tidak berhenti setelah evaluasi. Temuan evaluasi kembali menjadi masukan bagi tahap analisis pada siklus berikutnya, sesuai prinsip perancangan berulang pada Agile UCD. Dokumen Tugas 2 berada pada akhir tahap analisis dan awal tahap desain.  
Persona dan skenario pada Tugas 1 disusun dari temuan penelitian terdahulu (Khou et al., 2024; Algifachri & Irta, 2025). Asumsi tersebut, termasuk skenario use case pada Bab 3, diuji pada tahap evaluasi melalui pengujian usabilitas dan uji coba lapangan.  
Uji coba lapangan memakai indikator yang telah ditetapkan Tugas 1: pergeseran rata-rata jam tidur dari baseline, persentase malam yang mencapai target, perubahan skor Bedtime Procrastination Scale sebelum dan sesudah pemakaian, tingkat pengisian log harian, tingkat respons terhadap nudge, proporsi pengguna yang masih aktif setelah empat minggu, serta jumlah ketukan aktual per interaksi.

## **4.3 Rancangan Antarmuka** {#4.3-rancangan-antarmuka}

Rancangan antarmuka TooRoo disusun di Figma dan diturunkan langsung dari use case pada Bab 3\. Rancangan ini merupakan keluaran tahap desain dan akan diuji pada tahap evaluasi. Navigasi utama aplikasi pengguna terdiri atas empat tab, yaitu Beranda, Log, Insight, dan Profil, sedangkan intervensi malam dan log pagi dapat ditanggapi langsung dari notifikasi tanpa membuka aplikasi. Konsol administrator dirancang terpisah sebagai antarmuka web.

**Tabel 4.2** Daftar halaman rancangan antarmuka

| Gambar | Halaman | Use case | Lokasi |
| ----- | ----- | ----- | ----- |
| 4.1 | Halaman masuk dan permintaan izin | UC-01 | Onboarding |
| 4.2 | Halaman Sleep & Behavior Assessment | UC-02 | Onboarding |
| 4.3 | Halaman Baseline Capture | UC-03 | Onboarding |
| 4.4 | Halaman penetapan target awal | UC-04 | Onboarding |
| 4.5 | Halaman Beranda | UC-05, UC-07, UC-16 | Beranda |
| 4.6 | Notifikasi Wind-Down Reminder dan Micro-Intervention Nudge | UC-05, UC-06 | Notifikasi |
| 4.7 | Kartu konfirmasi Nightly Self-Monitoring Log | UC-07 | Beranda / Notifikasi |
| 4.8 | Kartu pemilihan pemicu keterlambatan | UC-08 | Beranda |
| 4.9 | Usulan Schedule-Aware Adjustment | UC-09 | Notifikasi |
| 4.10 | Halaman Log | UC-07, UC-08 | Log |
| 4.11 | Halaman Insight: Adaptive Feedback Dashboard dan Progress Reflection | UC-10, UC-11 | Insight |
| 4.12 | Halaman Weekly Reflection Prompt | UC-12 | Insight |
| 4.13 | Halaman persetujuan adaptasi target | UC-13 | Insight |
| 4.14 | Halaman Profil, preferensi, dan privasi | UC-15, UC-17 | Profil |
| 4.15 | Halaman perangkat tertaut | UC-14 | Profil |

Setiap halaman di bawah disertai deskripsi fungsi, use case yang dilayani, elemen utama, dan jumlah ketukan yang ditargetkan. Jumlah ketukan menjadi acuan saat menguji kepatuhan rancangan terhadap KNF-01.

| ![][image3] Gambar 4.1 Halaman masuk dan permintaan izin | Halaman masuk dan permintaan izin Halaman pertama yang dilihat pengguna. Pengguna masuk dengan akun yang sudah dimiliki, lalu melihat ringkasan data yang dikumpulkan TooRoo sebelum memberi izin notifikasi. Use case terkait: UC-01 Lokasi: Onboarding Elemen utama: logo dan nama aplikasi, satu kalimat posisi aplikasi, tombol masuk, ringkasan data yang dikumpulkan dan yang tidak diakses, tombol "Izinkan notifikasi" dan "Lewati" Interaksi: satu ketukan untuk masuk dan satu ketukan untuk izin |
| :---: | :---- |

| ![][image4] Gambar 4.2 Halaman Sleep & Behavior Assessment | Halaman Sleep & Behavior Assessment Kuesioner adaptasi Bedtime Procrastination Scale yang ditampilkan satu pernyataan per layar, sehingga pengguna tidak dihadapkan pada formulir panjang. Use case terkait: UC-02 Lokasi: Onboarding Elemen utama: indikator kemajuan pertanyaan, satu pernyataan, lima pilihan tingkat kesesuaian, tombol kembali, tautan "Lewati asesmen" Interaksi: satu ketukan per pernyataan; layar maju otomatis setelah jawaban dipilih |
| :---: | :---- |

| ![][image5] Gambar 4.3 Halaman Baseline Capture | Halaman Baseline Capture Pengguna memasukkan jam tidur rata-rata seminggu terakhir dan jam bangun pada hari kuliah. Kedua nilai ini menjadi dasar target pertama dan target akhir. Use case terkait: UC-03 Lokasi: Onboarding Elemen utama: pemilih jam tidur (nilai awal tengah malam), pemilih jam bangun, tautan "Jam bangun saya berubah-ubah", tombol "Lanjut", pesan validasi bila selisih jam tidak wajar Interaksi: geser pemilih jam lalu satu ketukan "Lanjut" untuk setiap nilai |
| :---: | :---- |

| ![][image6] Gambar 4.4 Halaman penetapan target awal | Halaman penetapan target awal Sistem menampilkan target minggu pertama yang dihitung bertahap dari baseline, berdampingan dengan target akhir sebagai tujuan jangka panjang. Use case terkait: UC-04 Lokasi: Onboarding Elemen utama: angka target minggu ini, target akhir, satu kalimat alasan, tombol "Pakai target ini", tombol "Terlalu cepat" dan "Bisa lebih cepat" Interaksi: satu ketukan |
| :---: | :---- |

| ![][image7] Gambar 4.5 Halaman Beranda | Halaman Beranda Halaman utama setelah onboarding. Isinya berubah menurut waktu: kartu hitung mundur pada malam hari dan kartu konfirmasi log pada pagi hari. Use case terkait: UC-05, UC-07, UC-16 Lokasi: Beranda Elemen utama: target malam ini dan target akhir, kartu hitung mundur dengan tombol "Siap tidur" dan "Nanti dulu", tombol "Lewati malam ini", kartu konfirmasi log pagi, navigasi empat tab (Beranda, Log, Insight, Profil) Interaksi: satu ketukan pada kartu yang sedang aktif |
| :---: | :---- |

| ![][image8] Gambar 4.6 Notifikasi Wind-Down Reminder dan Micro-Intervention Nudge | Notifikasi Wind-Down Reminder dan Micro-Intervention Nudge Dua notifikasi malam hari yang dapat ditanggapi tanpa membuka aplikasi. Wind-Down Reminder berisi hitung mundur, sedangkan nudge berisi pertanyaan reflektif yang berbeda isinya. Use case terkait: UC-05, UC-06 Lokasi: Notifikasi Elemen utama: notifikasi pengingat dengan hitung mundur, notifikasi nudge dengan pesan reflektif, tombol "Siap tidur" dan "Nanti dulu", pilihan durasi penundaan Interaksi: satu ketukan, dua ketukan bila memilih menunda |
| :---: | :---- |

| ![][image9] Gambar 4.7 Kartu konfirmasi Nightly Self-Monitoring Log | Kartu konfirmasi Nightly Self-Monitoring Log Pengguna mengonfirmasi dugaan jam tidur malam sebelumnya. Sistem menampilkan dugaan sebagai pertanyaan, bukan formulir kosong. Use case terkait: UC-07 Lokasi: Beranda / Notifikasi Elemen utama: pertanyaan dugaan jam tidur, tombol "Ya" dan "Ubah", pemilih jam saat memilih "Ubah", opsi "Lewati malam ini" Interaksi: satu ketukan; tiga ketukan bila dugaan perlu diubah |
| :---: | :---- |

| ![][image10] Gambar 4.8 Kartu pemilihan pemicu keterlambatan | Kartu pemilihan pemicu keterlambatan Muncul setelah log pagi hanya bila jam tidur melewati target. Pengguna memilih penyebab keterlambatan dengan satu ketukan. Use case terkait: UC-08 Lokasi: Beranda Elemen utama: pertanyaan penyebab, chip ikon pemicu, chip "Lainnya" dengan kolom teks opsional, tombol "Lewati" Interaksi: satu ketukan |
| :---: | :---- |

| ![][image11] Gambar 4.9 Usulan Schedule-Aware Adjustment | Usulan Schedule-Aware Adjustment Usulan pengetatan target untuk satu malam ketika jadwal esok hari lebih pagi dari biasanya. Target dasar tidak berubah. Use case terkait: UC-09 Lokasi: Notifikasi Elemen utama: waktu acara paling awal esok hari, target malam ini yang diusulkan, satu kalimat alasan, tombol "Setuju untuk malam ini" dan "Tidak" Interaksi: satu ketukan |
| :---: | :---- |

| ![][image12] Gambar 4.10 Halaman Log | Halaman Log Riwayat malam pada siklus berjalan. Pengguna dapat membuka satu malam untuk melihat atau memperbaiki jam tidur dan pemicu yang tercatat. Use case terkait: UC-07, UC-08 Lokasi: Log Elemen utama: daftar tujuh malam dengan jam tidur, status terhadap target, dan pemicu; penanda malam yang dilewati atau belum terkonfirmasi Interaksi: satu ketukan untuk membuka detail malam |
| :---: | :---- |

| ![][image13] Gambar 4.11 Halaman Insight: Adaptive Feedback Dashboard dan Progress Reflection | Halaman Insight: Adaptive Feedback Dashboard dan Progress Reflection Ringkasan mingguan berisi capaian dan pita capaian, tren selisih tidur, dan rekapitulasi pemicu. Kartu Progress Reflection muncul bila sudah tersedia data pembanding antarminggu. Use case terkait: UC-10, UC-11 Lokasi: Insight Elemen utama: jumlah malam tercapai dan pita capaian, grafik tren selisih tidur, rekapitulasi pemicu yang dipisah antara dapat dan sulit dikendalikan, kartu Progress Reflection dengan tombol "Bagikan", tombol "Lanjut ke refleksi" Interaksi: satu ketukan untuk lanjut ke refleksi |
| :---: | :---- |

| ![][image14] Gambar 4.12 Halaman Weekly Reflection Prompt | Halaman Weekly Reflection Prompt Pengguna mengonfirmasi satu temuan pemicu minggu ini lalu memilih satu niat perbaikan untuk minggu berikutnya. Use case terkait: UC-12 Lokasi: Insight Elemen utama: kartu temuan dengan tombol "Benar" dan "Kurang tepat", pertanyaan niat dengan pilihan tindakan konkret dan pilihan "Belum tahu" Interaksi: dua ketukan |
| :---: | :---- |

| ![][image15] Gambar 4.13 Halaman persetujuan adaptasi target | Halaman persetujuan adaptasi target Sistem menampilkan target minggu depan beserta alasan perubahannya. Bila kegagalan berulang dua minggu, halaman ini berganti menjadi pertanyaan diagnostik. Use case terkait: UC-13 Lokasi: Insight Elemen utama: target lama dan target usulan, satu kalimat alasan, tombol "Setuju" dan "Tetap pakai target lama", varian pertanyaan diagnostik Interaksi: satu ketukan |
| :---: | :---- |

| ![][image16] Gambar 4.14 Halaman Profil, preferensi, dan privasi | Halaman Profil, preferensi, dan privasi Tempat pengguna mengatur izin, melihat data yang disimpan, mengunduh data, dan menghapus akun. Use case terkait: UC-15, UC-17 Lokasi: Profil Elemen utama: sakelar notifikasi, nudge, kalender, dan ekstensi peramban; menu "Data saya", "Unduh data saya", dan "Hapus akun" beserta dialog konfirmasi Interaksi: satu ketukan per sakelar |
| :---: | :---- |

| ![][image17] Gambar 4.15 Halaman perangkat tertaut | Halaman perangkat tertaut Pengguna menautkan ekstensi peramban opsional dengan kode penautan, atau memutus perangkat yang sudah tertaut. Use case terkait: UC-14 Lokasi: Profil Elemen utama: kode penautan beserta masa berlaku, penjelasan data yang dikirim ekstensi, daftar perangkat tertaut dengan status aktif, tombol "Putuskan" Interaksi: satu ketukan untuk membuat kode atau memutus perangkat |
| :---: | :---- |

# 

# **5\. Social Interaction dan Emotional Interaction** {#5.-social-interaction-dan-emotional-interaction}

## **5.1 Social Interaction** {#5.1-social-interaction}

Interaksi sosial pada TooRoo berlangsung antara pengguna dan sistem, bukan antarpengguna. Tugas 1 menetapkan bahwa tidak ada fitur berbagi data antarpengguna maupun papan peringkat, dan batasan itu dipertahankan di sini. Dalam desain interaksi, dukungan terhadap interaksi sosial dapat berupa mekanisme percakapan maupun mekanisme yang membuat kehadiran dan aktivitas pihak lain terlihat (Preece et al., 2019). Pada jam menjelang tidur, percakapan antarpengguna justru menambah waktu layar, sehingga TooRoo memusatkan interaksi sosialnya pada hubungan pengguna dengan sistem.

**Tabel 5.1** Bentuk social interaction yang diterapkan

| Kode | Bentuk | Penerapan pada TooRoo | Dasar |
| ----- | ----- | ----- | ----- |
| SI-1 | Sistem sebagai mitra percakapan | Micro-Intervention Nudge berbentuk pertanyaan reflektif dengan pilihan jawaban, bukan perintah | Computers are social actors (Nass et al., 1994\) |
| SI-2 | Akuntabilitas terhadap sistem | Penundaan dicatat sebagai pilihan eksplisit dan muncul kembali pada log pagi serta rekapitulasi mingguan | Pemantauan diri (Bandura, 1991\) |
| SI-3 | Pengakuan atas keadaan pengguna | Context-Aware Adaptation membedakan keterlambatan akibat tugas dari keterlambatan akibat kebiasaan | Dukungan otonomi (Ryan & Deci, 2000\) |
| SI-4 | Berbagi atas kehendak sendiri | Ringkasan Progress Reflection dapat dibagikan pengguna ke kanal di luar aplikasi (UC-11) | Kendali pengguna atas data pribadinya |

**SI-1.** Penelitian dengan paradigma *computers are social actors* menunjukkan bahwa orang cenderung menerapkan aturan sosial ketika berinteraksi dengan komputer (Nass et al., 1994). TooRoo memanfaatkan kecenderungan tersebut dengan merancang nudge sebagai pertanyaan yang meminta pengguna mengambil posisi, siap tidur atau menunda, bukan sebagai pengulangan pengingat. Pesan dipilih dari pustaka dan tidak diulang dua malam berturut-turut, sehingga interaksi terasa berkembang. Respons terhadap nudge juga menjadi salah satu indikator keterlibatan dalam evaluasi Tugas 1\.  
**SI-2.** Pencatatan penundaan sebagai pilihan sadar menciptakan akuntabilitas tanpa melibatkan orang lain. Pengguna mengetahui bahwa keputusannya akan muncul kembali pada log pagi dan rekapitulasi mingguan, tetapi tidak ada pihak lain yang melihatnya. Rasa malu yang melekat pada akuntabilitas berbasis kelompok pun tidak muncul.  
**SI-3.** Pembedaan pemicu yang dapat dan sulit dikendalikan membuat sistem tidak menyalahkan pengguna atas keadaan di luar kendalinya. Sikap ini menjaga rasa otonomi pengguna, yang menurut teori determinasi diri berperan dalam mempertahankan motivasi (Ryan & Deci, 2000).  
**SI-4.** Berbagi hanya terjadi atas inisiatif pengguna, ke kanal di luar aplikasi, dan atas isi yang sudah ia lihat sendiri. Tidak ada data yang mengalir ke pengguna lain melalui sistem, sehingga KNF-03 tetap terpenuhi.

## **5.2 Mekanisme Sosial yang Tidak Diterapkan** {#5.2-mekanisme-sosial-yang-tidak-diterapkan}

Beberapa mekanisme sosial yang lazim pada aplikasi kesehatan sengaja tidak diterapkan. Alasan masing-masing dirangkum pada Tabel 5.2.

**Tabel 5.2** Mekanisme sosial yang tidak diterapkan

| Mekanisme | Alasan |
| ----- | ----- |
| Papan peringkat jam tidur | Merugikan pengguna berkinerja rendah, yaitu kelompok yang paling membutuhkan aplikasi ini, dan mengalihkan motivasi menjadi terkendali dari luar |
| Berbagi jam tidur atau capaian ke pengguna lain | Melanggar ketetapan privasi Tugas 1 dan membuka ruang penilaian atas kehidupan pribadi |
| Mitra akuntabilitas berpasangan | Menambah tekanan sosial pada perilaku yang sudah disertai penilaian diri negatif, serta menciptakan insentif melaporkan log yang tidak akurat di hadapan orang lain |
| Pesan antarpengguna | Menambah waktu layar pada jam yang justru hendak dikurangi |

Penolakan ini berkaitan langsung dengan keterbatasan utama sistem. Tugas 1 menyatakan bahwa akurasi mekanisme adaptasi bergantung pada kejujuran log pengguna. Setiap mekanisme yang membuat capaian terlihat oleh orang lain memberi alasan untuk melaporkan jam tidur yang lebih baik daripada kenyataan, dan pada akhirnya merusak fondasi sistem.

## **5.3 Emotional Interaction** {#5.3-emotional-interaction}

Sasaran emosional TooRoo adalah rasa terkendali, bukan rasa bersalah. Tugas 1 menyatakan bahwa target yang mustahil dicapai menumpuk kegagalan dan berujung pada penghentian pemakaian aplikasi; umpan balik yang menghakimi menghasilkan akibat yang sama. Rancangan emosional karena itu merupakan prasyarat retensi, bukan pelengkap estetika. Rancangan disusun mengikuti tiga tingkat pemrosesan afektif menurut Norman (2004), yaitu visceral, behavioral, dan reflective.

**Tabel 5.3** Rancangan emotional interaction berdasarkan tiga tingkat Norman

| Tingkat | Rancangan | Sasaran emosi |
| ----- | ----- | ----- |
| Visceral | Palet gelap hangat dengan kandungan cahaya biru rendah, tipografi besar berkontras lunak, animasi lambat, tanpa warna merah peringatan | Tenang dan tidak menggugah kewaspadaan |
| Visceral | Kartu hitung mundur pada layar utama meredup bertahap mendekati target, sebagai isyarat keadaan sistem tanpa teks | Kesiapan tidur yang terasa, bukan diperintahkan |
| Behavioral | Interaksi satu ketukan, log pagi berbasis konfirmasi, chip pemicu sekali tekan, dan pilihan "belum tahu" yang selalu tersedia | Bebas dari rasa terbebani |
| Behavioral | Menunda diposisikan sebagai pilihan sah yang tercatat, bukan sebagai kegagalan | Rasa memiliki kendali |
| Behavioral | Target dimundurkan otomatis setelah minggu yang gagal, tanpa penanda kegagalan berwarna merah | Aman dari penumpukan kegagalan |
| Reflective | Weekly Reflection Prompt berbentuk konfirmasi temuan dan pemilihan niat, bukan penilaian | Pemahaman diri |
| Reflective | Progress Reflection menampilkan pergeseran rata-rata jam tidur dan dampak niat yang dipilih pengguna sendiri | Keyakinan atas kemampuan diri |

Pada sistem dengan dua ketukan per hari, sebagian besar muatan emosional dipikul oleh kalimat. Tiga aturan bahasa berlaku di seluruh titik intervensi:

1. **Nudge bertanya, tidak menyuruh.** Pesan reflektif mengajak pengguna memeriksa keadaannya sendiri dan menawarkan dua tindakan, alih-alih menyatakan bahwa pengguna terlambat. Validasi pada UC-18 menolak kalimat yang mengandung penilaian negatif terhadap pengguna.  
2. **Sistem tidak mengklaim tahu lebih banyak dari pengguna.** Jam tidur ditampilkan sebagai dugaan yang dikonfirmasi, bukan hasil pengukuran. Rumusan ini sekaligus mempertahankan self-monitoring sebagai mekanisme inti menurut Tugas 1\.  
3. **Perubahan target selalu disertai alasan.** Satu kalimat penjelasan menyertai setiap usulan, karena angka yang berubah tanpa alasan terasa sebagai keputusan sepihak sistem dan mengurangi rasa kendali.

## **5.4 Pencegahan Emosi Negatif** {#5.4-pencegahan-emosi-negatif}

Selain membangun emosi yang diinginkan, rancangan juga perlu menutup sumber emosi negatif yang dapat membuat pengguna berhenti memakai aplikasi. Tabel 5.4 memetakan risiko tersebut beserta penanganannya.

**Tabel 5.4** Risiko emosi negatif dan penanganannya

| Risiko | Penanganan |
| ----- | ----- |
| Rasa bersalah setelah malam yang gagal | Nudge berisi pertanyaan reflektif tanpa kata penilaian, dengan validasi konten pada UC-18 |
| Kecemasan terhadap angka tidur | Sistem tidak menampilkan skor kualitas tidur maupun tahapan tidur, karena pemantauan berlebihan atas data tidur dapat memperburuk keluhan tidur itu sendiri (Baron et al., 2017); hal ini sejalan dengan keputusan Tugas 1 untuk tidak mengukur tidur secara fisiologis |
| Frustrasi akibat dugaan sistem yang salah | Dugaan jam tidur selalu dapat dikoreksi dengan satu ketukan tambahan, dan nilai awal pemilih jam tidak pernah kosong |
| Kelelahan karena intervensi | Nudge dibatasi dua kali per malam, dan UC-16 menyediakan jalan keluar sah untuk satu malam |
| Rasa kehilangan kendali atas target | Setiap perubahan target memerlukan persetujuan satu ketukan dan disertai alasan dalam satu kalimat |
| Kegagalan beruntun yang mematahkan motivasi | Target dimundurkan 15 menit setelah pita capaian terendah; bila kegagalan berulang dua minggu, sistem berhenti mengubah angka dan beralih ke pertanyaan diagnostik |

Dua penanganan terakhir merupakan inti rancangan emosional TooRoo. Keduanya memindahkan beban kegagalan dari pengguna ke sistem: ketika target tidak tercapai, yang dianggap perlu diperbaiki adalah angka targetnya, bukan pengguna yang menjalaninya.

# 

# **6\. Gamifikasi** {#6.-gamifikasi}

## **6.1 Posisi Gamifikasi pada TooRoo** {#6.1-posisi-gamifikasi-pada-tooroo}

TooRoo menerapkan gamifikasi secara selektif. Unsur yang dipakai hanya yang berbentuk tujuan, umpan balik, dan kemajuan, sedangkan poin, lencana, dan perayaan streak tidak digunakan, sesuai keputusan Tugas 1\. Gamifikasi di sini dipahami sebagai penggunaan unsur rancangan permainan dalam konteks bukan permainan (Deterding et al., 2011). Setiap unsur dipetakan ke kerangka dinamika, mekanika, dan komponen (Werbach & Hunter, 2012\) dan harus dapat dijelaskan oleh satu teori psikologi.

## **6.2 Unsur Gamifikasi yang Diterapkan** {#6.2-unsur-gamifikasi-yang-diterapkan}

Tujuh unsur gamifikasi diterapkan pada TooRoo. Seluruhnya melekat pada fitur yang sudah ada, sehingga tidak menambah layar maupun ketukan baru.

**Tabel 6.1** Unsur gamifikasi yang diterapkan

| Kode | Unsur | Lapisan | Teori yang mendasari |
| ----- | ----- | ----- | ----- |
| G-1 | Target tidur mingguan yang spesifik dan dapat dicapai | Mekanika: tantangan | Teori penetapan tujuan |
| G-2 | Pita capaian 0–2, 3–4, dan 5–7 malam sebagai tingkat sementara | Komponen: level | Teori penetapan tujuan; tujuan proksimal |
| G-3 | Target berjalan ditampilkan berdampingan dengan target akhir sebagai tujuan jangka panjang | Komponen: indikator kemajuan | Teori kendali diri sebagai lingkar umpan balik |
| G-4 | Adaptive Feedback Dashboard sebagai umpan balik berkala | Mekanika: umpan balik | Pemantauan diri dalam teori kognitif sosial |
| G-5 | Progress Reflection sebagai bukti dampak keputusan sendiri | Dinamika: narasi kemajuan | Efikasi diri |
| G-6 | Pertanyaan niat pada refleksi mingguan | Mekanika: komitmen | Niat implementasi |
| G-7 | Persetujuan sekali tekan atas setiap perubahan target | Dinamika: kendali | Teori determinasi diri: otonomi |

## **6.3 Landasan Psikologis** {#6.3-landasan-psikologis}

**Teori penetapan tujuan (G-1, G-2).** Tujuan yang spesifik dan cukup sulit menghasilkan kinerja lebih tinggi daripada tujuan yang samar atau terlalu mudah, dengan syarat tujuan tersebut diterima oleh pelakunya dan disertai umpan balik atas kemajuan (Locke & Latham, 2002). Dua keputusan rancangan berangkat dari teori ini. Target pertama diturunkan dari baseline pengguna, bukan dari durasi tidur ideal, karena tujuan yang terlalu jauh dari keadaan sekarang cenderung tidak diterima. Pita capaian berperan sebagai tujuan proksimal mingguan yang menjembatani jarak menuju target akhir.  
**Teori kendali diri sebagai lingkar umpan balik (G-3, G-4).** Pengaturan diri dapat dijelaskan sebagai lingkar umpan balik yang membandingkan keadaan sekarang dengan nilai acuan, lalu mengurangi selisih keduanya (Carver & Scheier, 1982). Pada TooRoo, selisih antara jam tidur aktual dan target adalah besaran yang dikurangi, dasbor mingguan menjadi titik pengukurannya, dan aturan adaptasi berperan sebagai penyesuai nilai acuan.  
**Pemantauan diri dalam teori kognitif sosial (G-4).** Pengaturan diri berlangsung melalui tiga subproses, yaitu pemantauan diri, penilaian diri, dan reaksi diri (Bandura, 1991). Tugas 1 menempatkan pemantauan diri sebagai mekanisme inti, dan itulah alasan sistem meminta konfirmasi pengguna atas jam tidurnya alih-alih mengukurnya secara otomatis tanpa keterlibatan pengguna.  
**Efikasi diri (G-5).** Keyakinan atas kemampuan diri terbentuk terutama dari pengalaman keberhasilan (Bandura, 1991). Progress Reflection dirancang sebagai sumber pengalaman tersebut dengan menampilkan pergeseran rata-rata jam tidur dan hubungan antara niat yang dipilih pengguna dengan perubahan pemicu keterlambatannya. Penguatan semacam ini bertumpu pada bukti kemampuan diri, bukan penghargaan eksternal, sehingga dipilih Tugas 1 sebagai pengganti streak dan lencana.  
**Niat implementasi (G-6).** Niat yang dinyatakan dalam bentuk jika-maka, yang menautkan isyarat situasi tertentu dengan tindakan tertentu, meningkatkan peluang terlaksananya tujuan dibandingkan niat umum (Gollwitzer, 1999). Pertanyaan niat pada refleksi mingguan karena itu menawarkan tindakan konkret yang terikat pada pemicu yang baru saja dikonfirmasi pengguna, bukan tekad umum untuk tidur lebih awal.  
**Otonomi (G-7).** Motivasi bertahan lebih lama ketika tiga kebutuhan psikologis dasar terpenuhi, yaitu otonomi, kompetensi, dan keterhubungan (Ryan & Deci, 2000). Otonomi pada TooRoo dijaga oleh persetujuan atas setiap perubahan target dan oleh tersedianya pilihan menunda, sedangkan kompetensi dijaga oleh pita capaian yang dapat dicapai serta Progress Reflection. Keterhubungan sengaja tidak dilayani melalui fitur sosial, dengan alasan yang telah diuraikan pada subbab 5.2.

## **6.4 Unsur Gamifikasi yang Tidak Diterapkan** {#6.4-unsur-gamifikasi-yang-tidak-diterapkan}

Unsur gamifikasi berbasis penghargaan tidak diterapkan karena bertentangan dengan mekanisme inti atau dengan tujuan aplikasi. Tabel 6.2 merangkum alasannya.

**Tabel 6.2** Unsur gamifikasi yang tidak diterapkan

| Unsur | Alasan |
| ----- | ----- |
| Streak dan perayaan capaian beruntun | Streak memberi penghargaan atas kesempurnaan beruntun. Pada pengguna dengan kebiasaan tidur sangat larut, streak terputus berulang kali pada minggu-minggu awal dan menjadi sinyal kegagalan, padahal rata-rata jam tidurnya mungkin sedang membaik. Ketika streak sudah panjang, pengguna juga memiliki insentif untuk tidak jujur mengisi log demi mempertahankannya |
| Lencana dan poin | Penghargaan nyata yang bergantung pada hasil cenderung menurunkan motivasi intrinsik pada tugas yang semula bermakna (Deci et al., 1999\) |
| Papan peringkat | Melanggar ketetapan privasi Tugas 1 dan merugikan pengguna berkinerja rendah |
| Hadiah acak dengan jadwal penguatan variabel | Memperpanjang waktu penggunaan aplikasi, sehingga bertentangan langsung dengan tujuan mengurangi waktu layar menjelang tidur |
| Skor kualitas tidur bernilai angka | Berisiko memicu kecemasan terhadap data tidur (Baron et al., 2017\) dan tidak dapat diukur tanpa perangkat wearable |

Keputusan ini sejalan dengan bukti empiris yang tersedia. Tinjauan atas penelitian gamifikasi menunjukkan bahwa dampaknya bergantung pada konteks dan rancangan, bukan pada keberadaan unsur permainan itu sendiri (Hamari et al., 2014). Pengujian atas unsur tunggal juga menemukan bahwa lencana, poin, dan papan peringkat tidak selalu meningkatkan motivasi intrinsik meskipun dapat meningkatkan kinerja pada tugas tertentu (Mekler et al., 2017). Unsur gamifikasi pada TooRoo karena itu diposisikan sebagai pendukung mekanisme regulasi diri, bukan sumber motivasi utama.

# 

# **7\. Referensi** {#7.-referensi}

Algifachri, M., & Irta, A. Z. (2025). Hubungan antara problematic smartphone use dengan bedtime procrastination pada mahasiswa di Kota Padang. *Indonesian Journal of Digital Business*, 5(4), 1728-1740.  
Bandura, A. (1991). Social cognitive theory of self-regulation. *Organizational Behavior and Human Decision Processes*, 50(2), 248-287.  
Baron, K. G., Abbott, S., Jao, N., Manalo, N., & Mullen, R. (2017). Orthosomnia: Are some patients taking the quantified self too far? *Journal of Clinical Sleep Medicine*, 13(2), 351-354.  
Carver, C. S., & Scheier, M. F. (1982). Control theory: A useful conceptual framework for personality-social, clinical, and health psychology. *Psychological Bulletin*, 92(1), 111-135.  
Da Silva, T. S., Martin, A., Maurer, F., & Silveira, M. (2011). User-centered design and Agile methods: A systematic review. Dalam *Proceedings of the 2011 Agile Conference* (hlm. 77-86). IEEE.  
Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627-668.  
Deterding, S., Dixon, D., Khaled, R., & Nacke, L. (2011). From game design elements to gamefulness: Defining gamification. Dalam *Proceedings of the 15th International Academic MindTrek Conference* (hlm. 9-15). ACM.  
Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist*, 54(7), 493-503.  
Gould, J. D., & Lewis, C. (1985). Designing for usability: Key principles and what designers think. *Communications of the ACM*, 28(3), 300-311.  
Hamari, J., Koivisto, J., & Sarsa, H. (2014). Does gamification work? A literature review of empirical studies on gamification. Dalam *Proceedings of the 47th Hawaii International Conference on System Sciences* (hlm. 3025-3034). IEEE.  
International Organization for Standardization. (2019). *ISO 9241-210:2019 Ergonomics of human-system interaction \- Part 210: Human-centred design for interactive systems*.  
Khou, M. A., Sahrani, R., & Marella, B. (2024). Gambaran revenge bedtime procrastination pada mahasiswa. *Provitae: Jurnal Psikologi Pendidikan*, 17(1), 39-51.  
Kroese, F. M., De Ridder, D. T. D., Evers, C., & Adriaanse, M. A. (2014). Bedtime procrastination: Introducing a new area of procrastination. *Frontiers in Psychology*, 5, 611\.  
Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. *American Psychologist*, 57(9), 705-717.  
Mekler, E. D., Brühlmann, F., Tuch, A. N., & Opwis, K. (2017). Towards understanding the effects of individual gamification elements on intrinsic motivation and performance. *Computers in Human Behavior*, 71, 525-534.  
Nass, C., Steuer, J., & Tauber, E. R. (1994). Computers are social actors. Dalam *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (hlm. 72-78). ACM.  
Norman, D. A. (2004). *Emotional design: Why we love (or hate) everyday things*. Basic Books.  
Preece, J., Sharp, H., & Rogers, Y. (2019). *Interaction design: Beyond human-computer interaction* (5th ed.). Wiley.  
Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist*, 55(1), 68-78.  
Steel, P. (2007). The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. *Psychological Bulletin*, 133(1), 65-94.  
Sy, D. (2007). Adapting usability investigations for agile user-centered design. *Journal of Usability Studies*, 2(3), 112-132.  
Werbach, K., & Hunter, D. (2012). *For the win: How game thinking can revolutionize your business*. Wharton Digital Press.

# **Lampiran** {#lampiran}

Figma	: [https\://www\.figma.com/design/UCoSU0xs0og8kRJqLfTePC/FIGMA-AFFAN?node-id=0-1\&t=7VW3xIsIwF6NMkIr-1](https://www.figma.com/design/UCoSU0xs0og8kRJqLfTePC/FIGMA-AFFAN?node-id=0-1&t=7VW3xIsIwF6NMkIr-1)   
[Draw.io](http://Draw.io) use case:  
[https\://drive.google.com/file/d/1yMAYhVOH-\_fui21zolnOu768UUc4LyVz/view?usp=sharing](https://drive.google.com/file/d/1yMAYhVOH-_fui21zolnOu768UUc4LyVz/view?usp=sharing) 

[image1]: <IMG "Logo Universitas Airlangga"

[image2]: <IMG

[image3]: <IMG

[image4]: <IMG

[image5]: <IMG

[image6]: <IMG

[image7]: <IMG

[image8]: <IMG

[image9]: <IMG

[image10]: <IMG

[image11]: <IMG

[image12]: <IMG

[image13]: <IMG

[image14]: <IMG

[image15]: <IMG

[image16]: <IMG

[image17]: <IMG
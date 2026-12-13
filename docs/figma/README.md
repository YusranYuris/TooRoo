# Screenshot Figma

Folder ini berisi export prototipe Figma TooRoo (15 frame). Nama file sudah distandarkan supaya bisa dirujuk dari dokumen lain.

| File | Gambar di laporan | Layar | Dibangun di MVP? |
|---|---|---|---|
| `4.01-masuk-izin.png` | Gambar 4.1 | Halaman masuk dan izin | Ya, **tanpa login** |
| `4.02-asesmen.png` | Gambar 4.2 | Sleep & Behavior Assessment | Ya |
| `4.03-baseline.png` | Gambar 4.3 | Baseline Capture | Ya |
| `4.04-target-awal.png` | Gambar 4.4 | Penetapan target awal | Ya |
| `4.05-beranda-malam.png` | Gambar 4.5 | Beranda (malam) | Ya |
| `4.06-notifikasi-malam.png` | Gambar 4.6 | Notifikasi + sheet Jeda Sadar | Ya |
| `4.07-beranda-pagi-log.png` | Gambar 4.7 | Beranda (pagi) + konfirmasi log | Ya |
| `4.08-pemicu.png` | Gambar 4.8 | Sheet pemicu | Ya |
| `4.09-schedule-aware.png` | Gambar 4.9 | Usulan penyesuaian jadwal | **Tidak** (referensi) |
| `4.10-log.png` | Gambar 4.10 | Log | Ya |
| `4.11-insight.png` | Gambar 4.11 | Insight + Kemajuan Bertahap | Ya |
| `4.12-refleksi.png` | Gambar 4.12 | Weekly Reflection Prompt | Ya |
| `4.13-adaptasi.png` | Gambar 4.13 | Sheet persetujuan adaptasi target | Ya |
| `4.14-profil.png` | Gambar 4.14 | Profil | Ya (sebagian) |
| `4.15-perangkat.png` | Gambar 4.15 | Perangkat tertaut | **Tidak** (referensi) |

## Cara AI memakai folder ini

- Screenshot adalah acuan **visual**: layout, warna, komponen, ikon, hierarki, dan sebagian besar teks.
- Perilaku mengikuti `docs/02` dan `docs/03`. Teks final ada di `docs/05`, yang sudah menyalin teks Figma sebisa mungkin.
- Data contoh di screenshot (nama "Dimas", tanggal November, jam tertentu) **hanya contoh**. Jangan di-hardcode; semua angka berasal dari state.

## Perbedaan Figma vs spesifikasi (ikuti spesifikasi)

| Layar | Di Figma | Di MVP | Alasan |
|---|---|---|---|
| Semua tab | Judul top bar selalu "Beranda" | Judul sesuai tab | Salah ketik di Figma |
| Semua tab | Ikon lonceng | Tidak dibangun | Tidak ada pusat notifikasi |
| 4.01 | "Sudah punya akun? Masuk" | Dihapus | Tidak ada akun (ADR-002) |
| 4.01 | "Tersimpan aman di perangkat secara terenkripsi" | "Tersimpan hanya di HP ini, tanpa akun dan tanpa server" | AsyncStorage tidak terenkripsi, jadi klaim itu tidak boleh dipakai |
| 4.03 | Tautan "Atur nanti" | Tidak dibangun | Baseline wajib untuk menghitung target |
| 4.04 | Chip "Fase 1/4" | Opsional | Tidak punya makna di alur |
| 4.05 | Tombol "Nanti dulu (+10 menit)" | "Nanti dulu" → sheet 15/30 menit | Konsisten dengan 4.6 dan aturan 02 |
| 4.06 | Pilih durasi lalu "Pasang jeda 15 menit" | Ketuk 15/30 langsung memasang jeda | Laporan: menunda maksimal 2 ketukan |
| 4.07 | "Selamat pagi, Dimas" | "Selamat pagi" | Tidak ada nama/akun |
| 4.07 | Chip "Kampus 08.00 WIB" | Dihapus | Kalender (UC-09) tidak dibangun |
| 4.07 | "Perkiraan Aktivitas HP" | "Perkiraan TooRoo" | Dugaan hanya dari aktivitas app TooRoo (ADR-006) |
| 4.07 | Kartu "Rencana Hari Ini" ("Kualitas pemulihan", "Durasi tidur efektif", "Target berikutnya 23.30") | Diganti kartu kecil "Target malam ini" | Laporan melarang skor kualitas tidur (Tabel 5.4, 6.2); durasi tidak terukur; target berubah mingguan, bukan harian |
| 4.08 | Tidak ada opsi lewati | Tambah tautan "Lewati" | UC-08 2b |
| 4.10 | Dua label: "Tepat Waktu" dan "Sesuai Target" | Satu label: "Sesuai target" | Konsistensi |
| 4.10 | "(Sensor)" | "(perkiraan)" | Tidak ada sensor |
| 4.12 | "Simpan draf refleksi" | Tidak dibangun | Jawaban tersimpan otomatis |
| 4.14 | Nama, email, "Semester 6" | Ringkasan target lokal | Tidak ada akun |
| 4.14 | Kalender & Perangkat Tertaut aktif ("Terhubung", "1 Aktif") | Baris nonaktif + chip "Segera hadir" | UC-09, UC-14 tidak dibangun; tetap tampil sebagai roadmap |
| 4.14 | "Unduh Data Saya" | Nonaktif + "Segera hadir" | Prioritas rendah |
| 4.14 | "Hapus Akun" | "Hapus Semua Data" | Tidak ada akun |
| 4.14 | (tidak ada) | Baris "Mode Demo" | Untuk presentasi (ADR-005) |
| 4.15 | "Aman & terenkripsi lokal" | — | Layar tidak dibangun |

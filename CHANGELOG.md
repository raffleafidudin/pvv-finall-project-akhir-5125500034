# Changelog

## v1.0.0 - Siap Demo Akhir

- Mengintegrasikan `demo-kit.js` ke halaman utama hanya saat parameter `?demo=1`.
- Menambahkan konfigurasi `window.DEMO_KIT` untuk key penyimpanan `ruangStudioLoans:v1`.
- Menyiapkan empat data contoh berupa pengajuan kamera, pencahayaan, mikrofon, dan lensa.
- Mendokumentasikan alur isi data, reset, pengatur waktu, dan pengujian pesan kesalahan.
- Melengkapi roadmap P09-P14 dan kriteria sukses final untuk presentasi demo.

## v0.6.0 - Migrasi ke Bootstrap 5.3.3

- Mengganti tata letak dan komponen buatan sendiri dengan Bootstrap 5.3.3 (CDN jsDelivr): navbar atas dan bawah, grid, card, form dengan `is-invalid`, tabel responsif, badge, progress bar, dan toast.
- Memangkas CSS kustom dari sekitar 15 KB menjadi sekitar 2 KB yang hanya berisi tema warna dan pembantu kecil.
- Menyesuaikan `src/view.js` dengan kelas Bootstrap; `state.js`, `main.js`, ID elemen, dan kontrak penyimpanan tidak berubah.
- Kartu katalog kini memakai card Bootstrap dengan tombol Pinjam dan progress bar stok.
- Menghapus tombol notifikasi di bilah atas karena belum memiliki fungsi.

## v0.5.2 - Foto katalog

- Mengganti ilustrasi SVG sementara dengan lima foto produk berformat JPG (rasio 4:3, 7-37 KB per file) di `assets/alat/`.

## v0.5.1 - Gambar katalog

- Menambahkan gambar pada kartu katalog ketersediaan alat melalui properti `gambar` di `CATALOG`.
- Memperbaiki gambar yang tidak tampil: menghapus `loading="lazy"`, menambahkan ukuran eksplisit pada SVG, dan mencatat peringatan di Console jika gambar gagal dimuat.
- Menambahkan lima ilustrasi SVG di `assets/alat/` sebagai gambar bawaan; kartu tetap berfungsi jika gambar gagal dimuat.

## v0.5.0 - Katalog ketersediaan alat

- Menambahkan katalog ketersediaan alat di Ringkasan dengan bar stok dan penanda Tersedia, Hampir habis, atau Habis.
- Klik alat pada katalog langsung memilihnya di form pengajuan.
- Statistik Siap dipinjam dan pilihan alat di form kini mengikuti stok; alat habis tidak dapat diajukan.
- Menambahkan tombol Tandai dikembalikan pada daftar peminjaman agar stok pulih.
- Menambahkan `getAvailability()` dan `updateLoanStatus()` di `state.js`.

## v0.4.1 - Interaktif saat dibuka langsung

- Mengubah `src/*.js` dari ES Module menjadi skrip klasik berurutan dengan namespace `window.RuangStudio`, karena browser memblokir `<script type="module">` pada halaman yang dibuka lewat `file://` sehingga navigasi dan form tidak berfungsi.
- Nama file, pembagian tanggung jawab modul, dan kontrak komponen/penyimpanan tidak berubah.
- Perilaku aplikasi kini sama seperti versi contoh satu-file.

## v0.4.0 - Komponen dan penyimpanan aman

- Menambahkan komponen `createLoanRow()` sebagai pembuat elemen baris tabel yang reusable.
- Mengubah tabel ringkasan dan daftar lengkap menggunakan komponen serta `textContent`.
- Menambahkan storage key berversi `ruangStudioLoans:v1`.
- Menambahkan validasi dan penyaringan data lokal yang rusak pada `readLoans()`.
- Menambahkan `try/catch` pada operasi baca, simpan, dan hapus localStorage.
- Menghapus menu demo-kit dan memperluas navigasi bawah pada layar mobile.

## v0.3.0 - Modul ES

- Memisahkan aplikasi menjadi modul ES.

## v0.2.0 - Pustaka UI dan perbaikan bug

- Menyempurnakan antarmuka ringkasan, formulir, daftar, dan halaman tentang.
- Memperbaiki alur validasi serta tampilan responsif.

## v0.1.0 - Basis dan charter

- Membuat versi basis aplikasi peminjaman alat studio dan charter MVP.

## Sprint 3

- Memindahkan aplikasi ke empat modul ES di `src/`.
- Menggunakan `main.js` sebagai titik masuk module.
- Memisahkan state, tampilan, dan entry point aplikasi.
- Menambahkan peta modul dan roadmap Sprint 3.

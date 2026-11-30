# Ruang Studio - Peminjaman Alat

Aplikasi web responsif untuk mengajukan dan memantau peminjaman perlengkapan studio kreatif.

## Cara menjalankan

1. Buka `5125500034_My APK.html` langsung di browser (klik dua kali), tanpa server dan tanpa instalasi. Perlu koneksi internet karena Bootstrap 5.3.3 dimuat dari CDN jsDelivr.
2. Opsional: jalankan lewat server lokal, contoh `python -m http.server 8000`, lalu buka `http://localhost:8000/5125500034_My%20APK.html`.
4. Gunakan tombol navigasi Ringkasan, Pinjam alat, Daftar peminjaman, atau Tentang.

## Persiapan Demo Akhir

- Buka aplikasi melalui `5125500034_My APK.html?demo=1`.
- Panel demo muncul di pojok kanan atas. Tekan **Isi contoh** untuk mengisi empat pengajuan contoh yang konsisten, lalu tekan **Reset** untuk mengembalikan keadaan data ke kosong.
- Demo-kit menampilkan pengatur waktu lima hingga tujuh menit, menangkap kesalahan pada spanduk, dan memberi tombol **Muat ulang** untuk pemulihan.
- Latihan demo sebaiknya memakai data contoh yang sama dan direncanakan selama 5–7 menit.
- Untuk uji keadaan rusak, set `ruangStudioLoans:v1` menjadi JSON rusak atau struktur bukan array di DevTools, lalu muat ulang. `readLoans()` harus mengembalikan daftar kosong tanpa crash.

## Fitur MVP dan status

- Ringkasan pengajuan dan peminjaman terbaru: selesai.
- Form pengajuan dengan validasi nama, NIM/NRP, alat, dan tanggal: selesai.
- Penyimpanan pengajuan ke localStorage: selesai.
- Daftar semua pengajuan dari perangkat: selesai.
- Informasi jam operasional dan tentang aplikasi: selesai.
- Navigasi desktop dan bawah pada layar mobile: selesai.
- Katalog ketersediaan alat (fitur andalan): selesai untuk satu perangkat. Stok dihitung dari jumlah unit dikurangi pengajuan berstatus Menunggu; alat yang habis tidak bisa diajukan, dan tombol Tandai dikembalikan mengembalikan stok.
- Sinkronisasi lintas pengguna atau backend: belum tersedia.

## Struktur modul

- `5125500034_My APK.html`: struktur halaman memakai komponen Bootstrap 5.3.3 (navbar, card, grid, form, table, badge, progress, toast) dan sprite ikon SVG.
- `5125500034_My APK.css`: penyesuaian tema di atas Bootstrap (warna hijau studio, tampilan antar-halaman, ukuran ikon).
- `src/main.js`: entry point; memanggil `initApp()`.
- `src/view.js`: navigasi, komponen baris tabel, render, validasi, dan feedback.
- `src/state.js`: kontrak penyimpanan localStorage.

Ketiga skrip di `src/` adalah skrip klasik yang dimuat berurutan (`state.js`, `view.js`, `main.js`) dan berbagi satu namespace `window.RuangStudio` (`.state`, `.view`), sehingga halaman tetap interaktif saat dibuka langsung dari file.

## Konsep produk

Dokumen konsep dan pemeriksa kelulusan tersedia di `docs/konsep/index.html`. Konsep mencakup persona, pernyataan masalah dan solusi, prioritas fitur, serta pembanding aplikasi sejenis.

## Kontrak komponen

`createLoanRow(loan, includeIdentity = false, withAction = false)` menerima objek `loan`, mengembalikan elemen `<tr>`, dan menulis seluruh teks pengguna melalui `textContent`. Parameter `includeIdentity` menentukan apakah NIM/NRP dan durasi ditampilkan untuk tabel lengkap. Parameter `withAction` menambah tombol ubah status. Komponen dipakai untuk ringkasan dan daftar semua item.

## Kontrak penyimpanan

- Key: `ruangStudioLoans:v1`.
- Bentuk data: array objek `{ nama, nim, alat, tanggal, durasi, status, created }`.
- `readLoans()` tidak boleh melempar error ke pemanggil; parsing dan bentuk array dibungkus `try/catch`, lalu hanya item valid yang disaring.
- `saveLoans(loans)` mengembalikan `true` jika berhasil dan `false` jika localStorage gagal.
- `getAvailability(loans)` mengembalikan stok, jumlah dipinjam, dan jumlah tersedia per alat dari `CATALOG`; `updateLoanStatus(created, status)` mengubah status satu pengajuan.
- `addLoan(loan)` menambahkan pengajuan, sedangkan `resetLoans()` menghapus data lokal dengan aman.

## Pengujian skenario rusak

Jalankan aplikasi, buka DevTools Console > Application > Local Storage, lalu uji:

1. **S2 - JSON rusak:** set key `ruangStudioLoans:v1` menjadi `{rusak`; muat ulang halaman. Aplikasi harus menampilkan daftar kosong tanpa crash.
2. **S6 - Struktur tidak valid:** set key menjadi `{"nama":"bukan array"}` atau `[{"nama":123}]`; muat ulang. Aplikasi harus menyaring struktur dan item tidak valid menjadi daftar kosong.

## Kredit aset dan pustaka

- Ikon: rangkaian simbol SVG inline di dalam HTML.
- Gambar katalog: foto produk di `assets/alat/` (Kamera Sony A6400, set lampu Amaran, mikrofon Saramonic, lensa Meike, dan background hitam). Foto sudah dipangkas ke rasio 4:3 dan dikompres. Sumber asli tiap foto: TODO isi sumber dan lisensi sebelum dikumpulkan.
- Untuk mengganti gambar, simpan file di folder yang sama lalu ubah properti `gambar` pada `CATALOG` di `src/state.js`; jika file tidak ditemukan, kartu tetap tampil tanpa gambar.
- Foto hero: Unsplash, tautan foto pada atribut `src` elemen hero.
- Pustaka: Bootstrap 5.3.3 (lisensi MIT) lewat CDN jsDelivr, lengkap dengan atribut integrity SRI, dan skrip bundle untuk komponen Toast. Selebihnya JavaScript standar tanpa pustaka lain.

# Roadmap

## Sprint P09-P14 - Project Akhir dan Demo

- [x] P09: pertahankan charter MVP dan alur peminjaman alat.
- [x] P10: pisahkan state, view, dan entry point aplikasi.
- [x] P11: tambahkan validasi penyimpanan dan penanganan data rusak.
- [x] P12: lengkapi katalog, status pengembalian, responsivitas, dan komponen Bootstrap.
- [x] P13: siapkan konsep produk, uji penggunaan, dan dokumentasi hasil evaluasi.
- [x] P14: validasi demo 5–7 menit, cadangan layar 60 detik, tag final `v1.0.0`, dan PDF presentasi.

## Kriteria sukses akhir

- Produk dapat menjalankan alur tambah pengajuan, lihat daftar, dan tandai pengembalian.
- Data contoh dapat diisi dan direset melalui demo-kit.
- Kesalahan muncul sebagai pesan yang jelas dan tetap tercatat di Console.
- Waktu demo terlihat dan dapat diakhiri dalam 5–7 menit.
- Riwayat sprint, changelog, dan tag versi final tersedia di repositori.

## Sprint 4 - Komponen & penyimpanan aman

- [x] Tambahkan komponen reusable untuk daftar peminjaman.
- [x] Gunakan key penyimpanan berversi dan sanitasi data rusak.
- [x] Uji skenario JSON rusak dan struktur data tidak valid di DevTools.
- [x] Lengkapi dokumentasi README dan CHANGELOG.
- [ ] Buat tag `v0.4.0` dan dorong ke remote.

## Sprint 3 - Refactor modular

- [x] Pecah JavaScript menjadi modul ES di `src/`.
- [x] Tambahkan `<script type="module">`.
- [x] Hapus JavaScript lama sebagai entry point dan tanpa variabel global aplikasi.
- [x] Pecah tanggung jawab state, tampilan, dan main.
- [x] Tambahkan `MODULE_MAP.md`.
- [ ] Jalankan uji alur MVP sebelum dan sesudah refactor.

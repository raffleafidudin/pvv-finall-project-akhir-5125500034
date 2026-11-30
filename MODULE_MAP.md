# Peta Modul - Project Akhir

## Dependensi

```text
main.js
  `-- memakai RuangStudio.view (dari view.js)

view.js ---- memakai --> RuangStudio.state (dari state.js)

Urutan <script> di HTML: state.js -> view.js -> main.js
```

## Tanggung Jawab

- `src/main.js` adalah titik masuk yang menginisialisasi aplikasi.
- `src/state.js` mengelola pembacaan, penambahan, penyimpanan, reset, perhitungan ketersediaan alat, dan perubahan status peminjaman di localStorage.
- `src/view.js` mengelola navigasi, DOM, komponen baris tabel, validasi form, dan feedback pengguna.

## Bootstrap

- Bootstrap 5.3.3 dimuat dari CDN di `<head>` (CSS) dan sebelum skrip aplikasi (bundle JS). `view.js` hanya memakai API `bootstrap.Toast` dan tetap berjalan tanpa Bootstrap JS.

## Belum Dimodulkan

- HTML dan CSS visual belum dipisah menjadi komponen karena fokus Sprint 3 adalah pemisahan JavaScript ES tanpa mengubah struktur MVP.
- API, autentikasi, sinkronisasi lintas pengguna, dan database belum dimodulkan karena aplikasi saat ini adalah MVP berbasis localStorage.

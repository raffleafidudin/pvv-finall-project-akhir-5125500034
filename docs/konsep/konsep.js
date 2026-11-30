const KONSEP = {
  nama: 'Ruang Studio',
  tagline: 'Ajukan dan pantau peminjaman alat studio dalam satu tempat.',
  persona: {
    nama: 'Naya Putri, 20 tahun',
    siapa: 'Mahasiswa semester 3 program multimedia yang mengerjakan tugas fotografi, video, dan pencahayaan di studio kampus.',
    keseharian: 'Naya kuliah pada pagi sampai sore, bertemu dosen, mengerjakan tugas kelompok, lalu meminjam alat pada jam istirahat atau seusai kelas.',
    masalah: 'Naya sering tidak tahu alat mana yang tersedia atau sedang dipinjam, sehingga harus bertanya berulang kepada pengelola dan menunggu kepastian pengajuan.',
    perubahan: 'Persona tidak berubah dari charter P09: pengguna tetap mahasiswa kreatif peminjam alat. Informasi kini diperjelas dengan nama, usia, kegiatan kuliah, dan ritme peminjaman harian.',
  },
  masalah: 'Mahasiswa kreatif kesulitan mengetahui ketersediaan alat dan memantau pengajuan peminjaman karena proses masih bergantung pada percakapan manual dan pencatatan yang tidak terpusat. Akibatnya mahasiswa kehilangan waktu dan pengelola sulit melacak permintaan.',
  solusi: 'Ruang Studio menyediakan satu halaman untuk mengajukan peminjaman alat, melihat status pengajuan, dan meninjau riwayat dari perangkat yang sama. Data disimpan secara aman pada localStorage agar informasi tetap tersedia tanpa server.',
  fitur: [
    { nama: 'Form pengajuan dan validasi data', prioritas: 'wajib', alasan: 'Diperlukan agar mahasiswa dapat mengirim identitas, alat, tanggal, dan durasi dengan benar. Sudah jadi - commit 8433ada (Baseline MVP).' },
    { nama: 'Ringkasan dan daftar peminjaman', prioritas: 'wajib', alasan: 'Pengguna perlu langsung melihat pengajuan yang menunggu serta riwayatnya. Sudah jadi - commit b5dbd52 (modular dan penyimpanan aman).' },
    { nama: 'Penyimpanan data lokal yang aman', prioritas: 'wajib', alasan: 'Mencegah data hilang saat pindah halaman dan menyaring data localStorage yang rusak. Sudah jadi - commit b5dbd52.' },
    { nama: 'Tampilan responsif untuk desktop dan mobile', prioritas: 'wajib', alasan: 'Mahasiswa dapat mengajukan atau memantau pinjaman dari berbagai perangkat. Sudah jadi - commit b5dbd52.' },
    { nama: 'Daftar ketersediaan alat real-time', prioritas: 'sebaiknya', alasan: 'Memudahkan memilih alat sebelum mengirim pengajuan. Versi lokal sudah jadi: ketersediaan dihitung dari stok dan pengajuan di perangkat ini, sedangkan pembaruan stok lintas pengguna belum tersedia.' },
    { nama: 'Notifikasi perubahan status', prioritas: 'sebaiknya', alasan: 'Mengurangi kebutuhan mengecek halaman secara berulang, tetapi membutuhkan backend dan izin pengguna.' },
    { nama: 'Sinkronisasi dan persetujuan lintas pengguna', prioritas: 'belum', alasan: 'Memerlukan autentikasi, server, dan alur pengelola pusat sehingga ditunda setelah MVP stabil.' },
    { nama: 'Ekspor laporan peminjaman', prioritas: 'belum', alasan: 'Bermanfaat bagi pengelola, tetapi belum mendesak bagi alur peminjaman mahasiswa saat ini.' },
  ],
  pembanding: [
    { nama: 'Google Forms + Google Sheets', kelebihan: 'Gratis, mudah dibuat, dan hasil pengajuan tersusun dalam tabel.', kekurangan: 'Alur peminjaman terpisah dari riwayat pengguna dan belum menyediakan status yang dapat dipantau secara terstruktur.' },
    { nama: 'WhatsApp', kelebihan: 'Sudah familiar dan memungkinkan komunikasi cepat dengan pengelola.', kekurangan: 'Pesan dapat tenggelam, data tidak terstandarisasi, dan riwayat tidak mudah disaring.' },
  ],
  pembeda: 'Ruang Studio menggabungkan pengajuan terstruktur, validasi data, status, dan riwayat dalam satu antarmuka khusus peminjaman alat, tanpa mengharuskan pengguna mengganti aplikasi atau mencari pesan lama.',
};

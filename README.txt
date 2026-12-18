WEBSITE FERIZNA DAN REKAN
=========================

Isi folder
- index.html, tentang.html, layanan.html, klien.html, berita.html, artikel.html, baca.html, kontak.html
- assets/  (style.css, site.js, konten.js, logo.svg, dan foto di assets/img)

Cara memasang di hosting
1. Siapkan domain dan hosting. Nama domain tidak boleh memakai garis bawah (_),
   jadi "kap_fzr.co.id" tidak bisa didaftarkan. Alternatifnya, misalnya, kapfzr.co.id atau kap-fzr.co.id.
2. Masuk ke panel hosting (cPanel / File Manager), buka folder public_html.
3. Unggah SEMUA isi folder ini (ekstrak zip lebih dulu) dan pertahankan folder assets beserta isinya.
4. Buka domain Anda dan periksa semua halaman. Jika index.html tidak muncul otomatis,
   pastikan namanya tetap index.html dan berada langsung di dalam public_html.

Cara menambah berita atau artikel
1. Buka assets/konten.js dengan Notepad atau editor teks.
2. Salin satu blok { ... } di bagian "berita" atau "artikel", tempel di bawahnya (jangan lupa koma di antara blok).
3. Ubah isinya:
   id        : nama unik tanpa spasi, contoh "audit-bum-desa"
   tgl       : tanggal format TAHUN-BULAN-TANGGAL, contoh "2026-12-01"
   kategori  : khusus artikel
   judul, ringkas : judul dan ringkasan satu kalimat
   isi       : daftar paragraf, masing-masing di dalam tanda kutip dan dipisah koma
4. Simpan, lalu unggah ulang file konten.js ke folder assets. Halaman Berita, Artikel, dan Beranda ikut terbarui.

Catatan
- Tiga berita dan empat artikel awal adalah contoh. Silakan periksa, ubah, atau ganti sebelum dipublikasikan.
- Nomor telepon 031-5939004 langsung terhubung saat diklik dari HP. Tidak ada tautan WhatsApp.
- Formulir kontak membuka aplikasi email pengunjung dan mengirim ke kapferizna2@gmail.com.
- Font dimuat dari Google Fonts. Jika tidak tersedia, tampilan memakai font cadangan.

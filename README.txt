================================================================
DOKUMENTASI WEBSITE KAPFZR.COM (kapfzr/website)
================================================================
                                     dibangun oleh: webrimba

1. INFORMASI UMUM
-----------------
- Domain Utama   : https://kapfzr.com dan https://www.kapfzr.com
- URL Cadangan   : https://kapferiznabyrimba.kapferizna2.workers.dev
- Repository     : https://github.com/kapfzr/website
- Hosting & DNS  : Cloudflare (Workers & Pages)

2. STRUKTUR FOLDER & FILE
-------------------------
- index.html      : Halaman utama (beranda)
- tentang.html    : Halaman profil / tentang
- layanan.html    : Halaman layanan
- berita.html     : Halaman berita
- artikel.html    : Halaman artikel
- kontak.html     : Halaman kontak
- assets/         : Folder penyimpanan aset pendukung
  ├── style.css   : File desain / tampilan website
  ├── konten.js   : File data/skrip konten (jika digunakan)
  └── img/        : Folder penyimpanan semua file gambar

3. CARA MENGUBAH TEKS / KONTEN LANGSUNG DI GITHUB
-------------------------------------------------
Karena website terhubung ke GitHub, setiap perubahan yang disimpan 
di GitHub akan otomatis ter-update ke website online.

Langkah-langkah:
a. Buka https://github.com/kapfzr/website
b. Klik file yang ingin diubah (contoh: index.html atau kontak.html).
c. Klik ikon Pensil (Edit this file) di kanan atas isi file.
d. Ubah teks yang diinginkan.

   *CATATAN PENTING: Jangan menghapus tanda kode HTML seperti 
   <div>, <p>, </a>, atau tanda kutip pada file .js agar tampilan 
   tidak rusak.*
e. Klik tombol hijau "Commit changes..." di kanan atas.
f. Isi pesan perubahan (opsional), lalu klik "Commit changes".
g. Tunggu sekitar 1 menit hingga Cloudflare selesai melakukan deploy ulang.
h. Buka https://kapfzr.com lalu tekan Ctrl + F5 untuk melihat hasil terbaru.

4. CARA MENGGANTI ATAU MENAMBAH GAMBAR
--------------------------------------
a. Buka folder assets/img/ di repository GitHub.
b. Klik "Add file" -> "Upload files".
c. Pilih gambar dari komputer lalu klik "Commit changes".
d. Pastikan nama file gambar sesuai dengan yang dipanggil di file HTML.

5. PENGATURAN DNS PENTING (CLOUDFLARE)
-------------------------------------
- Jangan menghapus record MX (route1/2/3.mx.cloudflare.net) dan 
  TXT (SPF & DKIM) di dashboard DNS Cloudflare, karena record 
  tersebut digunakan untuk layanan email domain kapfzr.com.
- Custom Domain (kapfzr.com dan www.kapfzr.com) dikelola langsung 
  melalui menu: Workers & Pages > kapferiznabyrimba > Domains.

================================================================
Terakhir diperbarui: Desember 2026
================================================================

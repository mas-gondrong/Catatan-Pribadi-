BUKU CATATAN — PANDUAN PEMASANGAN

ISI PROJECT
- index.html       : Beranda catatan (hanya admin)
- login.html       : Login administrator
- admin.html       : Dashboard pengelolaan
- catatan.html     : Pembaca catatan layar penuh
- editor.html      : Tambah/edit catatan
- js/              : Firebase dan logika aplikasi
- css/style.css    : Tampilan colorful journal
- manifest.json    : Metadata PWA
- sw.js            : Cache shell aplikasi; TIDAK menyimpan data Firebase
- firebase-rules.json : Aturan database yang harus dipasang di Firebase Console

LANGKAH WAJIB SEBELUM DIGUNAKAN
1. Firebase Console > Authentication > Sign-in method:
   aktifkan Email/Password.
2. Authentication > Users > Add user:
   buat satu akun admin dengan email dan password.
3. Buka Authentication > Users, salin UID akun admin.
4. Edit js/firebase-config.js:
   ganti GANTI_DENGAN_UID_ADMIN dengan UID tersebut.
5. Edit firebase-rules.json:
   ganti GANTI_DENGAN_UID_ADMIN dengan UID yang sama.
6. Firebase Console > Realtime Database > Rules:
   tempel isi firebase-rules.json yang sudah diganti UID-nya, lalu Publish.
7. Upload seluruh isi folder project ke root repository GitHub (index.html harus berada di root).
8. GitHub repository > Settings > Pages:
   Deploy from a branch > main > /(root) > Save.
9. Buka URL GitHub Pages. Login menggunakan akun admin yang dibuat pada langkah 2.

PENTING
- Jangan membuat akun pengguna lain. Aplikasi dirancang untuk satu UID admin.
- API key Firebase web bukan password admin. Jangan pernah memasukkan password ke file kode.
- Jangan membuka database dengan rules .read:true atau .write:true.
- Setelah mengganti UID/rules, tunggu sebentar lalu login ulang.
- Beranda, dashboard, editor, dan halaman baca semuanya memerlukan UID admin.
- PWA perlu dibuka melalui HTTPS GitHub Pages agar Service Worker dapat berjalan.
- Cache hanya menyimpan file aplikasi. Data catatan dari Firebase sengaja tidak disimpan offline demi privasi.


STRUKTUR FILE VERSI TANPA FOLDER
Semua file aplikasi berada langsung di halaman utama repository GitHub.
Jangan unggah folder css, js, atau assets. Unggah semua file di dalam ZIP ini langsung ke root repository.
Alamat file sudah disesuaikan untuk struktur tanpa folder.

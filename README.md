# Website Portofolio Andreas Calvin Soetjijo

Website statis (HTML, CSS, JavaScript biasa), di-host gratis di GitHub Pages: https://andreassoetjijo.github.io

## Isi folder
- Satu berkas untuk tiap menu:
  - `index.html` : halaman depan (pembuka, kota 3D, logo organisasi, daftar halaman)
  - `summary.html` : Ringkasan proyek (dari `js/works.js`), profil singkat, dan KPI terukur
  - `about.html`, `experience.html`, `skills.html` : Tentang, Pengalaman, Keahlian
  - `works.html` : Karya. `works.html?cat=BIM` langsung membuka satu kategori
  - `publications.html` : Publikasi, 10 artikel Pusdatin, posting LinkedIn, dan dokumentasi foto
  - `contact.html` : Kontak
- Menu di bilah atas dan kaki halaman ditulis di setiap berkas. Kalau menambah menu, ubah di semua berkas `.html`.
- `css/style.css` : tampilan (tema kota berkelanjutan)
- `js/city.js` : model kota 3D di halaman depan (letak bangunan, cahaya, kamera, label), memakai `js/vendor/three.min.js`
- `js/bangunan.js` : komponen tiap bangunan dalam satuan meter, mengacu LOD 4 (ruang dalam) dan LOD 400 (komponen terpisah)
- `js/works.js` : **daftar karya** (bagian yang paling sering diubah)
- `js/posts.js` : daftar posting LinkedIn; gambar slide dan PDF-nya ada di `assets/posting/`
- `js/kabar.js` : **headline bergambar di bawah menu** (hanya kabar 31 hari terakhir dan kegiatan yang akan datang; gambarnya di `assets/kabar/`)
- `assets/sertifikat/` : gambar sertifikat di halaman Pengalaman; `assets/laporan/` : laporan PDF
- `js/articles.js` : daftar artikel; PDF-nya ada di `assets/artikel/`, sampulnya di `assets/artikel/sampul/`
- `assets/portofolio/` : PDF untuk tombol "Unduh portofolio" (versi Inggris dan Indonesia). Kalau isi website berubah, PDF ini perlu dibuat ulang.
- `js/hr.js` : angka KPI di halaman Ringkasan, dikelompokkan jadi efisiensi, ketercapaian, dan skala pekerjaan
- `js/lang-en.js` : terjemahan bahasa Inggris
- `js/main.js` : kode yang menampilkan kartu karya dan posting (tidak perlu diubah)
- `assets/` : gambar; foto asli ada di `assets/foto/`, ilustrasi karya ada di `assets/works/`, logo organisasi ada di `assets/logo/`
- `organization.html` : menu Organisasi (IDTC dan kartu anggota)
- `workshop.html` : menu Workshop; purwarupanya ada di `workshop/digital-twin/index.html`
- `software.html` : menu Aplikasi (software yang dipakai, sesuai CV); gayanya di `css/software.css`
- `sitemap.xml`, `robots.txt` : supaya mudah ditemukan Google

## Menambah karya baru
1. Buka `js/works.js`, klik ikon pensil (Edit).
2. Salin satu blok `{ ... },` lalu tempel di paling atas daftar `WORKS`.
3. Ubah `title`, `year`, `category`, `summary`, dan isi `impact` dengan capaian berangka.
4. Kalau ada gambar, unggah ke folder `assets/foto/` lalu tulis `image: "assets/foto/nama-gambar.jpg"`. Gambar dari `assets/works/` otomatis diberi tanda "Ilustrasi".
5. Kalau karyanya punya tautan publik (PDF, demo, video, artefak), isi `link` dan `linkLabel`.
6. Klik Commit changes. Website otomatis ter-update dalam 1–2 menit.

Kategori baru akan muncul sendiri sebagai tombol filter.

## Agar cepat muncul di Google
Daftarkan alamat website di Google Search Console, lalu kirim `sitemap.xml`.

## Pindah ke domain sendiri (nanti)
Beli domain (misalnya `.com`), lalu di Settings → Pages isi Custom domain dan atur DNS sesuai petunjuk GitHub. Ganti `andreassoetjijo.github.io` di semua berkas `.html`, `sitemap.xml`, dan `robots.txt` dengan domain baru.

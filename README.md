# Website Portofolio Andreas Calvin Soetjijo

Website statis (HTML, CSS, JavaScript biasa), di-host gratis di GitHub Pages: https://andreassoetjijo.github.io

## Isi folder
- `index.html` : halaman depan (Tentang, Keahlian, Karya, Publikasi, Kontak) dan halaman Pengalaman yang dibuka dari menu
- `css/style.css` : tampilan (tema kota berkelanjutan)
- `js/city.js` : model kota 3D di halaman depan (letak bangunan, cahaya, kamera, label), memakai `js/vendor/three.min.js`
- `js/bangunan.js` : komponen tiap bangunan dalam satuan meter, mengacu LOD 4 (ruang dalam) dan LOD 400 (komponen terpisah)
- `js/works.js` : **daftar karya** (bagian yang paling sering diubah)
- `js/posts.js` : daftar posting LinkedIn; gambar slide dan PDF-nya ada di `assets/posting/`
- `js/main.js` : kode yang menampilkan kartu karya dan posting (tidak perlu diubah)
- `assets/` : gambar; foto asli ada di `assets/foto/`, ilustrasi karya ada di `assets/works/`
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
Beli domain (misalnya `.com`), lalu di Settings → Pages isi Custom domain dan atur DNS sesuai petunjuk GitHub. Ganti `andreassoetjijo.github.io` di `index.html`, `sitemap.xml`, dan `robots.txt` dengan domain baru.

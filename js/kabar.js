/*
  HEADLINE (bilah tipis bergambar di bawah menu, tampil di semua halaman)
  ---------------------------------------------------------------
  Yang tampil hanya kabar 31 hari terakhir dan kegiatan yang akan datang, paling banyak 4.
  Kabar yang sudah lewat hilang sendiri. Kalau tidak ada yang baru, bilahnya tidak muncul.
    tanggal : "TTTT-BB-HH". Tanggal yang belum lewat tampil sebagai "Akan datang"
    hanyaBulan : true kalau harinya belum pasti, jadi yang tampil "Des 2026" (boleh dihapus)
    teks    : satu baris pendek. Terjemahannya ditulis di js/lang-en.js
    gambar  : gambar kecil 360 x 192 di assets/kabar/
    link    : halaman yang dibuka saat diklik
*/
const KABAR = [
  { tanggal: "2026-12-26", hanyaBulan: true, teks: "Reviving the Dormant Rails of West Java", gambar: "assets/kabar/rel-jawa-barat.webp", link: "publications.html#posts" },
  { tanggal: "2026-12-07", teks: "Trimble Transform Indonesia 2026", gambar: "assets/kabar/trimble.webp", link: "publications.html#photos" },
  { tanggal: "2026-12-04", hanyaBulan: true, teks: "Artikel Scan to BIM Kementerian PU", gambar: "assets/kabar/scan-to-bim.webp", link: "publications.html#articles" },
  { tanggal: "2026-12-03", teks: "GeoInnovation Award 2026", gambar: "assets/kabar/geoinnovation.webp", link: "works.html?karya=GeoInnovation%20Award%202026" }
];

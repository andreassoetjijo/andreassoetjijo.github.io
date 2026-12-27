/*
  HEADLINE (bilah tipis di bawah menu, tampil di semua halaman)
  ---------------------------------------------------------------
  Ubah isinya setiap ada yang baru. Paling banyak 4 yang tampil.
    jenis  : "Unggahan terbaru", "Artikel terbaru", "Posting terbaru", "Kegiatan terbaru", atau "Kegiatan mendatang"
    teks   : satu baris pendek. Terjemahannya ditulis di js/lang-en.js
    link   : halaman yang dibuka saat diklik
    sampai : tanggal terakhir tampil, misal "2027-01-31" (boleh dihapus). Cocok untuk kegiatan mendatang.
*/
const KABAR = [
  { jenis: "Unggahan terbaru", teks: "Hasil survei parkir Dukuh Atas", link: "works.html?karya=Jakarta%20Parking%20Reform" },
  { jenis: "Artikel terbaru", teks: "Scan to BIM kawasan Kementerian PU", link: "publications.html#articles" },
  { jenis: "Posting terbaru", teks: "Reviving the Dormant Rails of West Java", link: "publications.html#posts" },
  { jenis: "Kegiatan terbaru", teks: "Trimble Transform Indonesia, Des 2026", link: "publications.html#photos" }
];

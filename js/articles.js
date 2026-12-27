/*
  DAFTAR ARTIKEL (halaman Publikasi, bagian Artikel)
  ---------------------------------------------------------------
  Untuk menambah artikel: salin satu blok { ... }, tempel di paling atas
  daftar, lalu ubah isinya. Terjemahan judul dan ringkasannya ditulis di js/lang-en.js.

  Kolom:
    tahun   : tahun penulisan
    judul   : judul artikel
    ringkas : satu kalimat tentang isinya
    file    : nama berkas tanpa akhiran. PDF-nya di assets/artikel/nama.pdf,
              gambar sampulnya di assets/artikel/sampul/nama.webp
    hal     : jumlah halaman
    penulis : diisi hanya kalau penulisnya lebih dari satu orang
*/
const ARTICLES = [
  { tahun: 2026, judul: "Penerapan Scan to BIM dalam Pembuatan Peta Digital Kawasan Kementerian Pekerjaan Umum", ringkas: "Alur kerja dari pemindaian laser sampai model Revit untuk 12 gedung di kawasan Kementerian PU.", file: "2026-scan-to-bim", hal: 7 },
  { tahun: 2026, judul: "PU Connect: Digital Twin Kampus Kementerian Pekerjaan Umum untuk Efisiensi dan Digitalisasi Aset", ringkas: "Fitur digital twin kawasan, dari model 3D 12 gedung sampai parkir, rute, dan CCTV.", file: "2026-pu-connect", hal: 12 },
  { tahun: 2026, judul: "Pustaka BIM: Membangun Basis Data Objek Digital untuk Percepatan Implementasi BIM Nasional", ringkas: "Isi, fitur, dan manfaat pustaka objek BIM nasional milik Kementerian PU.", file: "2026-bim-library", hal: 15, penulis: "Zaky Nauval Aldi Putra, Andreas Calvin Soetjijo" },
  { tahun: 2026, judul: "Common Data Environment (CDE PU): Masa Depan Integrasi dan Manajemen Data Infrastruktur yang Efisien dan Efektif", ringkas: "Alur kerja, 12 fitur utama, manfaat, dan tantangan CDE milik Kementerian PU.", file: "2026-cde-pu", hal: 23 },
  { tahun: 2026, judul: "Facility Management Berbasis Digital Twin di Lingkup Kementerian Pekerjaan Umum", ringkas: "Manajemen aset, navigasi ruang, serta pemantauan air dan listrik Gedung Pusdatin dalam satu digital twin.", file: "2026-facility-management", hal: 18 },
  { tahun: 2025, judul: "Regulasi BIM sebagai Instrumen Kebijakan untuk Mendorong Efisiensi dan Efektivitas Pembangunan Infrastruktur", ringkas: "Instruksi menteri, surat edaran, dan SOP yang mengatur penerapan BIM di Kementerian PU.", file: "2025-regulasi-bim", hal: 6 },
  { tahun: 2025, judul: "Dashboard BIM KemenPU: Inovasi Pengelolaan Aset Infrastruktur Berbasis Model 3D BIM", ringkas: "Gambar as-built diolah menjadi model 3D BIM dan dipantau lewat satu dashboard.", file: "2025-dashboard-bim", hal: 4 },
  { tahun: 2025, judul: "Pengelolaan Aset Infrastruktur Cerdas: Bagaimana BIM Mengubah Manajemen Fasilitas yang Modern", ringkas: "Peran BIM dan IoT pada fase operasi dan pemeliharaan aset.", file: "2025-bim-fase-pengelolaan", hal: 4 },
  { tahun: 2025, judul: "Implementasi BIM pada Fase Pelaksanaan Konstruksi", ringkas: "Clash detection, BIM 4D dan 5D, serta CDE saat konstruksi, dengan pandangan praktisi BUMN karya.", file: "2025-bim-fase-pelaksanaan", hal: 3 },
  { tahun: 2025, judul: "Transformasi Perencanaan Konstruksi melalui Optimalisasi Proyek dengan BIM", ringkas: "Manfaat BIM di tahap perencanaan dan cara mengadopsinya secara bertahap.", file: "2025-bim-fase-perencanaan", hal: 3 }
];

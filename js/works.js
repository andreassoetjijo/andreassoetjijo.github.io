/*
  DAFTAR KARYA (WORKS)
  ---------------------------------------------------------------
  Untuk menambah karya baru: salin satu blok { ... }, tempel di
  paling atas daftar, lalu ubah isinya. Jangan lupa koma di akhir.

  Kolom:
    title     : judul karya (wajib)
    year      : tahun atau periode, misal "2026" (wajib)
    category  : salah satu dari "GIS", "BIM", "Planning", "Data", "Publikasi", "Acara"
    summary   : 1–2 kalimat tentang karya ini (wajib)
    impact    : daftar capaian berangka (boleh kosong: [])
    tags      : kata kunci pendek, misal ["ArcGIS", "Revit"]
    image     : path gambar, misal "assets/works/nama-file.jpg" (boleh "")
                Gambar sekarang adalah ilustrasi dari model kota; ganti dengan foto karya asli kapan saja.
    link      : tautan ke artefak/demo/dokumen publik (boleh "")
    linkLabel : teks tombol tautan, misal "Lihat demo" (boleh "")
*/
const WORKS = [
  {
    title: "Scan to BIM Gedung Kementerian PU",
    year: "2025–2026",
    category: "BIM",
    summary: "Survei pemindaian laser dan pemodelan BIM gedung-gedung di kawasan Kementerian PU sebagai dasar manajemen aset digital.",
    impact: ["Model BIM untuk 8 gedung Kementerian PU dengan Autodesk Revit"],
    tags: ["Revit", "TLS", "Laser Scanning", "Asset Management"],
    image: "assets/works/bim.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Survei Drone, TLS & LiDAR – UNIPI dan Bendungan Ciawi",
    year: "2025–2026",
    category: "GIS",
    summary: "Pengambilan data drone, Terrestrial Laser Scanning, dan LiDAR untuk mendukung pembangunan UNIPI dan manajemen aset Bendungan Ciawi.",
    impact: [],
    tags: ["UAV", "TLS", "LiDAR", "Survey"],
    image: "assets/works/drone.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Dashboard Routing & Facility Management Kawasan Kementerian PU",
    year: "2026",
    category: "Data",
    summary: "Purwarupa dashboard web untuk navigasi dalam gedung, tampilan 3D, dan pelaporan kerusakan fasilitas di kawasan Kementerian PU.",
    impact: [],
    tags: ["Web GIS", "Digital Twin", "Facility Management"],
    image: "assets/works/routing.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "GeoInnovation Award 2026 – Spatial Data Management with ArcGIS Enterprise",
    year: "2026",
    category: "GIS",
    summary: "Presentasi pengelolaan data spasial yang akuntabel dan efisien dengan ArcGIS Enterprise di Pusdatin Kementerian PU.",
    impact: [],
    tags: ["ArcGIS Enterprise", "Esri", "Spatial Data"],
    image: "assets/works/map.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Moderator Lomba BIM 2026 Kementerian PU",
    year: "2026",
    category: "Acara",
    summary: "Memandu sesi presentasi finalis dari bidang jalan, bendungan, dan gedung, serta menyusun rekap skor akhir juri.",
    impact: ["11 finalis dipandu dalam satu hari penjurian"],
    tags: ["BIM", "Public Speaking"],
    image: "assets/works/hall.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Monitoring Proyek Jalan dan Jembatan SBSN",
    year: "2024–2025",
    category: "Planning",
    summary: "Pemantauan realisasi keuangan dan progres fisik paket pembangunan jalan dan jembatan yang dibiayai SBSN.",
    impact: [
      "245 paket dipantau pada 2024, 214 (87%) selesai tepat waktu",
      "Total anggaran yang dipantau Rp14,3 triliun",
      "135 dari 148 paket (91%) dokumen lengkap per Maret 2025"
    ],
    tags: ["Project Monitoring", "PMO", "Reporting"],
    image: "assets/works/bridge.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Jakarta Parking Reform Guideline",
    year: "2023–2024",
    category: "Planning",
    summary: "Kajian dan rekomendasi reformasi parkir Jakarta dengan studi kasus kawasan Dukuh Atas, untuk mendorong peralihan ke transportasi publik.",
    impact: [],
    tags: ["Transport Planning", "Survey", "Policy"],
    image: "assets/works/street.jpg",
    link: "",
    linkLabel: ""
  },
  {
    title: "Redesain Kawasan Kebon Jeruk, Bandung (Tugas Akhir)",
    year: "2023",
    category: "Planning",
    summary: "Perancangan ulang kawasan Kebon Jeruk dengan sistem transportasi terintegrasi: analisis potensi-masalah, masterplan, citra 3D, dan video tapak.",
    impact: [],
    tags: ["Urban Design", "Masterplan", "SketchUp"],
    image: "assets/works/kampung.jpg",
    link: "",
    linkLabel: ""
  }
];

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
                Foto asli disimpan di assets/foto/. Gambar dari assets/works/ otomatis diberi tanda "Ilustrasi".
    photos    : daftar foto tambahan, tiap foto ditulis ["path gambar", "keterangan"] (boleh dihapus).
                Kalau diisi, gambar kartu bisa dibuka untuk melihat semua fotonya.
    link      : tautan ke artefak/demo/dokumen publik (boleh "")
    linkLabel : teks tombol tautan, misal "Lihat demo" (boleh "")
    links     : kalau tautannya lebih dari satu, tiap tautan ditulis ["alamat", "teks"] (boleh dihapus)
*/
const WORKS = [
  {
    title: "Analisis Lokasi Gerai Grup F&B di Kota Bandung",
    org: "mapid",
    year: "2026",
    category: "GIS",
    summary: "Laporan analisis lokasi untuk grup F&B Indonesia yang menaungi jaringan resto dan kafe masakan Indonesia, bakso, dan ayam. Mencakup area tangkapan, demografi dan target pasar, POI, aksesibilitas dan lalu lintas, serta kompetisi.",
    impact: ["Laporan 79 halaman", "Area tangkapan dianalisis pada radius 500 m, 1 km, 2 km dan isokron 5, 10, 15 menit", "Ditutup dengan ringkasan eksekutif serta kekuatan dan risiko utama lokasi"],
    tags: ["Site Selection", "Catchment Area", "Isochrone", "Competitor Analysis"],
    image: "assets/foto/fnb-bandung-kompetitor.jpg",
    photos: [
      ["assets/foto/fnb-bandung-kompetitor.jpg", "Persebaran kompetitor langsung dalam isokron 15 menit"],
      ["assets/foto/fnb-bandung-tenant.jpg", "Persebaran tenant makanan dan minuman di Kota Bandung"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Site Selection Gerai Minuman Specialty & Pastry di 15 Kota",
    org: "mapid",
    year: "2026",
    category: "GIS",
    summary: "Analisis pemilihan lokasi untuk gerai minuman specialty dan pastry berharga terjangkau yang nyaman untuk bekerja atau belajar, memakai GEO MAPID, 6–11 November 2026.",
    impact: ["15 kota dianalisis dalam 6 hari", "75 titik rekomendasi (5 per kota)", "Tiap titik dinilai dari kondisi area, penggunaan lahan, infrastruktur sekitar, dan risiko bencana"],
    tags: ["GEO MAPID", "Site Selection", "Spatial Analysis"],
    image: "assets/foto/site-selection-jaksel.jpg",
    photos: [
      ["assets/foto/site-selection-jaksel.jpg", "Contoh hasil klasifikasi grid: Jakarta Selatan, 276 grid dalam 5 kelas kesesuaian"],
      ["assets/foto/site-selection-sampul.jpg", "Sampul laporan GEO MAPID Assisted"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Pelatihan MAPID 1-on-1: Site Selection untuk Ekspansi Outlet F&B",
    org: "mapid",
    year: "2026",
    category: "GIS",
    summary: "Sesi 1-on-1 selama 2 jam untuk perusahaan minuman di Kalimantan Selatan: fitur utama MAPID, site selection, dan site analysis untuk ekspansi outlet di Metropolitan Banjar Bakula, 10 September 2026.",
    impact: ["Materi: fitur utama, alur analisis lokasi, site selection, site analysis, dan toolbox", "Penjelasan dinilai jelas dan baik", "Masukan klien: fitur kolaborasi langsung di aplikasi dan tampilan kompetitor per area"],
    tags: ["GEO MAPID", "Site Selection", "Site Analysis", "Training"],
    image: "assets/foto/mapid-banjar-peta.jpg",
    photos: [
      ["assets/foto/mapid-banjar-peta.jpg", "Peta site selection Kota Banjarmasin di MAPID"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Scan to BIM Gedung Kementerian PU",
    org: "pu",
    year: "2025–2026",
    category: "BIM",
    summary: "Survei pemindaian laser dan pemodelan BIM gedung-gedung di kawasan Kementerian PU sebagai dasar manajemen aset digital.",
    impact: ["Model BIM untuk 8 gedung Kementerian PU dengan Autodesk Revit"],
    tags: ["Revit", "TLS", "Laser Scanning", "Asset Management"],
    image: "assets/foto/bim-1.jpg",
    photos: [
      ["assets/foto/bim-1.jpg", "Model BIM gedung Kementerian PU, 1 dari 8"],
      ["assets/foto/bim-2.jpg", "Model BIM gedung Kementerian PU, 2 dari 8"],
      ["assets/foto/bim-3.jpg", "Model BIM gedung Kementerian PU, 3 dari 8"],
      ["assets/foto/bim-4.jpg", "Model BIM gedung Kementerian PU, 4 dari 8"],
      ["assets/foto/bim-5.jpg", "Model BIM gedung Kementerian PU, 5 dari 8"],
      ["assets/foto/bim-6.jpg", "Model BIM gedung Kementerian PU, 6 dari 8"],
      ["assets/foto/bim-7.jpg", "Model BIM gedung Kementerian PU, 7 dari 8"],
      ["assets/foto/bim-8.jpg", "Model BIM gedung Kementerian PU, 8 dari 8"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Survei & Monitoring Drone, TLS & LiDAR – UNIPI dan Bendungan Ciawi",
    org: "pu",
    year: "2025–2026",
    category: "GIS",
    summary: "Pengambilan data drone, Terrestrial Laser Scanning, dan LiDAR untuk pembangunan UNIPI dan manajemen aset Bendungan Ciawi, termasuk monitoring dan evaluasi proyek gedung UNIPI oleh Direktorat Jenderal Prasarana Strategis dengan drone DJI Mavic 3 Pro.",
    impact: ["2 lokasi survei: kampus UNIPI dan Bendungan Ciawi", "Menghasilkan SOP pemantauan real-time dengan drone"],
    tags: ["UAV", "TLS", "LiDAR", "Survey", "Monitoring", "SOP"],
    image: "assets/foto/drone-1.jpg",
    photos: [
      ["assets/foto/drone-1.jpg", "Tim monitoring dan drone di proyek gedung UNIPI"],
      ["assets/foto/drone-2.jpg", "Pengoperasian drone di lapangan"],
      ["assets/foto/drone-3.jpg", "Peninjauan progres gedung"],
      ["assets/foto/drone-4.jpg", "Tim monitoring di lokasi proyek"],
      ["assets/foto/drone-5.jpg", "Menyimak hasil rekaman drone"],
      ["assets/foto/drone-6.jpg", "Rekaman drone ditayangkan di ruang rapat"],
      ["assets/foto/drone-7.jpg", "Rapat monitoring dan evaluasi"],
      ["assets/foto/drone-8.jpg", "Diskusi hasil monitoring"],
      ["assets/foto/drone-9.jpg", "Paparan proyek di ruang rapat"],
      ["assets/foto/drone-10.jpg", "Rapat di kantor proyek"]
    ],
    link: "https://lnkd.in/p/gVRzvwcV",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "Dashboard Routing & Facility Management Kawasan Kementerian PU",
    org: "pu",
    year: "2026",
    category: "Data",
    summary: "Purwarupa dashboard web untuk navigasi dalam gedung, tampilan 3D, dan pelaporan kerusakan fasilitas di kawasan Kementerian PU.",
    impact: [],
    tags: ["Web GIS", "Digital Twin", "Facility Management"],
    image: "assets/foto/routing-1.jpg",
    photos: [
      ["assets/foto/routing-1.jpg", "Menu utama dashboard Routing & Facility Management"],
      ["assets/foto/routing-2.jpg", "Tampilan 3D luar gedung kawasan"],
      ["assets/foto/routing-3.jpg", "Routing indoor dalam tampilan 3D"],
      ["assets/foto/routing-4.jpg", "Modul Facility Management: daftar dan kondisi aset"],
      ["assets/foto/routing-5.jpg", "Modul laporan kerusakan fasilitas"],
      ["assets/foto/routing-6.jpg", "Simulasi hunian gedung pada malam hari"]
    ],
    link: "workshop.html",
    linkLabel: "Coba purwarupanya"
  },
  {
    title: "GeoInnovation Award 2026 – Spatial Data Management with ArcGIS Enterprise",
    org: "pu",
    year: "2026",
    category: "GIS",
    summary: "Presentasi pengelolaan data spasial yang akuntabel dan efisien dengan ArcGIS Enterprise di Pusdatin Kementerian PU.",
    impact: [],
    tags: ["ArcGIS Enterprise", "Esri", "Spatial Data"],
    image: "assets/foto/geo-penghargaan.jpg",
    photos: [
      ["assets/foto/geo-penghargaan.jpg", "Kementerian Pekerjaan Umum menerima penghargaan di GeoInnovation 2026, 3 Desember 2026"],
      ["assets/foto/andreas.jpg", "Andreas berbicara di sesi GeoInnovation 2026"],
      ["assets/foto/geo-arcgis-pro.jpg", "Latihan Oriented Imagery di ArcGIS Pro, GeoInnovation 2026"],
      ["assets/foto/geo-digital-twin.jpg", "Digital twin hub di GeoInnovation 2026"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "ISF 2026: Masa Depan Infrastruktur Berkelanjutan",
    org: "lain",
    year: "2026",
    category: "Acara",
    summary: "Hadir di hari kedua Indonesia International Sustainability Forum, 7 Oktober 2026, terutama sesi Kemenko Infrastruktur tentang tanggul laut Pantura, solusi berbasis alam, dan sistem air terpadu.",
    impact: ["Rencana perlindungan pesisir 575 km dipaparkan di sesi ini"],
    tags: ["Sustainability", "Infrastructure", "AI"],
    image: "assets/foto/isf-1.jpg",
    photos: [
      ["assets/foto/isf-1.jpg", "Indonesia International Sustainability Forum 2026, sesi utama"],
      ["assets/foto/isf-2.jpg", "Paparan: air sebagai inti ketahanan"],
      ["assets/foto/isf-3.jpg", "Paparan: keberlanjutan dalam membangun kota dan infrastruktur"],
      ["assets/foto/isf-4.jpg", "Paparan: investasi yang memberi nilai jangka panjang"],
      ["assets/foto/isf-5.jpg", "Peta perlindungan pesisir Pantura Jawa"],
      ["assets/foto/isf-6.jpg", "Rencana tanggul laut Pantura Jawa sepanjang 575 km"],
      ["assets/foto/isf-7.jpg", "Paparan ketahanan air"],
      ["assets/foto/isf-8.jpg", "Paparan infrastruktur dan ketahanan jangka panjang"],
      ["assets/foto/isf-9.jpg", "Kampanye Ayo Muliakan Sungai"],
      ["assets/foto/isf-10.jpg", "Maket kota di area ISF 2026"],
      ["assets/foto/isf-11.jpg", "Robot humanoid di ISF 2026"],
      ["assets/foto/isf-12.jpg", "Area pameran ISF 2026"]
    ],
    link: "https://lnkd.in/p/g2AiUfJY",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "Malam Apresiasi APLUS 2024",
    org: "lain",
    year: "2024",
    category: "Acara",
    summary: "Menghadiri Appreciation Night APLUS di Hotel Mulia, Jakarta, bersama para arsitek mitra, membahas material bangunan berkelanjutan untuk pembangunan kota.",
    impact: [],
    tags: ["Material Bangunan", "Arsitektur", "Keberlanjutan"],
    image: "assets/foto/aplus-1.jpg",
    photos: [
      ["assets/foto/aplus-1.jpg", "Berfoto di depan dinding APLUS, Hotel Mulia Jakarta"],
      ["assets/foto/aplus-2.jpg", "Bersama peserta di Gala Dinner APLUS"]
    ],
    link: "https://lnkd.in/p/gYweUc3t",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "BricsCAD Solution Event",
    org: "pu",
    year: "2026",
    category: "Acara",
    summary: "Mewakili Pusdatin Kementerian PU pada acara BricsCAD dari ACA Pacific di Satrio Tower, 15 April 2026: TIN surface, alignment, grading, cut and fill, dan konversi point cloud ke model 3D.",
    impact: [],
    tags: ["BricsCAD", "BIM", "Civil Survey"],
    image: "assets/foto/bricscad-1.jpg",
    photos: [
      ["assets/foto/bricscad-1.jpg", "BricsCAD Solution Event di Satrio Tower, 15 April 2026"],
      ["assets/foto/bricscad-2.jpg", "Pemaparan BricsCAD oleh ACA Pacific"],
      ["assets/foto/bricscad-3.jpg", "Peserta BricsCAD Solution Event"],
      ["assets/foto/bricscad-4.jpg", "Demo pengolahan data di BricsCAD"],
      ["assets/foto/bricscad-5.jpg", "Materi BricsCAD dari ACA Pacific"]
    ],
    link: "https://lnkd.in/p/grFTwrqV",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "Moderator Lomba BIM 2026 Kementerian PU",
    org: "pu",
    year: "2026",
    category: "Acara",
    summary: "Memandu sesi presentasi finalis dari bidang jalan, bendungan, dan gedung, serta menyusun rekap skor akhir juri.",
    impact: ["11 finalis dipandu dalam satu hari penjurian"],
    tags: ["BIM", "Public Speaking"],
    image: "assets/foto/lomba-bim-1.jpg",
    photos: [
      ["assets/foto/lomba-bim-1.jpg", "Foto bersama di Lomba BIM PU 2026, 26 November 2026"],
      ["assets/foto/lomba-bim-2.jpg", "Sesi presentasi finalis Lomba BIM 2026"],
      ["assets/foto/lomba-bim-3.jpg", "Juri menyimak paparan finalis Lomba BIM 2026"],
      ["assets/foto/lomba-bim-4.jpg", "Persiapan paparan finalis Lomba BIM 2026"],
      ["assets/foto/lomba-bim-5.jpg", "Diskusi saat sesi Lomba BIM 2026"],
      ["assets/foto/lomba-bim-6.jpg", "Foto bersama tim penyelenggara Lomba BIM PU 2026"]
    ],
    link: "https://lnkd.in/p/gDGTsK_8",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "Smart Infrastructure: Spatial Analytics, Disaster Risk, and the Future of Digital Twin",
    org: "mapid",
    year: "2026",
    category: "Acara",
    summary: "Pembicara kelas tematik MAPID Academy lewat Zoom, 28–29 Maret 2026. Materinya analisis dampak bencana terhadap infrastruktur dengan GEO MAPID dan SIGI PU, sampai pengenalan digital twin.",
    impact: ["30 peserta", "77 slide materi untuk kelas dua hari"],
    tags: ["GEO MAPID", "SIGI PU", "Digital Twin", "Public Speaking"],
    image: "assets/foto/smart-sampul.jpg",
    photos: [
      ["assets/foto/smart-sampul.jpg", "Slide sampul kelas Smart Infrastructure, 28–29 Maret 2026"],
      ["assets/foto/smart-poster.jpg", "Poster kelas tematik MAPID Academy, 28–29 Maret 2026"],
      ["assets/foto/smart-geomapid.jpg", "Materi praktik: dashboard editor GEO MAPID"],
      ["assets/foto/smart-puconnect.jpg", "Materi digital twin: PU Connect"]
    ],
    link: "https://www.canva.com/design/DAGzzeeI6cs/ApEvTmS3n3fOHzT2bLCg5w/view",
    linkLabel: "Buka slide kelas (Canva)"
  },
  {
    title: "Pemateri Kebencanaan: Peran Data Spasial dalam Penanggulangan Bencana",
    org: "mapid",
    year: "2025",
    category: "Acara",
    summary: "Pembicara kelas tematik MAPID Academy tentang peta yang dibutuhkan sebelum, saat, dan setelah bencana, 29 Juni 2025.",
    impact: ["10 peserta", "7 jenis peta dibahas untuk 3 tahap bencana: pra, saat, dan pascabencana"],
    tags: ["Disaster Mapping", "GIS", "MAPID Academy", "Public Speaking"],
    image: "assets/foto/mapid-kelas-2.jpg",
    photos: [
      ["assets/foto/mapid-kelas-2.jpg", "Materi pemetaan pra, saat, dan pascabencana, MAPID Academy, 29 Juni 2025"],
      ["assets/foto/mapid-kelas-1.jpg", "Kelas tematik MAPID Academy, 29 Juni 2025"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Mentor Karier BluScape Incubation Program",
    org: "lain",
    year: "2025",
    category: "Acara",
    summary: "Dua sesi career mentoring lewat Zoom, 18 dan 28 Maret 2025, berbagi pengalaman karier, proyek, dan sertifikasi di bidang perencanaan kota.",
    impact: [],
    tags: ["Mentoring", "Urban Planning", "BluScape"],
    image: "assets/foto/bluscape-mentoring.jpg",
    photos: [["assets/foto/bluscape-mentoring.jpg", "Sampul materi mentoring BluScape, 18 Maret 2025"]],
    link: "",
    linkLabel: ""
  },
  {
    title: "Monitoring Proyek Jalan dan Jembatan SBSN",
    org: "pu",
    year: "2024–2025",
    category: "Planning",
    summary: "Pemantauan realisasi keuangan dan progres fisik paket pembangunan jalan dan jembatan yang dibiayai SBSN.",
    impact: [
      "245 paket dipantau pada 2024, 214 (87%) selesai tepat waktu",
      "Total anggaran yang dipantau Rp14,3 triliun",
      "135 dari 148 paket (91%) dokumen lengkap per Maret 2025"
    ],
    tags: ["Project Monitoring", "PMO", "Reporting"],
    image: "assets/foto/binamarga-1.jpg",
    photos: [
      ["assets/foto/binamarga-1.jpg", "Pemantauan lapangan proyek jalan"],
      ["assets/foto/binamarga-2.jpg", "Kunjungan lapangan bersama tim"],
      ["assets/foto/binamarga-3.jpg", "Rapat koordinasi di Kementerian PU, April 2025"],
      ["assets/foto/binamarga-4.jpg", "Bersama tim di Direktorat Jenderal Bina Marga"],
      ["assets/foto/binamarga-5.jpg", "Di kantor Direktorat Jenderal Bina Marga"]
    ],
    link: "https://lnkd.in/p/gvTPUhQh",
    linkLabel: "Baca post LinkedIn"
  },
  {
    title: "Jakarta Parking Reform Guideline",
    org: "itdp",
    year: "2023–2024",
    category: "Planning",
    summary: "Pedoman reformasi parkir terbitan ITDP Indonesia (Juli 2024). Sebagai magang, saya membantu penyusunannya dan membuat sendiri laporan hasil survei parkir kawasan Dukuh Atas.",
    impact: [
      "Inventarisasi parkir Dukuh Atas: 113 area parkir sempadan, 20 lahan parkir, dan 3 gedung parkir",
      "19 titik parkir liar di trotoar dipetakan",
      "Hitung pejalan kaki di 2 lokasi (Kuningan, Cawang)"
    ],
    tags: ["Transport Planning", "Parking Survey", "Policy"],
    image: "assets/foto/parkir-zona.jpg",
    photos: [
      ["assets/foto/parkir-zona.jpg", "Peta zona parkir Jakarta"],
      ["assets/foto/parkir-on-street.jpg", "Peta parkir di badan jalan (on-street)"],
      ["assets/foto/parkir-off-street.jpg", "Peta parkir di luar badan jalan (off-street)"],
      ["assets/foto/parkir-park-and-ride.jpg", "Peta lokasi park and ride dan jalur angkutan rel"],
      ["assets/foto/survei-off-street.jpg", "Hasil survei: jenis parkir off-street di Dukuh Atas"],
      ["assets/foto/survei-on-street.jpg", "Hasil survei: parkir on-street di Dukuh Atas"],
      ["assets/foto/survei-trotoar.jpg", "Hasil survei: parkir liar di trotoar Dukuh Atas"],
      ["assets/foto/survei-akses.jpg", "Hasil survei: akses fasilitas parkir di Dukuh Atas"]
    ],
    link: "",
    linkLabel: "",
    links: [
      ["assets/laporan/2024-survei-parkir-dukuh-atas.pdf", "Buka laporan hasil survei (PDF)"],
      ["https://itdp-indonesia.org/publication/pedoman-reformasi-parkir-jakarta/executive-summary-jakarta-parking-reform-guidelines/", "Pedoman resmi di situs ITDP"]
    ]
  },
  {
    title: "Survei Sampah & Limbah B3 Jakarta Utara",
    org: "dlh",
    year: "2023",
    category: "Planning",
    summary: "Survei lapangan untuk Dinas Lingkungan Hidup DKI Jakarta: sampling sampah dan limbah B3, survei warga, serta evaluasi fasilitas pengelolaan sampah di Jakarta Utara.",
    impact: ["10 hari survei lapangan, 16–25 Oktober 2023", "Responden dari kawasan berpendapatan rendah, menengah, dan tinggi"],
    tags: ["Survei Lapangan", "Sampling", "Limbah B3"],
    image: "assets/foto/dlh-1.jpg",
    photos: [
      ["assets/foto/dlh-1.jpg", "Tim survei di Rumah Maggot RW 17, Pegangsaan Dua, Kelapa Gading, Oktober 2023"]
    ],
    link: "",
    linkLabel: ""
  },
  {
    title: "Kajian Evaluasi Proyek Strategis Nasional dengan Perda RTRW dan RDTR",
    org: "kemendagri",
    year: "2022",
    category: "Planning",
    summary: "Menyandingkan status dan lokasi Proyek Strategis Nasional (PSN) dengan perda tata ruang provinsi serta kabupaten/kota. Dikerjakan saat kerja praktik di Ditjen Bina Pembangunan Daerah, Kementerian Dalam Negeri.",
    impact: [
      "82 halaman data PSN dan status tata ruang untuk 34 provinsi",
      "220 RDTR kabupaten/kota direkap per Agustus 2022",
      "Hasilnya dipakai di paparan Asistensi RDTR OSS Provinsi"
    ],
    tags: ["PSN", "RTRW", "RDTR", "Policy Analysis"],
    image: "assets/foto/psn-sebaran.jpg",
    photos: [
      ["assets/foto/psn-sebaran.jpg", "Sebaran dan jumlah PSN per provinsi"],
      ["assets/foto/psn-rdtr.jpg", "Sebaran dan jumlah RDTR per provinsi, Agustus 2022"],
      ["assets/foto/psn-banten.jpg", "Contoh halaman data: PSN di Provinsi Banten"],
      ["assets/foto/psn-tahap.jpg", "Tahap pengerjaan proyek"]
    ],
    link: "",
    linkLabel: "",
    links: [
      ["assets/laporan/2022-data-psn-56-2019.pdf", "Buka data PSN (PDF)"],
      ["assets/laporan/2022-rekap-kerja-praktik-kemendagri.pdf", "Buka rekap kerja praktik (PDF)"]
    ]
  },
  {
    title: "Redesain Kawasan Kebon Jeruk, Bandung (Tugas Akhir)",
    org: "itb",
    year: "2023",
    category: "Planning",
    summary: "Perancangan ulang kawasan Kebon Jeruk dengan sistem transportasi terintegrasi: analisis potensi-masalah, masterplan, citra 3D, dan video tapak.",
    impact: ["3 keluaran: masterplan, citra 3D, dan video tapak"],
    tags: ["Urban Design", "Masterplan", "SketchUp"],
    image: "assets/foto/kebonjeruk-transit.jpg",
    photos: [
      ["assets/foto/kebonjeruk-transit.jpg", "Gedung transit beratap hijau"],
      ["assets/foto/kebonjeruk-kawasan.jpg", "Tampilan seluruh kawasan"],
      ["assets/foto/kebonjeruk-masterplan.jpg", "Masterplan kawasan"],
      ["assets/foto/kebonjeruk-stasiun.jpg", "Stasiun kereta"],
      ["assets/foto/kebonjeruk-terminal.jpg", "Terminal bus"],
      ["assets/foto/kebonjeruk-halte.jpg", "Halte bus"]
    ],
    link: "",
    linkLabel: "",
    links: [["kebon-jeruk-video.html", "Tonton video tapak"], ["assets/laporan/kebonjeruk-paparan-ta.pdf", "Buka paparan tugas akhir (PDF)"]]
  },
  {
    title: "Setupatok Hills: Perancangan Taman Wisata",
    org: "itb",
    year: "2022",
    category: "Planning",
    summary: "Perancangan kawasan rekreasi dan olahraga berbasis edukasi di utara Waduk Setupatok. Tugas kelompok 6 orang, mata kuliah Perancangan Kota ITB.",
    impact: ["Tapak seluas 3,05 hektare", "10 zona dan fasilitas dirancang"],
    tags: ["Urban Design", "Site Plan", "3D"],
    image: "assets/foto/setupatok-kawasan.jpg",
    photos: [["assets/foto/setupatok-kawasan.jpg", "Visualisasi 3D kawasan Setupatok Hills"]],
    link: "",
    linkLabel: ""
  },
  {
    title: "Exquisite Residence: Rencana Tapak Perumahan",
    org: "itb",
    year: "2021",
    category: "Planning",
    summary: "Rencana tapak perumahan menengah di Serang, lengkap dengan hierarki jalan dan sarana lingkungan. Studio Perencanaan Tapak Perumahan ITB.",
    impact: ["Struktur 1 pusat, 3 subpusat, 9 pusat lingkungan", "3 tipe rumah, skala peta 1:1.000"],
    tags: ["Site Plan", "Housing", "AutoCAD"],
    image: "assets/foto/exquisite-tapak.jpg",
    photos: [["assets/foto/exquisite-tapak.jpg", "Peta rencana tapak Exquisite Residence, Serang"]],
    link: "",
    linkLabel: ""
  },
  {
    title: "Kajian Risiko Tsunami Kabupaten Sukabumi",
    org: "itb",
    year: "2021",
    category: "Planning",
    summary: "Analisis bahaya, kerentanan, kapasitas, dan jalur evakuasi tsunami di Palabuhanratu dan Simpenan. Tugas kelompok ITB.",
    impact: ["2 kecamatan dianalisis", "Waktu tiba 24 menit, genangan 3,7 meter", "Usulan 74 rambu evakuasi dan 39 rambu TEA"],
    tags: ["Disaster Risk", "GIS", "Evacuation"],
    image: "assets/foto/tsunami-evakuasi.jpg",
    photos: [["assets/foto/tsunami-evakuasi.jpg", "Peta jalur evakuasi tsunami"], ["assets/foto/tsunami-risiko.jpg", "Peta risiko bencana tsunami"], ["assets/foto/tsunami-genangan.jpg", "Peta zona kerendaman tsunami"]],
    link: "",
    linkLabel: ""
  },
  {
    title: "Konsolidasi Lahan Kelurahan Ciroyom, Bandung",
    org: "itb",
    year: "2021",
    category: "Planning",
    summary: "Penataan permukiman padat lewat konsolidasi lahan dan rumah susun, termasuk perhitungan pembiayaan. Tugas kelompok 6 orang, Pengembangan Lahan ITB.",
    impact: ["Lahan 5,22 hektare ditata", "600 unit rumah susun direncanakan", "STUP 62%"],
    tags: ["Land Consolidation", "Housing", "Feasibility"],
    image: "assets/foto/ciroyom-rancangan.jpg",
    photos: [["assets/foto/ciroyom-rancangan.jpg", "Rancangan konsolidasi lahan Ciroyom"], ["assets/foto/ciroyom-delineasi.jpg", "Delineasi wilayah konsolidasi"]],
    link: "",
    linkLabel: ""
  },
  {
    title: "Pariwisata Pesisir Berkelanjutan di Pantai Ancol",
    org: "itb",
    year: "2021",
    category: "Planning",
    summary: "Kajian pengembangan wisata pantai Ancol dalam menghadapi kenaikan muka air laut, dengan analisis SWOT dan rekomendasi. Tugas kelompok 5 orang, ITB.",
    impact: ["Kajian atas ±6,5 km garis pantai", "4 rekomendasi pengembangan"],
    tags: ["Tourism", "Coastal", "SWOT"],
    image: "assets/foto/ancol-sampul.jpg",
    photos: [["assets/foto/ancol-sampul.jpg", "Sampul paparan pariwisata pesisir Pantai Ancol"]],
    link: "",
    linkLabel: ""
  }
];

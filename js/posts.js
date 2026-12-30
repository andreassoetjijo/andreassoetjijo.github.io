/*
  DAFTAR POSTING LINKEDIN
  ---------------------------------------------------------------
  Untuk menambah posting baru: salin satu blok { ... }, tempel di
  paling atas daftar, lalu ubah isinya.

  Kolom:
    title   : judul posting (wajib)
    date    : bulan dan tahun, misal "Jul 2025"
    summary : satu kalimat tentang isi posting
    code    : nomor posting, misal "006". Berkasnya di assets/posting/:
              gambar slide 006-1.webp, 006-2.webp, dan seterusnya
              (slide 1 menjadi sampul), serta PDF Linkedin_006.pdf
    slides  : jumlah slide
*/
const POSTS = [
  {
    title: "Reviving the Dormant Rails of West Java",
    date: "Des 2026",
    summary: "Sejarah, data, biaya, dan rencana pengaktifan kembali jalur kereta Jawa Barat yang tidak beroperasi.",
    code: "003",
    bidang: "Planning",
    slides: 13
  },
  {
    title: "Ministry of Public Works Budget 2025–2026",
    date: "Jul 2025",
    summary: "Realisasi anggaran per Juni 2025, anggaran 2026, dan program prioritas tiga direktorat jenderal.",
    code: "006",
    bidang: "Planning",
    slides: 7
  },
  {
    title: "National Road Condition",
    date: "Apr 2025",
    summary: "Kondisi jalan nasional per 31 Desember 2024, kendala utama proyek, dan anggaran jalan 2025.",
    code: "005",
    bidang: "Planning",
    slides: 8
  },
  {
    title: "National Transport Day 2025",
    date: "Apr 2025",
    summary: "Pendanaan, penegakan aturan, dan perencanaan yang dibutuhkan transportasi publik, dengan studi kasus Jakarta.",
    code: "004",
    bidang: "Planning",
    slides: 11
  },
  {
    title: "Exploring Innovation in GIS: MAPID Ramadhan Connect",
    date: "Mar 2025",
    summary: "Pemilihan lokasi dengan AI dan data spasial, memakai OpenStreetMap dan GEO MAPID.",
    code: "002",
    bidang: "GIS",
    slides: 9
  },
  {
    title: "Preserving Local Design Heritage: Andy Rahman’s Perspective",
    date: "Feb 2025",
    summary: "Tata ruang rumah Jawa, material lokal, dan bata interlock dari pameran Nava Sajiva.",
    code: "001",
    bidang: "Planning",
    slides: 11
  }
];

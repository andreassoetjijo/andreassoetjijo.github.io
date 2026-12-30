/* Halaman Pengalaman: baris ringkas dan pratinjau foto per periode.
   Untuk mengganti foto: ubah daftar di bawah (kunci = teks tanggal pada .when). */
(function () {
  var FOTO = {
    'Jul 2025 – Des 2026': [['bim-1', 'Model BIM gedung Kementerian PU'], ['drone-1', 'Survei drone di proyek gedung UNIPI'], ['lomba-bim-1', 'Lomba BIM PU 2026'], ['drone-2', 'Pengoperasian drone di lapangan'], ['geo-penghargaan', 'GeoInnovation 2026']],
    'Mei 2024 – Jul 2025': [['binamarga-1', 'Pemantauan lapangan proyek jalan'], ['binamarga-2', 'Kunjungan lapangan bersama tim'], ['binamarga-3', 'Rapat koordinasi di Kementerian PU'], ['binamarga-4', 'Bersama tim di Ditjen Bina Marga']],
    'Sep 2024 – Sep 2026': [['mapid-kelas-2', 'Pemateri kebencanaan MAPID Academy'], ['smart-sampul', 'Kelas Smart Infrastructure', 1], ['mapid-kelas-1', 'Kelas tematik MAPID Academy'], ['smart-puconnect', 'Materi digital twin', 1]],
    'Mar 2025': [['bluscape-mentoring', 'Mentoring karier BluScape', 1]],
    'Nov 2023 – Mei 2024': [['parkir-zona', 'Peta zona parkir Jakarta', 1], ['survei-off-street', 'Survei parkir off-street Dukuh Atas', 1], ['parkir-on-street', 'Peta parkir on-street Jakarta', 1], ['survei-akses', 'Survei akses parkir Dukuh Atas', 1]],
    'Okt 2023': [['dlh-1', 'Foto bersama di Rumah Maggot RW 17 Pegangsaan Dua']],
    'Jun – Agu 2022': [['psn-sebaran', 'Sebaran PSN per provinsi', 1], ['psn-banten', 'PSN di Provinsi Banten', 1], ['psn-rdtr', 'Sebaran RDTR per provinsi', 1], ['psn-tahap', 'Tahap pengerjaan proyek', 1]]
  };
  var diam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  [].forEach.call(document.querySelectorAll('#experience .stop'), function (stop, urut) {
    var kiri = stop.firstElementChild, kanan = stop.lastElementChild;
    var kapan = kiri.querySelector('.when').textContent.trim();
    var angka = kanan.querySelector('ul.angka'), kerja = kanan.querySelector('ul.kerja'), lagi = kanan.querySelector('details.lagi');
    stop.classList.add('xp');

    // Kartu putih, tombol selengkapnya, dan label hijau dalam satu baris
    if (angka && kerja && lagi) {
      var baris = document.createElement('div');
      baris.className = 'xp-baris';
      kanan.insertBefore(baris, angka);
      baris.appendChild(angka);
      baris.appendChild(kerja);
      var li = document.createElement('li');
      li.className = 'xp-more';
      li.innerHTML = '<button type="button" aria-expanded="false"><span class="buka">Lihat selengkapnya</span><span class="tutup">Tutup rincian</span></button>';
      angka.appendChild(li);
      var tombol = li.firstChild;
      tombol.addEventListener('click', function () { lagi.open = !lagi.open; });
      lagi.addEventListener('toggle', function () { tombol.setAttribute('aria-expanded', lagi.open); });
    }

    // Pratinjau foto yang berganti dengan efek memudar
    var daftar = FOTO[kapan];
    if (!daftar) return;
    var kotak = document.createElement('button');
    kotak.type = 'button';
    kotak.className = 'xp-foto';
    kotak.innerHTML = daftar.map(function (f, i) {
      return '<img src="assets/foto/' + f[0] + '.jpg" alt="' + f[1] + '" loading="lazy" class="' + (i ? '' : 'aktif') + (f[2] ? ' utuh' : '') + '">';
    }).join('');
    kiri.appendChild(kotak);
    var img = kotak.querySelectorAll('img'), ke = 0, tahan = false;
    function pilih(n) {
      img[ke].classList.remove('aktif');
      ke = n;
      img[ke].classList.add('aktif');
      kotak.setAttribute('data-lembar', img[ke].getAttribute('src'));
      kotak.setAttribute('data-ket', img[ke].alt);
      kotak.setAttribute('aria-label', 'Perbesar foto: ' + img[ke].alt);
    }
    pilih(0);
    kotak.addEventListener('mouseenter', function () { tahan = true; });
    kotak.addEventListener('mouseleave', function () { tahan = false; });
    if (diam || img.length < 2) return;
    setTimeout(function () {
      setInterval(function () { if (!tahan && !document.hidden) pilih((ke + 1) % img.length); }, 3500);
    }, urut * 500);
  });
})();

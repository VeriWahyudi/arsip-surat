// DATA CONTOH. Semua nama, nomor, dan instansi di file ini fiktif.
// Untuk menambah surat: salin satu blok { ... }, tempel di bawahnya, lalu ubah isinya.
// Format tanggal: TAHUN-BULAN-HARI. Jenis: "Masuk" atau "Keluar".
// Jangan masukkan surat asli, karena file ini bisa dibaca siapa saja di internet.

const DATA_SURAT = [
  {
    id: 1,
    nomor: "045/MC/VIII/2026",
    tanggal: "2026-08-05",
    jenis: "Keluar",
    kategori: "Kesiswaan",
    pihak: "Orang tua/wali siswa kelas VII",
    perihal: "Undangan Pertemuan Orang Tua Siswa",
    isi: "Kami mengundang Bapak/Ibu orang tua siswa kelas VII untuk hadir pada pertemuan awal tahun pelajaran. Acara diadakan pada Rabu, 12 Agustus 2026, pukul 09.00 WIB, di aula madrasah. Agenda pertemuan adalah pengenalan wali kelas, tata tertib siswa, dan program belajar semester ganjil."
  },
  {
    id: 2,
    nomor: "048/MC/VIII/2026",
    tanggal: "2026-08-18",
    jenis: "Keluar",
    kategori: "Umum",
    pihak: "Pengurus Komite Madrasah",
    perihal: "Undangan Rapat Komite Madrasah",
    isi: "Kami mengundang pengurus komite untuk mengikuti rapat pada Senin, 24 Agustus 2026, pukul 13.30 WIB, di ruang guru. Rapat membahas rencana perbaikan atap ruang kelas dan jadwal kerja bakti."
  },
  {
    id: 3,
    nomor: "052/MC/IX/2026",
    tanggal: "2026-09-02",
    jenis: "Keluar",
    kategori: "Kepegawaian",
    pihak: "Guru A (nama contoh)",
    perihal: "Surat Tugas Pelatihan Kurikulum",
    isi: "Kepala madrasah menugaskan Guru A, pengajar Matematika, untuk mengikuti pelatihan penyusunan modul ajar. Pelatihan berlangsung pada 7 sampai 9 September 2026 di Balai Pelatihan Contoh. Setelah kegiatan selesai, yang bersangkutan wajib menyerahkan laporan tertulis."
  },
  {
    id: 4,
    nomor: "117/DC/IX/2026",
    tanggal: "2026-09-10",
    jenis: "Masuk",
    kategori: "Kesiswaan",
    pihak: "Panitia Olimpiade Sains Contoh",
    perihal: "Undangan Lomba Olimpiade Sains",
    isi: "Panitia mengundang madrasah untuk mengirimkan paling banyak tiga siswa pada olimpiade sains tingkat kabupaten. Lomba diadakan pada Sabtu, 3 Oktober 2026. Pendaftaran ditutup pada 25 September 2026 dan tidak dipungut biaya."
  },
  {
    id: 5,
    nomor: "203/PKC/IX/2026",
    tanggal: "2026-09-15",
    jenis: "Masuk",
    kategori: "Kesiswaan",
    pihak: "Puskesmas Contoh",
    perihal: "Pemberitahuan Pemeriksaan Kesehatan Siswa",
    isi: "Puskesmas akan melaksanakan pemeriksaan kesehatan berkala untuk siswa kelas VII pada Selasa, 22 September 2026, mulai pukul 08.00 WIB. Pemeriksaan meliputi tinggi badan, berat badan, penglihatan, dan kesehatan gigi. Madrasah diminta menyiapkan satu ruang kelas."
  },
  {
    id: 6,
    nomor: "061/MC/X/2026",
    tanggal: "2026-10-06",
    jenis: "Keluar",
    kategori: "Kesiswaan",
    pihak: "Siswa B (nama contoh)",
    perihal: "Surat Keterangan Aktif Belajar",
    isi: "Kepala madrasah menerangkan bahwa Siswa B benar terdaftar sebagai siswa aktif kelas VIII pada tahun pelajaran 2026/2027. Surat keterangan ini dibuat untuk melengkapi persyaratan pengajuan beasiswa."
  },
  {
    id: 7,
    nomor: "310/KC/X/2026",
    tanggal: "2026-10-12",
    jenis: "Masuk",
    kategori: "Keuangan",
    pihak: "Kantor Pembina Madrasah Contoh",
    perihal: "Permintaan Laporan Penggunaan Dana BOS",
    isi: "Madrasah diminta menyampaikan laporan penggunaan dana BOS semester ganjil paling lambat 30 Oktober 2026. Laporan dilengkapi dengan buku kas umum dan salinan bukti pengeluaran."
  },
  {
    id: 8,
    nomor: "066/MC/X/2026",
    tanggal: "2026-10-28",
    jenis: "Keluar",
    kategori: "Keuangan",
    pihak: "Kantor Pembina Madrasah Contoh",
    perihal: "Pengantar Laporan Dana BOS",
    isi: "Bersama surat ini kami sampaikan laporan penggunaan dana BOS semester ganjil. Berkas terdiri atas satu jilid laporan, buku kas umum, dan salinan bukti pengeluaran, sebagai tindak lanjut surat nomor 310/KC/X/2026."
  },
  {
    id: 9,
    nomor: "088/UC/XI/2026",
    tanggal: "2026-11-04",
    jenis: "Masuk",
    kategori: "Umum",
    pihak: "Universitas Contoh",
    perihal: "Permohonan Izin Penelitian Mahasiswa",
    isi: "Universitas memohon izin bagi seorang mahasiswa program studi Teknik Informatika untuk melakukan penelitian skripsi di bagian tata usaha madrasah. Penelitian direncanakan berlangsung pada 16 November sampai 16 Desember 2026 dengan topik pengelolaan arsip surat."
  },
  {
    id: 10,
    nomor: "074/MC/XI/2026",
    tanggal: "2026-11-23",
    jenis: "Keluar",
    kategori: "Kesiswaan",
    pihak: "Orang tua/wali siswa",
    perihal: "Pemberitahuan Libur dan Pembagian Rapor",
    isi: "Kami memberitahukan bahwa rapor semester ganjil dibagikan pada Sabtu, 19 Desember 2026, pukul 08.00 WIB, dan diambil oleh orang tua atau wali. Libur semester berlangsung pada 21 Desember 2026 sampai 2 Januari 2027. Siswa masuk kembali pada Senin, 4 Januari 2027."
  }
];

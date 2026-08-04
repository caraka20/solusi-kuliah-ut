export const programGroups = [
  {
    faculty: "Fakultas Ekonomi dan Bisnis (FEB)",
    programs: [
      "S1 Manajemen",
      "S1 Ekonomi Pembangunan",
      "S1 Ekonomi Syariah",
      "S1 Akuntansi",
      "S1 Akuntansi Keuangan Publik",
      "S1 Pariwisata",
      "S1 Kewirausahaan"
    ]
  },
  {
    faculty: "Fakultas Hukum, Ilmu Sosial, dan Ilmu Politik (FHISIP)",
    programs: [
      "S1 Hukum",
      "S1 Administrasi Publik",
      "S1 Administrasi Bisnis",
      "S1 Ilmu Pemerintahan",
      "S1 Ilmu Komunikasi",
      "S1 Perpustakaan dan Sains Informasi",
      "S1 Sosiologi",
      "S1 Sastra Inggris Bidang Minat Penerjemahan",
      "D3 Perpajakan",
      "D4 Kearsipan"
    ]
  },
  {
    faculty: "Program Studi Tambahan",
    programs: [
      "S1 Pendidikan Guru Sekolah Dasar (PGSD)",
      "S1 Pendidikan Guru Pendidikan Anak Usia Dini (PGPAUD)",
      "S1 Agribisnis",
      "S1 Sistem Informasi"
    ]
  }
] as const;

export const programs = programGroups.flatMap((group) => [...group.programs]);

export type ServiceId =
  | "tuton"
  | "diskusi"
  | "tugas"
  | "karil"
  | "metopen";

export type Service = {
  id: ServiceId;

  name: string;
  eyebrow: string;
  description: string;

  href: string;
  ctaLabel: string;

  homeTitle: string;
  homeSubtitle: string;
  homeDescription: string;
  homeHighlights: string[];

  normalPrice: number;
  promoPrice: number;

  payment: string;

  quota?: number;
  maxCredits?: number;

  features: string[];
  note: string;
};

export const services: Service[] = [
  {
    id: "tuton",

    name:
      "Paket Tuton Lengkap 1 Semester",

    eyebrow:
      "Layanan satu semester",

    description:
      "Layanan penyusunan Jawaban Diskusi dan Tugas, pengingat jadwal aktivitas, konsultasi materi, serta revisi Jawaban selama satu semester hingga maksimal 24 SKS.",

    href: "/tuton",

    ctaLabel:
      "Lihat Paket Tuton",

    homeTitle:
      "Tuton Lengkap",

    homeSubtitle:
      "Layanan 1 Semester",

    homeDescription:
      "Bantuan penyusunan Jawaban Diskusi dan Tugas Tuton, pengingat jadwal Sesi 1–8, konsultasi materi, dan revisi selama satu semester.",

    homeHighlights: [
      "Kalender aktivitas Tuton Sesi 1–8",
      "Pengerjaan Diskusi Sesi 1, 2, 4, 6, dan 8",
      "Pengerjaan Tugas pada Sesi 3, 5, dan 7",
      "Konsultasi materi hingga 24 SKS",
      "Perbaikan dan revisi Jawaban",
      "Akun tetap dipegang mahasiswa",
    ],

    normalPrice:
      4_000_000,

    promoPrice:
      1_500_000,

    payment:
      "DP 50% di awal, pelunasan mengikuti ketentuan layanan yang disepakati.",

    quota: 10,

    maxCredits: 24,

    features: [
      "Pemetaan jadwal aktivitas Tuton Sesi 1–8",
      "Bantuan penyusunan Jawaban Diskusi Sesi 1, 2, 4, 6, dan 8",
      "Bantuan penyusunan Jawaban Tugas pada Sesi 3, 5, dan 7",
      "Konsultasi materi untuk seluruh mata kuliah hingga maksimal 24 SKS",
      "Penyusunan berdasarkan soal, BMP, dan referensi yang relevan",
      "Perbaikan struktur, argumentasi, bahasa, dan referensi",
      "Revisi Jawaban sesuai catatan tutor selama periode layanan",
      "Rekap progres aktivitas selama satu semester",
      "Akun dan password tetap berada dalam kendali mahasiswa",
      "Konsultasi WhatsApp selama periode layanan",
    ],

    note:
      "Mahasiswa tetap bertanggung jawab atas kehadiran, aktivitas langsung, penyesuaian akhir, keaslian pekerjaan, dan pengumpulan tugas sesuai ketentuan akademik Universitas Terbuka. Nilai akhir sepenuhnya menjadi kewenangan tutor dan UT.",
  },

  {
    id: "diskusi",

    name:
      "Paket 1 Sesi Diskusi",

    eyebrow:
      "Layanan satuan",

    description:
      "Bantuan penyusunan Jawaban seluruh Diskusi dalam satu sesi untuk mata kuliah customer hingga maksimal 24 SKS.",

    href: "/tuton",

    ctaLabel:
      "Lihat Paket Diskusi",

    homeTitle:
      "Paket Diskusi",

    homeSubtitle:
      "Satu Sesi Diskusi",

    homeDescription:
      "Bantuan penyusunan Jawaban seluruh Diskusi pada satu sesi untuk mata kuliah customer hingga maksimal 24 SKS.",

    homeHighlights: [
      "Berlaku untuk satu sesi Diskusi",
      "Maksimal hingga 24 SKS",
      "Jawaban sesuai pertanyaan tutor",
      "Konsep dan referensi pendukung",
      "Penyuntingan bahasa",
      "Revisi Jawaban sesuai ketentuan",
    ],

    normalPrice:
      150_000,

    promoPrice:
      100_000,

    payment:
      "Lunas di awal.",

    maxCredits: 24,

    features: [
      "Berlaku untuk satu sesi Diskusi",
      "Mencakup mata kuliah customer hingga maksimal 24 SKS",
      "Penyusunan Jawaban jawaban sesuai pertanyaan dan instruksi tutor",
      "Penggunaan konsep dari BMP atau referensi relevan",
      "Penyuntingan argumentasi, bahasa, dan struktur jawaban",
      "Revisi Jawaban sesuai catatan dan ketentuan layanan",
    ],

    note:
      "Diskusi reguler umumnya berada pada Sesi 1, 2, 4, 6, dan 8. Mahasiswa tetap meninjau, menyesuaikan, dan mengumpulkan jawaban melalui akun masing-masing.",
  },

  {
    id: "tugas",

    name:
      "Paket 1 Sesi Tugas",

    eyebrow:
      "Layanan satuan",

    description:
      "Bantuan penyusunan Jawaban seluruh Tugas dalam satu sesi tugas untuk mata kuliah customer hingga maksimal 24 SKS.",

    href: "/tuton",

    ctaLabel:
      "Lihat Paket Tugas",

    homeTitle:
      "Paket Tugas",

    homeSubtitle:
      "Satu Sesi Tugas",

    homeDescription:
      "Bantuan penyusunan Jawaban seluruh Tugas pada satu sesi untuk mata kuliah customer hingga maksimal 24 SKS.",

    homeHighlights: [
      "Tugas 1, Tugas 2, atau Tugas 3",
      "Maksimal hingga 24 SKS",
      "Jawaban sesuai soal tutor",
      "Struktur sistematis",
      "Referensi relevan",
      "Revisi Jawaban sesuai ketentuan",
    ],

    normalPrice:
      250_000,

    promoPrice:
      200_000,

    payment:
      "Lunas di awal.",

    maxCredits: 24,

    features: [
      "Berlaku untuk satu sesi Tugas",
      "Tugas 1 pada Sesi 3, Tugas 2 pada Sesi 5, atau Tugas 3 pada Sesi 7",
      "Mencakup mata kuliah customer hingga maksimal 24 SKS",
      "Penyusunan Jawaban berdasarkan soal dan instruksi tutor",
      "Penyusunan jawaban secara runtut dan sistematis",
      "Pencarian serta penyelarasan referensi yang relevan",
      "Penyuntingan bahasa, format, dan sitasi",
      "Revisi Jawaban sesuai ketentuan layanan",
    ],

    note:
      "Bahan, tingkat kesulitan, dan deadline diperiksa terlebih dahulu. Mahasiswa tetap bertanggung jawab meninjau, menyesuaikan, serta mengumpulkan pekerjaan sendiri.",
  },

  {
    id: "karil",

    name:
      "Jasa Penyusunan KARIL",

    eyebrow:
      "Artikel Ilmiah UT",

    description:
      "Bimbingan teknis dan penyusunan naskah KARIL mulai dari konsultasi judul, struktur artikel, penggunaan referensi, penyuntingan, sampai revisi.",

    href: "/karil",

    ctaLabel:
      "Lihat Layanan KARIL",

    homeTitle:
      "KARIL",

    homeSubtitle:
      "Artikel Ilmiah UT",

    homeDescription:
      "Bimbingan teknis dan penyusunan KARIL mulai dari rangkaian Tugas 1–4, konsultasi judul, struktur artikel, referensi, hingga revisi.",

    homeHighlights: [
      "Bimbingan rangkaian Tugas KARIL 1–4",
      "Konsultasi dan alternatif judul",
      "Judul dan abstrak",
      "Pendahuluan dan metode penelitian",
      "Hasil, pembahasan, dan penutup",
      "Sitasi dan daftar pustaka",
      "Pemeriksaan similarity",
      "Revisi berdasarkan catatan tutor",
    ],

    normalPrice:
      3_000_000,

    promoPrice:
      1_000_000,

    payment:
      "DP 50% di awal, pelunasan mengikuti ketentuan layanan yang disepakati.",

    quota: 10,

    features: [
      "Bimbingan rangkaian Tugas KARIL 1–4",
      "Konsultasi topik dan alternatif judul",
      "Penyusunan kerangka artikel ilmiah",
      "Judul dan abstrak",
      "Pendahuluan",
      "Metode penelitian",
      "Hasil dan pembahasan",
      "Simpulan dan saran",
      "Penyelarasan sitasi dan daftar pustaka",
      "Pemeriksaan similarity dan penyuntingan orisinalitas",
      "Penyuntingan gaya bahasa agar lebih natural dan konsisten",
      "Revisi berdasarkan arahan tutor selama periode layanan",
      "Tersedia untuk berbagai program studi sesuai ketersediaan bidang",
    ],

    note:
      "Similarity dan skor alat pendeteksi AI dapat berbeda menurut platform, basis data, dan metode pemeriksaan. Karena itu, hasil alat pihak ketiga tidak dijamin sebagai angka mutlak. Mahasiswa tetap wajib memahami dan mempertanggungjawabkan isi naskah.",
  },

  {
    id: "metopen",

    name:
      "Jasa Penyusunan Metode Penelitian",

    eyebrow:
      "Proposal Penelitian UT",

    description:
      "Bimbingan teknis dan penyusunan proposal Metode Penelitian agar judul, masalah, teori, metode, dan referensi tersusun logis serta konsisten.",

    href:
      "/metode-penelitian",

    ctaLabel:
      "Lihat Layanan Metopen",

    homeTitle:
      "Metode Penelitian",

    homeSubtitle:
      "Proposal Penelitian UT",

    homeDescription:
      "Bimbingan teknis dan penyusunan proposal mulai dari konsultasi judul, pendahuluan, kajian pustaka, metode, sampai daftar pustaka.",

    homeHighlights: [
      "Konsultasi dan alternatif judul",
      "Daftar isi dan abstrak",
      "Pendahuluan",
      "Kajian pustaka",
      "Metode penelitian",
      "Penyelarasan daftar pustaka",
      "Pemeriksaan similarity",
      "Revisi berdasarkan arahan tutor",
    ],

    normalPrice:
      3_000_000,

    promoPrice:
      1_000_000,

    payment:
      "DP 50% di awal, pelunasan mengikuti ketentuan layanan yang disepakati.",

    quota: 10,

    features: [
      "Konsultasi topik dan alternatif judul penelitian",
      "Penyusunan sistematika proposal",
      "Daftar isi",
      "Abstrak",
      "Pendahuluan",
      "Kajian pustaka",
      "Metode penelitian",
      "Penyelarasan sitasi dan daftar pustaka",
      "Penyesuaian variabel atau fokus penelitian",
      "Pemeriksaan similarity dan penyuntingan orisinalitas",
      "Penyuntingan gaya bahasa agar lebih natural dan konsisten",
      "Revisi berdasarkan arahan tutor selama periode layanan",
      "Tersedia untuk berbagai program studi sesuai ketersediaan bidang",
    ],

    note:
      "Struktur akhir tetap mengikuti pedoman mata kuliah dan instruksi tutor. Hasil similarity atau alat pendeteksi AI dapat berbeda antarplatform dan tidak dijamin sebagai angka mutlak.",
  },
];

export const featuredService =
  services.find(
    (service) =>
      service.id === "tuton",
  )!;

export const singleServices =
  services.filter((service) =>
    ["diskusi", "tugas"].includes(
      service.id,
    ),
  );
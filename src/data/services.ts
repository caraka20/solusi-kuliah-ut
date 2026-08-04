export type ServiceId = "tuton" | "diskusi" | "tugas" | "karil" | "metopen";

export type Service = {
  id: ServiceId;
  name: string;
  eyebrow: string;
  description: string;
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
    name: "Paket Tuton Lengkap 1 Semester",
    eyebrow: "Pilihan utama",
    description:
      "Pendampingan terjadwal untuk seluruh mata kuliah dalam satu semester hingga maksimal 24 SKS.",
    normalPrice: 2_000_000,
    promoPrice: 1_500_000,
    payment: "DP 50% di awal, pelunasan setelah periode pendampingan selesai.",
    quota: 10,
    maxCredits: 24,
    features: [
      "Pendampingan Diskusi Tuton Sesi 1-8",
      "Pendampingan dan review Tugas 1-3",
      "Pembahasan berdasarkan BMP atau referensi relevan",
      "Rekap progres yang dapat dicek customer kapan saja",
      "Akun e-learning tetap dapat diakses customer dan sandi tidak diubah",
      "Free revisi sesuai ketentuan sampai deadline",
      "Konsultasi WhatsApp selama satu semester"
    ],
    note:
      "Akun tetap dipegang customer. Kehadiran, TUWEB, dan pengumpulan tetap dilakukan sendiri oleh mahasiswa."
  },
  {
    id: "diskusi",
    name: "Paket 1 Sesi Diskusi",
    eyebrow: "Paket satuan",
    description:
      "Pendampingan satu sesi diskusi untuk seluruh mata kuliah hingga maksimal 24 SKS.",
    normalPrice: 150_000,
    promoPrice: 100_000,
    payment: "Lunas di awal.",
    maxCredits: 24,
    features: [
      "Semua mata kuliah dalam satu sesi",
      "Kerangka jawaban dan konsep pendukung",
      "Review relevansi terhadap instruksi",
      "Free revisi sesuai ketentuan"
    ],
    note: "Pesanan sekitar satu jam sebelum deadline dapat ditolak."
  },
  {
    id: "tugas",
    name: "Paket 1 Sesi Tugas",
    eyebrow: "Paket satuan",
    description:
      "Pendampingan satu periode tugas untuk seluruh mata kuliah hingga maksimal 24 SKS.",
    normalPrice: 250_000,
    promoPrice: 200_000,
    payment: "Lunas di awal.",
    maxCredits: 24,
    features: [
      "Semua mata kuliah dalam satu periode tugas",
      "Struktur jawaban yang rapi dan sistematis",
      "Review referensi, bahasa, dan format",
      "Free revisi sesuai ketentuan"
    ],
    note: "Harga final dikonfirmasi setelah bahan dan deadline diperiksa."
  },
  {
    id: "karil",
    name: "Pendampingan KARIL",
    eyebrow: "Artikel ilmiah",
    description:
      "Pendampingan Tugas 1-4, struktur artikel, referensi, penyuntingan, dan revisi.",
    normalPrice: 1_500_000,
    promoPrice: 1_000_000,
    payment: "DP 50% di awal, pelunasan setelah pendampingan selesai.",
    quota: 10,
    features: [
      "Pendampingan Tugas KARIL 1-4",
      "Konsultasi topik dan judul",
      "Review struktur, sitasi, dan daftar pustaka",
      "Pemeriksaan similarity dengan target di bawah 30%",
      "Free revisi sesuai arahan tutor sampai deadline"
    ],
    note: "TUWEB dan pengumpulan tetap dilakukan sendiri oleh mahasiswa."
  },
  {
    id: "metopen",
    name: "Pendampingan Metode Penelitian",
    eyebrow: "Penelitian lebih terarah",
    description:
      "Pendampingan topik, rumusan masalah, kerangka berpikir, metode, dan teknik analisis.",
    normalPrice: 1_000_000,
    promoPrice: 750_000,
    payment: "DP 50% di awal, pelunasan setelah pendampingan selesai.",
    quota: 10,
    features: [
      "Konsultasi topik sesuai bidang studi",
      "Rumusan masalah, tujuan, dan kerangka berpikir",
      "Variabel atau fokus penelitian",
      "Populasi, sampel, instrumen, dan teknik analisis",
      "Pemeriksaan similarity dengan target di bawah 30%",
      "Free revisi sesuai arahan tutor sampai deadline"
    ],
    note: "Hasil similarity dapat berbeda bergantung pada sistem dan basis data pemeriksa."
  }
];

export const featuredService = services[0];
export const singleServices = services.filter((service) =>
  ["diskusi", "tugas"].includes(service.id)
);

export const siteConfig = {
  brandName: "Solusi Kuliah UT",
  seoTitle: "Jasa Tugas UT",
  slogan: "Kuliah Lebih Terarah, Tugas Lebih Mudah.",
  description:
    "Jasa Tugas UT untuk pendampingan Tuton lengkap, KARIL, dan Metode Penelitian. Melayani berbagai program studi, didukung tim alumni UT, harga fleksibel, dan konsultasi cepat via WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jasatugas.mhsut.com",
  whatsappNumber: "6285171098392",
  whatsappDisplay: "0851-7109-8392",
  email: "akkajoki@gmail.com",
  tiktokHandle: "@infotentangut",
  tiktokUrl: "https://www.tiktok.com/@infotentangut",
  hours: "Setiap hari, 08.00-22.00 WIB",
  since: 2022,
  stats: [
    { value: "5.000+", label: "Pesanan selesai" },
    { value: "7.000+", label: "Percakapan pelanggan" },
    { value: "50+", label: "Bukti nilai Tuton" },
    { value: "50+", label: "Testimoni chat" }
  ]
} as const;

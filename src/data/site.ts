export const siteConfig = {
  brandName:
    "Solusi Kuliah UT",

  seoTitle:
    "Jasa Tugas UT | Tuton, KARIL & Metode Penelitian",

  slogan:
    "Tuton, KARIL & Metopen Lebih Terarah.",

  description:
    "Jasa Tugas UT untuk kebutuhan Tuton, KARIL, dan Metode Penelitian mahasiswa Universitas Terbuka. Lihat paket, harga promo, testimoni chat, bukti nilai Tuton, hasil KARIL dan Metopen, serta konsultasi langsung melalui WhatsApp.",

  url:
    process.env
      .NEXT_PUBLIC_SITE_URL ??
    "https://jasatugas.mhsut.com",

  whatsappNumber:
    "6285171098392",

  whatsappDisplay:
    "0851-7109-8392",

  email:
    "akkajoki@gmail.com",

  tiktokHandle:
    "@infotentangut",

  tiktokUrl:
    "https://www.tiktok.com/@infotentangut",

  hours:
    "Setiap hari, 08.00-22.00 WIB",

  since:
    2022,

  /*
   * Gunakan angka yang memang
   * bisa kamu pertanggungjawabkan.
   */
  stats: [
    {
      value:
        "5.000+",

      label:
        "Pesanan selesai",
    },

    {
      value:
        "7.000+",

      label:
        "Percakapan pelanggan",
    },

    {
      value:
        "50+",

      label:
        "Contoh tampilan nilai",
    },

    {
      value:
        "50+",

      label:
        "Testimoni chat",
    },
  ],
} as const;
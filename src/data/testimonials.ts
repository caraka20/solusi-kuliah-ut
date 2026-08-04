export type ProofTestimonial = {
  id: string;
  category: "karil" | "metopen" | "chat";
  title: string;
  description: string;
  image: string;
};

export const proofTestimonials: ProofTestimonial[] = [
  {
    id: "karil-contoh",
    category: "karil",
    title: "Catatan revisi dan hasil akhir KARIL",
    description: "Cuplikan proses revisi, hasil akhir, dan bukti nilai KARIL yang identitasnya telah disamarkan.",
    image: "/testimonials/karil/contoh-karil.webp",
  },
  {
    id: "metopen-contoh",
    category: "metopen",
    title: "Hasil akhir Metode Penelitian",
    description: "Cuplikan hasil akhir, catatan perbaikan, dan pemeriksaan similarity sesuai hasil aktual.",
    image: "/testimonials/metopen/contoh-metopen.webp",
  },
  {
    id: "chat-contoh",
    category: "chat",
    title: "Pengalaman pelanggan",
    description: "Cerita pelanggan tentang komunikasi, ketepatan waktu, revisi, dan hasil layanan.",
    image: "/testimonials/chat/contoh-chat.webp",
  },
];

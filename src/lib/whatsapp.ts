import { siteConfig } from "@/data/site";

export type WhatsAppPayload = {
  service?: string;
  program?: string;
  semester?: string;
  deadline?: string;
  note?: string;
  source?: string;
};

export function buildWhatsAppMessage(payload: WhatsAppPayload = {}) {
  return [
    "Halo Admin Solusi Kuliah UT, saya ingin konsultasi.",
    "",
    `Layanan: ${payload.service || "Belum dipilih"}`,
    `Program Studi: ${payload.program || "Belum diisi"}`,
    `Semester: ${payload.semester || "Belum diisi"}`,
    `Deadline: ${payload.deadline || "Belum diisi"}`,
    `Catatan: ${payload.note || "-"}`,
    `Sumber: ${payload.source || "WEBSITE"}`
  ].join("\n");
}

export function createWhatsAppUrl(payload: WhatsAppPayload = {}) {
  const message = buildWhatsAppMessage(payload);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

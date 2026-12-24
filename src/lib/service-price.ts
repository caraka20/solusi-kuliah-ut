import { siteConfig } from "@/data/site";

export function formatPrice(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getDiscount(normalPrice: number, promoPrice: number) {
  if (normalPrice <= 0 || promoPrice >= normalPrice) return 0;
  return Math.round((1 - promoPrice / normalPrice) * 100);
}

export function createServiceWhatsApp(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

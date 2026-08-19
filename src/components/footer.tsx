import Link from "next/link";

import {
  ArrowUp,
  Clock3,
  MessageCircle,
} from "lucide-react";

import {
  BrandMark,
} from "@/components/brand-mark";

import {
  LegalDialogs,
} from "@/components/legal-dialogs";

import {
  siteConfig,
} from "@/data/site";

const footerLinks = [
  {
    label:
      "Layanan",
    href:
      "/#layanan",
  },
  {
    label:
      "Testimoni",
    href:
      "/#bukti-hasil",
  },
  {
    label:
      "Nilai Tuton",
    href:
      "/#bukti-nilai",
  },
  {
    label:
      "Cara Order",
    href:
      "/#cara-order",
  },
  {
    label:
      "FAQ",
    href:
      "/#faq",
  },
] as const;

export function Footer() {
  const whatsappHref =
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      "Halo Admin Solusi Kuliah UT, saya ingin konsultasi mengenai layanan yang tersedia.",
    )}`;

  return (
    <footer className="relative overflow-hidden bg-slate-950 pb-24 pt-14 text-white md:pb-14">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-teal-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr_.75fr]">
          {/* BRAND */}
          <div>
            <div className="inline-flex rounded-2xl bg-white p-3">
              <BrandMark compact />
            </div>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
              Layanan untuk kebutuhan
              Tuton, KARIL, dan Metode
              Penelitian mahasiswa
              Universitas Terbuka.
            </p>

            <a
              href={
                whatsappHref
              }
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />

              Konsultasi WhatsApp
            </a>
          </div>

          {/* NAV */}
          <div>
            <h3 className="font-black">
              Navigasi
            </h3>

            <div className="mt-4 grid gap-2">
              {footerLinks.map(
                (
                  item,
                ) => (
                  <Link
                    key={
                      item.href
                    }
                    href={
                      item.href
                    }
                    className="w-fit rounded-lg py-1.5 text-sm font-semibold text-slate-400 transition hover:translate-x-1 hover:text-teal-300"
                  >
                    {
                      item.label
                    }
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-black">
              Kontak
            </h3>

            <div className="mt-4 grid gap-3 text-sm text-slate-400">
              <a
                href={
                  whatsappHref
                }
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-teal-300"
              >
                {
                  siteConfig.whatsappDisplay
                }
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="transition hover:text-teal-300"
              >
                {
                  siteConfig.email
                }
              </a>

              <a
                href={
                  siteConfig.tiktokUrl
                }
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-teal-300"
              >
                TikTok{" "}
                {
                  siteConfig.tiktokHandle
                }
              </a>

              <span className="flex items-start gap-2">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />

                {
                  siteConfig.hours
                }
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <LegalDialogs />

            <Link
              href="/#beranda"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-black text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />

              Kembali ke atas
            </Link>
          </div>

          <p className="max-w-4xl text-xs leading-6 text-slate-500">
            Informasi layanan,
            cakupan pekerjaan,
            harga, dan ketentuan
            diperiksa kembali saat
            konsultasi. Mahasiswa
            tetap bertanggung jawab
            menggunakan hasil
            layanan sesuai ketentuan
            institusi.
          </p>

          <p className="text-xs text-slate-600">
            ©{" "}
            {new Date().getFullYear()}{" "}
            {siteConfig.brandName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
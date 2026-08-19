"use client";

import {
  MessageCircle,
} from "lucide-react";

import {
  createWhatsAppUrl,
} from "@/lib/whatsapp";

export function StickyWhatsApp() {
  const href =
    createWhatsAppUrl({
      source:
        "LANDING-STICKY-MOBILE",

      intro:
        "Halo Admin Solusi Kuliah UT. Saya ingin berkonsultasi mengenai layanan untuk kebutuhan kuliah di Universitas Terbuka. Mohon informasi paket yang paling sesuai dengan kebutuhan saya.",

      omitEmptyFields:
        true,
    });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/92 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-14px_36px_-20px_rgba(15,23,42,.35)] backdrop-blur-xl md:hidden">
      <a
        href={
          href
        }
        target="_blank"
        rel="noreferrer"
        data-service="Sticky WhatsApp Mobile"
        className="group mx-auto flex min-h-14 w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-5 py-3.5 text-center font-black text-white shadow-lg shadow-emerald-950/15 transition duration-300 active:scale-[.985]"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
          <MessageCircle className="h-5 w-5 transition-transform group-active:scale-90" />
        </span>

        <span>
          Konsultasi Gratis
        </span>

        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em]">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
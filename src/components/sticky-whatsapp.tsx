"use client";

import { createWhatsAppUrl } from "@/lib/whatsapp";

export function StickyWhatsApp() {
  const href = createWhatsAppUrl({ source: "STICKY-MOBILE" });
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-emerald-700/20 bg-white/95 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_rgba(15,23,42,0.12)] backdrop-blur md:hidden">
      <a href={href} target="_blank" rel="noreferrer" className="mx-auto flex min-h-14 w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-center font-extrabold text-white shadow-lg shadow-emerald-800/15">
        <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm">✦</span>
        Chat WhatsApp
      </a>
    </div>
  );
}

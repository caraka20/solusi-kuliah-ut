"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const links = [
  ["Beranda", "/"],
  ["Tuton", "/tuton"],
  ["KARIL", "/karil"],
  ["Metode Penelitian", "/metode-penelitian"],
  ["Testimoni", "/testimoni"],
  ["Contoh Hasil", "/contoh-hasil"],
  ["Artikel", "/artikel"],
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const wa = createWhatsAppUrl({
    source: "NAVBAR",
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-full max-w-7xl min-w-0 items-center justify-between gap-3 px-4 sm:min-h-20 sm:px-6 lg:px-8">
        <div className="min-w-0 flex-1 lg:flex-none">
          <BrandMark compact />
        </div>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navigasi utama"
        >
          {links.map(([label, href]) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={
                  active ? "page" : undefined
                }
                className={[
                  "relative whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                  active
                    ? "bg-teal-50 text-teal-800"
                    : "text-slate-700 hover:bg-slate-50 hover:text-teal-700",
                ].join(" ")}
              >
                {label}

                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[17px] h-[3px] rounded-full bg-teal-600"
                  />
                )}
              </Link>
            );
          })}

          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="ml-2 whitespace-nowrap rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Chat WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className={[
            "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border bg-white shadow-sm transition lg:hidden",
            open
              ? "border-teal-300 text-teal-700"
              : "border-slate-200 text-slate-700",
          ].join(" ")}
          aria-label={
            open ? "Tutup menu" : "Buka menu"
          }
          aria-expanded={open}
          onClick={() =>
            setOpen((value) => !value)
          }
        >
          <span className="sr-only">
            {open ? "Tutup menu" : "Buka menu"}
          </span>

          {open ? (
            <span className="relative block h-5 w-5">
              <span className="absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 -rotate-45 bg-current" />
            </span>
          ) : (
            <span className="grid gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          )}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="mx-auto grid max-w-7xl gap-1.5">
            {links.map(([label, href]) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    active ? "page" : undefined
                  }
                  onClick={() => setOpen(false)}
                  className={[
                    "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 font-semibold transition",
                    active
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-50 hover:text-teal-700",
                  ].join(" ")}
                >
                  <span>{label}</span>

                  {active && (
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                      Aktif
                    </span>
                  )}
                </Link>
              );
            })}

            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-xl bg-emerald-600 px-4 py-3 text-center font-bold text-white transition hover:bg-emerald-700"
            >
              Chat WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
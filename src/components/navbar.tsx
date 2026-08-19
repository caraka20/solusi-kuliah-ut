"use client";

import Link from "next/link";

import {
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  BrandMark,
} from "@/components/brand-mark";

import {
  siteConfig,
} from "@/data/site";

const links = [
  {
    id: "layanan",
    label: "Layanan",
  },
  {
    id: "bukti-hasil",
    label: "Testimoni",
  },
  {
    id: "bukti-nilai",
    label: "Nilai Tuton",
  },
  {
    id: "cara-order",
    label: "Cara Order",
  },
  {
    id: "faq",
    label: "FAQ",
  },
] as const;

const sectionIds = [
  "beranda",
  ...links.map(
    (item) =>
      item.id,
  ),
];

export function Navbar() {
  const [
    open,
    setOpen,
  ] = useState(false);

  const [
    activeSection,
    setActiveSection,
  ] =
    useState("beranda");

  const [
    progress,
    setProgress,
  ] =
    useState(0);

  const whatsappHref =
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      "Halo Admin Solusi Kuliah UT, saya ingin konsultasi mengenai layanan yang tersedia.",
    )}`;

  useEffect(() => {
    let frame = 0;

    function update() {
      const scrollTop =
        window.scrollY;

      const totalHeight =
        document.documentElement
          .scrollHeight -
        window.innerHeight;

      setProgress(
        totalHeight > 0
          ? Math.min(
              100,
              Math.max(
                0,
                (scrollTop /
                  totalHeight) *
                  100,
              ),
            )
          : 0,
      );

      let current =
        "beranda";

      for (
        const id of
        sectionIds
      ) {
        const element =
          document.getElementById(
            id,
          );

        if (!element) {
          continue;
        }

        const rect =
          element.getBoundingClientRect();

        if (
          rect.top <= 150
        ) {
          current =
            id;
        }
      }

      setActiveSection(
        current,
      );
    }

    function onScroll() {
      cancelAnimationFrame(
        frame,
      );

      frame =
        requestAnimationFrame(
          update,
        );
    }

    update();

    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "resize",
      onScroll,
    );

    return () => {
      cancelAnimationFrame(
        frame,
      );

      window.removeEventListener(
        "scroll",
        onScroll,
      );

      window.removeEventListener(
        "resize",
        onScroll,
      );
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-24px_rgba(15,23,42,.45)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-20 sm:px-6 lg:px-8">
        {/* LOGO */}
        <Link
          href="/#beranda"
          aria-label="Kembali ke beranda"
          className="min-w-0 transition duration-300 hover:scale-[1.02]"
          onClick={() =>
            setOpen(false)
          }
        >
          <BrandMark compact />
        </Link>

        {/* DESKTOP */}
        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Navigasi landing page"
        >
          {links.map(
            ({
              id,
              label,
            }) => {
              const active =
                activeSection ===
                id;

              return (
                <Link
                  key={id}
                  href={`/#${id}`}
                  aria-current={
                    active
                      ? "true"
                      : undefined
                  }
                  className={[
                    "relative whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-bold transition duration-300",

                    active
                      ? "bg-teal-50 text-teal-800"
                      : "text-slate-600 hover:bg-slate-50 hover:text-teal-700",
                  ].join(
                    " ",
                  )}
                >
                  {label}

                  {active && (
                    <span className="absolute inset-x-4 -bottom-[15px] h-[3px] rounded-full bg-teal-600" />
                  )}
                </Link>
              );
            },
          )}

          <a
            href={
              whatsappHref
            }
            target="_blank"
            rel="noreferrer"
            className="group ml-2 inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-md shadow-emerald-950/10 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg"
          >
            <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" />

            Konsultasi Gratis
          </a>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label={
            open
              ? "Tutup menu"
              : "Buka menu"
          }
          aria-expanded={
            open
          }
          onClick={() =>
            setOpen(
              (value) =>
                !value,
            )
          }
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition duration-300 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* MOBILE */}
      <div
        className={[
          "grid overflow-hidden bg-white transition-[grid-template-rows,opacity] duration-300 lg:hidden",

          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        ].join(
          " ",
        )}
      >
        <div className="min-h-0">
          <nav className="border-t border-slate-200 px-4 py-4">
            <div className="mx-auto grid max-w-7xl gap-1.5">
              {links.map(
                ({
                  id,
                  label,
                }) => {
                  const active =
                    activeSection ===
                    id;

                  return (
                    <Link
                      key={id}
                      href={`/#${id}`}
                      onClick={() =>
                        setOpen(
                          false,
                        )
                      }
                      className={[
                        "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 font-bold transition",

                        active
                          ? "bg-teal-700 text-white"
                          : "text-slate-700 hover:bg-teal-50 hover:text-teal-700",
                      ].join(
                        " ",
                      )}
                    >
                      {label}

                      {active && (
                        <span className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-black uppercase tracking-[0.08em]">
                          Aktif
                        </span>
                      )}
                    </Link>
                  );
                },
              )}

              <a
                href={
                  whatsappHref
                }
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-black text-white"
              >
                <MessageCircle className="h-5 w-5" />

                Konsultasi Gratis
              </a>
            </div>
          </nav>
        </div>
      </div>

      {/* SCROLL PROGRESS */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-teal-600 to-cyan-500 transition-[width] duration-150"
          style={{
            width:
              `${progress}%`,
          }}
        />
      </div>
    </header>
  );
}
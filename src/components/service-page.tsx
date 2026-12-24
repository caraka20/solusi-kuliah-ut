import { ArrowDown, ArrowRight, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Reveal } from "@/components/reveal";
import { formatPrice, getDiscount } from "@/lib/service-price";

/*
 * Bagian bersama halaman layanan (Tuton, KARIL, Metode Penelitian).
 * Gayanya satu: garis tipis, ruang lega, kuning hanya untuk tombol utama.
 */

export const pageTitle =
  "text-balance text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-6xl";

export const sectionTitle =
  "text-balance text-[2rem] font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-[2.6rem]";

type Fact = { value: string; label: string };

export function ServiceHero({
  title,
  description,
  facts,
  ctaLabel,
  ctaHref,
  detailHref,
  price,
}: {
  title: string;
  description: string;
  facts: Fact[];
  ctaLabel: string;
  ctaHref: string;
  detailHref: string;
  price: {
    name: string;
    normal: number;
    promo: number;
    items: readonly string[];
    payment: string;
  };
}) {
  const discount = getDiscount(price.normal, price.promo);

  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-20 lg:px-8">
        <div>
          <Link
            href="/"
            className="text-[15px] font-medium text-brand-50/80 transition-colors hover:text-white"
          >
            ← Beranda
          </Link>
          <h1 className={`mt-8 ${pageTitle}`}>{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-brand-50/90">
            {description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-sun px-6 font-bold text-slate-950 transition-colors hover:bg-white"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              {ctaLabel}
            </a>
            <a
              href={detailHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 font-bold text-white"
            >
              Lihat cakupan
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-y-1"
              />
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 text-slate-950 sm:p-9">
          <h2 className="font-bold text-slate-700">{price.name}</h2>
          <p className="mt-3 text-[2.6rem] font-extrabold leading-none tracking-[-0.045em] sm:text-[3.2rem]">
            {formatPrice(price.promo)}
          </p>
          {discount > 0 && (
            <p className="mt-3 text-[15px] text-slate-600">
              <span className="line-through">
                {formatPrice(price.normal)}
              </span>
              <span className="ml-2 font-semibold text-brand-700">
                Promo {discount}%
              </span>
            </p>
          )}
          <ul className="mt-7 border-t border-slate-200">
            {price.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-b border-slate-200 py-3 text-[15px] leading-6 text-slate-700"
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-6 text-slate-600">
            {price.payment}
          </p>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-navy px-5 font-bold text-white transition-colors hover:bg-slate-950"
          >
            Ambil paket ini
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-4 py-9 sm:px-6 lg:grid-cols-4 lg:px-8">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-brand-50/85">{fact.label}</dt>
              <dd className="text-3xl font-extrabold tracking-[-0.035em]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Judul di kiri yang ikut menempel, isi di kanan. */
export function SplitSection({
  id,
  title,
  description,
  tinted = false,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={tinted ? "bg-mist" : undefined}>
      <div className="mx-auto grid max-w-7xl gap-9 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className={sectionTitle}>{title}</h2>
          {description && (
            <p className="mt-4 max-w-md text-lg leading-8 text-slate-600">
              {description}
            </p>
          )}
        </div>
        <Reveal className="min-w-0">{children}</Reveal>
      </div>
    </section>
  );
}

export function CheckRows({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-t border-slate-400/40">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-4 border-b border-slate-400/40 py-4 text-[17px] leading-7 text-slate-800"
        >
          <Check
            aria-hidden="true"
            className="mt-1.5 h-4 w-4 shrink-0 text-brand-600"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Tahapan yang urutannya memang penting. */
export function StepRows({ items }: { items: readonly string[] }) {
  return (
    <ol className="grid gap-x-12 border-t border-slate-400/40 sm:grid-cols-2 sm:border-t-0">
      {items.map((item, index) => (
        <li
          key={item}
          className="flex items-baseline gap-5 border-b border-slate-400/40 py-5"
        >
          <span className="w-5 shrink-0 font-semibold tabular-nums text-brand-600">
            {index + 1}
          </span>
          <span className="text-xl font-bold tracking-tight">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function NoteColumns({
  notes,
}: {
  notes: { title: string; text: string }[];
}) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 sm:pb-24 lg:grid-cols-2 lg:gap-20 lg:px-8">
      {notes.map((note) => (
        <div key={note.title} className="border-t border-slate-400/40 pt-6">
          <h3 className="text-xl font-bold tracking-tight">{note.title}</h3>
          <p className="mt-3 max-w-[62ch] leading-7 text-slate-600">
            {note.text}
          </p>
        </div>
      ))}
    </section>
  );
}

export function ServiceCta({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className={sectionTitle}>{title}</h2>
          <p className="mt-4 text-lg leading-8 text-brand-50/90">
            {description}
          </p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-sun px-7 font-bold text-slate-950 transition-colors hover:bg-white"
        >
          <MessageCircle aria-hidden="true" className="h-5 w-5" />
          Konsultasi sekarang
        </a>
      </div>
    </section>
  );
}

import type {
  Metadata,
} from "next";

import Link from "next/link";

import {
  notFound,
} from "next/navigation";

import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  CreditCard,
  FileSearch,
  MessageCircle,
  Percent,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  ProofGallery,
} from "@/components/proof-gallery";

import {
  Reveal,
} from "@/components/reveal";

import {
  services,
} from "@/data/services";

import {
  siteConfig,
} from "@/data/site";

import {
  getKarilResults,
} from "@/lib/karil-results";

import {
  getMetopenResults,
} from "@/lib/metopen-results";

export function generateMetadata(): Metadata {
  const service =
    services.find(
      (item) =>
        item.id === "metopen",
    );

  if (!service) {
    return {
      title:
        "Jasa Metode Penelitian UT",

      description:
        "Jasa penyusunan Metode Penelitian untuk mahasiswa Universitas Terbuka.",
    };
  }

  return {
    title:
      service.name,

    description:
      service.description,

    keywords: [
      "jasa metode penelitian UT",
      "metode penelitian UT",
      "proposal penelitian UT",
      "jasa penyusunan metopen",
      "proposal mahasiswa UT",
    ],
  };
}

function formatPrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "id-ID",
    {
      style:
        "currency",

      currency:
        "IDR",

      maximumFractionDigits:
        0,
    },
  ).format(value);
}

function getDiscountPercentage(
  normalPrice: number,
  promoPrice: number,
) {
  if (
    normalPrice <= 0 ||
    promoPrice >= normalPrice
  ) {
    return 0;
  }

  return Math.round(
    (1 -
      promoPrice /
        normalPrice) *
      100,
  );
}

function getMainProposalFeatures(
  features: string[],
) {
  const wanted = [
    "judul penelitian",
    "daftar isi",
    "abstrak",
    "pendahuluan",
    "kajian pustaka",
    "metode penelitian",
    "daftar pustaka",
  ];

  return wanted
    .map((keyword) =>
      features.find(
        (feature) =>
          feature
            .toLowerCase()
            .includes(
              keyword,
            ),
      ),
    )
    .filter(
      (
        feature,
      ): feature is string =>
        Boolean(feature),
    );
}

function getProposalSections(
  features: string[],
) {
  const wanted = [
    "judul penelitian",
    "daftar isi",
    "abstrak",
    "pendahuluan",
    "kajian pustaka",
    "metode penelitian",
    "daftar pustaka",
  ];

  return wanted
    .map((keyword) =>
      features.find(
        (feature) =>
          feature
            .toLowerCase()
            .includes(
              keyword,
            ),
      ),
    )
    .filter(
      (
        feature,
      ): feature is string =>
        Boolean(feature),
    );
}

export default async function MetopenPage() {
  const service =
    services.find(
      (item) =>
        item.id === "metopen",
    );

  if (!service) {
    notFound();
  }

  const [
    karilResults,
    metopenResults,
  ] = await Promise.all([
    getKarilResults(),
    getMetopenResults(),
  ]);

  const discount =
    getDiscountPercentage(
      service.normalPrice,
      service.promoPrice,
    );

  const saving =
    service.normalPrice -
    service.promoPrice;

  const mainProposalFeatures =
    getMainProposalFeatures(
      service.features,
    );

  const proposalSections =
    getProposalSections(
      service.features,
    );

  const whatsappHref =
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${service.name} dengan harga promo ${formatPrice(service.promoPrice)}.`,
    )}`;

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy">


        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
          <Reveal direction="right">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-50/80 transition hover:text-white"
              >
                ← Beranda
              </Link>

              <div className="mt-7 flex w-fit items-center gap-2 font-semibold text-sun">
                <FileSearch className="h-4 w-4" />

                {service.eyebrow}
              </div>

              <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl lg:text-[4rem]">
                {service.name}
                <span>
                  {" "}
                  dari judul sampai daftar pustaka.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-50/90 sm:text-lg">
                {service.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-sun px-6 py-3.5 font-bold text-slate-950 transition duration-200 hover:bg-white"
                >
                  <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />

                  Konsultasi Metopen
                </a>

                <a
                  href="#cakupan-metopen"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-black text-white transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Lihat Cakupan

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-brand-50/90">
                {mainProposalFeatures
                  .slice(0, 4)
                  .map(
                    (feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sun" />

                        {feature}
                      </span>
                    ),
                  )}
              </div>
            </div>
          </Reveal>

          {/* PROMO CARD */}
          <Reveal
            direction="left"
            delay={120}
            tilt
          >
            <div className="group relative">

              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl transition duration-500 group-hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3 bg-sun px-5 py-3">
                  <span className="font-bold text-slate-950">
                    Promo {discount}%
                  </span>

                  {service.quota && (
                    <span className="text-sm font-semibold text-slate-900">
                      Kuota {service.quota}
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-7">
                  <p className="font-semibold text-brand-700">
                    Paket Metode Penelitian
                  </p>

                  <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-slate-950">
                    {service.name}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Satu layanan untuk membantu penyusunan
                    proposal penelitian secara runtut,
                    sistematis, dan sesuai instruksi
                    mata kuliah.
                  </p>

                  {/* PRICE */}
                  <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-400 line-through">
                      {formatPrice(
                        service.normalPrice,
                      )}
                    </p>

                    <div className="mt-1 flex flex-wrap items-end gap-2">
                      <p className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-5xl">
                        {formatPrice(
                          service.promoPrice,
                        )}
                      </p>

                      {discount > 0 && (
                        <span className="mb-1 rounded-full bg-brand-100 px-2.5 py-1 text-xs font-black text-brand-700">
                          Hemat {discount}%
                        </span>
                      )}
                    </div>

                    {saving > 0 && (
                      <p className="mt-2 text-xs font-bold text-brand-700">
                        Hemat{" "}
                        {formatPrice(
                          saving,
                        )}{" "}
                        dari harga normal
                      </p>
                    )}
                  </div>

                  {/* COMPLETE PROPOSAL STRUCTURE */}
                  <ul className="mt-6 space-y-3">
                    {mainProposalFeatures.map(
                      (feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700"
                        >
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                            <Check className="h-3 w-3" />
                          </span>

                          {feature}
                        </li>
                      ),
                    )}
                  </ul>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group/button mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-center font-black text-white transition duration-300 hover:bg-slate-950"
                  >
                    Ambil Paket Promo

                    <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section className="">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-md">
              <p className="text-2xl font-black tracking-[-0.04em] text-slate-950">
                {discount}%
              </p>

              <p className="mt-1 text-xs font-bold text-slate-500">
                Potongan harga
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-md">
              <p className="text-2xl font-black tracking-[-0.04em] text-slate-950">
                {service.features.length}
              </p>

              <p className="mt-1 text-xs font-bold text-slate-500">
                Cakupan layanan
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-md">
              <p className="text-2xl font-black tracking-[-0.04em] text-slate-950">
                {proposalSections.length}
              </p>

              <p className="mt-1 text-xs font-bold text-slate-500">
                Bagian proposal
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-md">
              <p className="text-2xl font-black tracking-[-0.04em] text-slate-950">
                {service.quota ?? "Ada"}
              </p>

              <p className="mt-1 text-xs font-bold text-slate-500">
                Kuota layanan
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICE SCOPE */}
      <section
        id="cakupan-metopen"
        className="scroll-mt-24 bg-mist"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-semibold text-brand-700">
                Cakupan Jasa
              </p>

              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-5xl">
                Semua yang termasuk dalam layanan.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Seluruh detail di bawah mengambil data
                langsung dari katalog layanan Metode
                Penelitian.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map(
              (
                feature,
                index,
              ) => (
                <Reveal
                  key={feature}
                  delay={
                    index * 60
                  }
                >
                  <article className="group flex h-full items-start gap-3 rounded-[1.4rem] border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-brand-100">
                      <Check className="h-4 w-4" />
                    </span>

                    <p className="pt-1 text-sm font-bold leading-6 text-slate-700">
                      {feature}
                    </p>
                  </article>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* PROPOSAL STRUCTURE */}
      <section className="">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-slate-950 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">
              <div>
                <p className="font-semibold text-brand-300">
                  Struktur Proposal
                </p>

                <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">
                  Dari judul sampai daftar pustaka.
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Setiap bagian disusun agar topik,
                  kajian pustaka, dan metode penelitian
                  membentuk satu rancangan yang konsisten.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {proposalSections.map(
                  (
                    section,
                    index,
                  ) => (
                    <Reveal
                      key={section}
                      delay={
                        100 +
                        index * 70
                      }
                    >
                      <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:border-brand-400/30 hover:bg-white/[0.09]">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-400/10 text-xs font-black text-brand-300">
                          {String(
                            index + 1,
                          ).padStart(
                            2,
                            "0",
                          )}
                        </span>

                        <span className="font-black text-white">
                          {section}
                        </span>
                      </div>
                    </Reveal>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PAYMENT AND NOTE */}
      <section className=" pb-14 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal direction="right">
            <article className="h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />

                <div>
                  <p className="font-black text-slate-950">
                    Sistem pembayaran
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {service.payment}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal
            direction="left"
            delay={100}
          >
            <article className="h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />

                <div>
                  <p className="font-black text-slate-950">
                    Informasi layanan
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {service.note}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* PROOF */}
      <section
        id="hasil-metopen"
        className="scroll-mt-24 bg-mist"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-semibold text-brand-700">
                Bukti Hasil
              </p>

              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-5xl">
                Lihat contoh hasil Metode Penelitian.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Contoh hasil akhir dan pemeriksaan dari
                layanan sebelumnya.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="mt-10"
          >
            <ProofGallery
              karilResults={
                karilResults
              }
              metopenResults={
                metopenResults
              }
              initialTab="metopen"
            />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className=" px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">

            <div className="relative max-w-2xl">
              <p className="font-semibold text-brand-200">
                Promo {discount}%
              </p>

              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">
                Metode Penelitian{" "}
                {formatPrice(
                  service.promoPrice,
                )}
                .
              </h2>

              <p className="mt-4 leading-7 text-brand-50/80">
                Kirim program studi, instruksi tugas,
                topik awal, objek penelitian, bahan
                yang tersedia, dan deadline.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-brand-50">
                <span className="inline-flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4" />

                  Struktur proposal lengkap
                </span>

                <span className="inline-flex items-center gap-2">
                  <Percent className="h-4 w-4" />

                  Pemeriksaan similarity
                </span>

                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />

                  Revisi naskah
                </span>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="relative mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-sun px-6 py-3.5 font-bold text-slate-950 transition duration-200 hover:bg-white lg:mt-0 lg:w-auto"
            >
              <MessageCircle className="h-5 w-5" />

              Konsultasi Sekarang

              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
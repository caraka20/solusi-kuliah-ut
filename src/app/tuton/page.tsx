import type {
  Metadata,
} from "next";

import Link from "next/link";

import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  GraduationCap,
  KeyRound,
  MessageCircle,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  GradeTestimonials,
} from "@/components/grade-testimonials";

import {
  Reveal,
} from "@/components/reveal";

import {
  featuredService,
  singleServices,
} from "@/data/services";

import {
  siteConfig,
} from "@/data/site";

export const metadata: Metadata = {
  title:
    "Jasa Pengerjaan Tuton UT Lengkap Satu Semester",

  description:
    "Jasa Pengerjaan Jawaban Diskusi dan Tugas Tuton UT, konsultasi materi, pengingat jadwal Sesi 1–8, penyuntingan, dan revisi hingga maksimal 24 SKS.",
};

const mainBenefits = [
  "Pemetaan jadwal aktivitas Tuton Sesi 1–8",
  "Pengerjaan Jawaban Diskusi Sesi 1, 2, 4, 6, dan 8",
  "Pengerjaan Jawaban Tugas pada Sesi 3, 5, dan 7",
  "Konsultasi materi hingga maksimal 24 SKS",
  "Pengerjaan berdasarkan soal, BMP, dan referensi relevan",
  "Penyuntingan struktur, argumentasi, bahasa, dan referensi",
  "Revisi Jawaban berdasarkan catatan tutor selama periode layanan",
  "Rekap progres aktivitas selama satu semester",
  "Akun dan password tetap berada dalam kendali mahasiswa",
] as const;

const sessionPlan = [
  {
    session: 1,
    type: "Diskusi",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Diskusi.",
  },

  {
    session: 2,
    type: "Diskusi",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Diskusi.",
  },

  {
    session: 3,
    type: "Tugas 1",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Tugas 1.",
  },

  {
    session: 4,
    type: "Diskusi",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Diskusi.",
  },

  {
    session: 5,
    type: "Tugas 2",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Tugas 2.",
  },

  {
    session: 6,
    type: "Diskusi",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Diskusi.",
  },

  {
    session: 7,
    type: "Tugas 3",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Tugas 3.",
  },

  {
    session: 8,
    type: "Diskusi",

    detail:
      "Pengingat jadwal dan Pengerjaan Jawaban Diskusi.",
  },
] as const;

const advantages = [
  {
    icon:
      CalendarCheck2,

    title:
      "Jadwal Sesi Lebih Teratur",

    description:
      "Diskusi, Tugas, dan aktivitas semester dipetakan berdasarkan jadwal Sesi 1–8.",
  },

  {
    icon:
      KeyRound,

    title:
      "Akun Tetap Milik Mahasiswa",

    description:
      "Akun dan password tetap berada dalam kendali mahasiswa sepanjang layanan berjalan.",
  },

  {
    icon:
      Sparkles,

    title:
      "Jawaban Lebih Terarah",

    description:
      "Isi disusun berdasarkan soal, instruksi tutor, BMP, dan referensi yang relevan.",
  },

  {
    icon:
      RefreshCcw,

    title:
      "Revisi Jawaban",

    description:
      "Catatan tutor dapat ditindaklanjuti sesuai cakupan dan periode revisi layanan.",
  },
] as const;

const singlePackageCopy = {
  diskusi: {
    title:
      "Paket 1 Sesi Diskusi",

    description:
      "Jasa Pengerjaan Jawaban seluruh Diskusi pada satu sesi untuk mata kuliah mahasiswa hingga maksimal 24 SKS.",

    features: [
      "Berlaku untuk satu sesi Diskusi",
      "Mencakup mata kuliah hingga maksimal 24 SKS",
      "Jawaban sesuai pertanyaan dan instruksi tutor",
      "Konsep dari BMP atau referensi relevan",
      "Penyuntingan struktur dan bahasa",
      "Revisi Jawaban sesuai ketentuan layanan",
    ],
  },

  tugas: {
    title:
      "Paket 1 Sesi Tugas",

    description:
      "Jasa Pengerjaan Jawaban seluruh Tugas pada satu sesi tugas untuk mata kuliah mahasiswa hingga maksimal 24 SKS.",

    features: [
      "Tugas 1, Tugas 2, atau Tugas 3",
      "Mencakup mata kuliah hingga maksimal 24 SKS",
      "Jawaban berdasarkan soal dan instruksi tutor",
      "Struktur jawaban runtut dan sistematis",
      "Referensi dan sitasi yang relevan",
      "Revisi Jawaban sesuai ketentuan layanan",
    ],
  },
} as const;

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

export default function TutonPage() {
  const discount =
    getDiscountPercentage(
      featuredService.normalPrice,
      featuredService.promoPrice,
    );

  const whatsappHref =
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${featuredService.name} dengan harga promo ${formatPrice(featuredService.promoPrice)}.`,
    )}`;

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -left-40 -top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
          <Reveal direction="right">
            <div>
              <Link
                href="/"
                className="text-sm font-bold text-slate-400 transition hover:text-white"
              >
                ← Beranda
              </Link>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3.5 py-2 text-xs font-black uppercase tracking-[0.12em] text-teal-300">
                <GraduationCap className="h-4 w-4" />

                Jasa Pengerjaan Tuton UT
              </div>

              <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-[4rem]">
                Tuton satu semester
                <span className="text-teal-300">
                  {" "}
                  lebih tertata dan terarah.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Jasa Pengerjaan Jawaban Diskusi dan Tugas,
                konsultasi materi, pengingat jadwal,
                penyuntingan, serta revisi selama
                satu semester hingga maksimal 24 SKS.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-black text-slate-950 shadow-lg shadow-emerald-900/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-xl"
                >
                  <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />

                  Konsultasi Paket
                </a>

                <a
                  href="#detail-paket"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-black text-white transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Lihat Detail

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Diskusi Sesi 1, 2, 4, 6, 8
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Tugas Sesi 3, 5, 7
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Maks.{" "}
                  {featuredService.maxCredits ??
                    24}{" "}
                  SKS
                </span>
              </div>
            </div>
          </Reveal>

          {/* PROMO CARD */}
          <Reveal
            direction="left"
            delay={120}
          >
            <div className="group relative">
              <div className="absolute -inset-3 rounded-[2.3rem] bg-gradient-to-br from-teal-400/20 via-cyan-400/10 to-transparent opacity-70 blur-2xl transition duration-700 group-hover:opacity-100" />

              <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl transition duration-500 group-hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3 bg-slate-900 px-5 py-3">
                  <span className="text-xs font-black uppercase tracking-[0.1em] text-teal-300">
                    Promo {discount}%
                  </span>

                  <span className="text-xs font-bold text-slate-400">
                    Layanan 1 Semester
                  </span>
                </div>

                <div className="p-5 sm:p-7">
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-teal-700">
                    Paket Utama
                  </p>

                  <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-slate-950">
                    {featuredService.name}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Satu layanan untuk membantu Pengerjaan
                    Jawaban Diskusi dan Tugas sepanjang semester.
                  </p>

                  <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-bold text-slate-400 line-through">
                      {formatPrice(
                        featuredService.normalPrice,
                      )}
                    </p>

                    <div className="mt-1 flex flex-wrap items-end gap-2">
                      <p className="text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                        {formatPrice(
                          featuredService.promoPrice,
                        )}
                      </p>

                      <span className="mb-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-black text-emerald-700">
                        Hemat {discount}%
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {mainBenefits
                      .slice(0, 6)
                      .map(
                        (benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700"
                          >
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                              <Check className="h-3 w-3" />
                            </span>

                            {benefit}
                          </li>
                        ),
                      )}
                  </ul>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group/button mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-center font-black text-white transition duration-300 hover:bg-teal-700"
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

      {/* QUICK TRUST */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              value: "1–8",
              label:
                "Kalender sesi",
            },

            {
              value: "5",
              label:
                "Sesi Diskusi",
            },

            {
              value: "3",
              label:
                "Sesi Tugas",
            },

            {
              value: `${featuredService.maxCredits ?? 24} SKS`,
              label:
                "Cakupan maksimal",
            },
          ].map(
            (item, index) => (
              <Reveal
                key={item.label}
                delay={index * 60}
              >
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-md">
                  <p className="text-2xl font-black tracking-[-0.04em] text-slate-950">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs font-bold leading-5 text-slate-500">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </section>

      {/* PACKAGE DETAILS */}
      <section
        id="detail-paket"
        className="scroll-mt-24 bg-slate-50"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Cakupan Layanan
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Apa saja yang kamu dapatkan?
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Paket disusun untuk membantu kebutuhan
                Jawaban Diskusi dan Tugas selama satu semester
                dalam satu layanan yang terorganisasi.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {mainBenefits.map(
              (benefit, index) => (
                <Reveal
                  key={benefit}
                  delay={index * 60}
                >
                  <article className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700 transition duration-300 group-hover:scale-110">
                      <Check className="h-4 w-4" />
                    </span>

                    <p className="text-sm font-bold leading-6 text-slate-700">
                      {benefit}
                    </p>
                  </article>
                </Reveal>
              ),
            )}
          </div>

          <Reveal delay={160}>
            <div className="mt-6 rounded-2xl border border-amber-100 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />

                <div>
                  <p className="font-black text-amber-950">
                    Batas tanggung jawab layanan
                  </p>

                  <p className="mt-2 text-sm leading-7 text-amber-900/80">
                    Mahasiswa tetap melakukan absensi,
                    aktivitas langsung, pemeriksaan akhir,
                    penyesuaian isi, dan pengumpulan tugas
                    melalui akun masing-masing. Akun serta
                    password tidak perlu diberikan kepada admin.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SESSION MAP */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Peta Sesi
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Pola aktivitas Tuton Sesi 1–8.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Setiap sesi dipetakan agar jadwal Diskusi
                dan Tugas lebih mudah dipantau.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-9 grid max-w-5xl gap-3 sm:grid-cols-2">
            {sessionPlan.map(
              (item, index) => (
                <Reveal
                  key={item.session}
                  delay={index * 55}
                >
                  <article className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white hover:shadow-md">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-950 text-lg font-black text-white transition duration-300 group-hover:bg-teal-700">
                      {item.session}
                    </div>

                    <div className="min-w-0">
                      <p className="font-black text-slate-950">
                        {item.type}
                      </p>

                      <p className="mt-1 text-sm leading-5 text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Keunggulan Layanan
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950">
                Lebih terorganisasi selama satu semester.
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map(
              (
                item,
                index,
              ) => {
                const Icon =
                  item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 80}
                  >
                    <article className="group h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg">
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700 transition duration-300 group-hover:rotate-3 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 font-black text-slate-950">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                );
              },
            )}
          </div>

          <Reveal delay={180}>
            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-5">
              <p className="font-black text-slate-950">
                Tentang hasil akademik
              </p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Setiap Jawaban disusun dengan fokus pada
                relevansi jawaban, struktur argumentasi,
                penggunaan konsep, referensi, dan bahasa.
                Nilai akhir tetap sepenuhnya menjadi
                kewenangan tutor dan Universitas Terbuka.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SINGLE PACKAGES */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Paket Satuan
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950">
                Hanya membutuhkan satu sesi?
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Pilih jasa Pengerjaan Jawaban Diskusi atau
                Tugas untuk satu sesi saja.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {singleServices.map(
              (
                service,
                index,
              ) => {
                if (
                  service.id !==
                    "diskusi" &&
                  service.id !==
                    "tugas"
                ) {
                  return null;
                }

                const content =
                  singlePackageCopy[
                    service.id
                  ];

                const singleWhatsapp =
                  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${content.title} dengan harga ${formatPrice(service.promoPrice)}.`,
                  )}`;

                return (
                  <Reveal
                    key={service.id}
                    delay={index * 100}
                  >
                    <article className="group flex h-full flex-col rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-xs font-black uppercase tracking-[0.1em] text-teal-700">
                            Paket Satuan
                          </p>

                          <h3 className="mt-2 text-xl font-black tracking-[-0.025em] text-slate-950">
                            {content.title}
                          </h3>
                        </div>

                        <p className="shrink-0 text-lg font-black text-slate-950">
                          {formatPrice(
                            service.promoPrice,
                          )}
                        </p>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {content.description}
                      </p>

                      <div className="mt-5 space-y-2.5">
                        {content.features.map(
                          (feature) => (
                            <div
                              key={feature}
                              className="flex items-start gap-2.5"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />

                              <span className="text-sm leading-5 text-slate-600">
                                {feature}
                              </span>
                            </div>
                          ),
                        )}
                      </div>

                      <div className="mt-auto pt-5">
                        <a
                          href={
                            singleWhatsapp
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="group/button inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-black text-slate-950 transition duration-300 hover:border-teal-300 hover:bg-teal-50"
                        >
                          Konsultasi Paket

                          <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Bukti Hasil
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Lihat hasil mahasiswa sebelumnya.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Gunakan pencarian untuk melihat bukti
                berdasarkan program studi, semester,
                atau mata kuliah.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="mt-10"
          >
            <GradeTestimonials />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 to-slate-950 px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-teal-300/10 blur-3xl transition duration-700 group-hover:scale-125" />

            <div className="relative max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-200">
                Promo {discount}%
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
                Paket satu semester{" "}
                {formatPrice(
                  featuredService.promoPrice,
                )}
                .
              </h2>

              <p className="mt-4 leading-7 text-teal-50/80">
                Kirim daftar mata kuliah, jumlah SKS,
                instruksi, dan deadline untuk diperiksa
                sebelum layanan dikonfirmasi.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-teal-50">
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />

                  {siteConfig.hours}
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />

                  Maks.{" "}
                  {featuredService.maxCredits ??
                    24}{" "}
                  SKS
                </span>

                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />

                  Akun tetap dipegang mahasiswa
                </span>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="relative mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-black text-slate-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-xl lg:mt-0 lg:w-auto"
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
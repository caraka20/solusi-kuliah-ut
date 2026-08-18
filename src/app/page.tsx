import type {
  LucideIcon,
} from "lucide-react";

import Link from "next/link";

import {
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  GraduationCap,
  HelpCircle,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import {
  Reveal,
} from "@/components/reveal";

import {
  services as serviceCatalog,
  type Service,
  type ServiceId,
} from "@/data/services";

import {
  siteConfig,
} from "@/data/site";

type MainServiceId =
  Extract<
    ServiceId,
    "tuton" | "karil" | "metopen"
  >;

const mainServiceIds:
  readonly MainServiceId[] = [
    "tuton",
    "karil",
    "metopen",
  ];

const serviceIcons:
  Record<
    MainServiceId,
    LucideIcon
  > = {
    tuton: GraduationCap,
    karil: FileText,
    metopen: BookOpenText,
  };

const advantages = [
  {
    title:
      "Fokus mahasiswa UT",

    description:
      "Layanan disusun berdasarkan pola mata kuliah, aktivitas, dan instruksi akademik Universitas Terbuka.",

    icon:
      GraduationCap,
  },

  {
    title:
      "Kebutuhan dicek dulu",

    description:
      "Instruksi, bahan, program studi, tahap pengerjaan, dan deadline diperiksa sebelum layanan dikonfirmasi.",

    icon:
      SearchCheck,
  },

  {
    title:
      "Privasi dijaga",

    description:
      "Data dan dokumen digunakan hanya untuk kebutuhan konsultasi dan penyusunan pekerjaan akademik.",

    icon:
      ShieldCheck,
  },

  {
    title:
      "Revisi terarah",

    description:
      "Draft dan catatan tutor dapat ditindaklanjuti sesuai cakupan serta periode revisi layanan.",

    icon:
      MessageCircle,
  },
] as const;

const steps = [
  {
    number:
      "01",

    title:
      "Kirim kebutuhan",

    description:
      "Kirim mata kuliah, instruksi, bahan yang tersedia, tahap pengerjaan, dan deadline.",
  },

  {
    number:
      "02",

    title:
      "Kami periksa",

    description:
      "Admin memeriksa kebutuhan, ketersediaan bidang, tingkat kesulitan, dan cakupan layanan.",
  },

  {
    number:
      "03",

    title:
      "Konfirmasi layanan",

    description:
      "Harga, jadwal, ruang lingkup penyusunan, dan ketentuan revisi dikonfirmasi terlebih dahulu.",
  },

  {
    number:
      "04",

    title:
      "Penyusunan dimulai",

    description:
      "Draft, penyuntingan, konsultasi, dan revisi diproses sesuai layanan yang dipilih.",
  },
] as const;

const faqs = [
  {
    question:
      "Apa yang termasuk layanan Tuton?",

    answer:
      "Layanan mencakup pemetaan jadwal Sesi 1–8, bantuan penyusunan draft Diskusi pada Sesi 1, 2, 4, 6, dan 8, serta draft Tugas pada Sesi 3, 5, dan 7 sesuai paket yang dipilih.",
  },

  {
    question:
      "Apakah akun Tuton tetap dipegang mahasiswa?",

    answer:
      "Ya. Akun dan password tetap berada dalam kendali mahasiswa. Absensi, aktivitas langsung, penyesuaian akhir, dan pengumpulan tetap dilakukan mahasiswa sesuai ketentuan akademik UT.",
  },

  {
    question:
      "Apakah nilai tertentu dapat dijamin?",

    answer:
      "Nilai akhir merupakan kewenangan tutor dan Universitas Terbuka. Layanan berfokus pada kualitas struktur, relevansi jawaban, penggunaan referensi, penyuntingan, serta revisi berdasarkan umpan balik.",
  },

  {
    question:
      "Apakah KARIL dan Metopen tersedia untuk berbagai program studi?",

    answer:
      "Tersedia untuk berbagai program studi sesuai ketersediaan bidang. Topik, instruksi, dan bahan akan diperiksa sebelum layanan dikonfirmasi.",
  },

  {
    question:
      "Apakah similarity atau AI score dijamin di bawah 30%?",

    answer:
      "Penyuntingan diarahkan untuk menjaga orisinalitas, sitasi yang tepat, dan tingkat similarity yang wajar. Hasil alat pemeriksaan dapat berbeda antarplatform serta tidak dapat dijamin secara mutlak.",
  },
] as const;

function getService(
  id: MainServiceId,
): Service {
  const service =
    serviceCatalog.find(
      (item) =>
        item.id === id,
    );

  if (!service) {
    throw new Error(
      `Data layanan ${id} tidak ditemukan.`,
    );
  }

  return service;
}

const mainServices =
  mainServiceIds.map(
    (id) => ({
      service:
        getService(id),

      icon:
        serviceIcons[id],
    }),
  );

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

export default function HomePage() {
  const whatsappHref =
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      "Halo Admin Solusi Kuliah UT, saya ingin konsultasi mengenai layanan Tuton, KARIL, atau Metode Penelitian.",
    )}`;

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -left-36 -top-24 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sky-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8 lg:py-24">
          <Reveal direction="right">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3.5 py-2 text-xs font-black uppercase tracking-[0.12em] text-teal-300">
                <Sparkles className="h-4 w-4" />

                Jasa Penyusunan Akademik UT
              </div>

              <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-[4rem]">
                Tuton, KARIL, dan Metode Penelitian
                <span className="text-teal-300">
                  {" "}
                  lebih terarah.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Jasa penyusunan draft, penyuntingan naskah,
                konsultasi struktur, penggunaan referensi,
                dan revisi untuk kebutuhan mahasiswa UT.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-black text-slate-950 shadow-lg shadow-emerald-900/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-xl"
                >
                  <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />

                  Konsultasi WhatsApp
                </a>

                <a
                  href="#layanan"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-black text-white transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Lihat Harga

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Sejak{" "}
                  {siteConfig.since}
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Berbagai program studi
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" />

                  Konsultasi setiap hari
                </span>
              </div>
            </div>
          </Reveal>

          {/* HERO SERVICE LIST */}
          <Reveal
            direction="left"
            delay={120}
          >
            <div className="group relative">
              <div className="absolute -inset-3 rounded-[2.3rem] bg-gradient-to-br from-teal-400/20 via-cyan-400/10 to-transparent opacity-70 blur-2xl transition duration-700 group-hover:opacity-100" />

              <div className="relative rounded-[2rem] bg-white p-5 shadow-2xl transition duration-500 group-hover:-translate-y-1 sm:p-7">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                  Promo Layanan Utama
                </p>

                <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-slate-950">
                  Pilih kebutuhanmu.
                </h2>

                <div className="mt-6 space-y-3">
                  {mainServices.map(
                    ({
                      service,
                      icon: Icon,
                    }) => {
                      const discount =
                        getDiscountPercentage(
                          service.normalPrice,
                          service.promoPrice,
                        );

                      return (
                        <Link
                          key={
                            service.id
                          }
                          href={
                            service.href
                          }
                          className="group/item flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50"
                        >
                          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-teal-700 transition duration-300 group-hover/item:rotate-3 group-hover/item:scale-110 group-hover/item:bg-white">
                            <Icon className="h-5 w-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-black text-slate-950">
                                {
                                  service.homeTitle
                                }
                              </p>

                              {discount >
                                0 && (
                                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-black text-rose-700">
                                  −
                                  {
                                    discount
                                  }
                                  %
                                </span>
                              )}
                            </div>

                            <div className="mt-1 flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-slate-400 line-through">
                                {formatPrice(
                                  service.normalPrice,
                                )}
                              </span>

                              <span className="text-sm font-black text-teal-700">
                                {formatPrice(
                                  service.promoPrice,
                                )}
                              </span>
                            </div>
                          </div>

                          <ArrowRight className="h-5 w-5 shrink-0 text-slate-300 transition duration-300 group-hover/item:translate-x-1 group-hover/item:text-teal-700" />
                        </Link>
                      );
                    },
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="layanan"
        className="scroll-mt-24 bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Layanan & Harga
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Pilih sesuai kebutuhanmu.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Harga dan detail layanan diambil langsung
                dari katalog utama agar selalu konsisten.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {mainServices.map(
              (
                {
                  service,
                  icon: Icon,
                },
                index,
              ) => {
                const discount =
                  getDiscountPercentage(
                    service.normalPrice,
                    service.promoPrice,
                  );

                return (
                  <Reveal
                    key={
                      service.id
                    }
                    delay={
                      index * 100
                    }
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl">
                      <div className="flex min-h-11 items-center justify-between gap-3 bg-slate-950 px-5 py-3">
                        <span className="text-xs font-black uppercase tracking-[0.1em] text-teal-300">
                          Promo{" "}
                          {
                            discount
                          }
                          %
                        </span>

                        <span className="text-right text-[11px] font-bold text-slate-400">
                          {
                            service.homeSubtitle
                          }
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-teal-100">
                          <Icon className="h-6 w-6" />
                        </div>

                        <h3 className="mt-5 text-2xl font-black tracking-[-0.03em] text-slate-950">
                          {
                            service.homeTitle
                          }
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-slate-600">
                          {
                            service.homeDescription
                          }
                        </p>

                        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs font-bold text-slate-400 line-through">
                            {formatPrice(
                              service.normalPrice,
                            )}
                          </p>

                          <p className="mt-1 text-3xl font-black tracking-[-0.04em] text-slate-950">
                            {formatPrice(
                              service.promoPrice,
                            )}
                          </p>

                          <p className="mt-1 text-xs font-black text-teal-700">
                            Hemat{" "}
                            {formatPrice(
                              service.normalPrice -
                                service.promoPrice,
                            )}
                          </p>
                        </div>

                        <div className="mt-5 space-y-2.5">
                          {service.homeHighlights.map(
                            (
                              feature,
                            ) => (
                              <div
                                key={
                                  feature
                                }
                                className="flex items-start gap-2.5"
                              >
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                                  <Check className="h-3 w-3" />
                                </span>

                                <span className="text-sm font-semibold leading-5 text-slate-700">
                                  {
                                    feature
                                  }
                                </span>
                              </div>
                            ),
                          )}
                        </div>

                        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 px-3.5 py-3">
                          <p className="text-xs leading-5 text-amber-900/80">
                            {
                              service.note
                            }
                          </p>
                        </div>

                        <div className="mt-auto pt-6">
                          <Link
                            href={
                              service.href
                            }
                            className="group/button inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-center font-black text-white transition duration-300 hover:bg-teal-700"
                          >
                            {
                              service.ctaLabel
                            }

                            <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <Reveal>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                  Kenapa memilih kami
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950">
                  Proses jelas sejak awal.
                </h2>

                <p className="mt-4 max-w-lg leading-7 text-slate-600">
                  Kebutuhan, harga, jadwal, cakupan penyusunan,
                  serta ketentuan revisi dikonfirmasi sebelum
                  layanan dimulai.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {advantages.map(
                (
                  item,
                  index,
                ) => {
                  const Icon =
                    item.icon;

                  return (
                    <Reveal
                      key={
                        item.title
                      }
                      delay={
                        index * 70
                      }
                    >
                      <article className="group h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-teal-700 shadow-sm transition duration-300 group-hover:rotate-3 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>

                        <h3 className="mt-4 font-black text-slate-950">
                          {
                            item.title
                          }
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {
                            item.description
                          }
                        </p>
                      </article>
                    </Reveal>
                  );
                },
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-300">
                Cara Memulai
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Mulai dari WhatsApp.
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Kirim detail kebutuhan dan admin akan
                memeriksanya sebelum layanan dikonfirmasi.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(
              (
                step,
                index,
              ) => (
                <Reveal
                  key={
                    step.number
                  }
                  delay={
                    index * 80
                  }
                >
                  <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-400/30 hover:bg-white/[0.08]">
                    <span className="text-sm font-black text-teal-300">
                      {
                        step.number
                      }
                    </span>

                    <h3 className="mt-5 text-lg font-black text-white">
                      {
                        step.title
                      }
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {
                        step.description
                      }
                    </p>
                  </article>
                </Reveal>
              ),
            )}
          </div>

          <Reveal delay={200}>
            <a
              href={
                whatsappHref
              }
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-black text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />

              Mulai Konsultasi

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {siteConfig.stats.map(
              (
                stat,
                index,
              ) => (
                <Reveal
                  key={
                    stat.label
                  }
                  delay={
                    index * 70
                  }
                >
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg sm:p-5">
                    <p className="text-2xl font-black tracking-[-0.04em] text-slate-950 sm:text-3xl">
                      {
                        stat.value
                      }
                    </p>

                    <p className="mt-2 text-xs font-bold leading-5 text-slate-500 sm:text-sm">
                      {
                        stat.label
                      }
                    </p>
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <div className="text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                <HelpCircle className="h-5 w-5" />
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] text-slate-950">
                Pertanyaan yang sering ditanyakan
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Informasi penting sebelum memilih layanan.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-3">
            {faqs.map(
              (
                faq,
                index,
              ) => (
                <Reveal
                  key={
                    faq.question
                  }
                  delay={
                    index * 70
                  }
                >
                  <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 open:border-teal-200 open:bg-white open:shadow-sm">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-slate-950">
                      <span>
                        {
                          faq.question
                        }
                      </span>

                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-xl text-teal-700 transition duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {
                        faq.answer
                      }
                    </p>
                  </details>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-4 pb-14 sm:px-6 sm:pb-20">
        <Reveal>
          <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 to-slate-950 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-teal-300/10 blur-3xl transition duration-700 group-hover:scale-125" />

            <div className="relative max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-200">
                Promo Layanan
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Butuh bantuan menyusun Tuton, KARIL, atau Metopen?
              </h2>

              <p className="mt-4 leading-7 text-teal-50/80">
                Kirim mata kuliah, instruksi, tahap pengerjaan,
                bahan yang tersedia, dan deadline.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-teal-50">
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />

                  {
                    siteConfig.hours
                  }
                </span>

                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4" />

                  Berbagai Program Studi
                </span>

                <span className="inline-flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4" />

                  Kebutuhan dicek dahulu
                </span>
              </div>
            </div>

            <a
              href={
                whatsappHref
              }
              target="_blank"
              rel="noreferrer"
              className="relative mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-black text-slate-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-xl lg:mt-0 lg:w-auto"
            >
              <MessageCircle className="h-5 w-5" />

              Chat WhatsApp

              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
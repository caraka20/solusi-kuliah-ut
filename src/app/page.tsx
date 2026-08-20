import type {
  LucideIcon,
} from "lucide-react";

import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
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
  Zap,
} from "lucide-react";

import {
  GradeTestimonials,
} from "@/components/grade-testimonials";

import {
  ProofGallery,
} from "@/components/proof-gallery";

import {
  Reveal,
} from "@/components/reveal";

import {
  services,
  type Service,
  type ServiceId,
} from "@/data/services";

import {
  siteConfig,
} from "@/data/site";

import {
  getChatTestimonials,
} from "@/lib/chat-testimonials";

import {
  getKarilResults,
} from "@/lib/karil-results";

import {
  getMetopenResults,
} from "@/lib/metopen-results";

export const dynamic =
  "force-dynamic";

type MainServiceId =
  Extract<
    ServiceId,
    | "tuton"
    | "diskusi"
    | "tugas"
    | "karil"
    | "metopen"
  >;

const mainServiceIds:
  readonly MainServiceId[] = [
    "tuton",
    "diskusi",
    "tugas",
    "karil",
    "metopen",
  ];

const serviceIcons:
  Record<
    MainServiceId,
    LucideIcon
  > = {
    tuton:
      GraduationCap,

    diskusi:
      MessageCircle,

    tugas:
      FileCheck2,

    karil:
      FileText,

    metopen:
      BookOpenText,
  };

const serviceAccent:
  Record<
    MainServiceId,
    {
      label: string;
      popular?: boolean;
    }
  > = {
    tuton: {
      label:
        "Paket 1 Semester",

      popular:
        true,
    },

    diskusi: {
      label:
        "Satu Sesi Diskusi",
    },

    tugas: {
      label:
        "Satu Sesi Tugas",
    },

    karil: {
      label:
        "Artikel Ilmiah UT",
    },

    metopen: {
      label:
        "Proposal Penelitian",
    },
  };

const advantages = [
  {
    icon:
      GraduationCap,

    title:
      "Fokus Mahasiswa UT",

    description:
      "Layanan disesuaikan dengan pola mata kuliah, Tuton, Diskusi dan Tugas per sesi, KARIL, serta Metode Penelitian Universitas Terbuka.",
  },

  {
    icon:
      SearchCheck,

    title:
      "Kebutuhan Dicek Dulu",

    description:
      "Program studi, mata kuliah, instruksi, bahan, tahap pekerjaan, dan deadline diperiksa sebelum layanan dikonfirmasi.",
  },

  {
    icon:
      FileCheck2,

    title:
      "Penyusunan Terstruktur",

    description:
      "Pekerjaan disusun secara runtut dengan perhatian pada materi, struktur, referensi, bahasa, dan format.",
  },

  {
    icon:
      ShieldCheck,

    title:
      "Privasi Dijaga",

    description:
      "Data dan dokumen customer digunakan hanya untuk kebutuhan layanan dan komunikasi terkait pesanan.",
  },

  {
    icon:
      MessageCircle,

    title:
      "Konsultasi Langsung",

    description:
      "Kebutuhan dapat dibicarakan melalui WhatsApp sebelum customer menentukan paket.",
  },

  {
    icon:
      Zap,

    title:
      "Revisi Terarah",

    description:
      "Catatan dan kebutuhan perbaikan dapat ditindaklanjuti sesuai cakupan serta periode revisi layanan.",
  },
] as const;

const orderSteps = [
  {
    number:
      "01",

    title:
      "Kirim kebutuhan",

    description:
      "Kirim program studi, mata kuliah, instruksi, bahan yang sudah tersedia, dan deadline.",
  },

  {
    number:
      "02",

    title:
      "Kami cek",

    description:
      "Admin memeriksa cakupan pekerjaan, ketersediaan bidang, materi, dan deadline.",
  },

  {
    number:
      "03",

    title:
      "Konfirmasi paket",

    description:
      "Harga, cakupan layanan, jadwal pengerjaan, dan ketentuan revisi dikonfirmasi terlebih dahulu.",
  },

  {
    number:
      "04",

    title:
      "Proses dimulai",

    description:
      "Pengerjaan dan revisi diproses sesuai layanan yang telah dipilih.",
  },
] as const;

const faqs = [
  {
    question:
      "Layanan apa saja yang tersedia?",

    answer:
      "Layanan tersedia untuk Tuton lengkap satu semester, Paket 1 Sesi Diskusi, Paket 1 Sesi Tugas, KARIL, dan Metode Penelitian.",
  },

  {
    question:
      "Apa perbedaan Tuton lengkap dengan paket per sesi?",

    answer:
      "Tuton lengkap mencakup kebutuhan Diskusi dan Tugas selama satu semester sesuai cakupan layanan. Paket per sesi digunakan apabila customer hanya membutuhkan bantuan pada satu sesi Diskusi atau satu sesi Tugas tertentu.",
  },

  {
    question:
      "Sesi berapa saja yang termasuk Paket Diskusi?",

    answer:
      "Paket Diskusi digunakan untuk satu sesi Diskusi, yaitu Sesi 1, 2, 4, 6, atau 8, dengan cakupan mata kuliah customer hingga maksimal 24 SKS.",
  },

  {
    question:
      "Sesi berapa saja yang termasuk Paket Tugas?",

    answer:
      "Paket Tugas digunakan untuk satu sesi Tugas, yaitu Tugas 1 pada Sesi 3, Tugas 2 pada Sesi 5, atau Tugas 3 pada Sesi 7, dengan cakupan hingga maksimal 24 SKS.",
  },

  {
    question:
      "Apakah tersedia untuk berbagai program studi UT?",

    answer:
      "Tersedia untuk berbagai program studi sesuai ketersediaan bidang. Kirim mata kuliah atau topik terlebih dahulu agar kebutuhan dapat diperiksa.",
  },

  {
    question:
      "Apa saja yang termasuk paket Tuton?",

    answer:
      "Paket Tuton mencakup kebutuhan Diskusi dan Tugas sesuai sesi selama satu semester, konsultasi materi, pengingat aktivitas, dan revisi sesuai cakupan paket hingga maksimal 24 SKS.",
  },

  {
    question:
      "Apa saja yang termasuk layanan KARIL?",

    answer:
      "Layanan KARIL mencakup rangkaian tugas KARIL, penentuan topik atau judul, penyusunan bagian artikel, referensi, pemeriksaan similarity, penyuntingan, dan revisi sesuai cakupan paket.",
  },

  {
    question:
      "Apa saja yang termasuk Metode Penelitian?",

    answer:
      "Layanan mencakup topik dan judul penelitian, daftar isi, abstrak, pendahuluan, kajian pustaka, metode penelitian, daftar pustaka, penyuntingan, pemeriksaan similarity, dan revisi sesuai paket.",
  },

  {
    question:
      "Bisa konsultasi terlebih dahulu?",

    answer:
      "Bisa. Kirim kebutuhan melalui WhatsApp dan admin akan mengecek layanan yang paling sesuai sebelum pesanan dikonfirmasi.",
  },

  {
    question:
      "Bagaimana dengan similarity dan AI Score?",

    answer:
      "Hasil alat pemeriksaan dapat berbeda berdasarkan platform, basis data, konfigurasi, serta waktu pemeriksaan. Data pada bukti hasil ditampilkan sesuai hasil pemeriksaan yang tersedia.",
  },
] as const;

function getService(
  id: MainServiceId,
): Service {
  const service =
    services.find(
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

      accent:
        serviceAccent[id],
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

function createWhatsAppHref(
  message: string,
) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
}

export default async function HomePage() {
  const [
    chatTestimonials,
    karilResults,
    metopenResults,
  ] =
    await Promise.all([
      getChatTestimonials(),
      getKarilResults(),
      getMetopenResults(),
    ]);

  const whatsappHref =
    createWhatsAppHref(
      "Halo Admin Solusi Kuliah UT, saya melihat landing page dan ingin konsultasi mengenai Tuton lengkap, Paket Diskusi, Paket Tugas, KARIL, atau Metode Penelitian.",
    );

  return (
    <main className="overflow-hidden bg-white">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section
        id="beranda"
        className="relative overflow-hidden bg-slate-950"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(20,184,166,0.18),transparent_32%),radial-gradient(circle_at_90%_80%,rgba(14,165,233,0.12),transparent_30%)]" />

        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-teal-400/5 blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/5 blur-[110px]" />

        <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8 lg:py-20">
          <Reveal direction="right">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3.5 py-2 text-xs font-black uppercase tracking-[0.12em] text-teal-300">
                <Sparkles className="h-4 w-4" />

                Khusus Mahasiswa UT
              </div>

              <h1 className="mt-5 max-w-4xl text-[2.55rem] font-black leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-[4.2rem]">
                Tuton, KARIL, dan
                Metode Penelitian

                <span className="text-teal-300">
                  {" "}
                  lebih mudah dikelola.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Layanan khusus mahasiswa
                Universitas Terbuka untuk
                kebutuhan{" "}

                <strong className="font-black text-white">
                  Tuton lengkap, Diskusi
                  & Tugas per sesi, KARIL,
                  dan Metode Penelitian
                </strong>

                , dengan detail paket,
                harga, testimoni, dan
                bukti hasil yang bisa
                dilihat langsung.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={
                    whatsappHref
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-black text-slate-950 shadow-xl shadow-emerald-950/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-2xl"
                >
                  <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />

                  Konsultasi Gratis
                </a>

                <a
                  href="#layanan"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-black text-white transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Lihat Paket & Harga

                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />

                  Sejak{" "}
                  {siteConfig.since}
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />

                  Berbagai Program Studi
                </span>

                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />

                  Konsultasi WhatsApp
                </span>
              </div>

              <p className="mt-5 max-w-xl text-xs leading-5 text-slate-500">
                Kirim program studi,
                mata kuliah, jenis
                kebutuhan, dan deadline
                agar admin dapat
                mengecek layanan yang
                sesuai.
              </p>
            </div>
          </Reveal>

          <Reveal
            direction="left"
            delay={120}
          >
            <div className="group relative">
              <div className="absolute -inset-3 rounded-[2.3rem] bg-gradient-to-br from-teal-400/20 via-cyan-400/10 to-transparent opacity-80 blur-2xl transition duration-700 group-hover:opacity-100" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl transition duration-500 group-hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3 bg-slate-900 px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-teal-300">
                    <Zap className="h-4 w-4" />

                    Promo Saat Ini
                  </span>

                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-slate-300">
                    Kuota Terbatas
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-teal-700">
                    Pilih Layanan
                  </p>

                  <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-slate-950">
                    Mulai dari kebutuhanmu.
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Bisa memilih paket
                    lengkap satu semester
                    atau paket satu sesi
                    sesuai kebutuhan.
                  </p>

                  <div className="mt-5 space-y-3">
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

                        const serviceWhatsapp =
                          createWhatsAppHref(
                            `Halo Admin Solusi Kuliah UT, saya tertarik dengan ${service.name} harga promo ${formatPrice(service.promoPrice)} dan ingin konsultasi.`,
                          );

                        return (
                          <a
                            key={
                              service.id
                            }
                            href={
                              serviceWhatsapp
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="group/item flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50 hover:shadow-md"
                          >
                            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 transition duration-300 group-hover/item:rotate-3 group-hover/item:scale-110 group-hover/item:bg-white">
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
                          </a>
                        );
                      },
                    )}
                  </div>

                  <a
                    href={
                      whatsappHref
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 font-black text-white transition duration-300 hover:bg-teal-700"
                  >
                    <MessageCircle className="h-5 w-5" />

                    Tanya Paket yang Cocok

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================= */}
      {/* STATS */}
      {/* ================================================= */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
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
                    index * 60
                  }
                >
                  <div className="group h-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-md sm:p-5">
                    <p className="text-2xl font-black tracking-[-0.04em] text-slate-950 sm:text-3xl">
                      {
                        stat.value
                      }
                    </p>

                    <p className="mt-1 text-xs font-bold leading-5 text-slate-500 sm:text-sm">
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

      {/* ================================================= */}
      {/* SERVICES */}
      {/* ================================================= */}

      <section
        id="layanan"
        className="scroll-mt-28 bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Paket & Harga
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl">
                Pilih sesuai kebutuhanmu.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Pilih paket satu semester
                atau layanan per sesi
                sesuai kebutuhan dan
                deadline.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {mainServices.map(
              (
                {
                  service,
                  icon: Icon,
                  accent,
                },
                index,
              ) => {
                const discount =
                  getDiscountPercentage(
                    service.normalPrice,
                    service.promoPrice,
                  );

                const saving =
                  service.normalPrice -
                  service.promoPrice;

                const serviceWhatsapp =
                  createWhatsAppHref(
                    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${service.name} harga promo ${formatPrice(service.promoPrice)}.`,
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
                    <article
                      className={[
                        "group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl",

                        accent.popular
                          ? "border-2 border-teal-500"
                          : "border border-slate-200 hover:border-teal-200",
                      ].join(
                        " ",
                      )}
                    >
                      {accent.popular && (
                        <div className="absolute right-4 top-14 z-10 rounded-full bg-amber-300 px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-amber-950 shadow-sm">
                          Favorit
                        </div>
                      )}

                      <div className="flex min-h-12 items-center justify-between gap-3 bg-slate-950 px-5 py-3">
                        <span className="text-xs font-black uppercase tracking-[0.1em] text-teal-300">
                          Promo{" "}
                          {
                            discount
                          }
                          %
                        </span>

                        <span className="text-right text-[11px] font-bold text-slate-400">
                          {
                            accent.label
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

                        <p className="mt-1 text-xs font-black uppercase tracking-[0.08em] text-teal-700">
                          {
                            service.homeSubtitle
                          }
                        </p>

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

                          <p className="mt-1 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl">
                            {formatPrice(
                              service.promoPrice,
                            )}
                          </p>

                          {saving >
                            0 && (
                            <p className="mt-1.5 text-xs font-black text-teal-700">
                              Hemat{" "}
                              {formatPrice(
                                saving,
                              )}
                            </p>
                          )}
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

                        <div className="mt-auto pt-6">
                          <a
                            href={
                              serviceWhatsapp
                            }
                            target="_blank"
                            rel="noreferrer"
                            className={[
                              "group/button inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center font-black transition duration-300",

                              accent.popular
                                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                                : "bg-slate-950 text-white hover:bg-teal-700",
                            ].join(
                              " ",
                            )}
                          >
                            <MessageCircle className="h-5 w-5" />

                            Pilih Paket Ini

                            <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              },
            )}
          </div>

          <Reveal delay={220}>
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-teal-100 bg-teal-50 p-5 text-center">
              <p className="font-black text-slate-950">
                Belum tahu paket yang cocok?
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Kirim kebutuhanmu terlebih
                dahulu. Admin akan membantu
                mengecek apakah lebih cocok
                paket satu semester atau
                layanan per sesi.
              </p>

              <a
                href={
                  whatsappHref
                }
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-black text-teal-700 transition hover:text-teal-900"
              >
                Tanya Admin

                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================= */}
      {/* PROOF */}
      {/* ================================================= */}

      <section
        id="bukti-hasil"
        className="scroll-mt-28 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3.5 py-2 text-xs font-black uppercase tracking-[0.12em] text-violet-700">
                <FileCheck2 className="h-4 w-4" />

                Testimoni & Bukti Hasil
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl">
                Lihat bukti sebelum
                <span className="text-teal-700">
                  {" "}
                  memilih layanan.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Chat pelanggan ditampilkan
                paling awal. Kamu juga bisa
                melihat hasil KARIL dan
                Metode Penelitian melalui
                tab yang tersedia.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="mt-10"
          >
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-3 shadow-sm sm:p-5">
              <ProofGallery
                karilResults={
                  karilResults
                }
                metopenResults={
                  metopenResults
                }
                chatTestimonials={
                  chatTestimonials
                }
                initialTab="chat"
              />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="group rounded-2xl border border-emerald-100 bg-emerald-50 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <MessageCircle className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-black text-slate-950">
                      Chat Customer
                    </p>

                    <p className="mt-1 text-xs font-black text-emerald-700">
                      {
                        chatTestimonials.length
                      }{" "}
                      screenshot tersedia
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Screenshot chat
                  customer terbaru
                  otomatis ditampilkan
                  lebih dahulu.
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                    <FileText className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-black text-slate-950">
                      Hasil KARIL
                    </p>

                    <p className="mt-1 text-xs font-black text-teal-700">
                      {
                        karilResults.length
                      }{" "}
                      bukti tersedia
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Status hasil, file,
                  similarity, dan AI Score
                  berdasarkan data yang
                  tersedia.
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-700">
                    <BookOpenText className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-black text-slate-950">
                      Hasil Metopen
                    </p>

                    <p className="mt-1 text-xs font-black text-violet-700">
                      {
                        metopenResults.length
                      }{" "}
                      bukti tersedia
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Status file dan hasil
                  pemeriksaan Metode
                  Penelitian yang tersedia.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================= */}
      {/* GRADE TESTIMONIALS */}
      {/* ================================================= */}

      <section
        id="bukti-nilai"
        className="scroll-mt-28 bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-2 text-xs font-black uppercase tracking-[0.12em] text-teal-700">
                <GraduationCap className="h-4 w-4" />

                Contoh Tampilan Nilai
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl">
                Contoh hasil dari berbagai
                <span className="text-teal-700">
                  {" "}
                  program studi.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Cari berdasarkan mata
                kuliah, program studi,
                atau semester untuk
                melihat contoh tampilan
                nilai Tuton, Diskusi,
                dan Tugas. Data simulasi
                digunakan sebagai
                pratinjau tampilan dan
                bukan testimoni pelanggan
                nyata.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="mt-10"
          >
            <GradeTestimonials mode="preview" />
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-bold text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />

                Cari mata kuliah
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />

                Filter program studi
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />

                Filter semester
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />

                Tuton, Diskusi & Tugas
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================= */}
      {/* ADVANTAGES */}
      {/* ================================================= */}

      <section
        id="keunggulan"
        className="scroll-mt-28 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Kenapa Memilih Kami?
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
                Proses jelas sejak awal.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Informasi layanan,
                harga, proses, dan bukti
                hasil dapat dilihat
                sebelum mengambil paket.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                    <article className="group h-full rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg">
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-teal-700 shadow-sm transition duration-300 group-hover:rotate-3 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-lg font-black text-slate-950">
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
      </section>

      {/* ================================================= */}
      {/* MID CTA */}
      {/* ================================================= */}

      <section className="bg-white px-4 pb-14 sm:px-6 sm:pb-20">
        <Reveal>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-6 shadow-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-teal-700">
                <BadgeCheck className="h-4 w-4" />

                Konsultasi Sebelum Pesan
              </div>

              <h2 className="mt-3 text-2xl font-black tracking-[-0.035em] text-slate-950 sm:text-3xl">
                Belum yakin memilih
                layanan yang mana?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Bisa memilih paket
                semester penuh atau
                hanya satu sesi sesuai
                kebutuhan.
              </p>
            </div>

            <a
              href={
                whatsappHref
              }
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-black text-white transition duration-300 hover:-translate-y-1 hover:bg-teal-700 lg:mt-0 lg:w-auto"
            >
              <MessageCircle className="h-5 w-5" />

              Konsultasi Gratis

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ================================================= */}
      {/* ORDER */}
      {/* ================================================= */}

      <section
        id="cara-order"
        className="relative scroll-mt-28 overflow-hidden bg-slate-950"
      >
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-300">
                Cara Order
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Mulai cukup lewat WhatsApp.
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Empat langkah sederhana
                sebelum layanan mulai
                diproses.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map(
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
              className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-black text-slate-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />

              Mulai Konsultasi

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================================================= */}
      {/* FAQ */}
      {/* ================================================= */}

      <section
        id="faq"
        className="scroll-mt-28 bg-white"
      >
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                <HelpCircle className="h-5 w-5" />
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
                Pertanyaan yang sering
                ditanyakan
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Informasi penting
                sebelum memilih layanan.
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
                    index * 55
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

      {/* ================================================= */}
      {/* FINAL CTA */}
      {/* ================================================= */}

      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-20">
        <Reveal>
          <div className="group relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 via-teal-800 to-slate-950 px-6 py-10 shadow-2xl sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl transition duration-700 group-hover:scale-125" />

            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.1em] text-teal-100">
                <Sparkles className="h-4 w-4" />

                Konsultasi Gratis
              </div>

              <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                Sudah lihat paket,
                testimoni, dan bukti
                hasilnya?
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-teal-50/80">
                Kirim program studi,
                mata kuliah, kebutuhan,
                dan deadline untuk
                dicek sebelum memilih
                paket satu semester atau
                per sesi.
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
                  <BadgeCheck className="h-4 w-4" />

                  Cek kebutuhan dahulu
                </span>
              </div>
            </div>

            <div className="relative mt-8 shrink-0 lg:mt-0">
              <a
                href={
                  whatsappHref
                }
                target="_blank"
                rel="noreferrer"
                className="group/button inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 text-lg font-black text-slate-950 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-2xl lg:w-auto"
              >
                <MessageCircle className="h-6 w-6 text-emerald-600" />

                Chat WhatsApp

                <ArrowRight className="h-5 w-5 transition-transform group-hover/button:translate-x-1" />
              </a>

              <p className="mt-3 text-center text-[11px] font-semibold text-teal-100/60">
                Klik untuk konsultasi
                langsung
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
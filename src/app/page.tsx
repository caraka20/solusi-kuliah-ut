import { type CSSProperties, Fragment } from "react";
import Link from "next/link";

import type {
  LucideIcon,
} from "lucide-react";

import {
  ArrowDown,
  ArrowRight,
  BookOpenText,
  Check,
  FileCheck2,
  FileText,
  GraduationCap,
  MessageCircle,
  Plus,
  SearchCheck,
  ShieldCheck,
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
  CountUp,
} from "@/components/count-up";

import {
  HeroStage,
} from "@/components/hero-stage";

import {
  OrderSteps,
} from "@/components/order-steps";

import {
  ProgramMarquee,
} from "@/components/program-marquee";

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
    title:
      "Kirim kebutuhan",

    description:
      "Kirim program studi, mata kuliah, instruksi, bahan yang sudah tersedia, dan deadline.",
  },

  {
    title:
      "Kami cek",

    description:
      "Admin memeriksa cakupan pekerjaan, ketersediaan bidang, materi, dan deadline.",
  },

  {
    title:
      "Konfirmasi paket",

    description:
      "Harga, cakupan layanan, jadwal pengerjaan, dan ketentuan revisi dikonfirmasi terlebih dahulu.",
  },

  {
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

const heroTitle =
  "Tuton, KARIL, dan Metode Penelitian lebih mudah dikelola.".split(" ");

const primaryButton =
  "group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-bold transition duration-200 active:scale-[.98]";

const sectionTitle =
  "text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl";

const lightLook = {
  muted: "text-slate-600",
  check: "text-brand-700",
  badge: "bg-mist text-navy",
  button: "bg-navy text-white hover:bg-slate-950",
  outline: "border-slate-200 hover:border-navy",
};

const darkLook = {
  muted: "text-brand-50/90",
  check: "text-sun",
  badge: "bg-sun text-slate-950",
  button: "bg-sun text-slate-950 hover:bg-white",
  outline: "border-white/30 hover:border-white",
};

type ServiceLook = typeof lightLook & { card: string; icon: string };

const plainCard: ServiceLook = {
  ...lightLook,
  card: "border border-slate-200 bg-white text-slate-950 shadow-[0_-10px_30px_-18px_rgb(20_53_115/0.35)]",
  icon: "bg-mist text-navy",
};

const featuredCard: ServiceLook = {
  ...darkLook,
  card: "bg-navy text-white",
  icon: "bg-white/12 text-sun",
};

function PriceBlock({ service, look }: { service: Service; look: ServiceLook }) {
  const discount = getDiscountPercentage(
    service.normalPrice,
    service.promoPrice,
  );

  return (
    <div>
      <p className="text-[2.6rem] font-extrabold leading-none tracking-[-0.045em] sm:text-6xl">
        {formatPrice(service.promoPrice)}
      </p>
      {discount > 0 && (
        <p className="mt-3 flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          <span className={`line-through ${look.muted}`}>
            {formatPrice(service.normalPrice)}
          </span>
          <span className={`rounded-full px-2.5 py-1 font-bold ${look.badge}`}>
            Promo {discount}%
          </span>
        </p>
      )}
    </div>
  );
}

function Highlights({ items, look }: { items: string[]; look: ServiceLook }) {
  return (
    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check
            aria-hidden="true"
            strokeWidth={3}
            className={`mt-1 h-4 w-4 shrink-0 ${look.check}`}
          />
          <span className="text-[15px] leading-6">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function createServiceHref(service: Service) {
  return createWhatsAppHref(
    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${service.name} harga promo ${formatPrice(service.promoPrice)}.`,
  );
}

export default async function HomePage() {
  const [chatTestimonials, karilResults, metopenResults] = await Promise.all([
    getChatTestimonials(),
    getKarilResults(),
    getMetopenResults(),
  ]);

  const whatsappHref = createWhatsAppHref(
    "Halo Admin Solusi Kuliah UT, saya melihat landing page dan ingin konsultasi mengenai Tuton lengkap, Paket Diskusi, Paket Tugas, KARIL, atau Metode Penelitian.",
  );

  const diskusi = getService("diskusi");
  const tugas = getService("tugas");

  return (
    <main className="overflow-clip">
      {/* HERO */}
      <section id="beranda" className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-16 lg:pt-8">
          <div>
            <p className="font-semibold text-sun">
              Khusus mahasiswa Universitas Terbuka
            </p>
            <h1 className="mt-4 text-balance text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-6xl xl:text-[4.6rem]">
              {heroTitle.map((word, index) => (
                <Fragment key={word}>
                  <span className="hero-word">
                    <span style={{ animationDelay: `${index * 70}ms` }}>
                      {word}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-brand-50/90">
              Ambil paket satu semester atau cukup satu sesi. Detail paket,
              harga, testimoni, dan bukti hasil bisa kamu lihat langsung di
              sini.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                data-service="Hero Konsultasi Gratis"
                className={`${primaryButton} bg-sun text-slate-950 hover:bg-white`}
              >
                <MessageCircle className="h-5 w-5" />
                Konsultasi Gratis
              </a>
              <a
                href="#layanan"
                className={`${primaryButton} border-2 border-white/30 text-white hover:border-white`}
              >
                Lihat Paket & Harga
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <HeroStage
              diskusi={{
                title: diskusi.homeTitle,
                price: formatPrice(diskusi.promoPrice),
                href: createServiceHref(diskusi),
              }}
              tugas={{
                title: tugas.homeTitle,
                price: formatPrice(tugas.promoPrice),
                href: createServiceHref(tugas),
              }}
            />
          </div>
        </div>

        <div className="border-t border-white/15">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-4 pb-16 pt-9 sm:px-6 lg:grid-cols-4 lg:px-8">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm font-medium text-brand-50/85">
                  {stat.label}
                </dt>
                <dd className="text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProgramMarquee />

      {/* SERVICES */}
      <section id="layanan">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={sectionTitle}>Pilih sesuai kebutuhanmu.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Paket satu semester atau layanan per sesi, sesuai kebutuhan dan
              deadline.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:gap-8">
            {mainServices.map(({ service, icon: Icon, accent }, index) => {
              const look = accent.popular ? featuredCard : plainCard;

              return (
                <article
                  key={service.id}
                  className={`stack-card grid gap-9 rounded-[2rem] p-6 sm:p-10 lg:min-h-[31rem] lg:grid-cols-2 lg:gap-14 lg:p-12 ${look.card}`}
                  style={{ "--stack": index } as CSSProperties}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-4">
                      <span
                        className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${look.icon}`}
                      >
                        <Icon className="h-7 w-7" />
                      </span>
                      <p className="font-semibold">
                        {accent.popular ? "Favorit, " : ""}
                        {accent.popular
                          ? accent.label.toLowerCase()
                          : accent.label}
                      </p>
                    </div>
                    <h3 className="mt-6 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                      {service.homeTitle}
                    </h3>
                    <p className={`mb-8 mt-4 max-w-lg leading-7 ${look.muted}`}>
                      {service.homeDescription}
                    </p>
                    <div className="mt-auto">
                      <PriceBlock service={service} look={look} />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-8">
                    <Highlights items={service.homeHighlights} look={look} />
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={createServiceHref(service)}
                        target="_blank"
                        rel="noreferrer"
                        data-service={service.homeTitle}
                        className={`${primaryButton} flex-1 ${look.button}`}
                      >
                        <MessageCircle className="h-5 w-5" />
                        Pilih Paket Ini
                      </a>
                      <Link
                        href={service.href}
                        className={`${primaryButton} border-2 ${look.outline}`}
                      >
                        Lihat detail
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-5 rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Belum tahu paket yang cocok?
              </h3>
              <p className="mt-2 leading-7 text-slate-700">
                Kirim kebutuhanmu dulu. Admin akan bantu mengecek apakah lebih
                cocok paket satu semester atau layanan per sesi.
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              data-service="Tanya Admin"
              className={`${primaryButton} shrink-0 bg-navy text-white hover:bg-slate-950`}
            >
              Tanya Admin
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section id="bukti-hasil" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={sectionTitle}>Lihat bukti sebelum memilih layanan.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Mulai dari chat pelanggan, lalu buka tab KARIL dan Metode
              Penelitian untuk melihat hasil lainnya.
            </p>
          </div>
          <Reveal className="mt-10 overflow-hidden rounded-[2rem] bg-white p-3 sm:p-6">
            <ProofGallery
              karilResults={karilResults}
              metopenResults={metopenResults}
              chatTestimonials={chatTestimonials}
              initialTab="chat"
            />
          </Reveal>
        </div>
      </section>

      {/* GRADE EXAMPLES */}
      <section id="bukti-nilai">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <h2 className={sectionTitle}>
              Contoh tampilan nilai dari berbagai program studi.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Cari berdasarkan mata kuliah, program studi, atau semester untuk
              melihat contoh tampilan nilai Tuton, Diskusi, dan Tugas.
            </p>
            <p className="mt-4 rounded-2xl bg-mist px-4 py-3 text-[15px] leading-6 text-slate-700">
              Data simulasi digunakan sebagai pratinjau tampilan dan bukan
              testimoni pelanggan nyata.
            </p>
          </div>
          <div className="mt-10">
            <GradeTestimonials mode="preview" />
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="keunggulan" className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className={sectionTitle}>Proses jelas sejak awal.</h2>
            <p className="mt-4 max-w-md text-lg leading-8 text-brand-50/90">
              Layanan, harga, proses, dan bukti hasil bisa kamu lihat sebelum
              mengambil paket.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={(index % 2) * 110}>
                  <Icon className="h-9 w-9 text-sun" />
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 leading-7 text-brand-50/85">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ORDER */}
      <section id="cara-order">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h2 className={`${sectionTitle} max-w-3xl`}>
            Mulai cukup lewat WhatsApp.
          </h2>
          <OrderSteps steps={orderSteps} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[.7fr_1.3fr] lg:gap-16 lg:px-8">
          <h2 className={`${sectionTitle} lg:sticky lg:top-28 lg:self-start`}>
            Pertanyaan yang sering ditanyakan
          </h2>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details
                name="faq"
                key={faq.question}
                className="faq-item group rounded-2xl bg-white px-5 sm:px-6"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold leading-6 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus className="h-6 w-6 shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-7 text-slate-700">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-3xl">
            <h2 className={sectionTitle}>
              Kirim kebutuhanmu, kami cek dulu.
            </h2>
            <p className="mt-4 text-lg leading-8 text-brand-50/90">
              Cukup sebutkan program studi, mata kuliah, kebutuhan, dan
              deadline. {siteConfig.hours}.
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            data-service="CTA Akhir Chat WhatsApp"
            className={`${primaryButton} min-h-16 shrink-0 bg-sun px-8 text-lg text-slate-950 hover:bg-white`}
          >
            <MessageCircle className="h-6 w-6" />
            Chat WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}

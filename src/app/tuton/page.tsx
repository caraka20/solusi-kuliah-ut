import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";

import { GradeTestimonials } from "@/components/grade-testimonials";
import { Reveal } from "@/components/reveal";
import {
  CheckRows,
  NoteColumns,
  sectionTitle,
  ServiceCta,
  ServiceHero,
  SplitSection,
} from "@/components/service-page";
import { featuredService, singleServices } from "@/data/services";
import { tutonSessions } from "@/data/sessions";
import { createServiceWhatsApp, formatPrice } from "@/lib/service-price";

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

const advantages = [
  {
    title: "Jadwal Sesi Lebih Teratur",
    description:
      "Diskusi, Tugas, dan aktivitas semester dipetakan berdasarkan jadwal Sesi 1–8.",
  },
  {
    title: "Akun Tetap Milik Mahasiswa",
    description:
      "Akun dan password tetap berada dalam kendali mahasiswa sepanjang layanan berjalan.",
  },
  {
    title: "Jawaban Lebih Terarah",
    description:
      "Isi disusun berdasarkan soal, instruksi tutor, BMP, dan referensi yang relevan.",
  },
  {
    title: "Revisi Jawaban",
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

export default function TutonPage() {
  const credits = featuredService.maxCredits ?? 24;
  const whatsappHref = createServiceWhatsApp(
    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${featuredService.name} dengan harga promo ${formatPrice(featuredService.promoPrice)}.`,
  );

  return (
    <main className="overflow-clip">
      <ServiceHero
        title="Tuton satu semester, lebih tertata dan terarah."
        description="Jasa Pengerjaan Jawaban Diskusi dan Tugas, konsultasi materi, pengingat jadwal, penyuntingan, serta revisi selama satu semester hingga maksimal 24 SKS."
        ctaLabel="Konsultasi Paket"
        ctaHref={whatsappHref}
        detailHref="#detail-paket"
        price={{
          name: featuredService.name,
          normal: featuredService.normalPrice,
          promo: featuredService.promoPrice,
          items: featuredService.homeHighlights,
          payment: featuredService.payment,
        }}
        facts={[
          { value: "1–8", label: "Kalender sesi" },
          { value: "5", label: "Sesi Diskusi" },
          { value: "3", label: "Sesi Tugas" },
          { value: `${credits} SKS`, label: "Cakupan maksimal" },
        ]}
      />

      <SplitSection
        id="detail-paket"
        title="Apa saja yang kamu dapatkan?"
        description="Kebutuhan Jawaban Diskusi dan Tugas selama satu semester, dalam satu layanan."
      >
        <CheckRows items={mainBenefits} />
      </SplitSection>

      {/* PETA SESI */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h2 className={`${sectionTitle} max-w-2xl`}>
            Pola aktivitas Tuton Sesi 1–8.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Setiap sesi dipetakan agar jadwal Diskusi dan Tugas mudah dipantau.
          </p>
          <Reveal className="mt-10">
            <ol className="grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
              {tutonSessions.map((session) => (
                <li
                  key={session.number}
                  className={`flex aspect-[3/4] flex-col justify-between rounded-2xl p-3 sm:p-5 ${
                    session.kind === "tugas"
                      ? "bg-navy text-white"
                      : "bg-white text-slate-950"
                  }`}
                >
                  <span className="text-3xl font-extrabold leading-none tracking-tight sm:text-5xl">
                    {session.number}
                  </span>
                  <span className="text-[13px] font-semibold sm:text-base">
                    {session.label}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <SplitSection title="Lebih terorganisasi selama satu semester.">
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {advantages.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-bold tracking-tight">{item.title}</dt>
              <dd className="mt-2 leading-7 text-slate-600">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <NoteColumns
        notes={[
          {
            title: "Batas tanggung jawab layanan",
            text: "Mahasiswa tetap melakukan absensi, aktivitas langsung, pemeriksaan akhir, penyesuaian isi, dan pengumpulan tugas melalui akun masing-masing. Akun serta password tidak perlu diberikan kepada admin.",
          },
          {
            title: "Tentang hasil akademik",
            text: "Setiap Jawaban disusun dengan fokus pada relevansi jawaban, struktur argumentasi, penggunaan konsep, referensi, dan bahasa. Nilai akhir tetap sepenuhnya menjadi kewenangan tutor dan Universitas Terbuka.",
          },
        ]}
      />

      {/* PAKET SATUAN */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h2 className={`${sectionTitle} max-w-2xl`}>
            Hanya membutuhkan satu sesi?
          </h2>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-2">
            {singleServices.map((service) => {
              if (service.id !== "diskusi" && service.id !== "tugas") {
                return null;
              }

              const content = singlePackageCopy[service.id];

              return (
                <article
                  key={service.id}
                  className="flex flex-col rounded-3xl bg-white p-6 sm:p-9"
                >
                  <h3 className="font-bold text-slate-700">{content.title}</h3>
                  <p className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">
                    {formatPrice(service.promoPrice)}
                  </p>
                  <p className="mt-4 leading-7 text-slate-600">
                    {content.description}
                  </p>
                  <ul className="mb-7 mt-6 border-t border-slate-200">
                    {content.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 border-b border-slate-200 py-3 text-[15px] leading-6 text-slate-700"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={createServiceWhatsApp(
                      `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${content.title} dengan harga ${formatPrice(service.promoPrice)}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-auto flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-300 font-bold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                  >
                    Konsultasi paket
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* CONTOH NILAI */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h2 className={`${sectionTitle} max-w-2xl`}>
          Contoh tampilan nilai Tuton.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Cari berdasarkan program studi, semester, atau mata kuliah. Data
          simulasi untuk pratinjau tampilan, bukan nilai pelanggan nyata.
        </p>
        <div className="mt-10">
          <GradeTestimonials mode="preview" />
        </div>
      </section>

      <ServiceCta
        title={`Paket satu semester ${formatPrice(featuredService.promoPrice)}.`}
        description="Kirim daftar mata kuliah, jumlah SKS, instruksi, dan deadline untuk diperiksa sebelum layanan dikonfirmasi."
        href={whatsappHref}
      />
    </main>
  );
}

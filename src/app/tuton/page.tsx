import type { Metadata } from "next";
import Link from "next/link";

import { ConsultationForm } from "@/components/consultation-form";
import { GradeTestimonials } from "@/components/grade-testimonials";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import {
  featuredService,
  singleServices,
} from "@/data/services";

export const metadata: Metadata = {
  title: "Paket Tuton Lengkap",
  description:
    "Paket pendampingan Tuton satu semester dan paket satuan hingga maksimal 24 SKS.",
};

const highlights = [
  {
    value: "1–8",
    label: "Sesi diskusi",
  },
  {
    value: "1–3",
    label: "Periode tugas",
  },
  {
    value: "24",
    label: "Maksimal SKS",
  },
  {
    value: "1",
    label: "Semester penuh",
  },
];

const comparisonItems = [
  {
    title: "Pilih paket semester",
    description:
      "Cocok jika kamu ingin pendampingan terjadwal sejak awal sampai akhir semester.",
  },
  {
    title: "Pilih paket diskusi",
    description:
      "Cocok jika kebutuhanmu hanya satu sesi diskusi untuk seluruh mata kuliah.",
  },
  {
    title: "Pilih paket tugas",
    description:
      "Cocok untuk pendampingan satu periode tugas dengan struktur dan referensi yang lebih rapi.",
  },
];

function CheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m5 10.5 3 3 7-7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TutonPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ecfdf8_0%,#f8fafc_62%,#ffffff_100%)] py-12 sm:py-20">
        <div className="pointer-events-none absolute -left-32 top-28 h-80 w-80 rounded-full bg-teal-300/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-extrabold text-teal-700 shadow-sm backdrop-blur transition hover:border-teal-400 hover:bg-white"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Beranda</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/75 px-3.5 py-2 text-xs font-black uppercase tracking-[0.16em] text-teal-700 shadow-sm backdrop-blur">
                Pendampingan Tuton
              </div>

              <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[3.7rem]">
                Satu semester lebih terarah, tanpa panik setiap
                deadline.
              </h1>

              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                Pilih paket pendampingan satu semester atau paket
                satuan sesuai kebutuhan. Progres lebih mudah dipantau,
                bahan lebih tertata, dan revisi tidak lagi muncul sebagai
                kejutan tengah malam.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Pendampingan berdasarkan BMP dan referensi relevan",
                  "Progres dapat dipantau selama periode layanan",
                  "Free revisi sesuai ketentuan dan deadline",
                  "Akun serta pengumpulan tetap dilakukan mahasiswa",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white bg-white/65 p-4 shadow-sm backdrop-blur"
                  >
                    <CheckIcon />

                    <span className="text-sm font-semibold leading-6 text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-[linear-gradient(135deg,rgba(20,184,166,.18),rgba(56,189,248,.12))] blur-xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-5 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700">
                      Cakupan paket lengkap
                    </p>

                    <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-slate-950">
                      Pendampingan dari awal sampai akhir
                    </h2>
                  </div>

                  <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-900">
                    Kuota terbatas
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
                        {item.value}
                      </p>

                      <p className="mt-1 text-sm font-bold text-slate-500">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.15em] text-teal-300">
                    Tetap dalam kendalimu
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Akun tetap dipegang customer dan sandi tidak
                    diubah. Kehadiran, TUWEB, serta pengumpulan tetap
                    dilakukan sendiri oleh mahasiswa.
                  </p>
                </div>

                <a
                  href="#pilih-paket"
                  className="mt-5 flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3.5 font-black text-white transition hover:bg-teal-800"
                >
                  <span>Lihat Pilihan Paket</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>

          <div
            id="pilih-paket"
            className="scroll-mt-24 pt-16 sm:pt-20"
          >
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700">
                Pilih sesuai kebutuhan
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Lebih hemat untuk satu semester, lebih fleksibel
                untuk kebutuhan satuan.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Bandingkan cakupan, sistem pembayaran, dan manfaat
                setiap paket sebelum menghubungi admin.
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
              <ServiceCard
                service={featuredService}
                featured
              />

              <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {singleServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_55px_-35px_rgba(15,23,42,0.28)]">
              <div className="grid lg:grid-cols-[.72fr_1.28fr]">
                <div className="bg-slate-950 p-6 text-white sm:p-8">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-300">
                    Masih membandingkan?
                  </p>

                  <h3 className="mt-3 text-2xl font-black leading-tight tracking-[-0.03em]">
                    Pilih berdasarkan pola kebutuhanmu.
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Paket terbesar belum tentu selalu diperlukan.
                    Sesuaikan dengan jumlah mata kuliah, jenis tugas,
                    dan waktu yang tersedia.
                  </p>
                </div>

                <div className="grid gap-0 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {comparisonItems.map((item, index) => (
                    <div
                      key={item.title}
                      className="p-5 sm:p-6"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-50 text-sm font-black text-teal-700">
                        {index + 1}
                      </span>

                      <h4 className="mt-4 font-black text-slate-950">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bukti nilai"
            title="Lihat hasil Tuton berdasarkan program studi, semester, dan periode."
            description="Gunakan filter atau pencarian mata kuliah untuk menemukan bukti nilai yang paling relevan."
          />

          <div className="mt-10">
            <GradeTestimonials />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-sky-200/25 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <ConsultationForm source="PAGE-TUTON" />
        </div>
      </section>
    </>
  );
}
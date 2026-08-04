import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ConsultationForm } from "@/components/consultation-form";
import { ProofGallery } from "@/components/proof-gallery";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";
import { getKarilResults } from "@/lib/karil-results";
import { getMetopenResults } from "@/lib/metopen-results";

export const metadata: Metadata = {
  title: "Pendampingan Metode Penelitian",
  description:
    "Pendampingan topik, rumusan masalah, kerangka berpikir, metode, instrumen, analisis, dan revisi.",
};

const benefits = [
  "Penentuan topik penelitian",
  "Penyusunan rumusan masalah",
  "Kerangka berpikir dan variabel",
  "Populasi dan sampel",
  "Instrumen pengumpulan data",
  "Teknik analisis dan revisi",
];

const suitableFor = [
  "Belum menemukan topik yang realistis",
  "Bingung menentukan variabel penelitian",
  "Kesulitan menyusun metode penelitian",
  "Memiliki catatan revisi dari tutor",
];

function CheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700"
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
      className="h-5 w-5"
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

export default async function MetopenPage() {
  const service = services.find(
    (item) => item.id === "metopen",
  );

  if (!service) {
    notFound();
  }

  const [karilResults, metopenResults] =
    await Promise.all([
      getKarilResults(),
      getMetopenResults(),
    ]);

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ecfdf8_0%,#f8fafc_100%)] py-12 sm:py-20">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-teal-700 transition hover:text-teal-900"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Beranda</span>
          </Link>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div>
              <span className="inline-flex rounded-full border border-teal-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-teal-700 shadow-sm">
                Pendampingan Metode Penelitian
              </span>

              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl">
                Rancangan penelitian lebih jelas dari topik
                sampai teknik analisis.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Pendampingan untuk membantu menyusun metode
                penelitian secara sistematis, realistis, dan
                sesuai dengan tujuan penelitian.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {benefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur"
                  >
                    <CheckIcon />

                    <span className="text-sm font-bold leading-6 text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#paket-metopen"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-4 font-black text-white shadow-lg transition hover:bg-teal-800"
                >
                  <span>Lihat Paket Metopen</span>
                  <ArrowIcon />
                </a>

                <a
                  href="#hasil-metopen"
                  className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-4 font-black text-slate-700 shadow-sm transition hover:border-teal-400 hover:text-teal-700"
                >
                  Lihat Bukti Hasil
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,.45)] backdrop-blur sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700">
                Cocok untuk kamu yang
              </p>

              <h2 className="mt-3 text-2xl font-black tracking-[-0.03em] text-slate-950">
                Masih kesulitan menyusun rancangan penelitian.
              </h2>

              <div className="mt-6 space-y-3">
                {suitableFor.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"
                  >
                    <CheckIcon />

                    <span className="text-sm font-semibold leading-6 text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-sm leading-6 text-slate-300">
                Instruksi tugas, objek penelitian, data, dan
                catatan tutor perlu diberikan secara lengkap.
                Pengumpulan tetap dilakukan oleh mahasiswa.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="paket-metopen"
        className="scroll-mt-24 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Paket Metode Penelitian"
            title="Lihat cakupan layanan dan konsultasikan kebutuhanmu."
            description="Siapkan program studi, instruksi tugas, topik awal, objek penelitian, dan batas waktu."
          />

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <ServiceCard service={service} featured />

            <div className="lg:sticky lg:top-24">
              <ConsultationForm source="PAGE-METOPEN" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="hasil-metopen"
        className="scroll-mt-24 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bukti hasil"
            title="Status hasil akhir dan pemeriksaan similarity."
            description="Geser untuk melihat contoh status pengumpulan dan hasil Metode Penelitian."
          />

          <div className="mt-10">
            <ProofGallery
              karilResults={karilResults}
              metopenResults={metopenResults}
              initialTab="metopen"
            />
          </div>
        </div>
      </section>
    </>
  );
}
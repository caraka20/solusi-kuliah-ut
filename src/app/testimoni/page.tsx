import type { Metadata } from "next";

import { GradeTestimonials } from "@/components/grade-testimonials";
import { ProofGallery } from "@/components/proof-gallery";
import { SectionHeading } from "@/components/section-heading";
import { getChatTestimonials } from "@/lib/chat-testimonials";
import { getKarilResults } from "@/lib/karil-results";
import { getMetopenResults } from "@/lib/metopen-results";

export const metadata: Metadata = {
  title: "Testimoni",
  description:
    "Contoh tampilan nilai Tuton, hasil KARIL, Metode Penelitian, dan chat pelanggan Solusi Kuliah UT.",
};

export default async function TestimonialsPage() {
  const [
    karilResults,
    metopenResults,
    chatTestimonials,
  ] = await Promise.all([
    getKarilResults(),
    getMetopenResults(),
    getChatTestimonials(),
  ]);

  return (
    <>
      {/* Testimoni nilai Tuton */}
      <section className="bg-mist py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contoh tampilan nilai"
            title="Contoh tampilan nilai Tuton per program studi."
            description="Cari mata kuliah atau pilih program studi dan semester. Data simulasi untuk pratinjau tampilan, bukan nilai pelanggan nyata."
          />

          <div className="mt-10">
            <GradeTestimonials mode="preview" />
          </div>
        </div>
      </section>

      {/* KARIL, Metopen, dan chat pelanggan */}
      <section className=" py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bukti lainnya"
            title="Hasil KARIL, Metode Penelitian, dan chat pelanggan."
            description="Pilih kategori untuk melihat status hasil akhir, pemeriksaan similarity, atau percakapan pelanggan."
          />

          <div className="mt-10">
            <ProofGallery
              karilResults={karilResults}
              metopenResults={metopenResults}
              chatTestimonials={chatTestimonials}
              initialTab="karil"
            />
          </div>
        </div>
      </section>
    </>
  );
}
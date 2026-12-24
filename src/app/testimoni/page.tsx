import type { Metadata } from "next";

import { GradeTestimonials } from "@/components/grade-testimonials";
import { ProofGallery } from "@/components/proof-gallery";
import { pageTitle, sectionTitle } from "@/components/service-page";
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
    <main className="overflow-clip">
      {/* Bukti hasil lebih dulu, lalu contoh tampilan nilai. */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ProofGallery
            karilResults={karilResults}
            metopenResults={metopenResults}
            chatTestimonials={chatTestimonials}
            initialTab={chatTestimonials.length > 0 ? "chat" : "karil"}
            intro={
              <h1 className={pageTitle}>Testimoni dan bukti hasil.</h1>
            }
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h2 className={`${sectionTitle} max-w-2xl`}>
          Contoh tampilan nilai Tuton per program studi.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Cari mata kuliah atau pilih program studi dan semester. Data simulasi
          untuk pratinjau tampilan, bukan nilai pelanggan nyata.
        </p>
        <div className="mt-10">
          <GradeTestimonials mode="preview" />
        </div>
      </section>
    </main>
  );
}

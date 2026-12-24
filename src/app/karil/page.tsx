import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProofGallery } from "@/components/proof-gallery";
import {
  CheckRows,
  NoteColumns,
  sectionTitle,
  ServiceCta,
  ServiceHero,
  SplitSection,
  StepRows,
} from "@/components/service-page";
import { services } from "@/data/services";
import { getKarilResults } from "@/lib/karil-results";
import {
  createServiceWhatsApp,
  formatPrice,
  getDiscount,
} from "@/lib/service-price";

export const metadata: Metadata = {
  title:
    "Jasa Penyusunan KARIL UT",

  description:
    "Jasa penyusunan KARIL UT mulai dari konsultasi judul, rangkaian Tugas KARIL 1–4, abstrak, pendahuluan, metode, hasil, pembahasan, simpulan, daftar pustaka, hingga revisi.",
};

const sections = [
  "Judul & Abstrak",
  "Pendahuluan",
  "Metode Penelitian",
  "Hasil & Pembahasan",
  "Simpulan & Saran",
  "Daftar Pustaka",
];

export default async function KarilPage() {
  const service = services.find((item) => item.id === "karil");
  if (!service) notFound();

  const karilResults = await getKarilResults();
  const whatsappHref = createServiceWhatsApp(
    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${service.name} dengan harga promo ${formatPrice(service.promoPrice)}.`,
  );

  return (
    <main className="overflow-clip">
      <ServiceHero
        title={`${service.name} dari judul sampai daftar pustaka.`}
        description={service.description}
        ctaLabel="Konsultasi KARIL"
        ctaHref={whatsappHref}
        detailHref="#cakupan-karil"
        price={{
          name: service.name,
          normal: service.normalPrice,
          promo: service.promoPrice,
          items: service.homeHighlights,
          payment: service.payment,
        }}
        facts={[
          {
            value: `${getDiscount(service.normalPrice, service.promoPrice)}%`,
            label: "Potongan harga",
          },
          { value: String(service.features.length), label: "Cakupan layanan" },
          { value: "1–4", label: "Rangkaian tugas" },
          { value: String(service.quota ?? "Ada"), label: "Kuota layanan" },
        ]}
      />

      <SplitSection
        id="cakupan-karil"
        title="Semua yang termasuk dalam layanan."
        description="Satu layanan untuk rangkaian tugas dan naskah KARIL, sampai tahap revisi."
      >
        <CheckRows items={service.features} />
      </SplitSection>

      <section id="hasil-karil" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ProofGallery
            karilResults={karilResults}
            initialTab="karil"
            intro={
              <>
                <h2 className={sectionTitle}>Lihat contoh hasil KARIL.</h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Hasil akhir dan pemeriksaan dari layanan KARIL sebelumnya.
                </p>
              </>
            }
          />
        </div>
      </section>

      <SplitSection
        title="Naskah disusun secara bertahap."
        description="Judul, metode, hasil, pembahasan, dan simpulan diselaraskan menjadi satu naskah yang konsisten."
      >
        <StepRows items={sections} />
      </SplitSection>

      <NoteColumns
        notes={[
          { title: "Sistem pembayaran", text: service.payment },
          { title: "Informasi layanan", text: service.note },
        ]}
      />

      <ServiceCta
        title={`KARIL lengkap ${formatPrice(service.promoPrice)}.`}
        description="Kirim program studi, instruksi tugas, topik awal, naskah yang tersedia, dan deadline untuk diperiksa."
        href={whatsappHref}
      />
    </main>
  );
}

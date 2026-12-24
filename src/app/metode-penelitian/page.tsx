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
import { getMetopenResults } from "@/lib/metopen-results";
import {
  createServiceWhatsApp,
  formatPrice,
  getDiscount,
} from "@/lib/service-price";

export function generateMetadata(): Metadata {
  const service =
    services.find(
      (item) =>
        item.id === "metopen",
    );

  if (!service) {
    return {
      title:
        "Jasa Metode Penelitian UT",

      description:
        "Jasa penyusunan Metode Penelitian untuk mahasiswa Universitas Terbuka.",
    };
  }

  return {
    title:
      service.name,

    description:
      service.description,

    keywords: [
      "jasa metode penelitian UT",
      "metode penelitian UT",
      "proposal penelitian UT",
      "jasa penyusunan metopen",
      "proposal mahasiswa UT",
    ],
  };
}

const sections = [
  "Judul Penelitian",
  "Daftar Isi",
  "Abstrak",
  "Pendahuluan",
  "Kajian Pustaka",
  "Metode Penelitian",
  "Daftar Pustaka",
];

export default async function MetopenPage() {
  const service = services.find((item) => item.id === "metopen");
  if (!service) notFound();

  const [karilResults, metopenResults] = await Promise.all([
    getKarilResults(),
    getMetopenResults(),
  ]);
  const whatsappHref = createServiceWhatsApp(
    `Halo Admin Solusi Kuliah UT, saya ingin konsultasi ${service.name} dengan harga promo ${formatPrice(service.promoPrice)}.`,
  );

  return (
    <main className="overflow-clip">
      <ServiceHero
        title={`${service.name} dari judul sampai daftar pustaka.`}
        description={service.description}
        ctaLabel="Konsultasi Metopen"
        ctaHref={whatsappHref}
        detailHref="#cakupan-metopen"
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
          { value: String(sections.length), label: "Bagian proposal" },
          { value: String(service.quota ?? "Ada"), label: "Kuota layanan" },
        ]}
      />

      <SplitSection
        id="cakupan-metopen"
        title="Semua yang termasuk dalam layanan."
        description="Satu layanan untuk menyusun proposal secara runtut dan sesuai instruksi mata kuliah."
      >
        <CheckRows items={service.features} />
      </SplitSection>

      <section id="hasil-metopen" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <ProofGallery
            karilResults={karilResults}
            metopenResults={metopenResults}
            initialTab="metopen"
            intro={
              <>
                <h2 className={sectionTitle}>
                  Lihat contoh hasil Metode Penelitian.
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Hasil akhir dan pemeriksaan dari layanan sebelumnya.
                </p>
              </>
            }
          />
        </div>
      </section>

      <SplitSection
        title="Dari judul sampai daftar pustaka."
        description="Topik, kajian pustaka, dan metode disusun menjadi satu rancangan yang konsisten."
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
        title={`Metode Penelitian ${formatPrice(service.promoPrice)}.`}
        description="Kirim program studi, instruksi tugas, topik awal, objek penelitian, bahan yang tersedia, dan deadline."
        href={whatsappHref}
      />
    </main>
  );
}

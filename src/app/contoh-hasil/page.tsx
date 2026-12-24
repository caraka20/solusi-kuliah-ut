import type { Metadata } from "next";

import { PdfGallery } from "@/components/pdf-gallery";
import { pageTitle } from "@/components/service-page";

export const metadata: Metadata = { title: "Contoh Hasil", description: "Preview contoh Tuton, KARIL, dan Metode Penelitian dengan watermark." };

export default function PreviewPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <h1 className={`${pageTitle} max-w-3xl`}>
        Lihat cuplikan hasil langsung di website.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Pilih contoh Tuton, KARIL, atau Metode Penelitian. Setiap dokumen diberi
        watermark untuk melindungi isi.
      </p>
      <div className="mt-12">
        <PdfGallery />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { PdfGallery } from "@/components/pdf-gallery";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Contoh Hasil", description: "Preview contoh Tuton, KARIL, dan Metode Penelitian dengan watermark." };

export default function PreviewPage() {
  return (
    <section className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Contoh hasil" title="Lihat cuplikan hasil langsung di website." description="Pilih contoh Tuton, KARIL, atau Metode Penelitian. Setiap dokumen diberi watermark untuk melindungi isi." />
        <div className="mt-10"><PdfGallery /></div>
      </div>
    </section>
  );
}

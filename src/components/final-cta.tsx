import { ConsultationForm } from "@/components/consultation-form";
import { SectionHeading } from "@/components/section-heading";

export function FinalCta() {
  return (
    <section className="bg-[linear-gradient(135deg,#e7faf7,#eff6ff)] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <SectionHeading eyebrow="Mulai konsultasi" title="Kirim kebutuhanmu, lalu admin bantu cek paket yang paling sesuai." description="Harga di website merupakan harga acuan. Konsultasi awal dipakai untuk memeriksa mata kuliah, bahan, deadline, kapasitas, dan ketentuan revisi." />
        <ConsultationForm source="FINAL-CTA" />
      </div>
    </section>
  );
}

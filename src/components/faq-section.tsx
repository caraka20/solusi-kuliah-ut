import { faqItems } from "@/data/faq";
import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering ditanyakan." description="Cek jawabannya lebih dulu, lalu lanjutkan konsultasi melalui WhatsApp bila kebutuhanmu lebih spesifik." align="center" />
        <div className="mt-10 grid gap-4">
          {faqItems.map((item) => (
            <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-5 transition open:border-teal-300 open:shadow-sm sm:p-6">
              <summary className="cursor-pointer list-none pr-8 font-black leading-7 text-slate-950 marker:hidden">{item.question}</summary>
              <p className="mt-4 leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

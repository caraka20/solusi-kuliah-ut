import Link from "next/link";
import { GradeTestimonials } from "@/components/grade-testimonials";
import { SectionHeading } from "@/components/section-heading";

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Bukti hasil" title="Lihat nilai berdasarkan program studi, semester, dan periode." description="Pilih program studi, semester, dan periode untuk melihat daftar nilai Tuton secara lengkap." />
        <div className="mt-10"><GradeTestimonials compact /></div>
        <Link href="/testimoni" className="mx-auto mt-8 block w-fit rounded-2xl border border-slate-300 bg-white px-5 py-3 text-center font-extrabold text-slate-700 transition hover:border-teal-600 hover:text-teal-700">Lihat Semua Testimoni</Link>
      </div>
    </section>
  );
}

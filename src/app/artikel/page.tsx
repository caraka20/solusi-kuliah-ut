import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { getAllArticles } from "@/lib/mdx";

export const metadata: Metadata = { title: "Artikel Tuton UT", description: "Panduan mata kuliah, Diskusi Tuton, dan Tugas UT berdasarkan sesi aktif." };

export default function ArticleIndexPage() {
  const articles = getAllArticles({ activeOnly: true });
  return <section className="bg-slate-50 py-16 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Artikel aktif" title="Panduan berdasarkan mata kuliah dan sesi." description="Artikel merangkum pertanyaan dengan bahasa sendiri, menjelaskan konsep, memberi kerangka jawaban, dan mengarahkan konsultasi. Bukan gudang salinan soal aktif." /><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.map(({ meta }) => <article key={meta.slug} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex flex-wrap gap-2"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-700">{meta.kind}</span><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700">{meta.session}</span></div><h2 className="mt-5 text-xl font-black text-slate-950">{meta.title}</h2><p className="mt-3 leading-7 text-slate-600">{meta.summary}</p><Link href={`/artikel/${meta.slug}`} className="mt-5 inline-flex font-extrabold text-teal-700">Baca panduan →</Link></article>)}</div>{articles.length === 0 && <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">Belum ada artikel aktif.</div>}</div></section>;
}

import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  BookOpenText,
  CalendarDays,
  FileText,
  GraduationCap,
  Search,
} from "lucide-react";

import {
  getAllArticles,
  getArticleActivityLabel,
} from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Artikel Tuton UT",
  description:
    "Kumpulan soal Diskusi dan Tugas Tuton UT lengkap berdasarkan mata kuliah, kode, sesi, dan topik pembahasan.",
};

export default function ArticleIndexPage() {
  const articles = getAllArticles({
    activeOnly: true,
  });

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-teal-700">
              <BookOpenText className="h-4 w-4" />
              Artikel Tuton UT
            </div>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Temukan soal dan arah pembahasan sesuai mata kuliahmu.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Pilih berdasarkan mata kuliah, kode, jenis aktivitas,
              dan sesi Tuton. Setiap artikel menampilkan soal lengkap
              serta pembahasan awal untuk membantu memahami arah
              pengerjaan.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm font-bold text-slate-600">
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <FileText className="h-4 w-4 text-teal-700" />
                {articles.length} artikel tersedia
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <GraduationCap className="h-4 w-4 text-teal-700" />
                Diskusi & Tugas UT
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
              Artikel terbaru
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-slate-950 sm:text-3xl">
              Pilih pembahasan yang kamu butuhkan
            </h2>
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-500 sm:flex">
            <Search className="h-4 w-4" />
            Berdasarkan mata kuliah
          </div>
        </div>

        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map(({ meta }) => {
              const activityLabel =
                getArticleActivityLabel(meta);

              return (
                <article
                  key={meta.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl"
                >
                  <div className="h-1.5 bg-gradient-to-r from-teal-600 via-cyan-500 to-amber-400" />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-700">
                        {activityLabel}
                      </span>

                      {meta.courseCode && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">
                          {meta.courseCode}
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <p className="text-sm font-extrabold text-slate-500">
                        {meta.courseName}
                      </p>

                      <h3 className="mt-2 text-xl font-black leading-7 tracking-[-0.025em] text-slate-950 transition group-hover:text-teal-800">
                        {meta.title}
                      </h3>
                    </div>

                    <p className="mt-4 line-clamp-4 flex-1 text-sm leading-7 text-slate-600">
                      {meta.summary}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-400">
                        <CalendarDays className="h-4 w-4" />
                        {meta.period}
                      </div>

                      <Link
                        href={`/artikel/${meta.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-black text-white transition group-hover:bg-teal-700"
                      >
                        Lihat pembahasan
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <FileText className="mx-auto h-9 w-9 text-slate-300" />

            <h3 className="mt-4 text-lg font-black text-slate-900">
              Belum ada artikel
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Artikel yang sudah dipublikasikan akan tampil di sini.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
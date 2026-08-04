import type { Metadata } from "next";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import {
  getAllArticles,
  getArticleActivityLabel,
} from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Artikel Tuton UT",
  description:
    "Contoh soal, arah pembahasan Diskusi Tuton, dan Tugas UT berdasarkan mata kuliah serta sesi.",
};

export default function ArticleIndexPage() {
  const articles = getAllArticles({
    activeOnly: true,
  });

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Artikel Tuton"
          title="Contoh soal dan arah pembahasan berdasarkan mata kuliah."
          description="Pilih artikel berdasarkan mata kuliah, kode, sesi, serta jenis aktivitas Tuton."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(({ meta }) => {
            const activityLabel =
              getArticleActivityLabel(meta);

            return (
              <article
                key={meta.slug}
                className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-700">
                    {meta.courseName}
                  </span>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
                    {meta.courseCode}
                  </span>

                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700">
                    {activityLabel}
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-black leading-7 text-slate-950">
                  {meta.title}
                </h2>

                <p className="mt-3 flex-1 leading-7 text-slate-600">
                  {meta.summary}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <Link
                    href={`/artikel/${meta.slug}`}
                    className="inline-flex font-extrabold text-teal-700 transition hover:text-teal-900"
                  >
                    Baca contoh pembahasan →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {articles.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            Belum ada artikel yang dipublikasikan.
          </div>
        )}
      </div>
    </section>
  );
}
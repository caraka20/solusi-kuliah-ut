import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { pageTitle } from "@/components/service-page";
import { getAllArticles, getArticleActivityLabel } from "@/lib/mdx";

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
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <h1 className={`${pageTitle} max-w-4xl`}>
        Temukan soal dan arah pembahasan sesuai mata kuliahmu.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Setiap artikel menampilkan soal lengkap serta pembahasan awal untuk
        membantu memahami arah pengerjaan.
      </p>

      {articles.length > 0 ? (
        <ul className="mt-14 border-t border-slate-300">
          {articles.map(({ meta }) => (
            <li key={meta.slug} className="border-b border-slate-300">
              <Link
                href={`/artikel/${meta.slug}`}
                className="group grid gap-3 py-8 md:grid-cols-[13rem_minmax(0,1fr)_auto] md:gap-10"
              >
                <div className="text-[15px] leading-6 text-slate-600">
                  <p className="font-bold text-slate-800">{meta.courseName}</p>
                  <p>
                    {[meta.courseCode, getArticleActivityLabel(meta)]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  <p>Periode {meta.period}</p>
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold leading-8 tracking-[-0.025em] text-slate-950 transition-colors group-hover:text-brand-600">
                    {meta.title}
                  </h2>
                  <p className="mt-3 line-clamp-2 max-w-[65ch] leading-7 text-slate-600">
                    {meta.summary}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-6 w-6 self-center text-navy transition-transform duration-300 group-hover:translate-x-2 md:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-14 border-t border-slate-300 pt-8 text-lg text-slate-600">
          Belum ada artikel. Artikel yang sudah dipublikasikan akan tampil di
          sini.
        </p>
      )}
    </main>
  );
}

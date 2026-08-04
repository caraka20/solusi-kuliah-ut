import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";

import { ArticleCTA } from "@/components/article-cta";
import { ArticleLockedPreview } from "@/components/article-locked-preview";
import {
  getArticleActivityLabel,
  getArticleSlugs,
  getArticleSource,
} from "@/lib/mdx";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleSource(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.meta.title,
    description: article.meta.summary,
    keywords: article.meta.keywords,
    alternates: {
      canonical: `/artikel/${article.meta.slug}`,
    },
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleSource(slug);

  if (!article || !article.meta.active) {
    notFound();
  }

  const { content } = await compileMDX({
    source: article.content,
    components: {
      ArticleLockedPreview,
    },
  });

  const activityLabel =
    getArticleActivityLabel(article.meta);

  return (
    <article className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <header className="mb-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-extrabold text-teal-700">
              {article.meta.courseName}
            </span>

            {article.meta.courseCode && (
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-extrabold text-slate-600">
                {article.meta.courseCode}
              </span>
            )}

            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-extrabold text-amber-700">
              {activityLabel}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-black leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl">
            {article.meta.title}
          </h1>

          <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
            {article.meta.summary}
          </p>
        </header>

        <section className="mb-10 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50">
          <dl className="grid sm:grid-cols-2">
            <div className="border-b border-slate-200 p-4 sm:border-r">
              <dt className="text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                Mata Kuliah
              </dt>

              <dd className="mt-2 font-black text-slate-950">
                {article.meta.courseName}
              </dd>
            </div>

            <div className="border-b border-slate-200 p-4">
              <dt className="text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                Kode Mata Kuliah
              </dt>

              <dd className="mt-2 font-black text-slate-950">
                {article.meta.courseCode || "Belum dicantumkan"}
              </dd>
            </div>

            <div className="border-b border-slate-200 p-4 sm:border-b-0 sm:border-r">
              <dt className="text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                Aktivitas
              </dt>

              <dd className="mt-2 font-black text-slate-950">
                {activityLabel}
              </dd>
            </div>

            <div className="p-4">
              <dt className="text-xs font-black uppercase tracking-[0.12em] text-slate-400">
                Periode
              </dt>

              <dd className="mt-2 font-black text-slate-950">
                {article.meta.period}
              </dd>
            </div>
          </dl>
        </section>

        <div className="prose-content">
          {content}
        </div>

        <ArticleCTA
          articleTitle={article.meta.title}
          courseName={article.meta.courseName}
          courseCode={article.meta.courseCode}
          activityLabel={activityLabel}
        />
      </div>
    </article>
  );
}
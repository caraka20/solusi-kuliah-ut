import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  BookOpenText,
  CalendarDays,
  FileText,
  GraduationCap,
  Hash,
} from "lucide-react";

import {
  compileMDX,
} from "next-mdx-remote/rsc";

import {
  ArticleCTA,
} from "@/components/article-cta";

import {
  ArticleLockedPreview,
} from "@/components/article-locked-preview";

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
  return getArticleSlugs().map(
    (slug) => ({
      slug,
    }),
  );
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  const article =
    getArticleSource(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.meta.title,
    description:
      article.meta.summary,

    keywords:
      article.meta.keywords,

    alternates: {
      canonical:
        `/artikel/${article.meta.slug}`,
    },

    openGraph: {
      title:
        article.meta.title,

      description:
        article.meta.summary,

      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } =
    await params;

  const article =
    getArticleSource(slug);

  if (
    !article ||
    !article.meta.active
  ) {
    notFound();
  }

  const { content } =
    await compileMDX({
      source:
        article.content,

      components: {
        ArticleLockedPreview,
      },
    });

  const activityLabel =
    getArticleActivityLabel(
      article.meta,
    );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 text-sm font-black text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke artikel
          </Link>

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-black text-teal-700">
              <BookOpenText className="h-3.5 w-3.5" />
              {activityLabel}
            </span>

            {article.meta.courseCode && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-600">
                <Hash className="h-3.5 w-3.5" />
                {
                  article.meta
                    .courseCode
                }
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-700">
              <CalendarDays className="h-3.5 w-3.5" />
              Periode{" "}
              {
                article.meta
                  .period
              }
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
            {article.meta.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            {
              article.meta
                .summary
            }
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0">
          <section className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">
                Detail aktivitas
              </p>
            </div>

            <dl className="grid sm:grid-cols-2">
              <div className="border-b border-slate-100 p-5 sm:border-r">
                <dt className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-slate-400">
                  <GraduationCap className="h-4 w-4" />
                  Mata Kuliah
                </dt>

                <dd className="mt-2 font-black text-slate-950">
                  {
                    article.meta
                      .courseName
                  }
                </dd>
              </div>

              <div className="border-b border-slate-100 p-5">
                <dt className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-slate-400">
                  <Hash className="h-4 w-4" />
                  Kode
                </dt>

                <dd className="mt-2 font-black text-slate-950">
                  {article.meta
                    .courseCode ||
                    "Tidak dicantumkan"}
                </dd>
              </div>

              <div className="border-b border-slate-100 p-5 sm:border-b-0 sm:border-r">
                <dt className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-slate-400">
                  <FileText className="h-4 w-4" />
                  Aktivitas
                </dt>

                <dd className="mt-2 font-black text-slate-950">
                  {activityLabel}
                </dd>
              </div>

              <div className="p-5">
                <dt className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-slate-400">
                  <CalendarDays className="h-4 w-4" />
                  Periode
                </dt>

                <dd className="mt-2 font-black text-slate-950">
                  {
                    article.meta
                      .period
                  }
                </dd>
              </div>
            </dl>
          </section>

          <section className="mt-6 rounded-[1.75rem] border border-slate-200 bg-white px-5 py-7 shadow-sm sm:px-8 sm:py-9">
            <div className="prose-content">
              {content}
            </div>
          </section>

          <ArticleCTA
            articleTitle={
              article.meta.title
            }
            courseName={
              article.meta
                .courseName
            }
            courseCode={
              article.meta
                .courseCode
            }
            activityLabel={
              activityLabel
            }
          />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-teal-700">
                Ringkasan
              </p>

              <h2 className="mt-3 text-lg font-black leading-6 text-slate-950">
                {
                  article.meta
                    .courseName
                }
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">
                    Aktivitas
                  </span>

                  <strong className="text-right text-slate-900">
                    {
                      activityLabel
                    }
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">
                    Periode
                  </span>

                  <strong className="text-right text-slate-900">
                    {
                      article.meta
                        .period
                    }
                  </strong>
                </div>

                {article.meta
                  .courseCode && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">
                      Kode
                    </span>

                    <strong className="text-right text-slate-900">
                      {
                        article.meta
                          .courseCode
                      }
                    </strong>
                  </div>
                )}
              </div>
            </section>

            <Link
              href="/artikel"
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-black text-slate-700 transition hover:border-teal-200 hover:text-teal-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Artikel lainnya
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
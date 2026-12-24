import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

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

  const details = [
    ["Mata kuliah", article.meta.courseName],
    ["Kode", article.meta.courseCode || "Tidak dicantumkan"],
    ["Aktivitas", activityLabel],
    ["Periode", article.meta.period],
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
      <Link
        href="/artikel"
        className="text-[15px] font-medium text-slate-600 transition-colors hover:text-navy"
      >
        ← Semua artikel
      </Link>
      <h1 className="mt-8 text-balance text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-5xl">
        {article.meta.title}
      </h1>
      <p className="mt-6 max-w-[65ch] text-lg leading-8 text-slate-600">
        {article.meta.summary}
      </p>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-slate-300 py-6 md:grid-cols-4">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 font-bold text-slate-950">{value}</dd>
          </div>
        ))}
      </dl>

      <article className="mt-10 rounded-3xl bg-white px-5 py-8 sm:px-12 sm:py-12">
        <div className="prose-content">{content}</div>
      </article>

      <ArticleCTA
        articleTitle={article.meta.title}
        courseName={article.meta.courseName}
        courseCode={article.meta.courseCode}
        activityLabel={activityLabel}
      />
    </main>
  );
}

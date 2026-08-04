import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { ArticleCTA } from "@/components/article-cta";
import { getArticleSlugs, getArticleSource } from "@/lib/mdx";

export function generateStaticParams() { return getArticleSlugs().map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleSource(slug);
  if (!article) return {};
  return { title: article.meta.title, description: article.meta.summary, alternates: { canonical: `/artikel/${article.meta.slug}` } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleSource(slug);
  if (!article || !article.meta.active) notFound();
  const { content } = await compileMDX({ source: article.content, components: { ArticleCTA } });
  return <article className="bg-white py-16 sm:py-20"><div className="prose-content mx-auto max-w-3xl px-4 sm:px-6"><div className="mb-8 flex flex-wrap gap-2"><span className="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-extrabold text-teal-700">{article.meta.course}</span><span className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-extrabold text-amber-700">{article.meta.session}</span></div>{content}</div></article>;
}

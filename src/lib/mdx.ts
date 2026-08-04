import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ArticleMeta = {
  title: string;
  slug: string;
  course: string;
  session: string;
  kind: string;
  summary: string;
  publishedAt: string;
  active: boolean;
};

const articleDir = path.join(process.cwd(), "content", "artikel");

export function getArticleSlugs() {
  if (!fs.existsSync(articleDir)) return [];
  return fs.readdirSync(articleDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getArticleSource(slug: string) {
  const filePath = path.join(articleDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  return { meta: parsed.data as ArticleMeta, content: parsed.content };
}

export function getAllArticles(options: { activeOnly?: boolean } = {}) {
  return getArticleSlugs()
    .map((slug) => getArticleSource(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .filter((article) => !options.activeOnly || article.meta.active)
    .sort((a, b) => b.meta.publishedAt.localeCompare(a.meta.publishedAt));
}

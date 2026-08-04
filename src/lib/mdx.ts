import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

export type ArticleActivityType =
  | "diskusi"
  | "tugas";

export type ArticleMeta = {
  title: string;
  slug: string;
  summary: string;

  courseName: string;
  courseCode: string;
  program: string;

  activityType: ArticleActivityType;
  session: number;
  taskNumber: number | null;

  period: string;
  publishedAt: string;
  updatedAt?: string;

  active: boolean;
  featured?: boolean;
  keywords?: string[];
};

export type ArticleSource = {
  meta: ArticleMeta;
  content: string;
};

const articleDir = path.join(
  process.cwd(),
  "content",
  "artikel",
);

function normalizeString(
  value: unknown,
  fallback = "",
): string {
  return typeof value === "string"
    ? value.trim()
    : fallback;
}

function normalizeNumber(
  value: unknown,
  fallback = 0,
): number {
  const numberValue = Number(value);

  return Number.isFinite(numberValue)
    ? numberValue
    : fallback;
}

function normalizeBoolean(
  value: unknown,
  fallback = false,
): boolean {
  return typeof value === "boolean"
    ? value
    : fallback;
}

function normalizeArticleMeta(
  data: Record<string, unknown>,
  fallbackSlug: string,
): ArticleMeta {
  const activityType =
    data.activityType === "tugas"
      ? "tugas"
      : "diskusi";

  const rawTaskNumber =
    data.taskNumber === null ||
    data.taskNumber === undefined
      ? null
      : normalizeNumber(data.taskNumber);

  return {
    title: normalizeString(
      data.title,
      "Artikel Tuton UT",
    ),

    slug: normalizeString(
      data.slug,
      fallbackSlug,
    ),

    summary: normalizeString(
      data.summary ?? data.excerpt,
    ),

    courseName: normalizeString(
      data.courseName ?? data.course,
    ),

    courseCode: normalizeString(
      data.courseCode,
    ),

    program: normalizeString(
      data.program,
    ),

    activityType,

    session: normalizeNumber(
      data.session,
    ),

    taskNumber:
      activityType === "tugas"
        ? rawTaskNumber
        : null,

    period: normalizeString(
      data.period,
    ),

    publishedAt: normalizeString(
      data.publishedAt,
    ),

    updatedAt: normalizeString(
      data.updatedAt,
    ),

    active: normalizeBoolean(
      data.active ?? data.published,
      false,
    ),

    featured: normalizeBoolean(
      data.featured,
      false,
    ),

    keywords: Array.isArray(data.keywords)
      ? data.keywords
          .filter(
            (item): item is string =>
              typeof item === "string",
          )
          .map((item) => item.trim())
          .filter(Boolean)
      : [],
  };
}

export function getArticleActivityLabel(
  meta: ArticleMeta,
): string {
  if (meta.activityType === "tugas") {
    const taskLabel = meta.taskNumber
      ? `Tugas ${meta.taskNumber}`
      : "Tugas";

    return `${taskLabel} · Sesi ${meta.session}`;
  }

  return `Diskusi ${meta.session}`;
}

export function getArticleSlugs(): string[] {
  if (!fs.existsSync(articleDir)) {
    return [];
  }

  return fs
    .readdirSync(articleDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) =>
      file.replace(/\.mdx$/, ""),
    );
}

export function getArticleSource(
  slug: string,
): ArticleSource | null {
  const filePath = path.join(
    articleDir,
    `${slug}.mdx`,
  );

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(
    filePath,
    "utf8",
  );

  const parsed = matter(raw);

  return {
    meta: normalizeArticleMeta(
      parsed.data,
      slug,
    ),
    content: parsed.content,
  };
}

export function getAllArticles(
  options: {
    activeOnly?: boolean;
  } = {},
): ArticleSource[] {
  return getArticleSlugs()
    .map((slug) =>
      getArticleSource(slug),
    )
    .filter(
      (
        article,
      ): article is ArticleSource =>
        article !== null,
    )
    .filter(
      (article) =>
        !options.activeOnly ||
        article.meta.active,
    )
    .sort((first, second) =>
      second.meta.publishedAt.localeCompare(
        first.meta.publishedAt,
      ),
    );
}
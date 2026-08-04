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
  filePath: string;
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
  if (value instanceof Date) {
    return value
      .toISOString()
      .slice(0, 10);
  }

  if (
    typeof value === "string" ||
    typeof value === "number"
  ) {
    return String(value).trim();
  }

  return fallback;
}

function normalizeNumber(
  value: unknown,
  fallback = 0,
): number {
  const numberValue =
    Number(value);

  return Number.isFinite(
    numberValue,
  )
    ? numberValue
    : fallback;
}

function normalizeBoolean(
  value: unknown,
  fallback = false,
): boolean {
  return typeof value ===
    "boolean"
    ? value
    : fallback;
}

function normalizeArticleMeta(
  data: Record<
    string,
    unknown
  >,
  fallbackSlug: string,
): ArticleMeta {
  const activityType:
    ArticleActivityType =
    data.activityType ===
    "tugas"
      ? "tugas"
      : "diskusi";

  const rawTaskNumber =
    data.taskNumber === null ||
    data.taskNumber ===
      undefined
      ? null
      : normalizeNumber(
          data.taskNumber,
        );

  const updatedAt =
    normalizeString(
      data.updatedAt,
    );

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
      data.summary ??
        data.excerpt,
    ),

    courseName:
      normalizeString(
        data.courseName ??
          data.course,
      ),

    courseCode:
      normalizeString(
        data.courseCode,
      ),

    program:
      normalizeString(
        data.program,
      ),

    activityType,

    session:
      normalizeNumber(
        data.session,
      ),

    taskNumber:
      activityType ===
      "tugas"
        ? rawTaskNumber
        : null,

    period:
      normalizeString(
        data.period,
      ),

    publishedAt:
      normalizeString(
        data.publishedAt,
      ),

    updatedAt:
      updatedAt ||
      undefined,

    active:
      normalizeBoolean(
        data.active ??
          data.published,
        false,
      ),

    featured:
      normalizeBoolean(
        data.featured,
        false,
      ),

    keywords:
      Array.isArray(
        data.keywords,
      )
        ? data.keywords
            .filter(
              (
                item,
              ): item is string =>
                typeof item ===
                "string",
            )
            .map((item) =>
              item.trim(),
            )
            .filter(Boolean)
        : [],
  };
}

function getArticleFilePaths(
  directory: string,
): string[] {
  if (
    !fs.existsSync(directory)
  ) {
    return [];
  }

  return fs
    .readdirSync(directory, {
      withFileTypes: true,
    })
    .flatMap((entry) => {
      const fullPath =
        path.join(
          directory,
          entry.name,
        );

      if (
        entry.isDirectory()
      ) {
        return getArticleFilePaths(
          fullPath,
        );
      }

      if (
        entry.isFile() &&
        entry.name.endsWith(
          ".mdx",
        )
      ) {
        return [fullPath];
      }

      return [];
    })
    .sort(
      (
        firstPath,
        secondPath,
      ) =>
        firstPath.localeCompare(
          secondPath,
        ),
    );
}

function readArticleFile(
  filePath: string,
): ArticleSource {
  const raw =
    fs.readFileSync(
      filePath,
      "utf8",
    );

  const parsed =
    matter(raw);

  const fallbackSlug =
    path.basename(
      filePath,
      ".mdx",
    );

  return {
    meta:
      normalizeArticleMeta(
        parsed.data,
        fallbackSlug,
      ),

    content:
      parsed.content,

    filePath,
  };
}

function getArticleSources():
  ArticleSource[] {
  const articles =
    getArticleFilePaths(
      articleDir,
    ).map(
      readArticleFile,
    );

  const slugPaths =
    new Map<
      string,
      string
    >();

  for (
    const article of
    articles
  ) {
    const existingPath =
      slugPaths.get(
        article.meta.slug,
      );

    if (existingPath) {
      throw new Error(
        [
          "Slug artikel duplikat:",
          article.meta.slug,
          `File pertama: ${existingPath}`,
          `File kedua: ${article.filePath}`,
        ].join("\n"),
      );
    }

    slugPaths.set(
      article.meta.slug,
      article.filePath,
    );
  }

  return articles;
}

export function getArticleActivityLabel(
  meta: ArticleMeta,
): string {
  if (
    meta.activityType ===
    "tugas"
  ) {
    const taskLabel =
      meta.taskNumber
        ? `Tugas ${meta.taskNumber}`
        : "Tugas";

    return `${taskLabel} · Sesi ${meta.session}`;
  }

  return `Diskusi ${meta.session}`;
}

export function getArticleSlugs():
  string[] {
  return getArticleSources()
    .map(
      (article) =>
        article.meta.slug,
    );
}

export function getArticleSource(
  slug: string,
): ArticleSource | null {
  return (
    getArticleSources()
      .find(
        (article) =>
          article.meta
            .slug === slug,
      ) ?? null
  );
}

export function getAllArticles(
  options: {
    activeOnly?: boolean;
  } = {},
): ArticleSource[] {
  return getArticleSources()
    .filter(
      (article) =>
        !options.activeOnly ||
        article.meta.active,
    )
    .sort(
      (
        firstArticle,
        secondArticle,
      ) => {
        const firstDate =
          firstArticle.meta
            .updatedAt ||
          firstArticle.meta
            .publishedAt;

        const secondDate =
          secondArticle.meta
            .updatedAt ||
          secondArticle.meta
            .publishedAt;

        return secondDate
          .localeCompare(
            firstDate,
          );
      },
    );
}
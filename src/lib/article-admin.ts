import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

import {
  ACTIVITY_RULES,
  type ActivityCode,
  normalizeArticleFilename,
  parseArticleFilename,
} from "@/lib/article-filename";

import type {
  ArticleActivityType,
  ArticleMeta,
} from "@/lib/mdx";

export type ArticleValidationResult = {
  ok: boolean;
  errors: string[];
  warnings: string[];
  normalizedFilename?: string;
  activityCode?: ActivityCode;
  repositoryPath?: string;
  meta?: ArticleMeta;
  questionCount?: number;
};

type PublishArticleInput = {
  repositoryPath: string;
  content: string;
  filename: string;
  replaceExisting: boolean;
};

export type PublishArticleResult = {
  commitSha: string;
  repositoryPath: string;
  replacedExisting: boolean;
};

export class ArticleAdminError extends Error {
  status: number;

  constructor(
    message: string,
    status = 500,
  ) {
    super(message);

    this.name =
      "ArticleAdminError";

    this.status = status;
  }
}

const datePattern =
  /^\d{4}-\d{2}-\d{2}$/;

const periodPattern =
  /^\d{4}\.[12]$/;

function normalizeUnknownString(
  value: unknown,
): unknown {
  if (value instanceof Date) {
    return value
      .toISOString()
      .slice(0, 10);
  }

  if (
    typeof value === "number" ||
    typeof value === "string"
  ) {
    return String(value).trim();
  }

  return value;
}

const normalizedString =
  z.preprocess(
    normalizeUnknownString,
    z.string(),
  );

const optionalNormalizedString =
  z.preprocess(
    (value) => {
      if (
        value === undefined ||
        value === null
      ) {
        return "";
      }

      return normalizeUnknownString(
        value,
      );
    },
    z.string(),
  );

const taskNumberSchema =
  z.preprocess(
    (value) => {
      if (
        value === null ||
        value === undefined ||
        value === ""
      ) {
        return null;
      }

      const numericValue =
        Number(value);

      return Number.isFinite(
        numericValue,
      )
        ? numericValue
        : value;
    },
    z
      .number()
      .int()
      .min(1)
      .max(3)
      .nullable(),
  );

const frontmatterSchema =
  z.object({
    title: normalizedString.pipe(
      z
        .string()
        .min(5)
        .max(180),
    ),

    slug: normalizedString.pipe(
      z
        .string()
        .min(3)
        .max(220),
    ),

    summary: normalizedString.pipe(
      z
        .string()
        .min(15)
        .max(700),
    ),

    courseName:
      normalizedString.pipe(
        z
          .string()
          .min(2)
          .max(150),
      ),

    courseCode:
      optionalNormalizedString.pipe(
        z
          .string()
          .max(40),
      ),

    program:
      optionalNormalizedString.pipe(
        z
          .string()
          .max(150),
      ),

    activityType: z.enum([
      "diskusi",
      "tugas",
    ]),

    session: z.coerce
      .number()
      .int()
      .min(1)
      .max(8),

    taskNumber:
      taskNumberSchema,

    period:
      normalizedString.pipe(
        z
          .string()
          .regex(
            periodPattern,
            "Format periode harus YYYY.1 atau YYYY.2.",
          ),
      ),

    publishedAt:
      normalizedString.pipe(
        z
          .string()
          .regex(
            datePattern,
            "Format tanggal harus YYYY-MM-DD.",
          ),
      ),

    updatedAt:
      optionalNormalizedString.pipe(
        z.string().max(10),
      ),

    active: z.boolean(),

    featured: z
      .boolean()
      .optional()
      .default(false),

    keywords: z
      .array(
        normalizedString.pipe(
          z
            .string()
            .min(2)
            .max(120),
        ),
      )
      .optional()
      .default([]),
  });

function isDangerousMdx(
  body: string,
): string[] {
  const errors: string[] = [];

  const forbiddenPatterns: Array<{
    pattern: RegExp;
    message: string;
  }> = [
    {
      pattern:
        /^\s*(import|export)\s/m,

      message:
        "MDX tidak boleh berisi import atau export.",
    },
    {
      pattern:
        /<ArticleCTA\b/i,

      message:
        "Jangan menambahkan ArticleCTA ke dalam MDX.",
    },
    {
      pattern:
        /<script\b/i,

      message:
        "Elemen script tidak diperbolehkan.",
    },
    {
      pattern:
        /<iframe\b/i,

      message:
        "Elemen iframe tidak diperbolehkan.",
    },
    {
      pattern:
        /<object\b|<embed\b/i,

      message:
        "Elemen object dan embed tidak diperbolehkan.",
    },
    {
      pattern:
        /dangerouslySetInnerHTML/i,

      message:
        "dangerouslySetInnerHTML tidak diperbolehkan.",
    },
    {
      pattern:
        /\bon(?:click|load|error|submit|mouseover)\s*=/i,

      message:
        "Event handler JSX tidak diperbolehkan.",
    },
    {
      pattern:
        /javascript\s*:/i,

      message:
        "URL JavaScript tidak diperbolehkan.",
    },
  ];

  for (
    const rule of forbiddenPatterns
  ) {
    if (
      rule.pattern.test(body)
    ) {
      errors.push(
        rule.message,
      );
    }
  }

  const componentNames = [
    ...body.matchAll(
      /<([A-Z][A-Za-z0-9]*)\b/g,
    ),
  ].map(
    (match) => match[1],
  );

  const unknownComponents =
    componentNames.filter(
      (componentName) =>
        componentName !==
        "ArticleLockedPreview",
    );

  if (
    unknownComponents.length > 0
  ) {
    errors.push(
      `Komponen MDX tidak dikenal: ${[
        ...new Set(
          unknownComponents,
        ),
      ].join(", ")}.`,
    );
  }

  return errors;
}

function validateQuestionStructure(
  body: string,
  errors: string[],
  warnings: string[],
): number {
  if (
    !/^##\s+Soal\s*$/im.test(
      body,
    )
  ) {
    errors.push(
      'Heading "## Soal" tidak ditemukan.',
    );
  }

  if (
    !/^##\s+Pertanyaan\s*$/im.test(
      body,
    )
  ) {
    errors.push(
      'Heading "## Pertanyaan" tidak ditemukan.',
    );
  }

  if (
    !/^##\s+Jawaban Soal Nomor 1\s*$/im.test(
      body,
    )
  ) {
    errors.push(
      'Heading "## Jawaban Soal Nomor 1" tidak ditemukan.',
    );
  }

  const questionNumbers = [
    ...body.matchAll(
      /^###\s+Soal Nomor\s+(\d+)\b.*$/gim,
    ),
  ].map(
    (match) =>
      Number(match[1]),
  );

  if (
    questionNumbers.length === 0
  ) {
    errors.push(
      "Tidak ada soal bernomor yang ditemukan.",
    );

    return 0;
  }

  questionNumbers.forEach(
    (
      questionNumber,
      index,
    ) => {
      const expectedNumber =
        index + 1;

      if (
        questionNumber !==
        expectedNumber
      ) {
        errors.push(
          `Penomoran soal harus berurutan. Ditemukan nomor ${questionNumber}, seharusnya ${expectedNumber}.`,
        );
      }
    },
  );

  const questionCount =
    questionNumbers.length;

  const lockedPreviewMatches =
    body.match(
      /<ArticleLockedPreview\s*\/>/g,
    ) ?? [];

  if (questionCount > 1) {
    if (
      lockedPreviewMatches.length !==
      1
    ) {
      errors.push(
        "Artikel dengan lebih dari satu soal harus memiliki tepat satu <ArticleLockedPreview />.",
      );
    }

    let lockedHeadingPattern:
      RegExp;

    if (questionCount === 2) {
      lockedHeadingPattern =
        /^##\s+Jawaban Soal Nomor 2\s*$/im;
    } else if (
      questionCount === 3
    ) {
      lockedHeadingPattern =
        /^##\s+Jawaban Soal Nomor 2 dan 3\s*$/im;
    } else {
      lockedHeadingPattern =
        new RegExp(
          `^##\\s+Jawaban Soal Nomor 2 sampai ${questionCount}\\s*$`,
          "im",
        );
    }

    const headingMatch =
      lockedHeadingPattern.exec(
        body,
      );

    if (!headingMatch) {
      errors.push(
        `Heading jawaban terkunci harus sesuai jumlah soal sampai nomor ${questionCount}.`,
      );
    } else {
      const headingEnd =
        headingMatch.index +
        headingMatch[0].length;

      const previewIndex =
        body.indexOf(
          "<ArticleLockedPreview",
          headingEnd,
        );

      if (
        previewIndex === -1
      ) {
        errors.push(
          "ArticleLockedPreview tidak ditemukan setelah heading jawaban terkunci.",
        );
      } else {
        const hiddenText =
          body
            .slice(
              headingEnd,
              previewIndex,
            )
            .trim();

        if (hiddenText) {
          errors.push(
            "Jangan meletakkan isi jawaban nomor berikutnya sebelum ArticleLockedPreview.",
          );
        }
      }
    }
  } else if (
    lockedPreviewMatches.length > 0
  ) {
    warnings.push(
      "Artikel hanya memiliki satu soal sehingga ArticleLockedPreview tidak diperlukan.",
    );
  }

  if (
    !/^##\s+Referensi\s*$/im.test(
      body,
    )
  ) {
    warnings.push(
      "Bagian Referensi tidak ditemukan.",
    );
  }

  return questionCount;
}

export function validateArticleSubmission(
  filenameInput: string,
  mdxInput: string,
): ArticleValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const originalFilename =
    filenameInput.trim();

  const mdx = mdxInput.trim();

  if (!originalFilename) {
    errors.push(
      "Nama file wajib diisi.",
    );
  }

  if (
    originalFilename.includes(
      "/",
    ) ||
    originalFilename.includes(
      "\\",
    )
  ) {
    errors.push(
      "Nama file tidak boleh mengandung path folder.",
    );
  }

  if (!mdx) {
    errors.push(
      "Isi MDX wajib diisi.",
    );
  }

  if (
    mdx.length > 600_000
  ) {
    errors.push(
      "Ukuran MDX terlalu besar. Maksimal sekitar 600 KB.",
    );
  }

  const normalizedFilename =
    normalizeArticleFilename(
      originalFilename,
    );

  const parsedFilename =
    parseArticleFilename(
      normalizedFilename,
    );

  if (!parsedFilename) {
    errors.push(
      "Nama file harus diawali D1, D2, D4, D6, D8, T1, T2, atau T3, lalu diikuti nama mata kuliah. Kode mata kuliah bersifat opsional.",
    );
  }

  if (
    errors.length > 0
  ) {
    return {
      ok: false,
      errors,
      warnings,
      normalizedFilename,
    };
  }

  let parsed:
    ReturnType<typeof matter>;

  try {
    parsed = matter(mdx);
  } catch {
    return {
      ok: false,

      errors: [
        "Frontmatter YAML tidak valid.",
      ],

      warnings,
      normalizedFilename,

      activityCode:
        parsedFilename
          ?.activityCode,
    };
  }

  const metadataResult =
    frontmatterSchema.safeParse(
      parsed.data,
    );

  if (
    !metadataResult.success
  ) {
    for (
      const issue of
      metadataResult.error.issues
    ) {
      errors.push(
        `Frontmatter ${issue.path.join(".") || "artikel"}: ${issue.message}`,
      );
    }

    return {
      ok: false,
      errors,
      warnings,
      normalizedFilename,

      activityCode:
        parsedFilename
          ?.activityCode,
    };
  }

  const parsedMeta =
    metadataResult.data;

  const meta: ArticleMeta = {
    title:
      parsedMeta.title,

    slug:
      parsedMeta.slug,

    summary:
      parsedMeta.summary,

    courseName:
      parsedMeta.courseName,

    courseCode:
      parsedMeta.courseCode,

    program:
      parsedMeta.program,

    activityType:
      parsedMeta.activityType as
        ArticleActivityType,

    session:
      parsedMeta.session,

    taskNumber:
      parsedMeta.taskNumber,

    period:
      parsedMeta.period,

    publishedAt:
      parsedMeta.publishedAt,

    updatedAt:
      parsedMeta.updatedAt ||
      undefined,

    active:
      parsedMeta.active,

    featured:
      parsedMeta.featured,

    keywords:
      parsedMeta.keywords,
  };

  const filenameWithoutExtension =
    normalizedFilename.replace(
      /\.mdx$/i,
      "",
    );

  if (
    meta.slug !==
    filenameWithoutExtension
  ) {
    errors.push(
      `Slug harus sama dengan nama file otomatis tanpa .mdx: ${filenameWithoutExtension}.`,
    );
  }

  const filenameCourseCode =
    parsedFilename!.courseCode;

  if (
    filenameCourseCode &&
    meta.courseCode !==
      filenameCourseCode
  ) {
    errors.push(
      `courseCode harus sama dengan kode pada nama file: ${filenameCourseCode}.`,
    );
  }

  if (
    !filenameCourseCode &&
    meta.courseCode
  ) {
    errors.push(
      `Frontmatter memiliki courseCode "${meta.courseCode}", tetapi kode tersebut belum dicantumkan pada nama file.`,
    );
  }

  if (
    meta.courseName.startsWith(
      "ISI-",
    )
  ) {
    errors.push(
      "Nama mata kuliah masih menggunakan placeholder ISI-.",
    );
  }

  if (
    meta.courseCode &&
    meta.courseCode.startsWith(
      "ISI-",
    )
  ) {
    errors.push(
      "Kode mata kuliah masih menggunakan placeholder ISI-.",
    );
  }

  const activityCode =
    parsedFilename!
      .activityCode;

  const activityRule =
    ACTIVITY_RULES[
      activityCode
    ];

  if (
    meta.activityType !==
    activityRule.activityType
  ) {
    errors.push(
      `activityType tidak sesuai dengan ${activityCode}.`,
    );
  }

  if (
    meta.session !==
    activityRule.session
  ) {
    errors.push(
      `session harus ${activityRule.session} untuk ${activityCode}.`,
    );
  }

  if (
    meta.taskNumber !==
    activityRule.taskNumber
  ) {
    errors.push(
      `taskNumber tidak sesuai dengan ${activityCode}.`,
    );
  }

  if (
    !datePattern.test(
      meta.publishedAt,
    )
  ) {
    errors.push(
      "publishedAt harus memakai format YYYY-MM-DD.",
    );
  }

  if (
    meta.updatedAt &&
    !datePattern.test(
      meta.updatedAt,
    )
  ) {
    errors.push(
      "updatedAt harus memakai format YYYY-MM-DD.",
    );
  }

  if (!meta.updatedAt) {
    warnings.push(
      "updatedAt belum dicantumkan.",
    );
  }

  if (
    /^artikel ini\b/i.test(
      meta.summary,
    )
  ) {
    warnings.push(
      "Summary sebaiknya langsung berisi inti pertanyaan pertama, bukan diawali 'Artikel ini'.",
    );
  }

  const keywordCount =
    meta.keywords?.length ?? 0;

  if (
    keywordCount < 8 ||
    keywordCount > 12
  ) {
    warnings.push(
      `Jumlah keywords saat ini ${keywordCount}. Rekomendasi 8–12 keywords.`,
    );
  }

  if (!meta.active) {
    warnings.push(
      "active bernilai false. Artikel akan tersimpan tetapi tidak tampil di website.",
    );
  }

  errors.push(
    ...isDangerousMdx(
      parsed.content,
    ),
  );

  const questionCount =
    validateQuestionStructure(
      parsed.content,
      errors,
      warnings,
    );

  const repositoryPath =
    path.posix.join(
      "content",
      "artikel",
      meta.period,
      activityCode,
      normalizedFilename,
    );

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    normalizedFilename,
    activityCode,
    repositoryPath,
    meta,
    questionCount,
  };
}

function getRequiredEnvironment(
  name: string,
): string {
  const value =
    process.env[name]?.trim();

  if (!value) {
    throw new ArticleAdminError(
      `Environment variable ${name} belum diatur.`,
      500,
    );
  }

  return value;
}

function encodeRepositoryPath(
  repositoryPath: string,
): string {
  return repositoryPath
    .split("/")
    .map(encodeURIComponent)
    .join("/");
}

function createGitHubHeaders(
  token: string,
) {
  return {
    Accept:
      "application/vnd.github+json",

    Authorization:
      `Bearer ${token}`,

    "X-GitHub-Api-Version":
      "2022-11-28",

    "Content-Type":
      "application/json",
  };
}

async function getExistingGitHubFile(
  repositoryPath: string,
): Promise<{
  sha: string;
} | null> {
  const token =
    getRequiredEnvironment(
      "GITHUB_CONTENT_TOKEN",
    );

  const repository =
    getRequiredEnvironment(
      "GITHUB_REPOSITORY",
    );

  const branch =
    process.env
      .GITHUB_BRANCH
      ?.trim() || "main";

  const encodedPath =
    encodeRepositoryPath(
      repositoryPath,
    );

  const response =
    await fetch(
      `https://api.github.com/repos/${repository}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`,
      {
        method: "GET",

        headers:
          createGitHubHeaders(
            token,
          ),

        cache: "no-store",
      },
    );

  if (
    response.status === 404
  ) {
    return null;
  }

  const result =
    (await response.json()) as {
      sha?: string;
      message?: string;
    };

  if (!response.ok) {
    throw new ArticleAdminError(
      result.message ||
        "Gagal memeriksa file di GitHub.",

      response.status,
    );
  }

  if (!result.sha) {
    throw new ArticleAdminError(
      "GitHub tidak mengembalikan SHA file.",
      502,
    );
  }

  return {
    sha: result.sha,
  };
}

export async function publishArticleToGitHub(
  input: PublishArticleInput,
): Promise<PublishArticleResult> {
  const token =
    getRequiredEnvironment(
      "GITHUB_CONTENT_TOKEN",
    );

  const repository =
    getRequiredEnvironment(
      "GITHUB_REPOSITORY",
    );

  const branch =
    process.env
      .GITHUB_BRANCH
      ?.trim() || "main";

  const existingFile =
    await getExistingGitHubFile(
      input.repositoryPath,
    );

  if (
    existingFile &&
    !input.replaceExisting
  ) {
    throw new ArticleAdminError(
      "File sudah tersedia di GitHub. Aktifkan opsi timpa file untuk memperbaruinya.",
      409,
    );
  }

  const encodedPath =
    encodeRepositoryPath(
      input.repositoryPath,
    );

  const requestBody: {
    message: string;
    content: string;
    branch: string;
    sha?: string;
  } = {
    message: existingFile
      ? `content: update ${input.filename}`
      : `content: publish ${input.filename}`,

    content: Buffer.from(
      input.content,
      "utf8",
    ).toString("base64"),

    branch,
  };

  if (existingFile) {
    requestBody.sha =
      existingFile.sha;
  }

  const response =
    await fetch(
      `https://api.github.com/repos/${repository}/contents/${encodedPath}`,
      {
        method: "PUT",

        headers:
          createGitHubHeaders(
            token,
          ),

        body: JSON.stringify(
          requestBody,
        ),

        cache: "no-store",
      },
    );

  const result =
    (await response.json()) as {
      commit?: {
        sha?: string;
      };
      message?: string;
    };

  if (!response.ok) {
    throw new ArticleAdminError(
      result.message ||
        "GitHub gagal menyimpan artikel.",

      response.status,
    );
  }

  const commitSha =
    result.commit?.sha;

  if (!commitSha) {
    throw new ArticleAdminError(
      "GitHub tidak mengembalikan commit SHA.",
      502,
    );
  }

  return {
    commitSha,

    repositoryPath:
      input.repositoryPath,

    replacedExisting:
      Boolean(existingFile),
  };
}
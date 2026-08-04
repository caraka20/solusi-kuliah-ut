import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

import type { KarilResultEntry } from "@/types/karil-result";

const METOPEN_DIRECTORY = path.join(
  process.cwd(),
  "content",
  "testimoni-metopen",
);

type UnknownRecord = Record<string, unknown>;

function asString(
  value: unknown,
  fallback = "",
): string {
  return typeof value === "string"
    ? value
    : fallback;
}

function asNumber(
  value: unknown,
  fallback = 0,
): number {
  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {
    return value;
  }

  const converted = Number(value);

  return Number.isFinite(converted)
    ? converted
    : fallback;
}

function asBoolean(
  value: unknown,
  fallback = false,
): boolean {
  return typeof value === "boolean"
    ? value
    : fallback;
}

function normalizeEntry(
  value: unknown,
  index: number,
): KarilResultEntry | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const item = value as UnknownRecord;

  return {
    id: asString(
      item.id,
      `metopen-${index + 1}`,
    ),

    demo: asBoolean(item.demo, false),
    published: asBoolean(item.published, true),

    attemptNumber: asNumber(
      item.attemptNumber,
      1,
    ),

    maxAttempts: asNumber(
      item.maxAttempts,
      3,
    ),

    submissionStatus: asString(
      item.submissionStatus,
      "Submitted for grading",
    ),

    gradingStatus: asString(
      item.gradingStatus,
      "Graded",
    ),

    timeRemaining: asString(
      item.timeRemaining,
    ),

    lastModified: asString(
      item.lastModified,
    ),

    fileName: asString(item.fileName),
    fileDate: asString(item.fileDate),

    drillbitStatus: asString(
      item.drillbitStatus,
      "Completed",
    ),

    paperId: asString(item.paperId),

    similarityScore: asNumber(
      item.similarityScore,
      0,
    ),

    aiScore: asNumber(item.aiScore, 0),
  };
}

export async function getMetopenResults(): Promise<
  KarilResultEntry[]
> {
  let fileNames: string[];

  try {
    fileNames = await fs.readdir(
      METOPEN_DIRECTORY,
    );
  } catch (error) {
    console.error(
      "Folder testimoni Metopen tidak ditemukan:",
      METOPEN_DIRECTORY,
      error,
    );

    return [];
  }

  const mdxFiles = fileNames.filter(
    (fileName) =>
      fileName.endsWith(".mdx") &&
      !fileName.startsWith("_"),
  );

  const groups = await Promise.all(
    mdxFiles.map(async (fileName) => {
      const filePath = path.join(
        METOPEN_DIRECTORY,
        fileName,
      );

      try {
        const source = await fs.readFile(
          filePath,
          "utf8",
        );

        const parsed = matter(source);

        if (parsed.data.published === false) {
          return [];
        }

        const entries = Array.isArray(
          parsed.data.entries,
        )
          ? parsed.data.entries
          : [];

        return entries
          .map(normalizeEntry)
          .filter(
            (
              entry,
            ): entry is KarilResultEntry =>
              entry !== null &&
              entry.published &&
              Boolean(entry.fileName),
          );
      } catch (error) {
        console.error(
          `Gagal membaca file Metopen: ${filePath}`,
          error,
        );

        return [];
      }
    }),
  );

  return groups.flat();
}
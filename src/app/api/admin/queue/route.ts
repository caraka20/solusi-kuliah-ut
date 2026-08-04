import type {
  NextRequest,
} from "next/server";

import {
  NextResponse,
} from "next/server";

import {
  z,
} from "zod";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

import {
  validateArticleSubmission,
} from "@/lib/article-admin";

import {
  getAdminQueueSummary,
  saveReadyArticleToQueue,
} from "@/lib/admin-queue-db";

export const runtime =
  "nodejs";

export const dynamic =
  "force-dynamic";

const requestSchema =
  z.object({
    filename: z
      .string()
      .trim()
      .min(1)
      .max(240),

    mdx: z
      .string()
      .min(1)
      .max(600_000),
  });

function createResponse(
  body: Record<
    string,
    unknown
  >,

  status = 200,
) {
  return NextResponse.json(
    body,
    {
      status,

      headers: {
        "Cache-Control":
          "no-store, no-cache, must-revalidate",
      },
    },
  );
}

function isSameOriginRequest(
  request: NextRequest,
): boolean {
  const origin =
    request.headers.get(
      "origin",
    );

  if (!origin) {
    return true;
  }

  const forwardedHost =
    request.headers
      .get(
        "x-forwarded-host",
      )
      ?.split(",")[0]
      ?.trim();

  const host =
    forwardedHost ||
    request.headers
      .get("host")
      ?.trim();

  if (!host) {
    return false;
  }

  try {
    return (
      new URL(origin).host ===
      host
    );
  } catch {
    return false;
  }
}

export async function POST(
  request: NextRequest,
) {
  const session =
    verifyAdminSessionToken(
      request.cookies.get(
        ADMIN_SESSION_COOKIE,
      )?.value,
    );

  if (!session) {
    return createResponse(
      {
        ok: false,

        message:
          "Sesi admin tidak valid.",
      },

      401,
    );
  }

  if (
    !isSameOriginRequest(
      request,
    )
  ) {
    return createResponse(
      {
        ok: false,

        message:
          "Origin permintaan tidak valid.",
      },

      403,
    );
  }

  let requestBody:
    unknown;

  try {
    requestBody =
      await request.json();
  } catch {
    return createResponse(
      {
        ok: false,

        message:
          "Permintaan tidak valid.",
      },

      400,
    );
  }

  const parsed =
    requestSchema.safeParse(
      requestBody,
    );

  if (!parsed.success) {
    return createResponse(
      {
        ok: false,

        message:
          "Nama file dan isi MDX wajib diisi.",

        errors:
          parsed.error.issues.map(
            (issue) =>
              issue.message,
          ),
      },

      400,
    );
  }

  const validation =
    validateArticleSubmission(
      parsed.data.filename,
      parsed.data.mdx,
    );

  if (
    !validation.ok ||
    !validation.meta ||
    !validation.repositoryPath ||
    !validation.activityCode ||
    !validation.normalizedFilename
  ) {
    return createResponse(
      {
        ...validation,

        ok: false,

        message:
          "Artikel belum dapat disimpan ke antrean karena validasi gagal.",
      },

      422,
    );
  }

  try {
    const queueItem =
      saveReadyArticleToQueue(
        {
          filename:
            validation
              .normalizedFilename,

          repositoryPath:
            validation
              .repositoryPath,

          period:
            validation
              .meta.period,

          activityCode:
            validation
              .activityCode,

          courseName:
            validation
              .meta.courseName,

          courseCode:
            validation
              .meta.courseCode,

          slug:
            validation
              .meta.slug,

          mdx:
            parsed.data.mdx,

          validationWarnings:
            validation.warnings,
        },
      );

    const summary =
      getAdminQueueSummary();

    return createResponse(
      {
        ok: true,

        message:
          "Artikel berhasil disimpan ke antrean.",

        queueItem,
        summary,

        warnings:
          validation.warnings,
      },

      201,
    );
  } catch (error) {
    console.error(
      "Gagal menyimpan artikel ke antrean:",
      error,
    );

    return createResponse(
      {
        ok: false,

        message:
          "Artikel gagal disimpan ke database antrean.",
      },

      500,
    );
  }
}
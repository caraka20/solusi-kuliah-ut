import type {
  NextRequest,
} from "next/server";

import {
  NextResponse,
} from "next/server";

import { z } from "zod";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

import {
  ArticleAdminError,
  publishArticleToGitHub,
  validateArticleSubmission,
} from "@/lib/article-admin";

import {
  siteConfig,
} from "@/data/site";

export const runtime = "nodejs";
export const dynamic =
  "force-dynamic";

const requestSchema =
  z.object({
    action: z.enum([
      "validate",
      "publish",
    ]),

    filename: z
      .string()
      .min(1)
      .max(240),

    mdx: z
      .string()
      .min(1)
      .max(600_000),

    replaceExisting: z
      .boolean()
      .optional()
      .default(false),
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

  let requestBody: unknown;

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
          "Data artikel tidak valid.",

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
    parsed.data.action ===
    "validate"
  ) {
    return createResponse({
      ...validation,
      action: "validate",
      message: validation.ok
        ? "MDX lolos validasi."
        : "MDX masih memiliki kesalahan.",
    });
  }

  if (
    !validation.ok ||
    !validation.repositoryPath ||
    !validation.meta
  ) {
    return createResponse(
      {
        ...validation,
        action: "publish",
        message:
          "Artikel belum dapat dipublikasikan karena validasi gagal.",
      },
      422,
    );
  }

  try {
    const publishResult =
      await publishArticleToGitHub(
        {
          repositoryPath:
            validation.repositoryPath,

          content:
            parsed.data.mdx.trim() +
            "\n",

          filename:
            parsed.data.filename.trim(),

          replaceExisting:
            parsed.data
              .replaceExisting,
        },
      );

    return createResponse(
      {
        ok: true,
        action: "publish",
        message:
          publishResult
            .replacedExisting
            ? "Artikel berhasil diperbarui. Auto-deploy sudah masuk antrean."
            : "Artikel berhasil dipublikasikan. Auto-deploy sudah masuk antrean.",

        warnings:
          validation.warnings,

        repositoryPath:
          publishResult
            .repositoryPath,

        commitSha:
          publishResult
            .commitSha,

        replacedExisting:
          publishResult
            .replacedExisting,

        articleUrl:
          `${siteConfig.url}/artikel/${validation.meta.slug}`,

        deploymentQueued: true,
      },
      201,
    );
  } catch (error) {
    console.error(
      "Gagal menerbitkan artikel:",
      error,
    );

    if (
      error instanceof
      ArticleAdminError
    ) {
      return createResponse(
        {
          ok: false,
          action: "publish",
          message:
            error.message,
        },
        error.status,
      );
    }

    return createResponse(
      {
        ok: false,
        action: "publish",
        message:
          "Terjadi kesalahan ketika menyimpan artikel.",
      },
      500,
    );
  }
}
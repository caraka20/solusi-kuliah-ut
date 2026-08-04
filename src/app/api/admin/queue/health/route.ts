import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

import {
  getAdminQueueSummary,
} from "@/lib/admin-queue-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function createResponse(
  body: Record<string, unknown>,
  status = 200,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control":
        "no-store, no-cache, must-revalidate",
    },
  });
}

export async function GET(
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
          "Sesi admin tidak valid. Silakan login kembali.",
      },
      401,
    );
  }

  try {
    const summary =
      getAdminQueueSummary();

    return createResponse({
      ok: true,
      message:
        "Database antrean artikel siap digunakan.",
      summary,
    });
  } catch (error) {
    console.error(
      "Database antrean gagal dibuka:",
      error,
    );

    return createResponse(
      {
        ok: false,
        message:
          "Database antrean tidak dapat dibuka.",
      },
      500,
    );
  }
}
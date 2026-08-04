import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  validateAdminCredentials,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1)
    .max(100),

  password: z
    .string()
    .min(1)
    .max(500),
});

type LoginAttempt = {
  count: number;
  resetAt: number;
};

type LoginAttemptStore = typeof globalThis & {
  adminLoginAttempts?: Map<
    string,
    LoginAttempt
  >;
};

const globalStore =
  globalThis as LoginAttemptStore;

const loginAttempts =
  globalStore.adminLoginAttempts ??
  new Map<string, LoginAttempt>();

globalStore.adminLoginAttempts =
  loginAttempts;

const ATTEMPT_WINDOW_MS =
  15 * 60 * 1000;

const MAX_ATTEMPTS = 8;

function getClientIdentifier(
  request: NextRequest,
): string {
  const cloudflareIp =
    request.headers.get(
      "cf-connecting-ip",
    );

  if (cloudflareIp) {
    return cloudflareIp;
  }

  const forwardedIp =
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim();

  return forwardedIp || "unknown";
}

function getAttemptStatus(
  identifier: string,
): {
  blocked: boolean;
  retryAfterSeconds: number;
} {
  const currentTime = Date.now();
  const attempt =
    loginAttempts.get(identifier);

  if (
    !attempt ||
    attempt.resetAt <= currentTime
  ) {
    loginAttempts.delete(identifier);

    return {
      blocked: false,
      retryAfterSeconds: 0,
    };
  }

  return {
    blocked:
      attempt.count >= MAX_ATTEMPTS,

    retryAfterSeconds: Math.max(
      1,
      Math.ceil(
        (
          attempt.resetAt -
          currentTime
        ) / 1000,
      ),
    ),
  };
}

function recordFailedAttempt(
  identifier: string,
) {
  const currentTime = Date.now();

  const currentAttempt =
    loginAttempts.get(identifier);

  if (
    !currentAttempt ||
    currentAttempt.resetAt <= currentTime
  ) {
    loginAttempts.set(identifier, {
      count: 1,
      resetAt:
        currentTime +
        ATTEMPT_WINDOW_MS,
    });

    return;
  }

  loginAttempts.set(identifier, {
    count: currentAttempt.count + 1,
    resetAt: currentAttempt.resetAt,
  });
}

function createJsonResponse(
  body: Record<string, unknown>,
  status: number,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control":
        "no-store, no-cache, must-revalidate",
    },
  });
}

export async function POST(
  request: NextRequest,
) {
  const identifier =
    getClientIdentifier(request);

  const attemptStatus =
    getAttemptStatus(identifier);

  if (attemptStatus.blocked) {
    const response = createJsonResponse(
      {
        ok: false,
        message:
          "Terlalu banyak percobaan login. Coba kembali beberapa saat lagi.",
      },
      429,
    );

    response.headers.set(
      "Retry-After",
      String(
        attemptStatus.retryAfterSeconds,
      ),
    );

    return response;
  }

  let requestBody: unknown;

  try {
    requestBody = await request.json();
  } catch {
    return createJsonResponse(
      {
        ok: false,
        message:
          "Permintaan login tidak valid.",
      },
      400,
    );
  }

  const parsed =
    loginSchema.safeParse(
      requestBody,
    );

  if (!parsed.success) {
    return createJsonResponse(
      {
        ok: false,
        message:
          "Username dan password wajib diisi.",
      },
      400,
    );
  }

  let credentialsValid = false;

  try {
    credentialsValid =
      validateAdminCredentials(
        parsed.data.username,
        parsed.data.password,
      );
  } catch (error) {
    console.error(
      "Konfigurasi admin belum lengkap:",
      error,
    );

    return createJsonResponse(
      {
        ok: false,
        message:
          "Konfigurasi admin belum tersedia.",
      },
      500,
    );
  }

  if (!credentialsValid) {
    recordFailedAttempt(identifier);

    return createJsonResponse(
      {
        ok: false,
        message:
          "Username atau password salah.",
      },
      401,
    );
  }

  loginAttempts.delete(identifier);

  const session =
    createAdminSessionToken(
      parsed.data.username,
    );

  const response =
    createJsonResponse(
      {
        ok: true,
        message: "Login berhasil.",
      },
      200,
    );

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: session.value,
    httpOnly: true,
    secure:
      process.env.NODE_ENV ===
      "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
    priority: "high",
  });

  return response;
}
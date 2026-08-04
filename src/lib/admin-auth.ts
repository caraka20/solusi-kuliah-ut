import {
  createHash,
  createHmac,
  timingSafeEqual,
} from "node:crypto";

export const ADMIN_SESSION_COOKIE =
  "solusi_admin_session";

export const ADMIN_SESSION_MAX_AGE =
  60 * 60 * 12;

type AdminSessionPayload = {
  version: 1;
  username: string;
  expiresAt: number;
};

function readEnvironment(
  name: string,
): string | null {
  const value = process.env[name]?.trim();

  return value || null;
}

function requireEnvironment(
  name: string,
): string {
  const value = readEnvironment(name);

  if (!value) {
    throw new Error(
      `Environment variable ${name} belum diatur.`,
    );
  }

  return value;
}

function createDigest(value: string): Buffer {
  return createHash("sha256")
    .update(value, "utf8")
    .digest();
}

function safeTextEqual(
  firstValue: string,
  secondValue: string,
): boolean {
  return timingSafeEqual(
    createDigest(firstValue),
    createDigest(secondValue),
  );
}

function createSignature(
  payload: string,
  secret: string,
): string {
  return createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("base64url");
}

export function validateAdminCredentials(
  username: string,
  password: string,
): boolean {
  const expectedUsername =
    requireEnvironment("ADMIN_USERNAME");

  const expectedPassword =
    requireEnvironment("ADMIN_PASSWORD");

  return (
    safeTextEqual(
      username.trim(),
      expectedUsername,
    ) &&
    safeTextEqual(
      password,
      expectedPassword,
    )
  );
}

export function createAdminSessionToken(
  username: string,
): {
  value: string;
  maxAge: number;
} {
  const secret = requireEnvironment(
    "ADMIN_SESSION_SECRET",
  );

  const payload: AdminSessionPayload = {
    version: 1,
    username,
    expiresAt:
      Math.floor(Date.now() / 1000) +
      ADMIN_SESSION_MAX_AGE,
  };

  const encodedPayload = Buffer.from(
    JSON.stringify(payload),
    "utf8",
  ).toString("base64url");

  const signature = createSignature(
    encodedPayload,
    secret,
  );

  return {
    value: `${encodedPayload}.${signature}`,
    maxAge: ADMIN_SESSION_MAX_AGE,
  };
}

export function verifyAdminSessionToken(
  token?: string | null,
): AdminSessionPayload | null {
  if (!token) {
    return null;
  }

  const expectedUsername = readEnvironment(
    "ADMIN_USERNAME",
  );

  const secret = readEnvironment(
    "ADMIN_SESSION_SECRET",
  );

  if (!expectedUsername || !secret) {
    return null;
  }

  const parts = token.split(".");

  if (parts.length !== 2) {
    return null;
  }

  const [
    encodedPayload,
    receivedSignature,
  ] = parts;

  if (
    !encodedPayload ||
    !receivedSignature
  ) {
    return null;
  }

  const expectedSignature =
    createSignature(
      encodedPayload,
      secret,
    );

  if (
    !safeTextEqual(
      receivedSignature,
      expectedSignature,
    )
  ) {
    return null;
  }

  try {
    const decodedPayload = Buffer.from(
      encodedPayload,
      "base64url",
    ).toString("utf8");

    const payload = JSON.parse(
      decodedPayload,
    ) as Partial<AdminSessionPayload>;

    if (
      payload.version !== 1 ||
      typeof payload.username !== "string" ||
      typeof payload.expiresAt !== "number"
    ) {
      return null;
    }

    if (
      !safeTextEqual(
        payload.username,
        expectedUsername,
      )
    ) {
      return null;
    }

    const currentTimestamp =
      Math.floor(Date.now() / 1000);

    if (
      payload.expiresAt <= currentTimestamp
    ) {
      return null;
    }

    return {
      version: 1,
      username: payload.username,
      expiresAt: payload.expiresAt,
    };
  } catch {
    return null;
  }
}
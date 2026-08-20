import {
  randomUUID,
} from "node:crypto";

import {
  cookies,
} from "next/headers";

import {
  NextResponse,
} from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

import {
  createUasResult,
  deleteUasResults,
  listAdminUasResults,
} from "@/lib/uas-result-db";

import {
  MAX_RAW_IMAGE_SIZE,
  optimizeTestimonialImage,
} from "@/lib/testimonial-image";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILES = 20;
const MAX_TOTAL_SIZE = 100 * 1024 * 1024;

async function getAdminSession() {
  const cookieStore = await cookies();

  return verifyAdminSessionToken(
    cookieStore.get(
      ADMIN_SESSION_COOKIE,
    )?.value,
  );
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  try {
    const originHost = new URL(origin).host;

    const forwardedHost =
      request.headers
        .get("x-forwarded-host")
        ?.split(",")[0]
        ?.trim();

    const host =
      request.headers.get("host")?.trim();

    const allowedHosts = new Set<string>();

    if (forwardedHost) {
      allowedHosts.add(forwardedHost);
    }

    if (host) {
      allowedHosts.add(host);
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.trim();

    if (siteUrl) {
      try {
        allowedHosts.add(new URL(siteUrl).host);
      } catch {
        // ignore invalid env url
      }
    }

    allowedHosts.add("jasatugas.mhsut.com");

    return allowedHosts.has(originHost);
  } catch {
    return false;
  }
}

export async function GET() {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid." },
      { status: 401 },
    );
  }

  try {
    const items = listAdminUasResults().map(
      (item) => ({
        ...item,
        image: `/api/testimonials/uas/${item.id}/image`,
      }),
    );

    return NextResponse.json(
      { ok: true, items },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error(
      "[admin-uas] Gagal mengambil hasil UAS:",
      error,
    );

    return NextResponse.json(
      { error: "Gagal mengambil daftar hasil UAS." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid." },
      { status: 401 },
    );
  }

  if (!sameOrigin(request)) {
    return NextResponse.json(
      { error: "Origin tidak valid." },
      { status: 403 },
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Data upload tidak valid." },
      { status: 400 },
    );
  }

  const files = formData
    .getAll("files")
    .filter(
      (entry): entry is File =>
        entry instanceof File && entry.size > 0,
    );

  const labelValue = formData.get("label");
  const programValue = formData.get("program");
  const periodValue = formData.get("period");

  const baseLabel =
    typeof labelValue === "string"
      ? labelValue.trim().slice(0, 120)
      : "";

  const program =
    typeof programValue === "string"
      ? programValue.trim().slice(0, 120)
      : "";

  const period =
    typeof periodValue === "string"
      ? periodValue.trim().slice(0, 80)
      : "";

  if (files.length === 0) {
    return NextResponse.json(
      { error: "Pilih minimal satu gambar hasil UAS." },
      { status: 400 },
    );
  }

  if (files.length > MAX_FILES) {
    return NextResponse.json(
      { error: `Maksimal ${MAX_FILES} gambar sekali upload.` },
      { status: 400 },
    );
  }

  const totalSize = files.reduce(
    (total, file) => total + file.size,
    0,
  );

  if (totalSize > MAX_TOTAL_SIZE) {
    return NextResponse.json(
      { error: "Total ukuran upload maksimal 100 MB." },
      { status: 400 },
    );
  }

  const uploaded: {
    id: string;
    label: string;
    program: string;
    period: string;
    image: string;
    width: number;
    height: number;
    sizeBytes: number;
    originalSizeBytes: number;
  }[] = [];

  const failed: {
    name: string;
    error: string;
  }[] = [];

  for (const [index, file] of files.entries()) {
    try {
      if (file.size > MAX_RAW_IMAGE_SIZE) {
        throw new Error(
          "Ukuran maksimal per file 10 MB.",
        );
      }

      const optimized =
        await optimizeTestimonialImage(file);

      const id = randomUUID();

      const label = baseLabel
        ? files.length > 1
          ? `${baseLabel} ${index + 1}`
          : baseLabel
        : files.length > 1
          ? `Hasil Nilai UAS ${index + 1}`
          : "Hasil Nilai UAS";

      createUasResult({
        id,
        label,
        program,
        period,
        mimeType: optimized.mimeType,
        width: optimized.width,
        height: optimized.height,
        sizeBytes: optimized.sizeBytes,
        image: optimized.buffer,
      });

      uploaded.push({
        id,
        label,
        program,
        period,
        image: `/api/testimonials/uas/${id}/image`,
        width: optimized.width,
        height: optimized.height,
        sizeBytes: optimized.sizeBytes,
        originalSizeBytes: file.size,
      });
    } catch (error) {
      console.error(
        `[admin-uas] Gagal memproses ${file.name}:`,
        error,
      );

      failed.push({
        name: file.name,
        error:
          error instanceof Error
            ? error.message
            : "Gagal memproses gambar.",
      });
    }
  }

  if (uploaded.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Semua gambar gagal diupload.",
        failed,
      },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        failed.length > 0
          ? `${uploaded.length} gambar berhasil diupload, ${failed.length} gagal.`
          : `${uploaded.length} gambar berhasil diupload.`,
      uploaded,
      failed,
    },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid." },
      { status: 401 },
    );
  }

  if (!sameOrigin(request)) {
    return NextResponse.json(
      { error: "Origin tidak valid." },
      { status: 403 },
    );
  }

  let body: { ids?: unknown };

  try {
    body = (await request.json()) as {
      ids?: unknown;
    };
  } catch {
    return NextResponse.json(
      { error: "Request tidak valid." },
      { status: 400 },
    );
  }

  const ids = Array.isArray(body.ids)
    ? body.ids.filter(
        (id): id is string =>
          typeof id === "string" &&
          id.trim().length > 0,
      )
    : [];

  if (ids.length === 0) {
    return NextResponse.json(
      { error: "Tidak ada hasil UAS yang dipilih." },
      { status: 400 },
    );
  }

  try {
    const deleted = deleteUasResults(
      ids.slice(0, 100),
    );

    return NextResponse.json(
      {
        ok: true,
        deleted,
        message: `${deleted} hasil UAS berhasil dihapus.`,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error(
      "[admin-uas] Gagal menghapus hasil UAS:",
      error,
    );

    return NextResponse.json(
      { error: "Gagal menghapus hasil UAS." },
      { status: 500 },
    );
  }
}

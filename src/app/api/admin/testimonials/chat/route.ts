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
  createChatTestimonial,
  deleteChatTestimonials,
  listAdminChatTestimonials,
} from "@/lib/testimonial-db";

import {
  MAX_RAW_IMAGE_SIZE,
  optimizeTestimonialImage,
} from "@/lib/testimonial-image";

export const runtime =
  "nodejs";

export const dynamic =
  "force-dynamic";

const MAX_FILES =
  20;

const MAX_TOTAL_SIZE =
  100 * 1024 * 1024;

/**
 * Ambil session admin dari cookie.
 */
async function getAdminSession() {
  const cookieStore =
    await cookies();

  return verifyAdminSessionToken(
    cookieStore.get(
      ADMIN_SESSION_COOKIE,
    )?.value,
  );
}

/**
 * Proteksi request admin.
 *
 * Di production aplikasi berada
 * di belakang Nginx, sehingga
 * request.url bisa mengarah ke
 * 127.0.0.1:3004.
 *
 * Karena itu Origin browser
 * dibandingkan dengan:
 *
 * - x-forwarded-host
 * - host
 * - NEXT_PUBLIC_SITE_URL
 * - domain production utama
 */
function sameOrigin(
  request: Request,
) {
  const origin =
    request.headers.get(
      "origin",
    );

  /**
   * Beberapa request server/browser
   * bisa tidak mengirim Origin.
   */
  if (!origin) {
    return true;
  }

  try {
    const originHost =
      new URL(
        origin,
      ).host;

    const forwardedHost =
      request.headers
        .get(
          "x-forwarded-host",
        )
        ?.split(",")[0]
        ?.trim();

    const host =
      request.headers
        .get(
          "host",
        )
        ?.trim();

    const allowedHosts =
      new Set<string>();

    if (forwardedHost) {
      allowedHosts.add(
        forwardedHost,
      );
    }

    if (host) {
      allowedHosts.add(
        host,
      );
    }

    const siteUrl =
      process.env
        .NEXT_PUBLIC_SITE_URL
        ?.trim();

    if (siteUrl) {
      try {
        allowedHosts.add(
          new URL(
            siteUrl,
          ).host,
        );
      } catch {
        /**
         * Kalau env URL salah,
         * jangan membuat route crash.
         */
      }
    }

    /**
     * Domain production utama.
     */
    allowedHosts.add(
      "jasatugas.mhsut.com",
    );

    return allowedHosts.has(
      originHost,
    );
  } catch {
    return false;
  }
}

/**
 * =====================================
 * GET
 * =====================================
 *
 * Mengambil seluruh screenshot
 * testimoni untuk dashboard admin.
 */
export async function GET() {
  const session =
    await getAdminSession();

  if (!session) {
    return NextResponse.json(
      {
        error:
          "Sesi admin tidak valid.",
      },
      {
        status:
          401,
      },
    );
  }

  try {
    const items =
      listAdminChatTestimonials().map(
        (
          item,
        ) => ({
          ...item,

          image:
            `/api/testimonials/chat/${item.id}/image`,
        }),
      );

    return NextResponse.json(
      {
        ok:
          true,

        items,
      },
      {
        headers: {
          "Cache-Control":
            "no-store",
        },
      },
    );
  } catch (
    error
  ) {
    console.error(
      "[admin-testimonials] Gagal mengambil testimoni:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "Gagal mengambil daftar testimoni.",
      },
      {
        status:
          500,
      },
    );
  }
}

/**
 * =====================================
 * POST
 * =====================================
 *
 * Bulk upload screenshot.
 *
 * Maksimal:
 * - 20 file
 * - 10 MB per file
 * - 100 MB total request
 *
 * Semua gambar dioptimalkan
 * menjadi WebP sebelum masuk SQLite.
 */
export async function POST(
  request: Request,
) {
  const session =
    await getAdminSession();

  if (!session) {
    return NextResponse.json(
      {
        error:
          "Sesi admin tidak valid.",
      },
      {
        status:
          401,
      },
    );
  }

  if (
    !sameOrigin(
      request,
    )
  ) {
    console.warn(
      "[admin-testimonials] Origin ditolak:",
      {
        origin:
          request.headers.get(
            "origin",
          ),

        host:
          request.headers.get(
            "host",
          ),

        forwardedHost:
          request.headers.get(
            "x-forwarded-host",
          ),
      },
    );

    return NextResponse.json(
      {
        error:
          "Origin tidak valid.",
      },
      {
        status:
          403,
      },
    );
  }

  let formData:
    FormData;

  try {
    formData =
      await request.formData();
  } catch {
    return NextResponse.json(
      {
        error:
          "Data upload tidak valid.",
      },
      {
        status:
          400,
      },
    );
  }

  const files =
    formData
      .getAll(
        "files",
      )
      .filter(
        (
          entry,
        ): entry is File =>
          entry instanceof
            File &&
          entry.size >
            0,
      );

  const labelValue =
    formData.get(
      "label",
    );

  const baseLabel =
    typeof labelValue ===
      "string"
      ? labelValue
          .trim()
          .slice(
            0,
            100,
          )
      : "";

  /**
   * Tidak ada file.
   */
  if (
    files.length ===
    0
  ) {
    return NextResponse.json(
      {
        error:
          "Pilih minimal satu gambar.",
      },
      {
        status:
          400,
      },
    );
  }

  /**
   * Batas jumlah bulk upload.
   */
  if (
    files.length >
    MAX_FILES
  ) {
    return NextResponse.json(
      {
        error:
          `Maksimal ${MAX_FILES} gambar sekali upload.`,
      },
      {
        status:
          400,
      },
    );
  }

  /**
   * Batas total ukuran request.
   */
  const totalSize =
    files.reduce(
      (
        total,
        file,
      ) =>
        total +
        file.size,
      0,
    );

  if (
    totalSize >
    MAX_TOTAL_SIZE
  ) {
    return NextResponse.json(
      {
        error:
          "Total ukuran upload maksimal 100 MB.",
      },
      {
        status:
          400,
      },
    );
  }

  const uploaded: {
    id: string;
    label: string;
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

  /**
   * Proses satu per satu.
   *
   * Sengaja tidak Promise.all besar
   * supaya penggunaan RAM tetap aman
   * ketika upload banyak screenshot.
   */
  for (
    const [
      index,
      file,
    ] of files.entries()
  ) {
    try {
      if (
        file.size >
        MAX_RAW_IMAGE_SIZE
      ) {
        throw new Error(
          "Ukuran maksimal per file 10 MB.",
        );
      }

      const optimized =
        await optimizeTestimonialImage(
          file,
        );

      const id =
        randomUUID();

      /**
       * Kalau admin memberi label:
       *
       * Customer Manajemen
       *
       * bulk 3 file menjadi:
       *
       * Customer Manajemen 1
       * Customer Manajemen 2
       * Customer Manajemen 3
       */
      const label =
        baseLabel
          ? files.length >
            1
            ? `${baseLabel} ${index + 1}`
            : baseLabel
          : files.length >
            1
            ? `Chat pelanggan ${index + 1}`
            : "Chat pelanggan";

      createChatTestimonial({
        id,

        label,

        mimeType:
          optimized.mimeType,

        width:
          optimized.width,

        height:
          optimized.height,

        sizeBytes:
          optimized.sizeBytes,

        image:
          optimized.buffer,
      });

      uploaded.push({
        id,

        label,

        image:
          `/api/testimonials/chat/${id}/image`,

        width:
          optimized.width,

        height:
          optimized.height,

        sizeBytes:
          optimized.sizeBytes,

        originalSizeBytes:
          file.size,
      });
    } catch (
      error
    ) {
      console.error(
        `[admin-testimonials] Gagal memproses ${file.name}:`,
        error,
      );

      failed.push({
        name:
          file.name,

        error:
          error instanceof
            Error
            ? error.message
            : "Gagal memproses gambar.",
      });
    }
  }

  /**
   * Semua file gagal.
   */
  if (
    uploaded.length ===
    0
  ) {
    return NextResponse.json(
      {
        ok:
          false,

        error:
          "Semua gambar gagal diupload.",

        failed,
      },
      {
        status:
          400,
      },
    );
  }

  /**
   * Sebagian / semua berhasil.
   */
  return NextResponse.json(
    {
      ok:
        true,

      message:
        failed.length >
        0
          ? `${uploaded.length} gambar berhasil diupload, ${failed.length} gambar gagal.`
          : `${uploaded.length} gambar berhasil diupload.`,

      uploaded,

      failed,
    },
    {
      status:
        201,

      headers: {
        "Cache-Control":
          "no-store",
      },
    },
  );
}

/**
 * =====================================
 * DELETE
 * =====================================
 *
 * Hapus satu atau banyak testimoni.
 *
 * Body:
 *
 * {
 *   "ids": ["uuid-1", "uuid-2"]
 * }
 */
export async function DELETE(
  request: Request,
) {
  const session =
    await getAdminSession();

  if (!session) {
    return NextResponse.json(
      {
        error:
          "Sesi admin tidak valid.",
      },
      {
        status:
          401,
      },
    );
  }

  if (
    !sameOrigin(
      request,
    )
  ) {
    return NextResponse.json(
      {
        error:
          "Origin tidak valid.",
      },
      {
        status:
          403,
      },
    );
  }

  let body: {
    ids?: unknown;
  };

  try {
    body =
      (await request.json()) as {
        ids?: unknown;
      };
  } catch {
    return NextResponse.json(
      {
        error:
          "Request tidak valid.",
      },
      {
        status:
          400,
      },
    );
  }

  const ids =
    Array.isArray(
      body.ids,
    )
      ? body.ids.filter(
          (
            id,
          ): id is string =>
            typeof id ===
              "string" &&
            id.trim()
              .length >
              0,
        )
      : [];

  if (
    ids.length ===
    0
  ) {
    return NextResponse.json(
      {
        error:
          "Tidak ada testimoni yang dipilih.",
      },
      {
        status:
          400,
      },
    );
  }

  try {
    /**
     * Batas 100 ID sekali request
     * supaya endpoint tidak disalahgunakan.
     */
    const deleted =
      deleteChatTestimonials(
        ids.slice(
          0,
          100,
        ),
      );

    return NextResponse.json(
      {
        ok:
          true,

        deleted,

        message:
          `${deleted} testimoni berhasil dihapus.`,
      },
      {
        headers: {
          "Cache-Control":
            "no-store",
        },
      },
    );
  } catch (
    error
  ) {
    console.error(
      "[admin-testimonials] Gagal menghapus testimoni:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "Gagal menghapus testimoni.",
      },
      {
        status:
          500,
      },
    );
  }
}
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

async function getAdminSession() {
  const cookieStore =
    await cookies();

  return verifyAdminSessionToken(
    cookieStore.get(
      ADMIN_SESSION_COOKIE,
    )?.value,
  );
}

function sameOrigin(
  request: Request,
) {
  const origin =
    request.headers.get(
      "origin",
    );

  if (!origin) {
    return true;
  }

  try {
    return (
      new URL(
        origin,
      ).host ===
      new URL(
        request.url,
      ).host
    );
  } catch {
    return false;
  }
}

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
      items,
    },
    {
      headers: {
        "Cache-Control":
          "no-store",
      },
    },
  );
}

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

  const formData =
    await request.formData();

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
  }[] = [];

  const failed: {
    name: string;
    error: string;
  }[] = [];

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
      });
    } catch (
      error
    ) {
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

  if (
    uploaded.length ===
    0
  ) {
    return NextResponse.json(
      {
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

  return NextResponse.json(
    {
      ok: true,

      message:
        `${uploaded.length} gambar berhasil diupload.`,

      uploaded,

      failed,
    },
    {
      status:
        201,
    },
  );
}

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

  const body =
    (await request.json()) as {
      ids?: unknown;
    };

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
            id.length >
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

  const deleted =
    deleteChatTestimonials(
      ids.slice(
        0,
        100,
      ),
    );

  return NextResponse.json({
    ok:
      true,

    deleted,
  });
}
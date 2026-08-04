import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedCategories = new Set([
  "tuton",
  "karil",
  "metopen",
]);

type RouteContext = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

function getPdfPath(
  category: string,
  slug: string,
): string | null {
  if (!allowedCategories.has(category)) {
    return null;
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
    return null;
  }

  const directory = path.resolve(
    process.cwd(),
    "storage",
    "contoh-hasil",
    category,
  );

  const filePath = path.resolve(
    directory,
    `${slug}.pdf`,
  );

  if (!filePath.startsWith(`${directory}${path.sep}`)) {
    return null;
  }

  return filePath;
}

function createHeaders(options?: {
  contentLength?: number;
  contentRange?: string;
}) {
  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition":
      'inline; filename="preview.pdf"',
    "Accept-Ranges": "bytes",
    "Cache-Control":
      "private, no-store, no-cache, must-revalidate, max-age=0",
    Pragma: "no-cache",
    Expires: "0",
    "X-Content-Type-Options": "nosniff",
  });

  if (typeof options?.contentLength === "number") {
    headers.set(
      "Content-Length",
      String(options.contentLength),
    );
  }

  if (options?.contentRange) {
    headers.set(
      "Content-Range",
      options.contentRange,
    );
  }

  return headers;
}

export async function HEAD(
  _request: Request,
  context: RouteContext,
) {
  const { category, slug } = await context.params;

  const filePath = getPdfPath(category, slug);

  if (!filePath) {
    return new Response(null, {
      status: 400,
    });
  }

  try {
    const stat = await fs.stat(filePath);

    if (!stat.isFile()) {
      return new Response(null, {
        status: 404,
      });
    }

    return new Response(null, {
      status: 200,
      headers: createHeaders({
        contentLength: stat.size,
      }),
    });
  } catch {
    return new Response(null, {
      status: 404,
    });
  }
}

export async function GET(
  request: Request,
  context: RouteContext,
) {
  const { category, slug } = await context.params;

  const filePath = getPdfPath(category, slug);

  if (!filePath) {
    return Response.json(
      {
        message: "Alamat dokumen tidak valid.",
      },
      {
        status: 400,
      },
    );
  }

  try {
    const stat = await fs.stat(filePath);

    if (!stat.isFile()) {
      return Response.json(
        {
          message: "Dokumen PDF tidak ditemukan.",
        },
        {
          status: 404,
        },
      );
    }

    const fileSize = stat.size;
    const rangeHeader = request.headers.get("range");

    /*
     * Browser PDF biasanya meminta sebagian file
     * menggunakan Range Request.
     */
    if (rangeHeader) {
      const match = rangeHeader.match(
        /bytes=(\d*)-(\d*)/,
      );

      if (!match) {
        return new Response(null, {
          status: 416,
          headers: {
            "Content-Range": `bytes */${fileSize}`,
          },
        });
      }

      const requestedStart = match[1]
        ? Number.parseInt(match[1], 10)
        : 0;

      const requestedEnd = match[2]
        ? Number.parseInt(match[2], 10)
        : fileSize - 1;

      const start = Math.max(
        0,
        requestedStart,
      );

      const end = Math.min(
        requestedEnd,
        fileSize - 1,
      );

      if (
        !Number.isFinite(start) ||
        !Number.isFinite(end) ||
        start > end ||
        start >= fileSize
      ) {
        return new Response(null, {
          status: 416,
          headers: {
            "Content-Range": `bytes */${fileSize}`,
          },
        });
      }

      const chunkLength = end - start + 1;
      const fileHandle = await fs.open(filePath, "r");

      try {
        const buffer = Buffer.alloc(chunkLength);

        await fileHandle.read(
          buffer,
          0,
          chunkLength,
          start,
        );

        return new Response(
          new Uint8Array(buffer),
          {
            status: 206,
            headers: createHeaders({
              contentLength: chunkLength,
              contentRange:
                `bytes ${start}-${end}/${fileSize}`,
            }),
          },
        );
      } finally {
        await fileHandle.close();
      }
    }

    const fileBuffer = await fs.readFile(filePath);

    return new Response(
      new Uint8Array(fileBuffer),
      {
        status: 200,
        headers: createHeaders({
          contentLength: fileBuffer.byteLength,
        }),
      },
    );
  } catch (error) {
    console.error(
      "Gagal membaca PDF:",
      filePath,
      error,
    );

    return Response.json(
      {
        message: "Dokumen PDF tidak ditemukan.",
      },
      {
        status: 404,
      },
    );
  }
}
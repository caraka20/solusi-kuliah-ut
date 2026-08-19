import {
  getChatTestimonialImage,
} from "@/lib/testimonial-db";

export const runtime =
  "nodejs";

export const dynamic =
  "force-dynamic";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: Request,
  context: RouteContext,
) {
  const {
    id,
  } =
    await context.params;

  const image =
    getChatTestimonialImage(
      id,
    );

  if (!image) {
    return new Response(
      "Not Found",
      {
        status:
          404,
      },
    );
  }

  const etag =
    `"${image.id}-${image.sizeBytes}-${image.updatedAt}"`;

  if (
    request.headers.get(
      "if-none-match",
    ) === etag
  ) {
    return new Response(
      null,
      {
        status:
          304,

        headers: {
          ETag:
            etag,
        },
      },
    );
  }

  return new Response(
    new Uint8Array(
      image.image,
    ),
    {
      status:
        200,

      headers: {
        "Content-Type":
          image.mimeType,

        "Content-Length":
          String(
            image.sizeBytes,
          ),

        "Cache-Control":
          "public, max-age=31536000, immutable",

        ETag:
          etag,
      },
    },
  );
}
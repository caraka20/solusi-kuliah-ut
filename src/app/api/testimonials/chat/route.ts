import {
  NextResponse,
} from "next/server";

import {
  listPublishedChatTestimonials,
} from "@/lib/testimonial-db";

export const runtime =
  "nodejs";

export const dynamic =
  "force-dynamic";

export async function GET() {
  const items =
    listPublishedChatTestimonials().map(
      (
        item,
      ) => ({
        id:
          item.id,

        label:
          item.label,

        image:
          `/api/testimonials/chat/${item.id}/image`,

        width:
          item.width,

        height:
          item.height,

        sizeBytes:
          item.sizeBytes,

        createdAt:
          item.createdAt,
      }),
    );

  return NextResponse.json(
    {
      items,
      total:
        items.length,
    },
    {
      headers: {
        "Cache-Control":
          "no-store",
      },
    },
  );
}
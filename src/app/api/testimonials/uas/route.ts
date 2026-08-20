import {
  NextResponse,
} from "next/server";

import {
  listPublishedUasResults,
} from "@/lib/uas-result-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = listPublishedUasResults().map(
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
      "[uas-results] Gagal mengambil hasil UAS:",
      error,
    );

    return NextResponse.json(
      {
        error: "Gagal mengambil hasil nilai UAS.",
      },
      { status: 500 },
    );
  }
}

"use client";

import { useEffect, useState } from "react";

import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import type { UasResult } from "@/types/uas-result";

export function UasResultGallery() {
  const [items, setItems] = useState<UasResult[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      try {
        const response = await fetch("/api/testimonials/uas", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = (await response.json()) as {
          items?: UasResult[];
          error?: string;
        };
        if (!response.ok) {
          throw new Error(data.error || "Gagal mengambil hasil UAS.");
        }
        setItems(data.items ?? []);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("[uas-gallery]", error);
        setItems([]);
      }
    }

    void loadItems();
    return () => controller.abort();
  }, []);

  if (items === null) {
    return (
      <div
        role="status"
        aria-label="Memuat hasil UAS"
        className="grid h-[680px] place-items-center"
      >
        <span className="h-[555px] w-[256px] animate-pulse rounded-[2rem] bg-white/60" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="px-6 py-28 text-center text-slate-600">
        Hasil nilai UAS belum tersedia.
      </p>
    );
  }

  return (
    <ScreenshotCarousel
      label="Hasil nilai UAS"
      items={items.map((item) => ({
        ...item,
        caption: [item.program, item.period].filter(Boolean).join(", "),
      }))}
    />
  );
}

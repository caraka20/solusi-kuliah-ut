import "server-only";

import {
  listPublishedChatTestimonials,
} from "@/lib/testimonial-db";

import type {
  ChatTestimonial,
} from "@/types/chat-testimonial";

export async function getChatTestimonials(): Promise<
  ChatTestimonial[]
> {
  const rows =
    listPublishedChatTestimonials();

  return rows.map(
    (
      row,
      index,
    ) => ({
      id:
        row.id,

      image:
        `/api/testimonials/chat/${row.id}/image`,

      label:
        row.label ||
        `Chat pelanggan ${index + 1}`,

      width:
        row.width,

      height:
        row.height,
    }),
  );
}
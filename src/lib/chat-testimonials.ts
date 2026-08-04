import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

import type { ChatTestimonial } from "@/types/chat-testimonial";

const CHAT_DIRECTORY = path.join(
  process.cwd(),
  "public",
  "testimonials",
  "chat",
);

const allowedExtensions = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
]);

export async function getChatTestimonials(): Promise<
  ChatTestimonial[]
> {
  try {
    const entries = await fs.readdir(CHAT_DIRECTORY, {
      withFileTypes: true,
    });

    const files = entries
      .filter((entry) => {
        if (!entry.isFile()) {
          return false;
        }

        const extension = path
          .extname(entry.name)
          .toLowerCase();

        return allowedExtensions.has(extension);
      })
      .map((entry) => entry.name)
      .sort((first, second) =>
        first.localeCompare(second, "id-ID", {
          numeric: true,
          sensitivity: "base",
        }),
      );

    return files.map((fileName, index) => ({
      id: `chat-pelanggan-${index + 1}`,
      image: `/testimonials/chat/${fileName}`,
      label: `Chat pelanggan ${index + 1}`,
    }));
  } catch (error) {
    console.error(
      "Folder screenshot chat pelanggan tidak dapat dibaca:",
      CHAT_DIRECTORY,
      error,
    );

    return [];
  }
}
import "server-only";

import sharp from "sharp";

const ALLOWED_TYPES =
  new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
  ]);

export const MAX_RAW_IMAGE_SIZE =
  10 * 1024 * 1024;

const TARGET_IMAGE_SIZE =
  1_500_000;

export type OptimizedTestimonialImage = {
  buffer: Buffer;
  mimeType: "image/webp";
  width: number;
  height: number;
  sizeBytes: number;
};

export async function optimizeTestimonialImage(
  file: File,
): Promise<OptimizedTestimonialImage> {
  if (
    !ALLOWED_TYPES.has(
      file.type,
    )
  ) {
    throw new Error(
      "Format harus PNG, JPG, JPEG, atau WEBP.",
    );
  }

  if (
    file.size >
    MAX_RAW_IMAGE_SIZE
  ) {
    throw new Error(
      "Ukuran file maksimal 10 MB.",
    );
  }

  if (
    file.size <= 0
  ) {
    throw new Error(
      "File gambar kosong.",
    );
  }

  const source =
    Buffer.from(
      await file.arrayBuffer(),
    );

  const qualities = [
    88,
    84,
    80,
    76,
  ];

  let finalBuffer:
    Buffer | null =
    null;

  let finalWidth =
    0;

  let finalHeight =
    0;

  for (
    const quality
    of qualities
  ) {
    const {
      data,
      info,
    } =
      await sharp(
        source,
        {
          failOn:
            "warning",
        },
      )
        .rotate()
        .resize({
          width:
            1080,

          height:
            4000,

          fit:
            "inside",

          withoutEnlargement:
            true,
        })
        .webp({
          quality,

          effort:
            4,

          smartSubsample:
            true,
        })
        .toBuffer({
          resolveWithObject:
            true,
        });

    finalBuffer =
      data;

    finalWidth =
      info.width;

    finalHeight =
      info.height;

    if (
      data.length <=
      TARGET_IMAGE_SIZE
    ) {
      break;
    }
  }

  if (
    !finalBuffer
  ) {
    throw new Error(
      "Gambar gagal dioptimalkan.",
    );
  }

  return {
    buffer:
      finalBuffer,

    mimeType:
      "image/webp",

    width:
      finalWidth,

    height:
      finalHeight,

    sizeBytes:
      finalBuffer.length,
  };
}
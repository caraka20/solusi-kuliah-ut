import { siteConfig } from "@/data/site";

export type WhatsAppPayload = {
  service?: string;
  program?: string;
  semester?: string;
  deadline?: string;
  note?: string;
  source?: string;

  intro?: string;
  omitEmptyFields?: boolean;
};

function createMessageLine(
  label: string,
  value: string | undefined,
  fallback: string,
  omitEmptyFields: boolean,
): string | null {
  if (omitEmptyFields && !value?.trim()) {
    return null;
  }

  return `${label}: ${value?.trim() || fallback}`;
}

export function buildWhatsAppMessage(
  payload: WhatsAppPayload = {},
) {
  const omitEmptyFields =
    payload.omitEmptyFields ?? false;

  const lines: Array<string | null> = [
    payload.intro ||
      "Halo Admin Solusi Kuliah UT, saya ingin konsultasi.",

    "",

    createMessageLine(
      "Layanan",
      payload.service,
      "Belum dipilih",
      omitEmptyFields,
    ),

    createMessageLine(
      "Program Studi",
      payload.program,
      "Belum diisi",
      omitEmptyFields,
    ),

    createMessageLine(
      "Semester",
      payload.semester,
      "Belum diisi",
      omitEmptyFields,
    ),

    createMessageLine(
      "Deadline",
      payload.deadline,
      "Belum diisi",
      omitEmptyFields,
    ),

    createMessageLine(
      "Catatan",
      payload.note,
      "-",
      omitEmptyFields,
    ),

    createMessageLine(
      "Sumber",
      payload.source,
      "WEBSITE",
      omitEmptyFields,
    ),
  ];

  return lines
    .filter(
      (line): line is string =>
        line !== null,
    )
    .join("\n");
}

export function createWhatsAppUrl(
  payload: WhatsAppPayload = {},
) {
  const message =
    buildWhatsAppMessage(payload);

  return `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(message)}`;
}
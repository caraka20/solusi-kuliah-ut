import {
  siteConfig,
} from "@/data/site";

export type WhatsAppPayload = {
  service?:
    string;

  program?:
    string;

  semester?:
    string;

  deadline?:
    string;

  note?:
    string;

  /**
   * Tetap boleh dipakai oleh
   * komponen sebagai identitas
   * tracking internal.
   *
   * Tetapi TIDAK dimasukkan
   * ke pesan yang dilihat customer.
   */
  source?:
    string;

  intro?:
    string;

  omitEmptyFields?:
    boolean;
};

function createMessageLine(
  label:
    string,

  value:
    string | undefined,

  fallback:
    string,

  omitEmptyFields:
    boolean,
): string | null {
  if (
    omitEmptyFields &&
    !value?.trim()
  ) {
    return null;
  }

  return `${label}: ${
    value?.trim() ||
    fallback
  }`;
}

export function buildWhatsAppMessage(
  payload:
    WhatsAppPayload = {},
) {
  const omitEmptyFields =
    payload.omitEmptyFields ??
    false;

  const lines:
    Array<string | null> = [
    payload.intro ||
      "Halo Admin Solusi Kuliah UT. Saya ingin berkonsultasi mengenai layanan untuk kebutuhan kuliah di Universitas Terbuka. Mohon informasi paket yang paling sesuai dengan kebutuhan saya.",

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

    /**
     * SOURCE sengaja tidak ditambahkan.
     *
     * Sebelumnya:
     *
     * Sumber: LANDING-STICKY-MOBILE
     *
     * Itu informasi internal dan
     * tidak perlu dilihat customer.
     */
  ];

  return lines
    .filter(
      (
        line,
      ): line is string =>
        line !==
        null,
    )
    .join(
      "\n",
    );
}

export function createWhatsAppUrl(
  payload:
    WhatsAppPayload = {},
) {
  const message =
    buildWhatsAppMessage(
      payload,
    );

  return `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(
    message,
  )}`;
}
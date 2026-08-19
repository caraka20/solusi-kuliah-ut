import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

/**
 * =====================================
 * SERVICE
 * =====================================
 *
 * Tuton:
 * paket lengkap satu semester.
 *
 * Diskusi:
 * Sesi 1, 2, 4, 6, 8.
 *
 * Tugas:
 * Sesi 3, 5, 7.
 */

export type GradeService =
  | "Tuton"
  | "Diskusi"
  | "Tugas";

const DISKUSI_SESSIONS =
  new Set([
    1,
    2,
    4,
    6,
    8,
  ]);

const TUGAS_SESSIONS =
  new Set([
    3,
    5,
    7,
  ]);

const serviceOrder:
  Record<
    GradeService,
    number
  > = {
  Tuton:
    0,

  Diskusi:
    1,

  Tugas:
    2,
};

/**
 * =====================================
 * SUBJECT
 * =====================================
 */

export type GradeSubject = {
  name: string;

  code?:
    string;

  grade:
    number;
};

type DraftGradeSubject = {
  name:
    string;

  code?:
    string;

  grade:
    | number
    | null;
};

/**
 * =====================================
 * PUBLIC TESTIMONIAL
 * =====================================
 */

export type GradeTestimonial = {
  id:
    string;

  title:
    string;

  program:
    string;

  semester:
    number;

  /**
   * Paket layanan.
   */
  service:
    GradeService;

  /**
   * Ada untuk layanan
   * Diskusi / Tugas.
   *
   * Tidak digunakan
   * untuk Tuton lengkap.
   */
  session?:
    number;

  subjects:
    GradeSubject[];
};

/**
 * =====================================
 * INTERNAL ENTRY
 * =====================================
 */

type GradeTestimonialEntry = {
  id?:
    string;

  title?:
    string;

  semester:
    number;

  /**
   * LEGACY.
   *
   * File baru tidak perlu
   * menggunakan period.
   */
  period?:
    string;

  /**
   * Jika tidak ditulis,
   * otomatis Tuton.
   */
  service:
    GradeService;

  /**
   * Wajib untuk:
   *
   * Diskusi
   * Tugas
   */
  session?:
    number;

  published?:
    boolean;

  subjects:
    DraftGradeSubject[];
};

type GradeProgramFile = {
  id:
    string;

  program:
    string;

  /**
   * demo: true
   *
   * Tidak ditampilkan
   * sebagai bukti nyata
   * pada production.
   */
  demo?:
    boolean;

  published?:
    boolean;

  entries:
    GradeTestimonialEntry[];
};

/**
 * =====================================
 * DIRECTORY
 * =====================================
 */

const contentDirectory =
  path.join(
    process.cwd(),
    "content",
    "testimoni-nilai",
  );

/**
 * =====================================
 * HELPERS
 * =====================================
 */

function normalizeString(
  value:
    unknown,
) {
  return typeof value ===
    "string"
    ? value.trim()
    : "";
}

/**
 * Membuat bentuk teks
 * untuk proses dedupe.
 */
function normalizeKeyText(
  value:
    string,
) {
  return value
    .trim()
    .toLocaleLowerCase(
      "id-ID",
    )
    .replace(
      /\s+/g,
      " ",
    );
}

/**
 * =====================================
 * SERVICE NORMALIZER
 * =====================================
 *
 * Dibuat agak toleran supaya:
 *
 * Tuton
 * tuton
 *
 * Diskusi
 * diskusi
 *
 * Tugas
 * tugas
 *
 * tetap diterima.
 */

function normalizeService(
  value:
    unknown,
):
  | GradeService
  | null {
  /**
   * Data lama yang
   * tidak punya service
   * otomatis Tuton.
   */
  if (
    typeof value ===
      "undefined" ||
    value ===
      null ||
    value ===
      ""
  ) {
    return "Tuton";
  }

  if (
    typeof value !==
      "string"
  ) {
    return null;
  }

  const normalized =
    value
      .trim()
      .toLocaleLowerCase(
        "id-ID",
      );

  if (
    normalized ===
    "tuton"
  ) {
    return "Tuton";
  }

  if (
    normalized ===
    "diskusi"
  ) {
    return "Diskusi";
  }

  if (
    normalized ===
    "tugas"
  ) {
    return "Tugas";
  }

  return null;
}

/**
 * =====================================
 * SESSION NORMALIZER
 * =====================================
 */

function normalizeSession(
  value:
    unknown,
):
  | number
  | undefined {
  if (
    typeof value ===
      "undefined" ||
    value ===
      null ||
    value ===
      ""
  ) {
    return undefined;
  }

  const converted =
    typeof value ===
      "number"
      ? value
      : Number(
          value,
        );

  if (
    !Number.isInteger(
      converted,
    ) ||
    converted <
      1 ||
    converted >
      8
  ) {
    return undefined;
  }

  return converted;
}

/**
 * =====================================
 * VALIDASI SESSION BERDASARKAN SERVICE
 * =====================================
 */

function isValidServiceSession(
  service:
    GradeService,

  session:
    | number
    | undefined,
) {
  /**
   * Tuton lengkap tidak
   * membutuhkan session.
   */
  if (
    service ===
    "Tuton"
  ) {
    return (
      typeof session ===
      "undefined"
    );
  }

  /**
   * Diskusi:
   *
   * 1, 2, 4, 6, 8
   */
  if (
    service ===
    "Diskusi"
  ) {
    return (
      typeof session ===
        "number" &&
      DISKUSI_SESSIONS.has(
        session,
      )
    );
  }

  /**
   * Tugas:
   *
   * 3, 5, 7
   */
  return (
    typeof session ===
      "number" &&
    TUGAS_SESSIONS.has(
      session,
    )
  );
}

/**
 * =====================================
 * SUBJECT VALIDATION
 * =====================================
 */

function isValidDraftSubject(
  value:
    unknown,
): value is DraftGradeSubject {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return false;
  }

  const subject =
    value as Record<
      string,
      unknown
    >;

  const gradeIsValid =
    subject.grade ===
      null ||
    (
      typeof subject.grade ===
        "number" &&
      Number.isFinite(
        subject.grade,
      ) &&
      subject.grade >=
        0 &&
      subject.grade <=
        100
    );

  return (
    typeof subject.name ===
      "string" &&
    subject.name
      .trim()
      .length >
      0 &&
    (
      typeof subject.code ===
        "undefined" ||
      typeof subject.code ===
        "string"
    ) &&
    gradeIsValid
  );
}

function isPublishedSubject(
  subject:
    DraftGradeSubject,
): subject is GradeSubject {
  return (
    typeof subject.grade ===
      "number" &&
    Number.isFinite(
      subject.grade,
    )
  );
}

/**
 * =====================================
 * NORMALIZE ENTRY
 * =====================================
 */

function normalizeEntry(
  value:
    unknown,
):
  | GradeTestimonialEntry
  | null {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return null;
  }

  const entry =
    value as Record<
      string,
      unknown
    >;

  /**
   * Semester
   */
  if (
    typeof entry.semester !==
      "number" ||
    !Number.isInteger(
      entry.semester,
    ) ||
    entry.semester <
      1 ||
    entry.semester >
      8
  ) {
    return null;
  }

  /**
   * Service
   */
  const service =
    normalizeService(
      entry.service,
    );

  if (!service) {
    return null;
  }

  /**
   * Session
   */
  const session =
    normalizeSession(
      entry.session,
    );

  if (
    !isValidServiceSession(
      service,
      session,
    )
  ) {
    console.warn(
      `[testimoni-nilai] Kombinasi service/session tidak valid: ${service}, session ${String(
        entry.session ??
          "-",
      )}`,
    );

    return null;
  }

  /**
   * Subjects
   */
  const subjects =
    Array.isArray(
      entry.subjects,
    )
      ? entry.subjects.filter(
          isValidDraftSubject,
        )
      : [];

  if (
    subjects.length ===
    0
  ) {
    return null;
  }

  /**
   * Legacy period
   */
  let period:
    | string
    | undefined;

  if (
    typeof entry.period ===
      "undefined"
  ) {
    period =
      undefined;
  } else if (
    typeof entry.period ===
      "string" &&
    entry.period
      .trim()
      .length >
      0
  ) {
    period =
      entry.period.trim();
  } else {
    return null;
  }

  /**
   * Published
   */
  if (
    typeof entry.published !==
      "undefined" &&
    typeof entry.published !==
      "boolean"
  ) {
    return null;
  }

  const id =
    normalizeString(
      entry.id,
    );

  const title =
    normalizeString(
      entry.title,
    );

  return {
    id:
      id ||
      undefined,

    title:
      title ||
      undefined,

    semester:
      entry.semester,

    period,

    service,

    session,

    published:
      typeof entry.published ===
        "boolean"
        ? entry.published
        : true,

    subjects,
  };
}

/**
 * =====================================
 * LEGACY PERIOD
 * =====================================
 */

function normalizeLegacyPeriod(
  period:
    | string
    | undefined,
): number {
  if (!period) {
    return -1;
  }

  const [
    year = "0",
    term = "0",
  ] =
    period.split(
      ".",
    );

  const yearValue =
    Number(
      year,
    );

  const termValue =
    Number(
      term,
    );

  if (
    !Number.isFinite(
      yearValue,
    ) ||
    !Number.isFinite(
      termValue,
    )
  ) {
    return -1;
  }

  return (
    yearValue *
      10 +
    termValue
  );
}

/**
 * =====================================
 * ENTRY SLOT KEY
 * =====================================
 *
 * Sebelumnya hanya semester.
 *
 * Sekarang harus membedakan:
 *
 * Semester 1 + Tuton
 * Semester 1 + Diskusi Sesi 1
 * Semester 1 + Diskusi Sesi 2
 * Semester 1 + Tugas Sesi 3
 *
 * dst.
 */

function getEntrySlotKey(
  entry:
    GradeTestimonialEntry,
) {
  return [
    entry.semester,
    entry.service,
    entry.session ??
      "semester",
  ].join(
    "|",
  );
}

/**
 * =====================================
 * DEFAULT ID
 * =====================================
 */

function createGeneratedId(
  programId:
    string,

  entry:
    GradeTestimonialEntry,
) {
  const service =
    entry.service
      .toLocaleLowerCase(
        "id-ID",
      );

  const sessionPart =
    typeof entry.session ===
      "number"
      ? `-sesi-${entry.session}`
      : "";

  return `${programId}-${service}-semester-${entry.semester}${sessionPart}`;
}

/**
 * =====================================
 * DEFAULT TITLE
 * =====================================
 */

function createGeneratedTitle(
  program:
    string,

  entry:
    GradeTestimonialEntry,
) {
  if (
    entry.service ===
    "Tuton"
  ) {
    return `Nilai Tuton ${program} Semester ${entry.semester}`;
  }

  return `Nilai ${entry.service} ${program} Semester ${entry.semester} Sesi ${entry.session}`;
}

/**
 * =====================================
 * PARSE PROGRAM FILE
 * =====================================
 */

function parseProgramFile(
  filePath:
    string,
): GradeTestimonial[] {
  let source:
    string;

  try {
    source =
      fs.readFileSync(
        filePath,
        "utf8",
      );
  } catch (
    error
  ) {
    console.error(
      `[testimoni-nilai] Tidak dapat membaca ${filePath}:`,
      error,
    );

    return [];
  }

  let data:
    Record<
      string,
      unknown
    >;

  try {
    const parsed =
      matter(
        source,
      );

    data =
      parsed.data as Record<
        string,
        unknown
      >;
  } catch (
    error
  ) {
    console.error(
      `[testimoni-nilai] Frontmatter tidak valid ${filePath}:`,
      error,
    );

    return [];
  }

  const rawEntries:
    unknown[] =
    Array.isArray(
      data.entries,
    )
      ? data.entries
      : [];

  const entries =
    rawEntries
      .map(
        normalizeEntry,
      )
      .filter(
        (
          entry,
        ): entry is GradeTestimonialEntry =>
          entry !==
          null,
      );

  const programFile:
    GradeProgramFile = {
    id:
      normalizeString(
        data.id,
      ),

    program:
      normalizeString(
        data.program,
      ),

    demo:
      typeof data.demo ===
      "boolean"
        ? data.demo
        : false,

    published:
      typeof data.published ===
      "boolean"
        ? data.published
        : true,

    entries,
  };

  /**
   * File tidak lengkap.
   */
  if (
    !programFile.id ||
    !programFile.program ||
    programFile.published ===
      false ||
    programFile.entries
      .length ===
      0
  ) {
    return [];
  }

  /**
   * =====================================
   * PROTEKSI DATA DEMO
   * =====================================
   *
   * Nilai simulasi tidak
   * menjadi bukti pelanggan
   * pada production.
   */
  if (
    process.env
      .NODE_ENV ===
      "production" &&
    programFile.demo ===
      true
  ) {
    return [];
  }

  /**
   * =====================================
   * SORT DATA
   * =====================================
   *
   * Format baru tanpa period
   * diprioritaskan.
   *
   * Kalau sama-sama legacy,
   * period terbaru digunakan.
   */

  const sortedEntries =
    programFile.entries
      .map(
        (
          entry,
          index,
        ) => ({
          entry,
          index,
        }),
      )
      .sort(
        (
          first,
          second,
        ) => {
          const firstHasNoPeriod =
            !first.entry
              .period;

          const secondHasNoPeriod =
            !second.entry
              .period;

          if (
            firstHasNoPeriod !==
            secondHasNoPeriod
          ) {
            return firstHasNoPeriod
              ? -1
              : 1;
          }

          const periodCompare =
            normalizeLegacyPeriod(
              second.entry
                .period,
            ) -
            normalizeLegacyPeriod(
              first.entry
                .period,
            );

          if (
            periodCompare !==
            0
          ) {
            return periodCompare;
          }

          return (
            first.index -
            second.index
          );
        },
      );

  /**
   * =====================================
   * UNIQUE SLOT
   * =====================================
   */

  const seenSlots =
    new Set<string>();

  const results:
    GradeTestimonial[] =
    [];

  for (
    const {
      entry,
    } of sortedEntries
  ) {
    if (
      entry.published ===
      false
    ) {
      continue;
    }

    const slotKey =
      getEntrySlotKey(
        entry,
      );

    /**
     * Contoh:
     *
     * Tuton Semester 1
     * hanya satu.
     *
     * Tapi:
     *
     * Diskusi Semester 1 Sesi 1
     * Diskusi Semester 1 Sesi 2
     *
     * boleh sama-sama ada.
     */
    if (
      seenSlots.has(
        slotKey,
      )
    ) {
      continue;
    }

    const publishedSubjects =
      entry.subjects.filter(
        isPublishedSubject,
      );

    /**
     * Kalau ada nilai null,
     * jangan tampilkan sebagai
     * bukti lengkap.
     */
    if (
      publishedSubjects
        .length !==
      entry.subjects.length
    ) {
      console.warn(
        `[testimoni-nilai] Entri belum lengkap dan tidak ditampilkan: ${programFile.program}, semester ${entry.semester}, ${entry.service}${
          entry.session
            ? ` sesi ${entry.session}`
            : ""
        }`,
      );

      continue;
    }

    seenSlots.add(
      slotKey,
    );

    results.push({
      id:
        entry.id ||
        createGeneratedId(
          programFile.id,
          entry,
        ),

      title:
        entry.title ||
        createGeneratedTitle(
          programFile.program,
          entry,
        ),

      program:
        programFile.program,

      semester:
        entry.semester,

      service:
        entry.service,

      session:
        entry.session,

      subjects:
        publishedSubjects,
    });
  }

  /**
   * =====================================
   * SORT RESULT
   * =====================================
   *
   * Semester dulu.
   *
   * Dalam semester:
   *
   * Tuton
   * kemudian session
   * secara berurutan.
   */

  return results.sort(
    (
      first,
      second,
    ) => {
      const semesterCompare =
        first.semester -
        second.semester;

      if (
        semesterCompare !==
        0
      ) {
        return semesterCompare;
      }

      const firstSession =
        first.session ??
        0;

      const secondSession =
        second.session ??
        0;

      const sessionCompare =
        firstSession -
        secondSession;

      if (
        sessionCompare !==
        0
      ) {
        return sessionCompare;
      }

      return (
        serviceOrder[
          first.service
        ] -
        serviceOrder[
          second.service
        ]
      );
    },
  );
}

/**
 * =====================================
 * GET TESTIMONIALS
 * =====================================
 */

export function getGradeTestimonials():
  GradeTestimonial[] {
  if (
    !fs.existsSync(
      contentDirectory,
    )
  ) {
    return [];
  }

  let fileNames:
    string[];

  try {
    fileNames =
      fs.readdirSync(
        contentDirectory,
      );
  } catch (
    error
  ) {
    console.error(
      "[testimoni-nilai] Folder tidak dapat dibaca:",
      error,
    );

    return [];
  }

  const parsed =
    fileNames
      .filter(
        (
          fileName,
        ) =>
          fileName
            .toLocaleLowerCase(
              "id-ID",
            )
            .endsWith(
              ".mdx",
            ) &&
          !fileName.startsWith(
            "_",
          ),
      )
      .flatMap(
        (
          fileName,
        ) =>
          parseProgramFile(
            path.join(
              contentDirectory,
              fileName,
            ),
          ),
      );

  /**
   * =====================================
   * GLOBAL DEDUPE
   * =====================================
   *
   * Melindungi dari kasus:
   *
   * ilmu hukum.mdx
   * ilmu-hukum.mdx
   *
   * serta duplikasi file lain.
   */

  const seenIds =
    new Set<string>();

  const seenSemanticKeys =
    new Set<string>();

  const unique:
    GradeTestimonial[] =
    [];

  for (
    const item
    of parsed
  ) {
    const semanticKey =
      [
        normalizeKeyText(
          item.program,
        ),

        item.semester,

        item.service,

        item.session ??
          "semester",
      ].join(
        "|",
      );

    if (
      seenIds.has(
        item.id,
      )
    ) {
      console.warn(
        `[testimoni-nilai] ID duplikat diabaikan: ${item.id}`,
      );

      continue;
    }

    if (
      seenSemanticKeys.has(
        semanticKey,
      )
    ) {
      console.warn(
        `[testimoni-nilai] Data duplikat diabaikan: ${item.program}, semester ${item.semester}, ${item.service}${
          item.session
            ? ` sesi ${item.session}`
            : ""
        }`,
      );

      continue;
    }

    seenIds.add(
      item.id,
    );

    seenSemanticKeys.add(
      semanticKey,
    );

    unique.push(
      item,
    );
  }

  return unique.sort(
    (
      first,
      second,
    ) => {
      const programCompare =
        first.program.localeCompare(
          second.program,
          "id-ID",
        );

      if (
        programCompare !==
        0
      ) {
        return programCompare;
      }

      const semesterCompare =
        first.semester -
        second.semester;

      if (
        semesterCompare !==
        0
      ) {
        return semesterCompare;
      }

      const firstSession =
        first.session ??
        0;

      const secondSession =
        second.session ??
        0;

      const sessionCompare =
        firstSession -
        secondSession;

      if (
        sessionCompare !==
        0
      ) {
        return sessionCompare;
      }

      return (
        serviceOrder[
          first.service
        ] -
        serviceOrder[
          second.service
        ]
      );
    },
  );
}

/**
 * =====================================
 * GET PROGRAM STUDI
 * =====================================
 *
 * Semua program yang published
 * tetap masuk dropdown,
 * termasuk file demo.
 *
 * Yang tidak dilakukan:
 * menampilkan nilai demo sebagai
 * bukti pelanggan production.
 */

export function getGradePrograms():
  string[] {
  if (
    !fs.existsSync(
      contentDirectory,
    )
  ) {
    return [];
  }

  let fileNames:
    string[];

  try {
    fileNames =
      fs.readdirSync(
        contentDirectory,
      );
  } catch (
    error
  ) {
    console.error(
      "[testimoni-nilai] Tidak dapat membaca daftar program:",
      error,
    );

    return [];
  }

  const uniquePrograms =
    new Map<
      string,
      string
    >();

  for (
    const fileName
    of fileNames
  ) {
    if (
      !fileName
        .toLocaleLowerCase(
          "id-ID",
        )
        .endsWith(
          ".mdx",
        ) ||
      fileName.startsWith(
        "_",
      )
    ) {
      continue;
    }

    const filePath =
      path.join(
        contentDirectory,
        fileName,
      );

    try {
      const source =
        fs.readFileSync(
          filePath,
          "utf8",
        );

      const {
        data,
      } =
        matter(
          source,
        );

      if (
        data.published ===
        false
      ) {
        continue;
      }

      if (
        typeof data.program !==
        "string"
      ) {
        continue;
      }

      const program =
        data.program.trim();

      if (!program) {
        continue;
      }

      const key =
        normalizeKeyText(
          program,
        );

      if (
        !uniquePrograms.has(
          key,
        )
      ) {
        uniquePrograms.set(
          key,
          program,
        );
      }
    } catch (
      error
    ) {
      console.warn(
        `[testimoni-nilai] Gagal membaca program dari ${fileName}:`,
        error,
      );
    }
  }

  return Array.from(
    uniquePrograms.values(),
  ).sort(
    (
      first,
      second,
    ) =>
      first.localeCompare(
        second,
        "id-ID",
      ),
  );
}

/**
 * =====================================
 * GET SERVICES
 * =====================================
 *
 * Bisa dipakai kalau nanti
 * ingin membuat filter layanan
 * pada UI.
 */

export function getGradeServices():
  GradeService[] {
  return [
    "Tuton",
    "Diskusi",
    "Tugas",
  ];
}
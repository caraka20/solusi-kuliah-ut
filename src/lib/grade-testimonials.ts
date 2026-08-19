import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

export type GradeSubject = {
  name: string;
  code?: string;
  grade: number;
};

type DraftGradeSubject = {
  name: string;
  code?: string;
  grade:
    | number
    | null;
};

export type GradeTestimonial = {
  id: string;

  title: string;

  program: string;

  semester: number;

  service:
    "Tuton";

  subjects:
    GradeSubject[];
};

type GradeTestimonialEntry = {
  id?:
    string;

  title?:
    string;

  semester:
    number;

  /**
   * LEGACY SAJA.
   *
   * File baru tidak membutuhkan
   * field period.
   *
   * Field ini dipertahankan agar
   * data lama masih bisa dibaca.
   */
  period?:
    string;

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
   * Tidak akan menjadi bukti
   * nilai production.
   */
  demo?:
    boolean;

  published?:
    boolean;

  entries:
    GradeTestimonialEntry[];
};

const contentDirectory =
  path.join(
    process.cwd(),
    "content",
    "testimoni-nilai",
  );

/**
 * =====================================
 * SUBJECT VALIDATION
 * =====================================
 */

function isValidDraftSubject(
  value: unknown,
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
 * ENTRY VALIDATION
 * =====================================
 */

function isValidEntry(
  value: unknown,
): value is GradeTestimonialEntry {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return false;
  }

  const entry =
    value as Record<
      string,
      unknown
    >;

  const subjects =
    Array.isArray(
      entry.subjects,
    )
      ? entry.subjects.filter(
          isValidDraftSubject,
        )
      : [];

  const periodIsValid =
    typeof entry.period ===
      "undefined" ||
    (
      typeof entry.period ===
        "string" &&
      entry.period
        .trim()
        .length >
        0
    );

  return (
    typeof entry.semester ===
      "number" &&
    Number.isInteger(
      entry.semester,
    ) &&
    entry.semester >=
      1 &&
    entry.semester <=
      8 &&
    periodIsValid &&
    (
      typeof entry.published ===
        "undefined" ||
      typeof entry.published ===
        "boolean"
    ) &&
    subjects.length >
      0
  );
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
 * PARSE PROGRAM FILE
 * =====================================
 *
 * Digunakan untuk menghasilkan
 * testimoni nilai yang benar-benar
 * boleh tampil di website.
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

  const programFile:
    GradeProgramFile = {
    id:
      typeof data.id ===
      "string"
        ? data.id.trim()
        : "",

    program:
      typeof data.program ===
      "string"
        ? data.program.trim()
        : "",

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

    entries:
      rawEntries
        .filter(
          isValidEntry,
        )
        .map(
          (
            entry,
          ) => ({
            ...entry,

            subjects:
              entry.subjects.filter(
                isValidDraftSubject,
              ),
          }),
        ),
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
   * DEMO PROTECTION
   * =====================================
   *
   * Nilai simulasi tidak menjadi
   * testimoni production.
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
   * PRIORITAS SEMESTER
   * =====================================
   *
   * 1. Entri baru tanpa period
   * 2. Kalau legacy, period terbaru
   *
   * Hasil akhir maksimal:
   *
   * Semester 1
   * Semester 2
   * ...
   * Semester 8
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

          /**
           * Format baru tanpa period
           * selalu diprioritaskan.
           */
          if (
            firstHasNoPeriod !==
            secondHasNoPeriod
          ) {
            return firstHasNoPeriod
              ? -1
              : 1;
          }

          /**
           * Kalau dua-duanya legacy,
           * period paling baru dulu.
           */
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

          /**
           * Kalau sama,
           * pertahankan urutan file.
           */
          return (
            first.index -
            second.index
          );
        },
      );

  const seenSemesters =
    new Set<number>();

  const results:
    GradeTestimonial[] =
    [];

  for (
    const {
      entry,
    } of sortedEntries
  ) {
    /**
     * Entry dimatikan manual.
     */
    if (
      entry.published ===
      false
    ) {
      continue;
    }

    /**
     * Cuma satu kartu
     * setiap semester.
     */
    if (
      seenSemesters.has(
        entry.semester,
      )
    ) {
      continue;
    }

    const publishedSubjects =
      entry.subjects.filter(
        isPublishedSubject,
      );

    /**
     * Kalau masih ada grade null,
     * jangan tampilkan kartu setengah jadi.
     */
    if (
      publishedSubjects
        .length !==
      entry.subjects.length
    ) {
      console.warn(
        `[testimoni-nilai] Entri belum lengkap dan tidak ditampilkan: ${programFile.program}, semester ${entry.semester}`,
      );

      continue;
    }

    seenSemesters.add(
      entry.semester,
    );

    const generatedId =
      `${programFile.id}-semester-${entry.semester}`;

    results.push({
      id:
        entry.id ||
        generatedId,

      title:
        entry.title ||
        `Nilai Tuton ${programFile.program} Semester ${entry.semester}`,

      program:
        programFile.program,

      semester:
        entry.semester,

      service:
        "Tuton",

      subjects:
        publishedSubjects,
    });
  }

  /**
   * Semester diurutkan:
   *
   * 1 → 2 → 3 → ... → 8
   */
  return results.sort(
    (
      first,
      second,
    ) =>
      first.semester -
      second.semester,
  );
}

/**
 * =====================================
 * GET GRADE TESTIMONIALS
 * =====================================
 *
 * Ini yang menghasilkan kartu
 * bukti nilai di website.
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

  return fileNames
    .filter(
      (
        fileName,
      ) =>
        fileName
          .toLowerCase()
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
    )
    .sort(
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

        return (
          first.semester -
          second.semester
        );
      },
    );
}

/**
 * =====================================
 * GET PROGRAM STUDI
 * =====================================
 *
 * Fungsi ini sengaja berbeda dari
 * getGradeTestimonials().
 *
 * Program tetap dimasukkan ke dropdown
 * meskipun file memakai:
 *
 * demo: true
 *
 * Jadi dropdown prodi bisa lengkap,
 * sementara nilai simulasi tetap
 * tidak dianggap sebagai bukti nyata.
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

  const programs =
    fileNames
      .filter(
        (
          fileName,
        ) =>
          fileName
            .toLowerCase()
            .endsWith(
              ".mdx",
            ) &&
          !fileName.startsWith(
            "_",
          ),
      )
      .map(
        (
          fileName,
        ) => {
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

            /**
             * Kalau seluruh file memang
             * dimatikan, jangan masukkan
             * ke dropdown.
             */
            if (
              data.published ===
              false
            ) {
              return "";
            }

            if (
              typeof data.program !==
              "string"
            ) {
              return "";
            }

            return data.program
              .trim();
          } catch (
            error
          ) {
            console.warn(
              `[testimoni-nilai] Gagal membaca program dari ${fileName}:`,
              error,
            );

            return "";
          }
        },
      )
      .filter(
        (
          program,
        ): program is string =>
          program.length >
          0,
      );

  /**
   * Hilangkan duplikat.
   *
   * Misalnya:
   *
   * ilmu hukum.mdx
   * ilmu-hukum.mdx
   *
   * Kalau program keduanya sama,
   * dropdown hanya tampil sekali.
   */
  return Array.from(
    new Set(
      programs,
    ),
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
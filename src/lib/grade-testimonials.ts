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
  grade: number | null;
};

export type GradeTestimonial = {
  id: string;
  title: string;
  program: string;
  semester: number;
  service: "Tuton";
  subjects: GradeSubject[];
};

type GradeTestimonialEntry = {
  id?: string;
  title?: string;

  semester: number;

  /*
   * LEGACY SAJA.
   *
   * File baru tidak perlu period.
   * Field ini hanya agar data lama
   * masih bisa dibaca saat migrasi.
   */
  period?: string;

  published?: boolean;
  subjects: DraftGradeSubject[];
};

type GradeProgramFile = {
  id: string;
  program: string;

  /*
   * demo: true tidak akan
   * ditampilkan di production.
   */
  demo?: boolean;

  published?: boolean;
  entries: GradeTestimonialEntry[];
};

const contentDirectory =
  path.join(
    process.cwd(),
    "content",
    "testimoni-nilai",
  );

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
    Number(year);

  const termValue =
    Number(term);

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

function parseProgramFile(
  filePath: string,
): GradeTestimonial[] {
  const source =
    fs.readFileSync(
      filePath,
      "utf8",
    );

  const {
    data,
  } =
    matter(source);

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
        ? data.id
        : "",

    program:
      typeof data.program ===
      "string"
        ? data.program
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

  /*
   * Data simulasi jangan
   * muncul di production.
   */
  if (
    process.env
      .NODE_ENV ===
      "production" &&
    programFile.demo
  ) {
    return [];
  }

  /*
   * Prioritas:
   *
   * 1. Entri baru TANPA period.
   * 2. Kalau semuanya data lama,
   *    ambil period paling baru.
   *
   * Akhirnya hanya ada
   * Semester 1 sampai 8.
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

          /*
           * Data baru tanpa period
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

          /*
           * Data legacy:
           * period terbaru dulu.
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
    if (
      entry.published ===
      false
    ) {
      continue;
    }

    /*
     * Hanya satu data
     * per semester.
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

  /*
   * Semester 1, 2, 3...
   * bukan period terbaru dulu.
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

export function getGradeTestimonials(): GradeTestimonial[] {
  if (
    !fs.existsSync(
      contentDirectory,
    )
  ) {
    return [];
  }

  return fs
    .readdirSync(
      contentDirectory,
    )
    .filter(
      (
        fileName,
      ) =>
        fileName.endsWith(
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
            "id",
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
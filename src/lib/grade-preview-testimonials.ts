import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import type {
  GradeService,
  GradeSubject,
  GradeTestimonial,
} from "@/lib/grade-testimonials";

const contentDirectory =
  path.join(
    process.cwd(),
    "content",
    "testimoni-nilai",
  );

const diskusiSessions =
  new Set([
    1,
    2,
    4,
    6,
    8,
  ]);

const tugasSessions =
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

function normalizeText(
  value:
    unknown,
) {
  return typeof value ===
    "string"
    ? value.trim()
    : "";
}

function normalizeKey(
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

function normalizeService(
  value:
    unknown,
):
  | GradeService
  | null {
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

function normalizeSemester(
  value:
    unknown,
):
  | number
  | null {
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
    return null;
  }

  return converted;
}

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

function isValidServiceSession(
  service:
    GradeService,

  session:
    | number
    | undefined,
) {
  if (
    service ===
    "Tuton"
  ) {
    return (
      typeof session ===
      "undefined"
    );
  }

  if (
    service ===
    "Diskusi"
  ) {
    return (
      typeof session ===
        "number" &&
      diskusiSessions.has(
        session,
      )
    );
  }

  return (
    typeof session ===
      "number" &&
    tugasSessions.has(
      session,
    )
  );
}

function normalizeSubjects(
  value:
    unknown,
):
  | GradeSubject[]
  | null {
  if (
    !Array.isArray(
      value,
    ) ||
    value.length ===
      0
  ) {
    return null;
  }

  const subjects:
    GradeSubject[] =
    [];

  for (
    const rawSubject
    of value
  ) {
    if (
      !rawSubject ||
      typeof rawSubject !==
        "object"
    ) {
      return null;
    }

    const subject =
      rawSubject as Record<
        string,
        unknown
      >;

    const name =
      normalizeText(
        subject.name,
      );

    if (!name) {
      return null;
    }

    const grade =
      typeof subject.grade ===
        "number"
        ? subject.grade
        : Number(
            subject.grade,
          );

    if (
      !Number.isFinite(
        grade,
      ) ||
      grade <
        0 ||
      grade >
        100
    ) {
      return null;
    }

    const code =
      normalizeText(
        subject.code,
      );

    subjects.push({
      name,

      ...(code
        ? {
            code,
          }
        : {}),

      grade,
    });
  }

  return subjects;
}

function createId(
  programId:
    string,

  service:
    GradeService,

  semester:
    number,

  session:
    | number
    | undefined,
) {
  const serviceSlug =
    service
      .toLocaleLowerCase(
        "id-ID",
      );

  const sessionPart =
    typeof session ===
      "number"
      ? `-sesi-${session}`
      : "";

  return `${programId}-${serviceSlug}-semester-${semester}${sessionPart}`;
}

function createTitle(
  program:
    string,

  service:
    GradeService,

  semester:
    number,

  session:
    | number
    | undefined,
) {
  if (
    service ===
    "Tuton"
  ) {
    return `Contoh Nilai Tuton ${program} Semester ${semester}`;
  }

  return `Contoh Nilai ${service} ${program} Semester ${semester} Sesi ${session}`;
}

/**
 * Data untuk bagian preview homepage.
 *
 * Berbeda dengan getGradeTestimonials():
 *
 * - data demo tetap boleh dibaca;
 * - data harus tetap published;
 * - nilai harus lengkap;
 * - tidak boleh dipakai sebagai klaim
 *   testimoni pelanggan nyata.
 */
export function getGradePreviewTestimonials():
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
      "[grade-preview] Folder testimoni nilai tidak dapat dibaca:",
      error,
    );

    return [];
  }

  const results:
    GradeTestimonial[] =
    [];

  const seen =
    new Set<string>();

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

    let data:
      Record<
        string,
        unknown
      >;

    try {
      const source =
        fs.readFileSync(
          filePath,
          "utf8",
        );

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
      console.warn(
        `[grade-preview] Gagal membaca ${fileName}:`,
        error,
      );

      continue;
    }

    if (
      data.published ===
      false
    ) {
      continue;
    }

    const program =
      normalizeText(
        data.program,
      );

    if (!program) {
      continue;
    }

    const programId =
      normalizeText(
        data.id,
      ) ||
      path.basename(
        fileName,
        ".mdx",
      );

    const entries =
      Array.isArray(
        data.entries,
      )
        ? data.entries
        : [];

    for (
      const rawEntry
      of entries
    ) {
      if (
        !rawEntry ||
        typeof rawEntry !==
          "object"
      ) {
        continue;
      }

      const entry =
        rawEntry as Record<
          string,
          unknown
        >;

      if (
        entry.published ===
        false
      ) {
        continue;
      }

      const semester =
        normalizeSemester(
          entry.semester,
        );

      if (
        semester ===
        null
      ) {
        continue;
      }

      const service =
        normalizeService(
          entry.service,
        );

      if (!service) {
        continue;
      }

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
        continue;
      }

      const subjects =
        normalizeSubjects(
          entry.subjects,
        );

      if (!subjects) {
        continue;
      }

      const semanticKey =
        [
          normalizeKey(
            program,
          ),

          semester,

          service,

          session ??
            "semester",
        ].join(
          "|",
        );

      if (
        seen.has(
          semanticKey,
        )
      ) {
        continue;
      }

      seen.add(
        semanticKey,
      );

      const customId =
        normalizeText(
          entry.id,
        );

      const customTitle =
        normalizeText(
          entry.title,
        );

      results.push({
        id:
          customId ||
          createId(
            programId,
            service,
            semester,
            session,
          ),

        title:
          customTitle ||
          createTitle(
            program,
            service,
            semester,
            session,
          ),

        program,

        semester,

        service,

        session,

        subjects,
      });
    }
  }

  return results.sort(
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
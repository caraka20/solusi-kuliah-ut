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
  period: string;
  service: "Tuton";
  subjects: GradeSubject[];
};

type GradeTestimonialEntry = {
  id?: string;
  title?: string;
  semester: number;
  period: string;
  published?: boolean;
  subjects: DraftGradeSubject[];
};

type GradeProgramFile = {
  id: string;
  program: string;
  published?: boolean;
  entries: GradeTestimonialEntry[];
};

const contentDirectory = path.join(process.cwd(), "content", "testimoni-nilai");

function isValidDraftSubject(value: unknown): value is DraftGradeSubject {
  if (!value || typeof value !== "object") return false;

  const subject = value as Record<string, unknown>;
  const gradeIsValid =
    subject.grade === null ||
    (typeof subject.grade === "number" &&
      Number.isFinite(subject.grade) &&
      subject.grade >= 0 &&
      subject.grade <= 100);

  return (
    typeof subject.name === "string" &&
    subject.name.trim().length > 0 &&
    (typeof subject.code === "undefined" || typeof subject.code === "string") &&
    gradeIsValid
  );
}

function isPublishedSubject(subject: DraftGradeSubject): subject is GradeSubject {
  return typeof subject.grade === "number" && Number.isFinite(subject.grade);
}

function isValidEntry(value: unknown): value is GradeTestimonialEntry {
  if (!value || typeof value !== "object") return false;

  const entry = value as Record<string, unknown>;
  const subjects = Array.isArray(entry.subjects)
    ? entry.subjects.filter(isValidDraftSubject)
    : [];

  return (
    typeof entry.semester === "number" &&
    Number.isInteger(entry.semester) &&
    entry.semester >= 1 &&
    entry.semester <= 8 &&
    typeof entry.period === "string" &&
    entry.period.trim().length > 0 &&
    (typeof entry.published === "undefined" || typeof entry.published === "boolean") &&
    subjects.length > 0
  );
}

function normalizePeriod(period: string): number {
  const [year = "0", term = "0"] = period.split(".");
  return Number(year) * 10 + Number(term);
}

function parseProgramFile(filePath: string): GradeTestimonial[] {
  const source = fs.readFileSync(filePath, "utf8");
  const { data } = matter(source);

  const rawEntries: unknown[] = Array.isArray(data.entries) ? data.entries : [];

  const programFile: GradeProgramFile = {
    id: typeof data.id === "string" ? data.id : "",
    program: typeof data.program === "string" ? data.program : "",
    published: typeof data.published === "boolean" ? data.published : true,
    entries: rawEntries.filter(isValidEntry).map((entry) => ({
      ...entry,
      subjects: entry.subjects.filter(isValidDraftSubject),
    })),
  };

  if (
    !programFile.id ||
    !programFile.program ||
    programFile.published === false ||
    programFile.entries.length === 0
  ) {
    return [];
  }

  const seen = new Set<string>();

  return programFile.entries.flatMap((entry) => {
    if (entry.published === false) return [];

    const publishedSubjects = entry.subjects.filter(isPublishedSubject);

    if (publishedSubjects.length !== entry.subjects.length) {
      console.warn(
        `[testimoni-nilai] Entri belum lengkap dan tidak ditampilkan: ${programFile.program}, semester ${entry.semester}, periode ${entry.period}`,
      );
      return [];
    }

    const entryKey = `${entry.period}-${entry.semester}`;
    if (seen.has(entryKey)) {
      console.warn(
        `[testimoni-nilai] Data duplikat dilewati: ${programFile.program}, semester ${entry.semester}, periode ${entry.period}`,
      );
      return [];
    }

    seen.add(entryKey);

    const generatedId = `${programFile.id}-${entry.period.replaceAll(".", "-")}-semester-${entry.semester}`;

    return [
      {
        id: entry.id || generatedId,
        title:
          entry.title ||
          `Nilai Tuton ${programFile.program} Semester ${entry.semester} Periode ${entry.period}`,
        program: programFile.program,
        semester: entry.semester,
        period: entry.period,
        service: "Tuton" as const,
        subjects: publishedSubjects,
      },
    ];
  });
}

export function getGradeTestimonials(): GradeTestimonial[] {
  if (!fs.existsSync(contentDirectory)) return [];

  return fs
    .readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith(".mdx") && !fileName.startsWith("_"))
    .flatMap((fileName) => parseProgramFile(path.join(contentDirectory, fileName)))
    .sort((a, b) => {
      const periodCompare = normalizePeriod(b.period) - normalizePeriod(a.period);
      if (periodCompare !== 0) return periodCompare;

      const programCompare = a.program.localeCompare(b.program, "id");
      if (programCompare !== 0) return programCompare;

      return a.semester - b.semester;
    });
}

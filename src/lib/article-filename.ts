export const ACTIVITY_RULES = {
  D1: {
    activityType: "diskusi",
    session: 1,
    taskNumber: null,
  },
  D2: {
    activityType: "diskusi",
    session: 2,
    taskNumber: null,
  },
  D4: {
    activityType: "diskusi",
    session: 4,
    taskNumber: null,
  },
  D6: {
    activityType: "diskusi",
    session: 6,
    taskNumber: null,
  },
  D8: {
    activityType: "diskusi",
    session: 8,
    taskNumber: null,
  },
  T1: {
    activityType: "tugas",
    session: 3,
    taskNumber: 1,
  },
  T2: {
    activityType: "tugas",
    session: 5,
    taskNumber: 2,
  },
  T3: {
    activityType: "tugas",
    session: 7,
    taskNumber: 3,
  },
} as const;

export type ActivityCode =
  keyof typeof ACTIVITY_RULES;

export type ParsedArticleFilename = {
  filename: string;
  activityCode: ActivityCode;
  courseSlug: string;
  courseCode: string;
};

const activityCodes = Object.keys(
  ACTIVITY_RULES,
) as ActivityCode[];

const activityCodeSet =
  new Set<string>(activityCodes);

function looksLikeCourseCode(
  value: string,
): boolean {
  const normalized =
    value.toUpperCase();

  return (
    /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(
      normalized,
    ) &&
    /[A-Z]/.test(normalized) &&
    /\d/.test(normalized)
  );
}

function slugifyCourseName(
  value: string,
): string {
  return value
    .normalize("NFD")
    .replace(
      /[\u0300-\u036f]/g,
      "",
    )
    .replace(/&/g, " dan ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function cleanFilenameInput(
  input: string,
): string {
  return input
    .trim()
    .replace(
      /^NAMA FILE:\s*/i,
      "",
    )
    .replace(/^`+|`+$/g, "")
    .replace(/\.mdx$/i, "")
    .trim();
}

export function normalizeArticleFilename(
  input: string,
): string {
  const cleaned =
    cleanFilenameInput(input);

  if (!cleaned) {
    return "";
  }

  const tokens = cleaned
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  const activityCode =
    tokens.shift()?.toUpperCase();

  if (
    !activityCode ||
    !activityCodeSet.has(
      activityCode,
    )
  ) {
    return input.trim();
  }

  let courseCode = "";

  const lastToken =
    tokens.at(-1);

  if (
    lastToken &&
    tokens.length > 1 &&
    looksLikeCourseCode(
      lastToken,
    )
  ) {
    courseCode =
      tokens.pop()!.toUpperCase();
  }

  const courseSlug =
    slugifyCourseName(
      tokens.join(" "),
    );

  if (!courseSlug) {
    return input.trim();
  }

  return [
    activityCode,
    courseSlug,
    courseCode || null,
  ]
    .filter(Boolean)
    .join("-")
    .concat(".mdx");
}

export function parseArticleFilename(
  input: string,
): ParsedArticleFilename | null {
  const filename =
    normalizeArticleFilename(
      input,
    );

  const match = filename.match(
    /^(D1|D2|D4|D6|D8|T1|T2|T3)-(.+)\.mdx$/,
  );

  if (!match) {
    return null;
  }

  const activityCode =
    match[1] as ActivityCode;

  const filenameParts =
    match[2]
      .split("-")
      .filter(Boolean);

  let courseCode = "";

  const lastPart =
    filenameParts.at(-1);

  if (
    lastPart &&
    filenameParts.length > 1 &&
    looksLikeCourseCode(
      lastPart,
    )
  ) {
    courseCode =
      filenameParts
        .pop()!
        .toUpperCase();
  }

  const courseSlug =
    filenameParts.join("-");

  if (!courseSlug) {
    return null;
  }

  return {
    filename,
    activityCode,
    courseSlug,
    courseCode,
  };
}
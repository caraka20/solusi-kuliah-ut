import {
  createHash,
  randomUUID,
} from "node:crypto";

import fs from "node:fs";
import path from "node:path";

import {
  DatabaseSync,
} from "node:sqlite";

export type ArticleQueueStatus =
  | "draft"
  | "ready"
  | "publishing"
  | "published"
  | "failed";

export type ArticleQueueSummary = {
  total: number;
  draft: number;
  ready: number;
  publishing: number;
  published: number;
  failed: number;
};

export type ArticleQueueRecord = {
  id: string;
  filename: string;
  repositoryPath: string;

  period: string;
  activityCode: string;

  courseName: string;
  courseCode: string;
  slug: string;

  status: ArticleQueueStatus;

  validationWarnings: string[];

  createdAt: string;
  updatedAt: string;
};

export type SaveReadyArticleInput = {
  filename: string;
  repositoryPath: string;

  period: string;
  activityCode: string;

  courseName: string;
  courseCode: string;
  slug: string;

  mdx: string;
  validationWarnings: string[];
};

type QueueRow = {
  id: string;
  filename: string;
  repository_path: string;

  period: string;
  activity_code: string;

  course_name: string;
  course_code: string;
  slug: string;

  status: ArticleQueueStatus;

  validation_warnings: string;

  created_at: string;
  updated_at: string;
};

type GlobalAdminQueueStore =
  typeof globalThis & {
    __adminQueueDatabase?:
      DatabaseSync;

    __adminQueueDatabasePath?:
      string;
  };

const globalStore =
  globalThis as GlobalAdminQueueStore;

function resolveDatabasePath():
  string {
  const configuredPath =
    process.env
      .ADMIN_DB_PATH
      ?.trim();

  if (!configuredPath) {
    throw new Error(
      "Environment variable ADMIN_DB_PATH belum diatur.",
    );
  }

  return path.isAbsolute(
    configuredPath,
  )
    ? configuredPath
    : path.resolve(
        process.cwd(),
        configuredPath,
      );
}

function initializeDatabaseSchema(
  database: DatabaseSync,
) {
  database.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;

    CREATE TABLE IF NOT EXISTS article_queue (
      id TEXT PRIMARY KEY,

      filename TEXT NOT NULL,
      repository_path TEXT NOT NULL UNIQUE,

      period TEXT NOT NULL,
      activity_code TEXT NOT NULL,

      course_name TEXT NOT NULL,
      course_code TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL,

      mdx TEXT NOT NULL,
      content_hash TEXT NOT NULL,

      status TEXT NOT NULL DEFAULT 'draft'
        CHECK (
          status IN (
            'draft',
            'ready',
            'publishing',
            'published',
            'failed'
          )
        ),

      validation_errors TEXT NOT NULL DEFAULT '[]',
      validation_warnings TEXT NOT NULL DEFAULT '[]',

      attempt_count INTEGER NOT NULL DEFAULT 0,
      last_error TEXT,

      published_batch_id TEXT,
      commit_sha TEXT,

      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      published_at TEXT
    );

    CREATE INDEX IF NOT EXISTS
      article_queue_status_created_index
    ON article_queue (
      status,
      created_at DESC
    );

    CREATE INDEX IF NOT EXISTS
      article_queue_activity_period_index
    ON article_queue (
      period,
      activity_code,
      created_at DESC
    );

    CREATE INDEX IF NOT EXISTS
      article_queue_course_index
    ON article_queue (
      course_name,
      course_code
    );
  `);
}

function createContentHash(
  content: string,
): string {
  return createHash("sha256")
    .update(content, "utf8")
    .digest("hex");
}

function parseStringArray(
  value: string,
): string[] {
  try {
    const parsed =
      JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (
        item,
      ): item is string =>
        typeof item ===
        "string",
    );
  } catch {
    return [];
  }
}

function mapQueueRow(
  row: QueueRow,
): ArticleQueueRecord {
  return {
    id: row.id,

    filename:
      row.filename,

    repositoryPath:
      row.repository_path,

    period:
      row.period,

    activityCode:
      row.activity_code,

    courseName:
      row.course_name,

    courseCode:
      row.course_code,

    slug:
      row.slug,

    status:
      row.status,

    validationWarnings:
      parseStringArray(
        row.validation_warnings,
      ),

    createdAt:
      row.created_at,

    updatedAt:
      row.updated_at,
  };
}

export function getAdminQueueDatabase():
  DatabaseSync {
  const databasePath =
    resolveDatabasePath();

  if (
    globalStore
      .__adminQueueDatabase &&
    globalStore
      .__adminQueueDatabasePath ===
      databasePath
  ) {
    return globalStore
      .__adminQueueDatabase;
  }

  fs.mkdirSync(
    path.dirname(
      databasePath,
    ),
    {
      recursive: true,
    },
  );

  const database =
    new DatabaseSync(
      databasePath,
    );

  initializeDatabaseSchema(
    database,
  );

  globalStore
    .__adminQueueDatabase =
    database;

  globalStore
    .__adminQueueDatabasePath =
    databasePath;

  return database;
}

export function saveReadyArticleToQueue(
  input: SaveReadyArticleInput,
): ArticleQueueRecord {
  const database =
    getAdminQueueDatabase();

  const currentTimestamp =
    new Date().toISOString();

  const id =
    randomUUID();

  const normalizedMdx =
    input.mdx.trim() + "\n";

  const contentHash =
    createContentHash(
      normalizedMdx,
    );

  const warningsJson =
    JSON.stringify(
      input.validationWarnings,
    );

  const statement =
    database.prepare(`
      INSERT INTO article_queue (
        id,

        filename,
        repository_path,

        period,
        activity_code,

        course_name,
        course_code,
        slug,

        mdx,
        content_hash,

        status,

        validation_errors,
        validation_warnings,

        attempt_count,
        last_error,

        published_batch_id,
        commit_sha,

        created_at,
        updated_at,
        published_at
      )
      VALUES (
        ?,
        ?, ?,
        ?, ?,
        ?, ?, ?,
        ?, ?,
        'ready',
        '[]',
        ?,
        0,
        NULL,
        NULL,
        NULL,
        ?,
        ?,
        NULL
      )

      ON CONFLICT(repository_path)
      DO UPDATE SET
        filename =
          excluded.filename,

        period =
          excluded.period,

        activity_code =
          excluded.activity_code,

        course_name =
          excluded.course_name,

        course_code =
          excluded.course_code,

        slug =
          excluded.slug,

        mdx =
          excluded.mdx,

        content_hash =
          excluded.content_hash,

        status =
          'ready',

        validation_errors =
          '[]',

        validation_warnings =
          excluded.validation_warnings,

        attempt_count =
          0,

        last_error =
          NULL,

        published_batch_id =
          NULL,

        commit_sha =
          NULL,

        updated_at =
          excluded.updated_at,

        published_at =
          NULL
    `);

  statement.run(
    id,

    input.filename,
    input.repositoryPath,

    input.period,
    input.activityCode,

    input.courseName,
    input.courseCode,
    input.slug,

    normalizedMdx,
    contentHash,

    warningsJson,

    currentTimestamp,
    currentTimestamp,
  );

  const savedRow =
    database
      .prepare(`
        SELECT
          id,
          filename,
          repository_path,

          period,
          activity_code,

          course_name,
          course_code,
          slug,

          status,
          validation_warnings,

          created_at,
          updated_at

        FROM article_queue

        WHERE repository_path = ?

        LIMIT 1
      `)
      .get(
        input.repositoryPath,
      ) as
      | QueueRow
      | undefined;

  if (!savedRow) {
    throw new Error(
      "Artikel gagal dibaca kembali setelah disimpan.",
    );
  }

  return mapQueueRow(
    savedRow,
  );
}

export function getAdminQueueSummary():
  ArticleQueueSummary {
  const database =
    getAdminQueueDatabase();

  const row =
    database
      .prepare(`
        SELECT
          COUNT(*) AS total,

          SUM(
            CASE
              WHEN status = 'draft'
              THEN 1
              ELSE 0
            END
          ) AS draft,

          SUM(
            CASE
              WHEN status = 'ready'
              THEN 1
              ELSE 0
            END
          ) AS ready,

          SUM(
            CASE
              WHEN status = 'publishing'
              THEN 1
              ELSE 0
            END
          ) AS publishing,

          SUM(
            CASE
              WHEN status = 'published'
              THEN 1
              ELSE 0
            END
          ) AS published,

          SUM(
            CASE
              WHEN status = 'failed'
              THEN 1
              ELSE 0
            END
          ) AS failed

        FROM article_queue
      `)
      .get() as
      | {
          total?: number;
          draft?: number;
          ready?: number;
          publishing?: number;
          published?: number;
          failed?: number;
        }
      | undefined;

  return {
    total:
      Number(
        row?.total ?? 0,
      ),

    draft:
      Number(
        row?.draft ?? 0,
      ),

    ready:
      Number(
        row?.ready ?? 0,
      ),

    publishing:
      Number(
        row?.publishing ?? 0,
      ),

    published:
      Number(
        row?.published ?? 0,
      ),

    failed:
      Number(
        row?.failed ?? 0,
      ),
  };
}
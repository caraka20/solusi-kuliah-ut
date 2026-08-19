import "server-only";

import fs from "node:fs";
import path from "node:path";

import Database from "better-sqlite3";

export type ChatTestimonialListRow = {
  id: string;
  label: string;
  width: number;
  height: number;
  sizeBytes: number;
  createdAt: string;
};

export type ChatTestimonialImageRow = {
  id: string;
  mimeType: string;
  sizeBytes: number;
  image: Buffer;
  updatedAt: string;
};

export type CreateChatTestimonialInput = {
  id: string;
  label: string;
  mimeType: string;
  width: number;
  height: number;
  sizeBytes: number;
  image: Buffer;
};

type GlobalDatabase = typeof globalThis & {
  __testimonialDatabase?:
    Database.Database;
};

const globalDatabase =
  globalThis as GlobalDatabase;

function getDatabasePath() {
  const customPath =
    process.env
      .TESTIMONIAL_DB_PATH
      ?.trim();

  if (customPath) {
    return path.resolve(
      customPath,
    );
  }

  return path.join(
    process.cwd(),
    "data",
    "testimonials.sqlite",
  );
}

function createDatabase() {
  const databasePath =
    getDatabasePath();

  fs.mkdirSync(
    path.dirname(
      databasePath,
    ),
    {
      recursive: true,
    },
  );

  const database =
    new Database(
      databasePath,
    );

  database.pragma(
    "journal_mode = WAL",
  );

  database.pragma(
    "synchronous = NORMAL",
  );

  database.pragma(
    "busy_timeout = 5000",
  );

  database.exec(`
    CREATE TABLE IF NOT EXISTS chat_testimonials (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      width INTEGER NOT NULL,
      height INTEGER NOT NULL,
      size_bytes INTEGER NOT NULL,
      image BLOB NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_chat_testimonials_public
    ON chat_testimonials (
      published,
      sort_order,
      created_at
    );
  `);

  return database;
}

export function getTestimonialDatabase() {
  if (
    !globalDatabase
      .__testimonialDatabase
  ) {
    globalDatabase
      .__testimonialDatabase =
      createDatabase();
  }

  return globalDatabase
    .__testimonialDatabase;
}

export function listPublishedChatTestimonials():
  ChatTestimonialListRow[] {
  const database =
    getTestimonialDatabase();

  return database
    .prepare(`
      SELECT
        id,
        label,
        width,
        height,
        size_bytes AS sizeBytes,
        created_at AS createdAt
      FROM chat_testimonials
      WHERE published = 1
      ORDER BY
        sort_order DESC,
        created_at DESC
    `)
    .all() as
    ChatTestimonialListRow[];
}

export function listAdminChatTestimonials():
  ChatTestimonialListRow[] {
  const database =
    getTestimonialDatabase();

  return database
    .prepare(`
      SELECT
        id,
        label,
        width,
        height,
        size_bytes AS sizeBytes,
        created_at AS createdAt
      FROM chat_testimonials
      ORDER BY
        sort_order DESC,
        created_at DESC
    `)
    .all() as
    ChatTestimonialListRow[];
}

export function getChatTestimonialImage(
  id: string,
):
  | ChatTestimonialImageRow
  | undefined {
  const database =
    getTestimonialDatabase();

  return database
    .prepare(`
      SELECT
        id,
        mime_type AS mimeType,
        size_bytes AS sizeBytes,
        image,
        updated_at AS updatedAt
      FROM chat_testimonials
      WHERE
        id = ?
        AND published = 1
      LIMIT 1
    `)
    .get(
      id,
    ) as
    | ChatTestimonialImageRow
    | undefined;
}

export function createChatTestimonial(
  input:
    CreateChatTestimonialInput,
) {
  const database =
    getTestimonialDatabase();

  const now =
    new Date().toISOString();

  database
    .prepare(`
      INSERT INTO chat_testimonials (
        id,
        label,
        mime_type,
        width,
        height,
        size_bytes,
        image,
        published,
        sort_order,
        created_at,
        updated_at
      )
      VALUES (
        @id,
        @label,
        @mimeType,
        @width,
        @height,
        @sizeBytes,
        @image,
        1,
        0,
        @createdAt,
        @updatedAt
      )
    `)
    .run({
      ...input,

      createdAt:
        now,

      updatedAt:
        now,
    });
}

export function deleteChatTestimonials(
  ids: string[],
) {
  const database =
    getTestimonialDatabase();

  const statement =
    database.prepare(`
      DELETE FROM chat_testimonials
      WHERE id = ?
    `);

  const transaction =
    database.transaction(
      (
        values: string[],
      ) => {
        let deleted =
          0;

        for (
          const id of values
        ) {
          const result =
            statement.run(
              id,
            );

          deleted +=
            result.changes;
        }

        return deleted;
      },
    );

  return transaction(
    ids,
  );
}
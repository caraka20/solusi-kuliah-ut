import "server-only";

import type Database from "better-sqlite3";

import {
  getTestimonialDatabase,
} from "@/lib/testimonial-db";

export type UasResultListRow = {
  id: string;
  label: string;
  program: string;
  period: string;
  width: number;
  height: number;
  sizeBytes: number;
  createdAt: string;
};

export type UasResultImageRow = {
  id: string;
  mimeType: string;
  sizeBytes: number;
  image: Buffer;
  updatedAt: string;
};

export type CreateUasResultInput = {
  id: string;
  label: string;
  program: string;
  period: string;
  mimeType: string;
  width: number;
  height: number;
  sizeBytes: number;
  image: Buffer;
};

let schemaReady = false;

function getDatabase(): Database.Database {
  const database =
    getTestimonialDatabase();

  if (!schemaReady) {
    database.exec(`
      CREATE TABLE IF NOT EXISTS uas_results (
        id TEXT PRIMARY KEY,
        label TEXT NOT NULL,
        program TEXT NOT NULL DEFAULT '',
        period TEXT NOT NULL DEFAULT '',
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

      CREATE INDEX IF NOT EXISTS idx_uas_results_public
      ON uas_results (
        published,
        sort_order,
        created_at
      );
    `);

    schemaReady = true;
  }

  return database;
}

export function listPublishedUasResults():
  UasResultListRow[] {
  return getDatabase()
    .prepare(`
      SELECT
        id,
        label,
        program,
        period,
        width,
        height,
        size_bytes AS sizeBytes,
        created_at AS createdAt
      FROM uas_results
      WHERE published = 1
      ORDER BY sort_order DESC, created_at DESC
    `)
    .all() as UasResultListRow[];
}

export function listAdminUasResults():
  UasResultListRow[] {
  return getDatabase()
    .prepare(`
      SELECT
        id,
        label,
        program,
        period,
        width,
        height,
        size_bytes AS sizeBytes,
        created_at AS createdAt
      FROM uas_results
      ORDER BY sort_order DESC, created_at DESC
    `)
    .all() as UasResultListRow[];
}

export function getUasResultImage(
  id: string,
): UasResultImageRow | undefined {
  return getDatabase()
    .prepare(`
      SELECT
        id,
        mime_type AS mimeType,
        size_bytes AS sizeBytes,
        image,
        updated_at AS updatedAt
      FROM uas_results
      WHERE id = ? AND published = 1
      LIMIT 1
    `)
    .get(id) as UasResultImageRow | undefined;
}

export function createUasResult(
  input: CreateUasResultInput,
) {
  const database = getDatabase();
  const now = new Date().toISOString();

  database
    .prepare(`
      INSERT INTO uas_results (
        id,
        label,
        program,
        period,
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
        @program,
        @period,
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
      createdAt: now,
      updatedAt: now,
    });
}

export function deleteUasResults(
  ids: string[],
) {
  const database = getDatabase();
  const statement = database.prepare(`
    DELETE FROM uas_results
    WHERE id = ?
  `);

  const transaction = database.transaction(
    (values: string[]) => {
      let deleted = 0;

      for (const id of values) {
        deleted += statement.run(id).changes;
      }

      return deleted;
    },
  );

  return transaction(ids);
}

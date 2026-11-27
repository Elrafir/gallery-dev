import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<any>): Promise<void> {
  await sql`CREATE TABLE IF NOT EXISTS "custom_person_metadata" (
    "personGroupId" uuid NOT NULL,
    "description" text,
    "updatedAt" timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT "custom_person_metadata_pkey" PRIMARY KEY ("personGroupId"),
    CONSTRAINT "custom_person_metadata_personGroupId_fkey" FOREIGN KEY ("personGroupId")
      REFERENCES "person_group" ("id") ON UPDATE CASCADE ON DELETE CASCADE
  );`.execute(db);

  // Backfill from person.description if column exists (e.g. databases migrated from older forks)
  await sql`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'person' AND column_name = 'description'
      ) THEN
        INSERT INTO "custom_person_metadata" ("personGroupId", "description")
        SELECT "personGroupId", "description" FROM "person"
        WHERE "description" IS NOT NULL AND "description" != ''
        ON CONFLICT ("personGroupId") DO NOTHING;
      END IF;
    END $$;
  `.execute(db);
}

export async function down(db: Kysely<any>): Promise<void> {
  await sql`DROP TABLE IF EXISTS "custom_person_metadata";`.execute(db);
}

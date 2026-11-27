import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<any>): Promise<void> {
  await sql`CREATE TABLE "custom_person_metadata" (
    "personId" uuid NOT NULL,
    "description" text,
    "updatedAt" timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT "custom_person_metadata_pkey" PRIMARY KEY ("personId"),
    CONSTRAINT "custom_person_metadata_personId_fkey" FOREIGN KEY ("personId")
      REFERENCES "person" ("id") ON UPDATE CASCADE ON DELETE CASCADE
  );`.execute(db);
}

export async function down(db: Kysely<any>): Promise<void> {
  await sql`DROP TABLE IF EXISTS "custom_person_metadata";`.execute(db);
}

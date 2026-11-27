import { Injectable } from '@nestjs/common';
import { InjectKysely } from 'nestjs-kysely';
import { DB } from 'src/db.js';
import { Kysely } from 'kysely';

@Injectable()
export class PersonMetadataRepository {
  constructor(@InjectKysely() private db: Kysely<DB>) {}

  async getDescription(personId: string): Promise<string | null> {
    const row = await this.db
      .selectFrom('custom_person_metadata')
      .select('description')
      .where('personId', '=', personId)
      .executeTakeFirst();
    return row?.description ?? null;
  }

  async upsertDescription(personId: string, description: string | null): Promise<void> {
    await this.db
      .insertInto('custom_person_metadata')
      .values({ personId, description })
      .onConflict((oc) =>
        oc.column('personId').doUpdateSet({ description }),
      )
      .execute();
  }
}

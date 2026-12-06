import { Injectable } from '@nestjs/common';
import { InjectKysely } from 'nestjs-kysely';
import { DB } from 'src/schema/index.js';
import { Kysely } from 'kysely';

@Injectable()
export class PersonMetadataRepository {
  constructor(@InjectKysely() private db: Kysely<DB>) {}

  async getDescription(personGroupId: string): Promise<string | null> {
    const row = await this.db
      .selectFrom('custom_person_metadata')
      .select('description')
      .where('personGroupId', '=', personGroupId)
      .executeTakeFirst();
    return row?.description ?? null;
  }

  async upsertDescription(personGroupId: string, description: string | null): Promise<void> {
    await this.db
      .insertInto('custom_person_metadata')
      .values({ personGroupId, description })
      .onConflict((oc) =>
        oc.column('personGroupId').doUpdateSet({ description }),
      )
      .execute();
  }
}

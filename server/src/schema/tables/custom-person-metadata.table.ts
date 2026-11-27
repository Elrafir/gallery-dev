import { Column, ForeignKeyColumn, Table, UpdateDateColumn } from '@immich/sql-tools';
import type { Generated, Timestamp } from 'kysely';
import { PersonTable } from 'src/schema/tables/person.table.js';

// Custom sidecar table — never modify person.table.ts directly so upstream diffs stay clean.
@Table('custom_person_metadata')
export class CustomPersonMetadataTable {
  @ForeignKeyColumn(() => PersonTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', primary: true, index: false })
  personId!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @UpdateDateColumn()
  updatedAt!: Generated<Timestamp>;
}

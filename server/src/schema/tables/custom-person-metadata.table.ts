import { Column, ForeignKeyColumn, Table, Timestamp, UpdateDateColumn, type Generated } from '@immich/sql-tools';
import { PersonGroupTable } from 'src/schema/tables/person-group.table.js';

// Custom sidecar table — keyed by personGroupId (references person_group.id)
// Keeps upstream person.table.ts 100% clean and upgrade-resilient.
@Table('custom_person_metadata')
export class CustomPersonMetadataTable {
  @ForeignKeyColumn(() => PersonGroupTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', primary: true, index: false })
  personGroupId!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @UpdateDateColumn()
  updatedAt!: Generated<Timestamp>;
}

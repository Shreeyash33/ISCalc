import { pgTable, uuid, text, timestamp, jsonb } from 'drizzle-orm/pg-core';
export const entities = pgTable('entities', {
    id: uuid('id').defaultRandom().primaryKey(),
    collection: text('collection').notNull(),
    externalId: text('external_id').notNull(),
    data: jsonb('data').notNull(),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

# Database Design

Author: Ark

## Approach

Hybrid relational + JSONB on PostgreSQL (Neon). ORM: Drizzle. DB is source of truth for all game-related data.

Tables:
- source_imports (id, source_hash, imported_at, collection_stats JSONB)
- entities (id UUID, collection TEXT, external_id TEXT, data JSONB, metadata JSONB, created_at, updated_at) unique(collection, external_id)
- entity_references (from_entity, to_entity, field_path)
- variables (id, name, type, default_value JSONB, constraints JSONB, scope, visibility, editable, required, category)
- modifiers (id, name, category, type, strength JSONB, conditions JSONB, applicability JSONB, stacking JSONB, ordering INT, priority INT, source_ref)
- graphs (id, name, type, definition JSONB, version, status draft|published, parent_version_id, created_at, updated_at)
- published_configs (id, version, payload JSONB, published_at, published_by)
- modules (id, graph_id, interface JSONB, version)
- test_cases (id, graph_id, inputs JSONB, expected JSONB)
- audit_log (id, actor, action, target, timestamp, details JSONB)

Original source JSON in repo is import source/backup only. Admin metadata in entities.metadata never overwritten on re-import. Backend owns all DB access.

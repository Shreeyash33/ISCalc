# Database Design

Author: Ark

## Approach

Hybrid relational + JSONB on PostgreSQL.

Tables (draft):
- source_imports (id, source_hash, imported_at, collection_stats JSONB)
- entities (id UUID, collection TEXT, external_id TEXT, data JSONB, metadata JSONB, created_at, updated_at) unique(collection, external_id)
- entity_references (from_entity, to_entity, field_path)
- variables (id, name, type, default_value JSONB, constraints JSONB, scope, visibility, editable, required, category)
- modifiers (id, name, category, type, strength JSONB, conditions JSONB, applicability JSONB, stacking JSONB, ordering INT, priority INT, source_ref)
- graphs (id, name, type, definition JSONB, version, status draft|published, parent_version_id, created_at, updated_at)
- modules (id, graph_id, interface JSONB, version)
- test_cases (id, graph_id, inputs JSONB, expected JSONB)

Original source JSON recoverable via source_imports + entities.data.
Admin metadata stored in entities.metadata, never overwritten on re-import.

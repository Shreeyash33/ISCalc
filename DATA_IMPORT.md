# Data Import

Author: Ark

## Requirements

1. Discover collections in source JSON.
2. Identify entities and IDs.
3. Preserve original records (entities.data).
4. Extract known references.
5. Resolve references when possible; track unresolved.
6. Validate duplicate IDs.
7. Preserve icon URLs and image paths.
8. Support re-import; track source hash.
9. Report import errors.
10. Never overwrite admin metadata.

Source data not present in repo; importer designed generically against any JSON with collections.

# API Specification (draft)

Author: Ark

REST/JSON. Prefix /api/v1.

- GET /entities?collection=&q= (list/search)
- GET /entities/:id
- POST /import (upload source JSON)
- CRUD /variables, /modifiers
- CRUD /graphs, /modules
- POST /graphs/:id/validate
- POST /graphs/:id/execute (inputs) -> results + trace
- POST /graphs/:id/publish

Shared types in shared/contracts.

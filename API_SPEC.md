# API Specification (draft)

Author: Ark

REST/JSON. Prefix /api/v1. All admin routes require authentication + authorization.

Public (no auth, rate-limited):
- GET /published-config/latest -> { version, url }
- GET /entities?collection=&q= (read-only game data)
- GET /entities/:id

Admin (auth required):
- POST /import
- CRUD /variables, /modifiers
- CRUD /graphs, /modules
- POST /graphs/:id/validate
- POST /graphs/:id/execute (inputs) -> results + trace
- POST /graphs/:id/publish -> creates immutable published version, triggers cache invalidation
- GET /audit-log

Shared types in packages/contracts (Zod).
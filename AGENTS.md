# Agent Guidelines — ISCalc

Author: Ark

- Read README.md, ARCHITECTURE.md, DECISIONS.md, and ROADMAP.md before major changes.
- Treat architecture documents and explicitly approved decisions as authoritative.
- Use packages/contracts for shared Zod schemas and TypeScript contracts.
- Use packages/engine for generic calculation logic.
- Use packages/db for Drizzle schema, migrations, and database access.
- Never put game-specific semantics directly into the generic calculation engine.
- Never connect browser code directly to PostgreSQL.
- Never expose secrets or production credentials.
- Never use production data for experimental development.
- Do not redesign established architecture without approval.
- Update documentation when architectural decisions change.
- Run relevant tests, linting, type checking, and builds before completing work.

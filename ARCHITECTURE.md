# ISCalc — Architecture

Author: Ark

## System boundaries

Three independent subsystems:

1. Game Data — imported records (items, enchantments, affixes, monsters, locations, recipes, etc.). Describes what exists. Source of truth for imported entities; original JSON preserved.
2. Calculation Definitions — admin-authored config describing how data interacts: relationships, formulas, modifiers, graphs, modules, variables. Describes interpretation.
3. Execution Engine — generic interpreter of graph definitions. No game-specific knowledge.

Boundaries: data layer exposes entity read APIs; definitions layer references entities by stable IDs; engine consumes only graph definitions + execution context.

## Tech stack (recommended, awaiting approval)

- Frontend: React + TypeScript + Vite. Node editor: React Flow.
- Backend: Node.js (Fastify) + TypeScript.
- Database: PostgreSQL (relational + JSONB hybrid). Migrations via Prisma or Drizzle.
- Shared types: TypeScript package in `shared/`.
- Testing: Vitest (unit), Playwright (E2E).
- Auth: out of scope for v1 (single admin).

## Modules

- `shared/` — types, contracts, validation schemas (Zod).
- `Admin/` — admin web app.
- `Client/` — player-facing calculator.
- `server/` — API + execution engine (to be created).

## Key contracts

- Graph, Node, Port, Connection, Variable, Modifier, Module defined in `shared/contracts`.
- All IDs are UUIDs. Ports typed. Connections validated.
- Graphs are JSON-serializable.

## Risks

- Cycle detection in nested modules.
- Stateful/iterative mechanics not representable in pure DAG.
- Importer schema heterogeneity.
- Versioning/publishing consistency.

## Decisions awaiting approval

See DECISIONS.md.

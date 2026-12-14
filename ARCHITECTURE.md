# ISCalc — Architecture

Author: Ark

## System boundaries

Three independent subsystems:

1. Game Data — imported records (items, enchantments, affixes, monsters, locations, recipes, etc.). Describes what exists.
2. Calculation Definitions — admin-authored config: relationships, formulas, modifiers, graphs, modules, variables.
3. Execution Engine — generic interpreter of graph definitions. No game-specific knowledge. Shared TS package used by client and admin.

## Interfaces

- Public client: Next.js on Vercel. Reads published config + game data from DB (cached). Runs shared engine. No admin functionality. No drafts.
- Admin: Next.js on Vercel (production). Independently deployed app in monorepo. Secured backend via Next.js server functions. Never direct DB from browser.
- Localhost admin: experimental dev only, separate Neon branch/DB.

## Tech stack (confirmed)

- Frontend: Next.js + TypeScript
- Admin UI: Next.js
- Public client UI: Next.js
- Node editor: React Flow
- Editor state: Zustand
- DB: Neon PostgreSQL
- ORM: Drizzle
- Validation/contracts: Zod
- Engine: shared TypeScript package
- Backend: Next.js server-side functions initially
- Hosting: Vercel
- Testing: Vitest + Playwright

Neon connected to Vercel.

## Repository structure (recommended monorepo)

- apps/public-client (Next.js)
- apps/admin (Next.js)
- packages/engine (shared calc engine)
- packages/contracts (Zod schemas/types)
- packages/db (Drizzle schema/access)
- packages/ui (shared UI, optional)

Sharing repo != sharing deployment or security boundary.

## Data source of truth

PostgreSQL is source of truth for all game-related info: imported data, entities, variables, modifiers, graphs, modules, configs, published configs, metadata. Static JSON in repo is import source/backup only. Runtime data from DB.

## User-specific settings

Player builds/preferences/toggles stored locally in browser (IndexedDB). Not in server DB. Portable serialized format; import/export string future.

## Caching/publishing

Public client uses Next.js caching + Vercel. Auto refresh >= daily. Manual revalidation on publish. Published configs versioned immutable; drafts don't affect public. Previous versions recoverable.

## Security

Admin private. Single owner account initially. Google OAuth + explicit email allowlist. Google auth alone != admin access. No self-registration. Server-side authorization. HTTP-only cookies, CSRF protection. No DB creds in browser.

## Risks

- Nested module cycles.
- Stateful vs pure DAG.
- Version consistency across clients.
- Auth if backend co-located.

See DECISIONS, SECURITY, CACHING, DEPLOYMENT.

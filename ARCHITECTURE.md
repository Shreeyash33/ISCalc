# ISCalc — Architecture

Author: Ark

## System boundaries

Three independent subsystems:

1. Game Data — imported records. Describes what exists. Source JSON preserved in repo as versioned static asset.
2. Calculation Definitions — admin-authored config: relationships, formulas, modifiers, graphs, modules, variables.
3. Execution Engine — generic interpreter of graph definitions. No game-specific knowledge. Shared TS library used by both client and admin.

## Interfaces

- Public client: Next.js on Vercel. Reads published config + game data. Runs shared engine. No admin functionality. No drafts.
- Admin: independently deployable frontend (local localhost initially; capable of separate hosting). Secured backend API only. Never direct DB access.

## Tech stack (proposed, awaiting approval)

- Public client: Next.js + TypeScript (Vercel).
- Admin frontend: separately deployable (Vite/React or Next.js), local-first.
- Node editor: React Flow.
- Editor UI state: Zustand.
- Backend: secured API (initially Next.js server-side API routes or separate service; trade-offs in DEPLOYMENT.md).
- DB: PostgreSQL (Neon).
- ORM: Drizzle.
- Validation/contracts: Zod in shared/.
- Engine: shared TypeScript package.
- Testing: Vitest + Playwright.

## Deployment topology

Public Next.js (Vercel) <-> Secured Backend API <-> PostgreSQL (Neon).
Admin frontend (local/localhost) <-> same Secured Backend API (auth required).

## Data delivery

- Source game data served as versioned static JSON via CDN (avoid full download per visit; fetch collections on demand).
- DB stores editable config, relationships, admin metadata.
- Published config delivered as immutable versioned payload; cacheable via Vercel/CDN; cache invalidation on publish.

## Risks

- Nested module cycles.
- Stateful/iterative mechanics vs pure DAG.
- Version consistency across clients.
- Admin auth if backend co-located with public app.

See DECISIONS.md, SECURITY.md, CACHING.md, DEPLOYMENT.md.

# ISCalc

Generic, modular, data-driven calculation platform. Initial use: Idlescape calculator.

Author: Ark

DB is source of truth. Monorepo Next.js apps on Vercel. See ARCHITECTURE.md.

## Structure

- apps/admin — admin application (Next.js)
- apps/public-client — public calculator (Next.js)
- packages/engine — shared calculation engine
- packages/contracts — shared Zod schemas and TypeScript contracts
- packages/db — Drizzle schema and database access
- packages/ui — shared UI components

Stage 2 scaffolding complete. No calculator functionality implemented yet.

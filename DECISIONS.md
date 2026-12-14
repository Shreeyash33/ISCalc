# Decisions (awaiting approval)

Author: Ark

1. Frontend framework: React+Vite vs Next.js. Recommend React+Vite for admin SPA.
2. DB: PostgreSQL vs SQLite. Recommend PostgreSQL (JSONB). Open: SQLite for local dev.
3. Node editor lib: React Flow. Recommend.
4. ORM: Prisma vs Drizzle. Recommend Drizzle (TS-first).
5. Execution location: client-side for player calc vs backend. Recommend hybrid: engine shared lib runs in both; backend authoritative for published.
6. Stateful mechanics representation: explicit phases/bounded iteration. Awaiting approval.
7. Auth: deferred to v2.

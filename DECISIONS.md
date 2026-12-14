# Decisions (confirmed/awaiting approval)

Author: Ark

Confirmed:
- Frontend: Next.js + TypeScript; admin + public both Next.js on Vercel.
- Node editor: React Flow; editor state: Zustand.
- DB: Neon PostgreSQL; ORM: Drizzle.
- Validation: Zod; engine: shared TS package.
- Backend: Next.js server-side functions initially.
- Testing: Vitest + Playwright.

Decisions:
1. Monorepo with separate Next.js apps sharing packages. Recommend.
2. DB is source of truth; static JSON is import source/backup. Recommend.
3. User settings in IndexedDB (client). Recommend.
4. Auth: Google OAuth + email allowlist, single owner initially; future role system (owner/superadmin). Recommend.
5. Caching: Next.js caching + Vercel, daily refresh + manual revalidation on publish. Recommend; verify current Next.js API.
6. Published configs versioned immutable; drafts isolated. Recommend.
7. Dev isolation: separate Neon branch/DB for localhost. Recommend.
8. Stateful mechanics: explicit phases/bounded iteration. Awaiting approval.
9. Backend extraction to dedicated service later if needed. Awaiting trigger.

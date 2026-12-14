# Decisions (awaiting approval)

Author: Ark

1. Frontend: public Next.js on Vercel; admin separately deployable (local-first). Recommend.
2. Backend: initially Next.js server-side API routes (shared codebase/deploy) vs separate service. Trade-off: co-location simplifies auth/session sharing with public app but couples admin availability to Vercel; separate service gives independent scaling and cleaner boundaries but more ops. Recommend starting with Next.js API routes behind auth, migrate to separate service if needed. Admin localhost talks to backend via HTTPS + token/session.
3. DB: PostgreSQL (Neon) + Drizzle. Recommend.
4. Node editor: React Flow. Recommend.
5. Editor state: Zustand. Recommend.
6. Validation: Zod shared. Recommend.
7. Execution location: shared engine lib in browser + backend authoritative for published. Recommend.
8. Published config delivery: API + cached static JSON hybrid (versioned). Recommend.
9. Source data: versioned static JSON via CDN; DB for editable config. Recommend.
10. Stateful mechanics: explicit phases/bounded iteration. Awaiting approval.
11. Auth: required for admin; deferred provider choice (NextAuth/Auth.js vs custom JWT). Awaiting approval.

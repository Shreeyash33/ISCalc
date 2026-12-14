# Deployment

Author: Ark

## Topology

- Public client: Next.js on Vercel (apps/public-client).
- Admin: Next.js on Vercel (apps/admin), separate deployment.
- Backend: Next.js server-side functions initially.
- DB: Neon PostgreSQL (connected to Vercel).
- Shared packages: engine, contracts, db, ui.

Monorepo; separate deployments and security boundaries.

## Admin to backend

Admin (Vercel) -> Next.js server functions -> DB. Auth required. Localhost admin uses separate Neon branch/DB (dev isolation).

## Trade-offs

Co-located API: simpler now; extract dedicated service later if needed.

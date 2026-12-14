# Deployment

Author: Ark

## Topology

- Public client: Next.js on Vercel. CDN-cached.
- Backend API: initially Next.js server-side API (Vercel) OR separate service. Admin localhost calls it over HTTPS with auth.
- Admin frontend: local-first (localhost), independently deployable later.
- DB: Neon PostgreSQL. Backend owns connections.

## Admin to backend

Admin (localhost) -> HTTPS -> backend API -> DB. Auth token/session. Never direct DB from browser.

## Trade-offs

Co-located API: simpler, shared deploy, but admin availability tied to Vercel and cold starts. Separate service: independent scaling/cleaner boundaries, more ops. Recommend start co-located, revisit.

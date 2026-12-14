# Security

Author: Ark

- Admin auth + server-side authorization on every admin route.
- DB credentials only in backend env; never browser.
- Rate limiting on public + admin APIs.
- Drafts vs published separated; public never sees drafts.
- Secret management via env/secret store.
- Publishing permission restricted to admin.
- Audit logging for admin actions.
- Connection pooling for Neon.

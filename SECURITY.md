# Security

Author: Ark

- Admin private on Vercel; single owner account initially.
- Auth: Google OAuth + explicit email allowlist. Google auth alone does not grant admin access.
- No public self-registration.
- All admin ops authorized server-side.
- DB credentials never in browser; backend owns access.
- HTTP-only cookies; CSRF protection on mutations.
- Rate limiting.
- Drafts vs published separated.
- Audit logging.
- Dev isolation: separate Neon branch/DB for localhost; production not modified by dev by default.
- Future: role system with non-removable owner/superadmin (documented, not implemented).

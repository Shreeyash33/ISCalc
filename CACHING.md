# Caching

Author: Ark

- DB is source of truth; public client reads cached DB-derived data via Next.js/Vercel.
- Auto refresh at least daily.
- Manual revalidation on publish/data changes.
- Published configs versioned and immutable; drafts don't affect public.
- Previous published versions identifiable/recoverable.
- Refreshing cached data != publishing new config.
- Cache tags/revalidation (verify current Next.js API).
- Source game data not served as runtime source of truth.

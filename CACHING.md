# Caching

Author: Ark

- Published config immutable versioned payload.
- Cache via Vercel/CDN; cache key includes version.
- Publish triggers cache invalidation / version bump.
- Clients fetch latest version pointer then config; no mixed versions.
- Source game data versioned static JSON; fetch on demand.

# Data Import

Author: Ark

## Source dataset

Original Idlescape JSON present at repo root: `window.Idlescape.data object data.json` (~6.9MB). Collections: items 1618, enchantments 639, locations 95, abilities 564, gameShopItems 40, affixes 362, craftingAugmenting 966, cooking 152, farming 41, farmingLootTable 41, leagues 7, augmentingLoot 99, monsters 261, forges 3. Total ~4888 records.

## Import process

Importer discovers collections, validates duplicate IDs, extracts/resolves references, preserves original records in entities.data, stores admin metadata separately. Source hash tracked for re-import. Reports errors.

## Source of truth

PostgreSQL is runtime source of truth. Repo JSON is import source/backup/version-controlled reference. Runtime data comes from DB (cached via Next.js/Vercel).

## Delivery

Public client reads DB-derived cached data; no full dataset download per visit; fetch collections on demand.

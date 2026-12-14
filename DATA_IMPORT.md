# Data Import

Author: Ark

## Source dataset

Original Idlescape JSON present at repo root: `window.Idlescape.data object data.json` (~6.9MB). Collections: items 1618, enchantments 639, locations 95, abilities 564, gameShopItems 40, affixes 362, craftingAugmenting 966, cooking 152, farming 41, farmingLootTable 41, leagues 7, augmentingLoot 99, monsters 261, forges 3. Total ~4888 records.

## Requirements

1. Discover collections.
2. Identify entities and IDs.
3. Preserve original records (entities.data).
4. Extract known references.
5. Resolve references when possible; track unresolved.
6. Validate duplicate IDs.
7. Preserve icon URLs and image paths.
8. Support re-import; track source hash.
9. Report import errors.
10. Never overwrite admin metadata.

## Delivery

Source data served as versioned static JSON via CDN; DB stores editable config and admin metadata. Avoid full download per visit; fetch collections on demand.

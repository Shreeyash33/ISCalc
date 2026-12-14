# Requirements

Author: Ark

## Functional

- Import & manage structured game data; preserve originals.
- Create entities/relationships, typed variables, modifiers.
- Visual graph editor with typed ports, connections, validation.
- Reusable modules with explicit interfaces.
- Execute graphs (DAG), inspect intermediate values, test/debug.
- Version & publish configurations.
- Player-facing calculator consuming published configs.

## Non-functional

- Generic engine, no game-specific logic.
- Deterministic where possible; cached pure ops.
- Serializable graphs; reproducible published results.
- Extensible node registry; no arbitrary code execution in v1.

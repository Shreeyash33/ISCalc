# Execution Engine

Author: Ark

## Model

DAG default. Steps: validate graph -> detect cycles -> topological sort -> execute in order -> store outputs -> propagate errors.

- Shared upstream results reused (memoization keyed by node id + input hash).
- Pure vs stateful ops distinguished; stateful via explicit phases/bounded iteration only.
- No unrestricted cycles.

## Context

Execution context carries variable values, entity data accessors, module inputs. Nodes receive resolved inputs, return typed outputs.

## Errors

Propagate node-level errors with trace; include node id, port, value.

## Caching

Memoize pure ops; invalidate on input/config change.

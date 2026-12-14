# Graph Specification

Author: Ark

## Structures

Graph { id, name, metadata, settings, nodes[], connections[], variables[] }

Node { id, type, position {x,y}, config, inputs[Port], outputs[Port] }

Port { id, name, type, direction in|out, required, multiple }

Connection { id, sourceNodeId, sourcePortId, targetNodeId, targetPortId }

## Validation rules

- Port type compatibility (with declared conversions).
- Single connection to single-input port unless multiple allowed.
- No cycles (DAG).
- Required inputs connected or have defaults.
- Module references exist.
- Config conforms to node schema.

## Node families

Data, Variable, Math, Logic, Modifier, Aggregation, Module, Output.

Node registry: each definition declares type id, name, category, ports, config schema, defaults, validation, execution ref. Visual separate from execution.

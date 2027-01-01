# Circuit Simulator Specification

## MVP objective
Build a deliberately limited DC circuit simulator for learning, not a general-purpose SPICE replacement.

## Initial supported elements
- Ideal DC voltage source
- Resistor
- Ground/reference
- Wire
- Switch
- Simplified LED model, only after its assumptions are documented

## Circuit representation
Represent electrical connectivity as a graph/netlist:
- Components have stable IDs, types and validated parameters.
- Pins map to electrical nodes.
- Wires join pins/nodes.
- One reference node is required for nodal analysis.
- The editor's visual positions are presentation state, not electrical connectivity.

## Solver
Use modified nodal analysis or a clearly documented nodal formulation appropriate to supported ideal sources. Do not claim a simple resistor-only nodal solver supports arbitrary voltage sources unless source constraints are handled correctly.

## Validation and failure behavior
Detect and explain:
- Missing reference/ground.
- Floating nodes.
- Unconnected pins.
- Invalid or non-positive resistance.
- Shorted ideal voltage sources where inconsistent.
- Unsupported component type/model.
- Singular or ill-conditioned matrix.
- Non-convergent or undefined cases if nonlinear models are introduced later.

## Measurements
- Node voltage relative to reference.
- Branch current with explicit direction convention.
- Resistor power using consistent sign conventions.
- Display engineering units; store canonical SI values.

## Tests
- Single resistor and DC source.
- Series resistors.
- Parallel resistors.
- Voltage divider.
- Open switch.
- Closed switch.
- Missing ground.
- Floating node.
- Invalid component values.
- Conflicting ideal sources.
- Solver numerical tolerance.

## Engineering constraints
Keep solver independent of React/Next.js. Use deterministic unit tests. Consider a Web Worker to avoid blocking the UI. Clearly label all outputs as simulated.

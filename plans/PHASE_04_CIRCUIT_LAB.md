# Phase 04: Circuit Lab (circuit editor and DC solver)

Status: proposed 2026-11-27, awaiting owner approval. No editor code has been written.

Covers MVP milestones G (circuit editor and electrical model) and H (DC solver and measurements). Requirements: FR-009, FR-010, FR-011, FR-012. FR-013 (checkpoints distinguish theory and simulation verification) is scoped as Phase 4B, see Decision 6. This plan implements the solver and validation rules in `docs/SIMULATOR_SPEC.md`.

## Objective

A signed-in learner can place a small set of DC components on a schematic canvas, wire them together, run a simulation, read node voltages and branch currents with units and a direction convention, see clear explanations when the circuit is invalid or unsupported, and save and reopen the circuit.

The editor is a teaching tool, not a general-purpose SPICE replacement. Every result is labelled as simulated. No output is ever presented as a physical measurement.

## Scope

### Supported electrical model (v1)

| Element | Model | Parameters | Notes |
|---|---|---|---|
| Ground / reference | Removes one node from the unknowns | none | Exactly one reference node is required; multiple ground symbols are merged into it |
| Ideal DC voltage source | Ideal voltage constraint with a branch current unknown | voltage, V | Range -50 V to +50 V; a warning above 24 V, because beginner material stays at low voltage |
| Resistor | Linear conductance | resistance, Ω | 1 mΩ to 1 GΩ; zero, negative and non-finite values are rejected |
| Wire | Merges its two endpoints into one node | none | Not a component with current; it is connectivity |
| SPST switch | Closed merges its two pins into one node; open removes the branch | state: open / closed | Ideal. No contact resistance and no arcing |
| LED (increment 2) | Piecewise-linear: open when reverse biased, `Vf + Rs * I` when forward biased | forward voltage, series resistance | Same model family SPICE uses for a diode. Requires a documented assumption block in the UI, and a warning when placed directly across a source |

Explicitly not modelled in Phase 4: capacitors, inductors, diodes other than the LED, current sources, dependent sources, transformers, AC sources, transient or frequency analysis, temperature effects, battery internal resistance, component tolerances, and any component from the catalog that has no model above.

The catalog's 27 parts do not yet carry a simulation flag. Phase 4 adds `simulationSupport: "dc" | "none"` to the component content schema with a default of `"none"`, set to `"dc"` for the resistor, LED, switch, battery and jumper wire, and the catalog detail page then renders the line the Phase 3 plan promised ("Supported in Circuit Lab"). Everything else keeps saying "not yet modelled", which is honest and already designed for.

### Schematic editor

- Layout follows `docs/UI_UX.md`: dark graphite workspace, palette left, canvas centre, inspector right, measurements and validation panel bottom.
- Place a component from the palette, select it, drag it, rotate in 90 degree steps, delete it, and edit its parameters in the inspector.
- Wiring: click a pin, then a second pin, to draw a wire. Wires are orthogonal on a grid. A wire may be deleted without deleting its endpoints.
- Visual state: selected component, hovered pin, wire endpoints, and validation markers on the affected component or node. State is never conveyed by colour alone, every marker also carries an icon and text.
- Undo and redo for placement, movement, parameter edits, wiring and deletion, 50 steps, `Ctrl+Z` and `Ctrl+Shift+Z`, plus buttons.
- Keyboard alternative for every action: the palette is a list of buttons, placement uses `Enter` at a free grid position, arrow keys nudge the selected part, `Delete` removes it, and a "Connect pins" mode walks pins with the keyboard so wiring does not require a pointer.
- Run, reset and save controls. Reset clears results, not the circuit.
- Results panel: node voltages, element currents and powers, with engineering prefixes through the existing `formatSi` helper, a direction arrow convention, and a persistent line "Simulated values, not physical measurements."
- Empty, loading, invalid and unsupported states are intentional panels, not blank areas or toasts.

### Solver

Modified nodal analysis (MNA), in `src/domain/simulation/`, with no React, Next.js, database or `server-only` imports. The module is pure TypeScript and unit-testable in isolation, matching the boundary rules in `docs/ARCHITECTURE.md`.

Formulation:
- Build nodes from wires and closed switches with a union-find pass, then number them deterministically (sorted by the smallest member key) so results are stable across runs and machines.
- Unknowns: `n - 1` node voltages after removing the reference node, plus one branch current per ideal voltage source.
- Resistor stamps conductance `g = 1/R` into the four node positions.
- A voltage source between positive node `p` and negative node `q` with value `V` adds `+1` and `-1` entries in its row and column and `V` in the right-hand side. Reference-node entries are omitted.
- Solve the dense system with LU decomposition and partial pivoting. Matrix sizes are bounded by the circuit limits below, so a dense solve is the right engineering trade-off and no new dependency is needed.
- After solving, compute the residual and reject a result when `||Ax - b||∞` exceeds `1e-9 * max(1, ||b||∞)`.
- Branch current sign convention: positive current flows out of the source's positive terminal, through the external circuit, back into the negative terminal. Resistor current is positive from pin 1 to pin 2. Power uses the passive sign convention for resistors (always `>= 0` within tolerance) and is negative for a source that delivers energy. Tests pin every one of these conventions to a known circuit so the UI cannot drift from the model.

Validation, each with a plain-language message and an affected element or node:
- No ground symbol.
- A connected group of elements with no conductive path to the reference ("R2 is not connected to ground").
- An unconnected pin (it forms its own node group with no path to the reference).
- Invalid parameter: non-finite, out of range, zero or negative resistance.
- Two ideal voltage sources between the same pair of nodes with different values, detected before solving.
- A singular matrix after elimination, reported as "the voltage sources contradict each other" with the elements involved when the source-consistency check can identify them, and as a generic singularity message otherwise.
- A circuit over the size limits.
- An unsupported element type, or a document from a newer schema version.

If the LED model is approved, add: non-convergence after 50 Newton iterations, and a warning for an LED with no series resistance.

Limits: 200 components, 400 wires, 150 nodes, and a persisted document of at most 256 KB. These are enforced in the document schema and again on the server, so a hand-crafted request cannot exceed them.

UI responsiveness: the solver runs on the main thread in the first increment, and the plan includes a measurement gate. If a 150 node circuit takes more than 16 ms on the reference laptop, the solver moves into a Web Worker with the same pure interface, no UI changes. This avoids adding worker plumbing before it is shown to be needed.

### Persistence

New migration `drizzle/0005_circuit_lab.sql` (the next number after `0004_planned_path_outline`):

- `circuits`: `id` uuid PK, `user_id` text FK to `user` with cascade delete, `title`, `description`, timestamps, index on `user_id`.
- `circuit_versions`: `id` uuid PK, `circuit_id` uuid FK with cascade delete, `version` integer, `document` jsonb, `solver_version` integer, `created_at`, unique `(circuit_id, version)`, index on `circuit_id`. Versions are immutable; saving appends one.
- Loading a circuit reads its highest version. The editor never trusts `document` from the client or the database without re-running the versioned Zod schema.

Server functions live in `src/server/circuits/` and follow the existing access rules: `requireUser` on the page, `getVerifiedUser` in the Server Action, ownership taken from the session and never from the request. Every query filters by `user_id`. No public or shareable circuits in this phase.

Circuit routes: `/circuit-lab` (list of your circuits plus "New circuit") and `/circuit-lab/[id]` (the editor). Both require sign-in, consistent with the existing rule that every app page is private.

### Document schema

A versioned Zod schema, `circuitDocumentSchema`, version 1:

```
{ schemaVersion: 1,
  components: [{ id, type, x, y, rotation, parameters }],
  wires: [{ id, from: { componentId, pin }, to: { componentId, pin } }] }
```

Visual position is presentation only. Connectivity comes exclusively from wires and pin references, as the simulator spec requires. Unknown keys are rejected so a typo cannot silently change behaviour. Grid coordinates are integers in millimetres of schematic space, not pixels, so the same document renders identically at every zoom.

## Decisions needed

| # | Decision | Recommendation | Alternative |
|---|---|---|---|
| 1 | v1 component set | Ground, ideal DC source, resistor, wire, switch. LED as increment 2 inside the phase, after the linear solver is accepted | LED in v1, which delays the editor |
| 2 | Solver strategy | Dense MNA with LU and partial pivoting, hand-written and unit tested, no new dependency | A sparse matrix library; more capable but a dependency and more surface for a 150 node limit |
| 3 | Switch model | Ideal: closed merges nodes, open removes the branch | A small on-resistance, which avoids topology changes but introduces ill-conditioning and a fake resistance value |
| 4 | Worker | Main thread first, with the 16 ms gate and a Worker only if measured slow | Worker from the start |
| 5 | Persistence | Immutable `circuit_versions`, load the latest | Mutable single `document` column, simpler but no history and no safe undo across sessions |
| 6 | Simulation verification (FR-013) | Defer to Phase 4B: lesson-bound exercise specs, tolerance matching and writing `simulation_verified` | Include now, which needs content schema v2, a target-circuit format and new grading rules, and would roughly double this phase |
| 7 | Numeric input | Accept `4.7k`, `10k`, `1M`, `2m2` and plain numbers through a tested parser, store SI | Plain numbers only, which is unfriendly for beginners |
| 8 | Autosave | Explicit save only in Phase 4, with an unsaved-changes guard on navigation | Autosave, which needs conflict and version-dedupe rules |

## Steps

Each step ends with lint, typecheck and its own tests, and can be reviewed on its own.

1. **Document schema and validation.** `circuitDocumentSchema`, limits, id and slug rules, round-trip and rejection tests. No UI.
2. **Netlist and solver core.** Union-find node extraction, MNA assembly, LU with partial pivoting, residual check, measurements, sign conventions. Unit tests for the full matrix in `docs/SIMULATOR_SPEC.md` plus singular and tolerance cases.
3. **Validation and error reporting.** Every error case above, with the element or node it names, and tests that assert the message identifies the right part, not merely that an error occurred.
4. **Read-only renderer.** Render a hard-coded document to SVG with correct symbols, labels and selection, with no editing. This is the smallest visible slice and it validates the coordinate system early.
5. **Editor interactions.** Placement, selection, drag, rotation, parameter editing, wiring, deletion, undo and redo, keyboard paths. Component behaviour tests rather than pixel tests.
6. **Persistence.** Migration, queries, save and load Server Actions, ownership and limits, list page, unsaved-changes guard.
7. **Circuit Lab page.** Replace the static preview with the real editor, measurements panel, validation panel, and the simulated-values label. Runs the solver on demand.
8. **LED increment (if approved).** Piecewise-linear model, Newton iteration, convergence and no-series-resistor warnings, and its own tests.
9. **E2E, accessibility and evidence.** Playwright journeys, keyboard-only pass, `plans/STATUS.md` evidence table.

## Test plan

Unit tests (deterministic, no DOM), mapped to the simulator spec:

| Case | Expected |
|---|---|
| 9 V source and 1 kΩ resistor | 9 mA, 9 V across the resistor, 81 mW |
| Series resistors | Correct total and per-resistor voltages |
| Parallel resistors | Correct equivalent resistance and branch split |
| Voltage divider | Node voltage matches the divider formula |
| Open switch | Zero current in that branch, other branches unaffected |
| Closed switch | Merges nodes, zero volts across the switch |
| Source with no load | Zero current, no singular matrix |
| Missing ground | Named error, no result |
| Floating subcircuit | Named error pointing at the disconnected part |
| Unconnected pin | Named error |
| R = 0, negative and non-finite | Rejected by schema and by solver |
| Two different sources in parallel | Detected before elimination |
| Two sources in a loop that violates KVL | Reported as contradictory sources |
| Singular matrix fallback | Clear error, never `NaN` in the UI |
| Tolerance | A 1 MΩ and a 1 Ω resistor in the same circuit still solve within tolerance |
| Determinism | Identical input gives byte-identical output, including node numbering |
| Document schema | Round-trip preserves the document; unknown keys, bad ids, over-limit sizes rejected |
| Ownership | A user cannot read or save another user's circuit |

Property checks with a fixed seed: random valid series and parallel networks compared against independently computed equivalent resistance, and a KCL residual check on random connected circuits. These catch stamping mistakes that hand-written cases miss.

E2E (Chromium desktop and mobile, production build): build a divider from the palette, run it, read the expected voltage and current with units, save, reload the page, reopen from the list and see the same circuit and results, delete a wire and see a validation error naming the right part, and confirm the simulated-values label is present. Keyboard-only: place, move, connect and delete without a pointer.

## Acceptance criteria

- A learner can build a source, two resistors and a ground, wire them, run, and read node voltage, branch current and power, each with a unit and a direction convention.
- All `docs/SIMULATOR_SPEC.md` validation cases produce a specific, plain-language message naming the affected component or node, and never a raw matrix error or `NaN`.
- The same circuit always produces the same numbers and the same node numbering.
- Results are labelled as simulated everywhere they appear.
- A saved circuit reopens unchanged, and a second account cannot see or modify it.
- The solver module imports nothing from React, Next.js, the database or `server-only`.
- Undo, redo and every editing action work with the keyboard alone.
- Lint, typecheck, unit tests, build and E2E pass, and `plans/STATUS.md` records the evidence.
- The solver is measured on a 150 node circuit, and the main-thread or Worker choice is recorded with the measurement.

## Out of scope

- AC, transient, frequency or nonlinear analysis beyond the optional LED model.
- Capacitors, inductors, current sources and dependent sources.
- Breadboard or physical layout rendering, and any 3D scene integration.
- Public or shareable circuits, collaboration, comments and instructor views.
- Lesson-bound simulation verification and the `simulation_verified` progress write (Phase 4B, Decision 6).
- Import or export formats (SPICE netlists, images, PDF).
- Autosave, templates and example-circuit library. A read-only set of example documents used by lessons can come with Phase 4B.

## Risks

| Risk | Mitigation |
|---|---|
| Sign and node-numbering bugs silently produce plausible but wrong readings | Known-answer tests for every convention, property checks, and a residual check before any result is shown |
| Editor scope grows into a general CAD tool | Hard limits, a fixed component set, and out-of-scope items listed above |
| The solver blocks the UI on large circuits | 150 node cap, the 16 ms measurement gate and a Worker fallback with the same interface |
| Persisted JSONB is trusted | Versioned Zod validation on read and write, with size limits at both ends |
| Progress and catalog expectations get ahead of the code | The dashboard already says simulation verification is coming; this plan keeps that wording until Phase 4B lands |

## Estimate

12 to 18 working days for one developer at the existing quality bar: about 6 to 8 for steps 1 to 3 (schema, solver, validation and tests), 4 to 6 for steps 4 to 7 (renderer, editor, persistence, page), 2 to 4 for the LED increment, and 1 to 2 for E2E and evidence. Increment 2 (LED) can be dropped without affecting the first seven steps.

## Approval requested

1. Approve the phase and its scope, or adjust the component set in Decision 1.
2. Confirm Decisions 2 to 8, especially deferring FR-013 to Phase 4B.
3. Confirm that no new dependency is needed.
4. Confirm the migration name `0005_circuit_lab` and the two new tables.

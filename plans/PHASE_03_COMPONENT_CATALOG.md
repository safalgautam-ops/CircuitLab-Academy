# Phase 03: Component Catalog (approved 2026-12-26, delivered in PR #13)

Covers MVP milestones E (component catalog) and F (3D proof of concept). Requirements: FR-006, FR-007, FR-008.

## Outcome (2026-12-26)
Approved by the owner with a wider scope: very realistic parts, every part taught, and a description on click for all important hardware components. Delivered:
- 20 components instead of 6: resistor, ceramic and electrolytic capacitors, inductor, potentiometer, crystal, rectifier diode, LED, NPN transistor, power MOSFET, linear regulator, 555 timer, SPI flash, tactile switch, relay, AA cell, CR2032, breadboard, jumper wire, pin header.
- Procedural 3D model for every component (not only resistor and LED). Every model part is clickable, glows when selected, is framed by the camera and has an explanation. The part ids live in `src/domain/components/model-parts.ts` and a test keeps the content in step.
- Deviation: no database tables. The catalog has no user data, so it is served from validated content files (`content/components/`). Lesson links resolve from `content/curriculum.ts`. Add tables later if Circuit Lab projects need foreign keys to components.
- Datasheets checked: Vishay 1N4001, Kingbright WP7113ID, Central 2N3904, Infineon IRLZ44N, TI LM340/LM7805, TI NE555, Winbond W25Q32JV, Omron B3F, Abracon ABL. Battery datasheets from Energizer could not be fetched, so battery values use SparkFun and naming conventions only.
- The relay pin layout is a common arrangement, not from a datasheet; the entry says so and tells learners to check the case diagram.

## Objective
A learner can search and browse a small catalog of beginner components and open a detail page with its schematic symbol, pins, properties, an explanation, source references and an interactive 3D model.

## Proposed scope
**Catalog (6 generic component types):** fixed resistor (axial, through-hole), LED (5 mm, through-hole), battery (cell), tactile push-button switch, jumper wire, solderless breadboard. These match the parts used in the upcoming DC lessons and Circuit Lab.

**Detail page:**
- Schematic symbol (SVG; ANSI and IEC variants for the resistor).
- Pins and terminals with their roles (for example, LED anode/cathode and how to identify them).
- Properties, each with a value and unit and either a cited source or the label "varies by part — check the datasheet".
- Plain-language explanation, common mistakes, safety notes.
- References: standards or manufacturer datasheets (every URL link-checked).
- Simulation support: "supported in Circuit Lab" or "not yet modelled". This metadata is kept separate from the electrical models.
- Links to the lessons that use the component.

**Search and browse:** text search plus category filter (passive / sources / switches / prototyping) at `/components?q=&category=`. Server-side, with query input validated by Zod.

**3D proof of concept:**
- A procedural axial resistor whose colour bands are generated from its resistance and tolerance, plus a procedural 5 mm LED.
- No downloaded model files, so there are no asset-licensing questions.
- Lazy-loaded and client-only, so the 3D bundle isn't loaded on other pages.
- Orbit and zoom with mouse, touch and keyboard.
- Falls back to the 2D symbol when WebGL is unavailable, and respects `prefers-reduced-motion`.

**Domain logic (tested):** resistor colour code (IEC 60062 4- and 5-band encode/decode, E-series validation), a component content schema and catalog cross-checks.

## Data-accuracy rules
- Catalog entries describe component **types**. Numbers that vary between manufacturers (for example, LED forward voltage, resistor power rating) are never stated as facts. They appear only as values quoted from a specific linked datasheet (with page reference), or as "varies by part".
- Every datasheet value is checked against the fetched PDF before it's committed.
- Entries start as `reviewStatus: "draft"`, like lessons.

## Data model (new migration)
- `components`: slug, name, category, summary, explanation, review status, symbol id, simulation support, content schema version.
- `component_pins`: component, name, role, description, position.
- `component_properties`: component, key, label, value (SI), display unit, `source_id` (nullable = "varies by part").
- `component_sources`: component, title, publisher, URL, kind (standard/datasheet/reference), optional page note.
- `component_models`: component, kind (`procedural`), generator id, licence/source note.
- `lesson_components`: lesson ↔ component link table.

Seeded from `content/components.ts` with the existing seed script (idempotent).

## New dependencies (need approval)
| Package | Version | Why |
|---|---|---|
| three | 0.187.x | 3D rendering |
| @react-three/fiber | 9.8.x | React renderer for three (peer: react ≥19 <19.4; we're on 19.3.1) |
| @react-three/drei | 10.7.x | Orbit controls, environment helpers |
| @types/three (dev) | 0.187.x | Types |

Risk: fiber's React range stops at 19.3, so a future React 19.4 upgrade waits for a fiber release.

## Steps
1. Domain: colour code + component schema + catalog checks, with unit tests.
2. Content: 6 component entries; datasheet values verified against fetched PDFs.
3. DB schema, migration and seed extension.
4. Catalog page with search and filter; detail page with symbol, pins, properties, sources.
5. 3D viewer (lazy, fallback, reduced motion) for resistor and LED.
6. Lesson ↔ component links (Ohm's law → resistor, etc.).
7. E2E: search, filter, detail page, 3D fallback (WebGL disabled), keyboard access.

## Acceptance criteria
- Search by name/keyword and filter by category return the expected components; empty results show a clear message.
- Each detail page shows symbol, pins, properties (with source or "varies by part"), explanation and references.
- No unsourced manufacturer-specific numbers in content (enforced by schema: numeric properties need a source or an explicit "varies" flag).
- Resistor 3D bands match the colour code for the displayed value (unit-tested encoder; visual check).
- The 3D viewer is lazy-loaded (not in the catalog page bundle), works with keyboard, and falls back to the 2D symbol without WebGL.
- Lint, typecheck, unit tests, build and e2e pass.

## Out of scope
Uploaded/scanned 3D assets, breadboard wiring in 3D, component comparison, user-contributed components, Circuit Lab placement (Phase 4).

## Decisions needed
1. Approve the four 3D dependencies.
2. Approve the 6-component starter set (or adjust).
3. Procedural 3D models only for now (recommended) versus sourcing licensed model files.

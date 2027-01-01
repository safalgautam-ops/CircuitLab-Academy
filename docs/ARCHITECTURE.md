# Architecture

## Approach
Use a modular monolith. Keep the first deployment and operational model simple. Split services only when a demonstrated scaling, isolation or ownership need exists.

## Proposed stack
- Next.js App Router, React, TypeScript.
- Tailwind CSS, shadcn/ui.
- Three.js, React Three Fiber, Drei.
- PostgreSQL, Drizzle ORM.
- Better Auth, after checking current docs and version compatibility.
- Zod validation.
- Vitest and Playwright.
- Docker Compose for local PostgreSQL.
- Bun as package manager, Node-compatible runtime.

## Logical modules
- identity: authentication, profiles, authorization.
- learning: paths, courses, modules, lessons, prerequisites.
- content: lesson blocks, media and references.
- assessment: quizzes, attempts, scoring.
- components: component metadata, pins, datasheets and models.
- circuits: projects, versions, topology and validation.
- simulation: independent electrical model and solver.
- progress: objective status and verification evidence.
- notebook: learner notes and saved work.

## Boundary rules
- UI must not contain electrical solver algorithms.
- Solver package must not import React or Next.js.
- Database access belongs behind server-side data-access functions.
- Validate route inputs and persisted JSON with schemas.
- Keep component specifications separate from display metadata.
- Use Web Worker for solver workloads when browser responsiveness requires it.
- Use API routes/server actions only as application transport, not as the domain layer.

## Initial repository direction
A single Next.js app is acceptable for the MVP. Extract reusable domain packages only when there is a clear boundary:
- packages/electronics-core
- packages/circuit-engine
- packages/component-library
- packages/shared-types

Do not create empty packages solely to match a diagram.

## Decisions requiring validation
- Exact Next.js/React/Drizzle/Better Auth versions.
- Bun compatibility of all selected packages.
- Auth session and account model.
- Circuit graph representation and solver matrix strategy.
- 3D asset format, licensing and delivery.
- Lesson content schema and versioning.

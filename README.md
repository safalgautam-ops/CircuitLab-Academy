# CircuitLab Academy

CircuitLab Academy is an interactive learning platform for electronics and embedded systems. It combines structured lessons, graded checkpoints, saved learning progress, and a reference catalog of interactive 3D component models.

## Current status

The project is under active development. The app offers ten learning paths with 217 lessons across 48 courses, 66 modules, 754 checkpoint questions and 1,330 key terms:

1. **Electronics Foundations** (43 lessons): circuit fundamentals, semiconductors, digital logic, power and analog electronics, measurement, practical bench skills, AC fundamentals, and EMC and signal integrity.
2. **Embedded C Programming** (39 lessons): C and memory fundamentals through direct RP2350 hardware programming, interrupts, DMA, watchdogs, and an introductory FreeRTOS lab.
3. **Embedded Systems** (19 lessons): microcontroller anatomy, clocks and reset, I/O limits, power and sleep, boot, flash storage, firmware updates, radio fundamentals, and Wi-Fi and BLE for connected devices.
4. **Communication Protocols** (16 lessons): serial links, UART, SPI, I2C, JTAG, SWD, USB and CAN.
5. **Hardware Debugging and Instrumentation** (16 lessons): safe bench practice, oscilloscopes, logic analysers, SWD and JTAG probes, and a fault-finding method.
6. **PCB Design and Hardware Reverse Engineering** (16 lessons): reading a board, identifying parts, tracing nets, KiCad schematic capture, routing and ordering a PCB.
7. **Hardware Cybersecurity** (18 lessons): threat modelling, firmware extraction and analysis, debug interfaces, bootloader weaknesses, secure boot, signed updates, side channels and fault injection.
8. **Electronics Simulation** (16 lessons): what a simulation is for, SPICE analyses and device models, time step and convergence, AC and mixed-signal work, tolerance and Monte Carlo, thermal and signal-integrity models, and where the bench takes over.
9. **Hardware Hacking Lab** (16 lessons): rules and consent, teardown, debug ports, SPI flash and firmware images, SWD, fault injection, side channels, bootloader abuse, bus replay, patching, physical and radio targets, reporting, and hardening.
10. **PCB Design and Layout** (18 lessons): stackup, return paths, current capacity, controlled impedance, high-speed routing, placement, power distribution, vias, DFM, EMC-aware layout, thermal design, testability, fab outputs and review.

Lessons include diagrams, worked reasoning and examples, and checkpoints are graded on the server. Signed-in learners can track progress from their dashboard. The component catalog contains 32 reference entries with interactive, code-built 3D models and accessible text descriptions.

This is an early-stage project, not a finished production service. The 167 lessons outside the three newest paths are marked as drafts pending technical review; the 50 lessons of Electronics Simulation, Hardware Hacking Lab and PCB Design and Layout are reviewed. The Circuit Lab and Hardware Hacking Lab pages are previews: circuit simulation, hands-on lab activities and automated firmware exercises are not implemented. Account email verification and password reset are also not available yet. Continuous integration runs lint, typecheck, unit tests, a production build and Playwright end-to-end tests on every push.

## Technology

- Next.js 16, React 19, and TypeScript
- PostgreSQL with Drizzle ORM and committed SQL migrations
- Better Auth for email-and-password accounts
- Bun for package management and scripts
- Vitest unit tests and Playwright end-to-end tests

## Run locally

### Prerequisites

- [Bun](https://bun.sh/) 1.4.4 or newer
- Node.js 20.12 or newer
- Docker with Docker Compose v2 (for local PostgreSQL)

### Setup

```bash
bun install
cp .env.example .env
```

Generate a local authentication secret and set `BETTER_AUTH_SECRET` in `.env`:

```bash
openssl rand -base64 32
```

The example environment file contains local-only database defaults. Do not use those defaults or commit real secrets in a deployed environment. Then start the database, apply migrations, and seed the curriculum:

```bash
bun run db:setup
bun run dev
```

Open <http://localhost:3000>. The health endpoint at <http://localhost:3000/api/health> reports application and database status. Docker Compose here is for local development; production deployment is not configured by this repository.

## Common commands

| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run start` | Serve a production build |
| `bun run lint` | Run ESLint |
| `bun run typecheck` | Generate Next.js route types and run TypeScript checks |
| `bun run test` | Run unit tests with Vitest |
| `bun run test:e2e` | Run Playwright end-to-end tests; local database setup is required |
| `bun run check` | Run lint, typecheck, and unit tests |
| `bun run db:up` / `bun run db:down` | Start or stop the local PostgreSQL service |
| `bun run db:migrate` | Apply pending database migrations |
| `bun run db:seed` | Load or update curriculum data (idempotent) |
| `bun run db:setup` | Start PostgreSQL, apply migrations, and seed curriculum |
| `bun run db:generate -- --name <name>` | Generate a migration from `src/server/db/schema/`; review generated SQL before committing |
| `bun run db:studio` | Open Drizzle Studio |
| `bun run content:check-links` | Check external lesson and catalog references |
| `bun run content:check-code` | Check code blocks in lesson content |

Install the Chromium browser for Playwright when running end-to-end tests for the first time:

```bash
bunx playwright install chromium
```

## Accounts and access

The landing page and sign-in/sign-up pages are public. Learning, dashboard, and catalog pages require an account. Configure `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` in `.env`; the application validates its server configuration at startup. Email verification and password reset are not implemented yet.

## Repository structure

```text
src/app/                 App routes, including learning, catalog, labs, and API health
src/components/          Shared interface, lesson, auth, and 3D components
src/domain/              Framework-independent learning, grading, and electronics logic
src/server/              Database, authentication, and learning services
content/                 Validated curriculum and component catalog source
scripts/                 Curriculum seeding and content checks
drizzle/                 SQL migrations
tests/unit/              Vitest tests
tests/e2e/               Playwright tests
```

Lesson and catalog source is validated before use. To change curriculum content, edit the relevant files under `content/`, then run `bun run db:seed` to update the local database.

# CircuitLab Academy

Interactive electronics and hardware-security learning platform.

## Project status
Early development. Implemented: accounts, learning paths, lesson viewer with interactive content, checkpoints with server-side grading, saved progress, and a component catalog with interactive 3D models. Circuit Lab and simulation are upcoming.

## Prerequisites
- [Bun](https://bun.sh) ≥ 1.4 (package manager and script runner)
- Node.js ≥ 20.12 (Next.js runtime)
- Docker with Compose v2 (local PostgreSQL)

## First-time setup
```bash
bun install
cp .env.example .env                 # local development defaults only
# set BETTER_AUTH_SECRET in .env:     openssl rand -base64 32
bun run db:setup                     # start PostgreSQL, apply migrations, seed the curriculum
bunx playwright install chromium     # only needed for end-to-end tests
```

## Development
```bash
bun run dev                          # http://localhost:3000
curl -s localhost:3000/api/health    # {"status":"ok","database":{"status":"ok",...}}
```

## Commands
| Command | Purpose |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` / `bun run start` | Production build / serve it |
| `bun run lint` | ESLint |
| `bun run typecheck` | Generate route types and run `tsc --noEmit` |
| `bun run test` | Vitest unit tests |
| `bun run test:e2e` | Playwright tests (builds and serves the app on port 3100; needs `db:setup` first) |
| `bun run check` | lint + typecheck + unit tests |
| `bun run db:up` / `db:down` | Start / stop local PostgreSQL (data kept in a Docker volume) |
| `bun run db:generate -- --name <name>` | Generate a migration from `src/server/db/schema.ts` (review the SQL before committing) |
| `bun run db:migrate` | Apply pending migrations |
| `bun run db:seed` | Load/update curriculum from `content/curriculum.ts` (idempotent) |
| `bun run db:setup` | `db:up` + `db:migrate` + `db:seed` |
| `bun run db:studio` | Drizzle Studio |
| `bun run content:check-links` | Check that every video, reference and datasheet linked from the lessons and the component catalog still resolves |

## Access and sessions
Everything except the landing page and the sign-in and sign-up pages requires an account. Accounts use email and password; email verification and password reset are not built yet.

A session has two HttpOnly cookies. The session token is the long-lived credential, backed by a database row, valid for 7 days and extended at most once a day while you use the app. Next to it sits a signed copy of the session that lasts 5 minutes; reads trust it until it expires, and it is then re-issued from the database. The app refreshes it in the background while a page is open.

Requests for app pages without a session cookie are redirected to sign-in by `src/proxy.ts`. That is only a first filter: every protected page checks the session on the server before rendering anything, and Server Actions that save progress check it against the database, so a signed-out or revoked session cannot write data.

## Component catalog
The catalog at `/components` covers 20 common parts, from resistors and LEDs to an SPI flash chip. Each part has a 3D model built in code from simple shapes, with no downloaded model files. Every piece of a model (leads, bands, pins, notch, internal parts) can be clicked to show what it is, and the same explanations are available from a list that works with the keyboard and without WebGL. The 3D viewer loads only on detail pages.

Entries live in `content/components/` and are validated with Zod. A unit test checks that each entry explains exactly the clickable parts of its model. Values are labelled by where they come from: quoted from a linked datasheet or reference, true by definition, or varying by part. The catalog is read-only reference content, so it is served from the validated files rather than the database.

## Layout
```
src/app/                 routes: / (landing), (auth)/ sign-in and sign-up, (app)/ signed-in pages
src/proxy.ts             redirects signed-out requests for app pages to sign-in
src/app/api/health/      health check (app + database)
src/components/          layout shell, shared components, shadcn/ui in components/ui
src/domain/              framework-independent logic: electronics calculations, content schema, grading, progress
src/lib/                 framework-light helpers (env schema, navigation, safe redirects, auth client)
src/server/              server-only: db (schema, client), auth (Better Auth), learning (queries, actions)
content/                 authored curriculum (validated before seeding) and component catalog
scripts/                 operational scripts (seed, link check)
drizzle/                 committed SQL migrations
tests/unit, tests/e2e    Vitest and Playwright tests
```

Next.js 16 has breaking changes versus older versions; see the bundled docs in `node_modules/next/dist/docs/`.

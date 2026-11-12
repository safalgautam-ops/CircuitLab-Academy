# CircuitLab Academy

Interactive electronics and hardware-security learning platform.

## Project status
Early development. Implemented: accounts, learning paths, lesson viewer with interactive content, checkpoints with server-side grading, and saved progress. Component catalog, Circuit Lab and simulation are upcoming.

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

## Layout
```
src/app/                 routes: / (landing) and (app)/ dashboard, learn, components, circuit-lab
src/app/api/health/      health check (app + database)
src/components/          layout shell, shared components, shadcn/ui in components/ui
src/domain/              framework-independent logic: electronics calculations, content schema, grading, progress
src/lib/                 framework-light helpers (env schema, navigation, safe redirects, auth client)
src/server/              server-only: db (schema, client), auth (Better Auth), learning (queries, actions)
content/                 authored curriculum (validated before seeding)
scripts/                 operational scripts (seed)
drizzle/                 committed SQL migrations
tests/unit, tests/e2e    Vitest and Playwright tests
```

Next.js 16 has breaking changes versus older versions; see the bundled docs in `node_modules/next/dist/docs/`.

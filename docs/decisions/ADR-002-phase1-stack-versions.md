# ADR-002: Phase 1 Stack Versions and Pins

- Status: Accepted
- Date: 2026-12-16

## Context
Phase 1 required confirming current versions and compatibility (ARCHITECTURE.md, "Decisions requiring validation"). Versions were checked against the npm registry on 2026-12-16.

## Decision
| Area | Version | Note |
|---|---|---|
| Next.js | 16.4.5 | App Router; `cacheComponents` and `partialPrefetching` enabled (create-next-app defaults); Turbopack with `@tailwindcss/turbopack` |
| React / React DOM | 19.3.1 | |
| TypeScript | ~6.0.3 | **Pinned below latest (7.0.x).** `typescript-eslint`, used by `eslint-config-next`, supports `<6.1.0` |
| ESLint | 9.x | **Pinned below latest (10.x).** `eslint-plugin-react`, `-import` and `-jsx-a11y` peer ranges stop at ESLint 9 |
| Tailwind CSS | 4.x | |
| shadcn/ui | CLI 4.23.0, `radix` base, `new-york` style | Generated components use the official `cn` package (shadcn-ui/cn) |
| Drizzle ORM / Kit | ~0.45.4 / ~0.31.11 | 1.0 is still RC; revisit when stable |
| PostgreSQL driver | postgres (postgres.js) ~4.1.0 | Works under Node and Bun |
| PostgreSQL | `postgres:18-alpine` (Docker, local only) | |
| Zod | 4.x | |
| Vitest | 5.x | |
| Playwright | ~1.65.0 | Chromium only for now |
| Better Auth | deferred to Phase 2 | |

Runtime: Bun 1.4 is the package manager and script runner; Next.js itself runs on Node (`engines.node >= 20.12`), which keeps Node compatibility.

## Consequences
- TypeScript and ESLint lag the latest majors; revisit when the lint plugin peer ranges widen.
- Cache Components changes rendering rules: request-time data needs `<Suspense>` or `await connection()`; see `node_modules/next/dist/docs/`.

## Revisit when
Lint plugin peers support ESLint 10 / TypeScript ≥ 6.1, Drizzle 1.0 is stable, or a dependency advisory requires an upgrade.

# ADR-003: Authentication and Curriculum Storage for Phase 2

- Status: Accepted (pending owner review)
- Date: 2026-12-17

## Context
Phase 2 needs learner identity, curriculum data, assessments and persisted progress. ARCHITECTURE.md proposed Better Auth subject to a compatibility review, and DATABASE.md proposed curriculum tables in PostgreSQL.

## Decision
- **Better Auth 1.7.18** with the Drizzle adapter and email/password only. Peer ranges were checked: next ^16, drizzle-orm ^0.45.2, vitest ^5. Telemetry is disabled explicitly (it defaults to off). Rate limiting is on: 100 requests per 60 s globally and 10 per 60 s for sign-in/sign-up, held in memory.
- Auth tables were generated with Better Auth's own Drizzle generator. Drizzle 1.0 relation helpers were removed because the project uses drizzle-orm 0.45.
- **Curriculum is stored in PostgreSQL** and seeded from `content/curriculum.ts`. Content is validated with versioned Zod schemas both when seeded and when read. Lesson bodies are structured blocks, not HTML.
- **Grading is server-side** (Server Action). Answer keys never reach the client before grading.
- Auth and DB clients are created lazily, so the build does not need secrets or a database.

## Consequences
- In-memory rate limiting does not hold across multiple instances. Switch to database or secondary storage before horizontal scaling.
- Without email verification, account existence can be inferred from sign-up responses. Address this together with mail delivery.
- Content changes require running `bun run db:seed`. The seed script never deletes lessons or assessments, so learner progress is preserved.

## Revisit when
Mail delivery is available, OAuth is requested, the app runs more than one instance, or instructor-authored content needs a CMS.

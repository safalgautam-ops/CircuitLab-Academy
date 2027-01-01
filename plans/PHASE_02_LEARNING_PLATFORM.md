# Phase 02: Learning Platform

Covers MVP milestones B (database and identity), C (curriculum and lesson viewer) and D (assessment and progress).

## Objective
A learner can create an account, browse learning paths, read a lesson with interactive content, pass a checkpoint and see verified progress saved.

## Decisions (owner asked to complete Phase 2; defaults recorded for review)
| Decision | Choice | Alternatives considered |
|---|---|---|
| Authentication | Better Auth 1.7, email + password, DB sessions (7 days) | OAuth providers (need app registration/secrets); magic links (need mail delivery) |
| Email verification | Off — no mail delivery yet | Required verification (blocked on mail infrastructure) |
| Curriculum storage | PostgreSQL, seeded from typed content files (`content/curriculum.ts`) validated with Zod | Content-only in Git (no DB tables); CMS |
| Lesson body format | Structured JSON blocks (paragraph, list, callout, equation, diagram, interactive) — no raw HTML/MDX | MDX (code execution and sanitisation concerns) |
| Answer keys | Stored server-side in `questions.definition`; stripped by `toPublicQuestion` | Client-side grading (leaks answers) |
| Retry feedback | Correct/incorrect only on failure; explanations and answers after passing | Always reveal (makes "theory verified" trivially gameable) |
| Progress model | Per-lesson verification status; forward-only; opening = Learning, passing = Theory verified | Objective-level evidence (deferred) |
| Prerequisites | Advisory (shown with status), not enforced | Hard locks |
| Anonymous access | Read lessons; quizzes and progress require sign-in | Sign-in wall |
| Rendering | Partial prerendering; DB/session reads stream behind `<Suspense>` | `use cache` (would require DB at build) |

## Delivered
1. Domain logic (`src/domain`): content schema, curriculum cross-checks, grading, verification status, Ohm's law and SI formatting.
2. Database: Better Auth tables + learning tables (`drizzle/0001_learning_platform.sql`).
3. Seed script (`bun run db:seed`), idempotent, never deletes lessons/assessments.
4. Auth: `/api/auth/*`, sign-in/sign-up pages, user menu, safe `?next=` redirects.
5. Learn: path list, path outline with per-lesson status, lesson viewer (objectives, prerequisites, blocks, diagrams, calculator, references, checkpoint, previous/next).
6. Checkpoints graded server-side; attempts stored; progress updated in a locked transaction.
7. Dashboard: summary, next lesson, per-lesson status.
8. Seed content: Electronics Foundations → DC Circuit Fundamentals → 3 lessons with checkpoints (draft review status). Five other paths listed as planned.

## Acceptance criteria
- Learner can sign up, sign in and sign out; wrong credentials give a generic error.
- Paths, courses, modules and lessons are browsable; planned paths are labelled and not linked.
- Lesson page renders objectives, prerequisites, content blocks, diagrams, interactive calculator and references.
- Checkpoint answers are never present in the page before grading.
- Passing a checkpoint marks the lesson Theory verified; failing never downgrades.
- Progress persists across sessions and appears on the dashboard.
- Lint, typecheck, unit tests, build and e2e tests pass.

## Out of scope / follow-up
- Email verification, password reset, account deletion UI (need mail delivery and a data-retention decision).
- Objective-level evidence (`learning_milestones`), notes, profiles.
- Electronics review of draft lesson content.
- Unknown lesson URLs render the not-found UI but return HTTP 200 (streamed response); revisit with `generateStaticParams` or a pre-check.

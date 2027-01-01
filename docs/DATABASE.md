# Database Design

Use PostgreSQL. Use Drizzle migrations committed to Git. Keep migrations append-only and review generated SQL before applying to shared environments.

## Initial entities
- users: authentication identity.
- profiles: public display preferences and optional biography.
- learning_paths: curated learning sequence.
- courses: course metadata and path membership.
- modules: ordered course sections.
- lessons: ordered learning units and content version.
- lesson_resources: datasheets, diagrams and external references.
- components: canonical component metadata.
- component_models: 3D asset metadata and licensing/source.
- circuits: owner, title, description and current version.
- circuit_versions: immutable circuit topology snapshots.
- assessments: quiz/checkpoint definitions.
- questions: question content and answer schema.
- assessment_attempts: learner responses, score and timestamps.
- lesson_progress: learner status and completion.
- learning_milestones: objective-level verification status.
- lab_submissions: simulation/physical evidence and result metadata.
- user_notes: private learner notes.

## Relationships
- A path contains courses; courses contain modules; modules contain lessons.
- Lessons may reference resources and assessments.
- Assessments contain questions and receive attempts from users.
- Users own progress, attempts, notes, circuits and submissions.
- A circuit has many immutable versions.
- Components may have multiple model assets and source references.

## Circuit snapshot
Store a versioned JSONB topology document. Include schemaVersion, nodes, components, connections, parameter values and units. Validate with a versioned Zod schema before use. Never trust arbitrary JSONB as valid solver input.

## Data integrity
- Use foreign keys and appropriate delete behavior.
- Add unique constraints for slugs and ordered membership where appropriate.
- Index foreign keys and common filters.
- Use timestamps consistently.
- Store canonical numeric values in SI units where practical; store display units separately.
- Store assessment answer keys server-side, not in public lesson payloads.
- Do not store secrets or unnecessary sensitive data.

## Implemented (Phase 2, migration `0001_learning_platform`)
- Auth (Better Auth): `user`, `session`, `account`, `verification`. Text ids; sessions and accounts cascade on user delete.
- Curriculum: `learning_paths`, `courses`, `modules`, `lessons` (blocks and objectives as JSONB with `content_schema_version`), `lesson_prerequisites`, `lesson_resources`.
- Assessment: `assessments` (one per lesson), `questions` (`definition` JSONB holds the answer key; server-only), `assessment_attempts`.
- Progress: `lesson_progress` (PK user + lesson, `verification_status` enum, forward-only updates under a row lock).
- Delete behaviour: user deletion cascades to attempts and progress. Lessons are `restrict`ed against module deletion to protect progress.
- Not yet implemented: `profiles`, `learning_milestones`, `lab_submissions`, `user_notes`, components, circuits.

## Open decisions
Finalize exact columns, enums, indexes and cascade behavior after reviewing the MVP user journeys and auth library requirements.

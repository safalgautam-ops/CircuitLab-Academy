# Requirements

Priorities: P0 = required for first usable release; P1 = next; P2 = later.

## P0 functional requirements
- FR-001 Landing page explains the platform and learning paths.
- FR-002 Learner can browse paths, courses, modules and lessons.
- FR-003 Lesson page supports text, diagrams, callouts, embedded interactive content and resources.
- FR-004 Learner can complete supported quizzes and see feedback.
- FR-005 Progress is persisted per learner and lesson.
- FR-006 Learner can search and browse component catalog.
- FR-007 Component detail includes symbol/image/model, pins, properties, explanation and source references.
- FR-008 Learner can inspect an available 3D model.
- FR-009 Circuit editor supports a small defined set of components and wires.
- FR-010 Circuit solver calculates supported DC results and reports invalid/unsupported circuits.
- FR-011 Learner can inspect node voltage and branch current.
- FR-012 Learner can save and reopen circuit projects.
- FR-013 Checkpoints distinguish theory and simulation verification.

## P1
- Personal notebook and notes.
- Shareable public circuit projects.
- More components and circuit models.
- Hardware board explorer for Pico and ESP32 families.

## P2
- Protocol visualizers and interactive timing diagrams.
- Embedded C playground with isolated execution.
- Physical hardware agent and evidence capture.
- Community projects and instructor publishing.
- Advanced firmware and hardware-security labs.

## Non-functional requirements
- Responsive desktop-first engineering workspace with mobile-friendly learning pages.
- Accessible keyboard navigation and sensible contrast.
- Strict TypeScript and runtime validation at boundaries.
- Secure authentication and authorization.
- No secrets committed to source control.
- Unit tests for domain calculations; browser tests for critical journeys.
- Performance-conscious 3D loading and lazy loading.
- Content and component data have traceable sources.

## Acceptance
A requirement is complete only when implementation, tests, documentation and observable acceptance criteria are satisfied.

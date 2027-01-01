# ADR-001: Use a Modular Monolith for the MVP

- Status: Proposed
- Date: 2026-11-05

## Context
The product is early, developed initially by one developer, and its domain boundaries are still being validated. Microservices would add deployment, observability, networking and data consistency costs before there is a demonstrated need.

## Decision
Use one Next.js application and PostgreSQL deployment, organized into clear domain modules. Keep the circuit engine framework-independent and separately testable. Extract packages only when a real reuse or isolation boundary exists.

## Consequences
Positive:
- Simpler local development and deployment.
- Easier transactions and data ownership.
- Lower operational overhead.
- Clear path to extraction if a module later needs independent scaling.

Negative:
- Requires discipline to preserve module boundaries.
- A single deployment can couple release cycles.
- Heavy simulation or code execution must be isolated separately when introduced.

## Revisit when
A module has distinct scaling, security isolation, runtime, or team ownership requirements.

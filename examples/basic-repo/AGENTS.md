# Intent Ledger Agent Rules

## Core Rule

Do not implement non-trivial code changes unless there is an active intent under `specs/active`.

## Required Flow

For every feature, bugfix, refactor, infrastructure change, or behavior change:

1. Find the relevant intent under `specs/active`.
2. Read `intent.yml`.
3. Read `spec.md`.
4. Read `acceptance.md`.
5. Read `plan.md`.
6. Read `tasks.md`.
7. Implement only the listed scope.
8. Add or update tests.
9. Update task checkboxes if appropriate.
10. Report any drift between implementation and the intent.

## Do Not

- Do not invent requirements not present in the spec.
- Do not silently change acceptance criteria.
- Do not delete intent files.
- Do not skip tests unless `tests.md` explicitly explains why.
- Do not include unrelated refactors in a feature change.
- Do not make broad architecture changes without recording them in `decisions.md` or an ADR.

## Drift Handling

If implementation requires changing the original intent:

1. Stop implementation.
2. Update `spec.md`, `acceptance.md`, or `plan.md`.
3. Explain the reason in `decisions.md`.
4. Continue only after the intent is internally consistent.

## Final Response Format

When completing implementation, summarize:

- Intent ID
- Files changed
- Tasks completed
- Tests added or updated
- Spec drift found
- Open risks

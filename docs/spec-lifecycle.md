# Spec Lifecycle

This document describes the lifecycle of an intent from creation to archival.

## Stages

```
draft → reviewed → active → implemented → verified → archived
```

### draft

The initial state when an intent is created with `intent new`. The spec is a work in progress. It has not been reviewed and should not be implemented yet.

**Who sets this:** Automatically set on creation.

**What should be done:** Fill in `spec.md`, `acceptance.md`, `plan.md`, `tasks.md`, and `decisions.md`.

### reviewed

The spec has been reviewed by at least one other person (or the author has done a structured self-review). The problem statement, goals, non-goals, and acceptance criteria are considered complete.

**Who sets this:** `intent promote <id> reviewed`

**What should be done:** Confirm `spec.md` has all required sections. Confirm `acceptance.md` has concrete, testable criteria.

### active

Implementation has begun. The intent is being worked on right now.

**Who sets this:** `intent promote <id> active`

**What should be done:** Begin implementation. Update `tasks.md` checkboxes as work progresses. Record architectural decisions in `decisions.md`.

### implemented

All tasks are complete and the code has been written. Tests are passing. The implementation is ready for verification.

**Who sets this:** `intent promote <id> implemented`

**What should be done:** Run `intent check`. Review that all acceptance criteria have been addressed. Confirm no spec drift exists or is documented.

### verified

The implementation has been verified against the acceptance criteria. A human has confirmed the feature or bugfix behaves as specified.

**Who sets this:** `intent promote <id> verified`

**What should be done:** Mark the intent for archival. Update `decisions.md` with any final observations.

### archived

The intent is complete and has been moved to `specs/archived/`. It is preserved for historical reference.

**Who sets this:** `intent archive <id>`

**What should be done:** Nothing further. The folder is a permanent record.

## Lifecycle Commands

```bash
# Create intent (status: draft)
intent new "user authentication" --type feature --risk high

# Mark as reviewed
intent promote 001 reviewed

# Mark as active (implementation started)
intent promote 001 active

# Mark as implemented
intent promote 001 implemented

# Mark as verified
intent promote 001 verified

# Archive (moves to specs/archived/)
intent archive 001
```

## Checking Current Status

```bash
# Show active intents
intent status

# Show all intents including archived
intent status --all

# Output as JSON
intent status --json
```

## Validation at Each Stage

At any point, `intent check` will validate that:

- All required files exist
- `intent.yml` has valid fields
- `spec.md` has required sections (`## Problem`, `## Goal`, `## Non-goals`, `## Constraints`)
- `acceptance.md` has at least one checklist item
- `tasks.md` has at least one checkbox
- `decisions.md` exists
- `tests.md` exists

Run `intent check` in CI to enforce that merged code always has valid specs.

## ADRs and Decisions

For decisions that affect the entire codebase (not just a single intent), create an Architecture Decision Record in `docs/adr/`:

```
docs/
  adr/
    001-use-postgresql.md
    002-monorepo-structure.md
```

Reference these ADRs from the relevant intent's `decisions.md`:

```markdown
## Decision Log

### Decision 1: Use PostgreSQL

See: docs/adr/001-use-postgresql.md
```

## Drift Handling

If during implementation you discover the spec is wrong or incomplete:

1. Stop implementation
2. Update `spec.md`, `acceptance.md`, or `plan.md`
3. Explain the reason in `decisions.md`
4. Re-promote the intent to `reviewed` if significant changes were made
5. Continue implementation only after the intent is internally consistent

This ensures the spec always reflects reality at the time of implementation, and the `decisions.md` captures why the spec changed.

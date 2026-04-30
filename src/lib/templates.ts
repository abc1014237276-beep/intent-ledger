export interface TemplateVars {
  id: string;
  title: string;
  owner: string;
  created_at: string;
  type: string;
  risk: string;
  status: string;
}

export function render(template: string, vars: TemplateVars): string {
  return template
    .replace(/\{\{id\}\}/g, vars.id)
    .replace(/\{\{title\}\}/g, vars.title)
    .replace(/\{\{owner\}\}/g, vars.owner)
    .replace(/\{\{created_at\}\}/g, vars.created_at)
    .replace(/\{\{type\}\}/g, vars.type)
    .replace(/\{\{risk\}\}/g, vars.risk)
    .replace(/\{\{status\}\}/g, vars.status);
}

export const DEFAULT_INTENT_YML = `id: "{{id}}"
title: "{{title}}"
status: "{{status}}"
owner: "{{owner}}"
created_at: "{{created_at}}"
type: "{{type}}"
risk: "{{risk}}"

linked_issues: []
linked_prs: []
related_adrs: []

required_checks:
  - spec-reviewed
  - acceptance-defined
  - tasks-defined
  - tests-defined
  - implementation-linked
`;

export const DEFAULT_SPEC_MD = `# {{id}} {{title}}

## Problem

Describe the user or engineering problem this intent solves.

## Goal

Describe the desired outcome.

## Non-goals

List what is explicitly out of scope.

-

## User Stories

### Story 1

As a ..., I want ..., so that ...

## Constraints

List product, technical, security, performance, compatibility, or business constraints.

-

## Open Questions

-
`;

export const DEFAULT_ACCEPTANCE_MD = `# Acceptance Criteria

## Functional Behavior

- [ ]

## Edge Cases

- [ ]

## Security / Privacy

- [ ]

## Performance

- [ ]

## Manual Verification

- [ ]
`;

export const DEFAULT_PLAN_MD = `# Implementation Plan

## Approach

Describe the implementation approach.

## Files / Modules Likely Affected

-

## Data Model Changes

None yet.

## API / Contract Changes

None yet.

## Migration Plan

None yet.

## Risks

-

## Rollback Plan

Describe how to safely revert or disable this change.
`;

export const DEFAULT_TASKS_MD = `# Tasks

## Phase 1: Preparation

- [ ] Review spec.md
- [ ] Review acceptance.md
- [ ] Identify affected files

## Phase 2: Implementation

- [ ]

## Phase 3: Tests

- [ ] Add or update tests
- [ ] Verify acceptance criteria

## Phase 4: Review

- [ ] Confirm implementation matches spec.md
- [ ] Confirm behavior matches acceptance.md
- [ ] Update decisions.md if architecture changed
`;

export const DEFAULT_DECISIONS_MD = `# Decisions

## Decision Log

Record important implementation or product decisions here.

### Decision 1: No major decisions yet

## Context

N/A

## Decision

N/A

## Alternatives Considered

N/A

## Consequences

N/A
`;

export const DEFAULT_TESTS_MD = `# Test Plan

## Automated Tests

- [ ] Unit tests
- [ ] Integration tests
- [ ] Acceptance tests

## Manual Tests

- [ ]

## Not Tested

Document anything intentionally not tested and why.
`;

export const DEFAULT_CONFIG_YML = `version: "1"
project: ""
specs_dir: "specs"
docs_dir: "docs"
`;

export const DEFAULT_AGENTS_MD = `# Intent Ledger Agent Rules

This file defines how AI coding agents should interact with this repository.
There are two modes: **Spec Mode** (writing specs from requirements) and **Implement Mode** (implementing from specs).

---

## Mode 1: Spec Mode — "I have a requirement, write the spec"

**Trigger:** The user gives a natural language requirement and asks you to create an intent.

### Spec Mode Flow

1. Run \`intent new "<title>" --type <type> --risk <risk>\` to create the intent folder.
2. Read the generated files in \`specs/active/<id>-<slug>/\`.
3. Fill in every file based on the user's requirement using the guidelines below.
4. Run \`intent check\` to confirm all files are valid.
5. Show the user a summary of what was written and ask for confirmation before any implementation begins.

### How to Fill Each File

**spec.md**
- \`## Problem\` — What pain or gap does this solve? Be specific. One paragraph.
- \`## Goal\` — The desired end state. What is true when this is done?
- \`## Non-goals\` — At least 2 things explicitly out of scope. Prevents scope creep.
- \`## User Stories\` — At least one "As a X, I want Y, so that Z" story.
- \`## Constraints\` — Technical, security, performance, or business constraints. Be concrete (e.g. "must respond in < 200ms", "must not store PII in logs").
- \`## Open Questions\` — Anything unclear that needs a decision. If nothing is unclear, write "None."

**acceptance.md**
- Every item must be a testable checkbox: \`- [ ] description\`
- Cover: happy path, edge cases, error cases, security, performance.
- Minimum 5 items. Each must be specific enough to pass/fail unambiguously.
- Bad:  \`- [ ] login works\`
- Good: \`- [ ] POST /auth/login with correct credentials returns 200 and sets httpOnly cookie\`

**plan.md**
- \`## Approach\` — One paragraph describing the implementation strategy.
- \`## Files / Modules Likely Affected\` — List specific files, not just "the backend".
- \`## Data Model Changes\` — Schema changes, new tables, new fields. Write "None" if not applicable.
- \`## API / Contract Changes\` — New or changed endpoints with method, path, request/response shape.
- \`## Risks\` — At least one risk with a mitigation note.
- \`## Rollback Plan\` — How to safely undo this change.

**tasks.md**
- Phases: Preparation → Implementation → Tests → Review.
- Each task is a checkbox: \`- [ ] action verb + specific outcome\`
- Implementation phase lists individual subtasks, not just "implement feature".
- Minimum 8 tasks total.

**decisions.md**
- Record every non-obvious technical choice made while writing the spec.
- Format: Decision → Context → Chosen Approach → Alternatives Considered → Consequences.
- If no decisions yet, write: "No architectural decisions made yet. Will update during implementation."

**tests.md**
- List specific test cases for unit, integration, and manual testing.
- For each automated test, describe what scenario it covers.
- If something is intentionally not tested, explain why.

---

## Mode 2: Implement Mode — "Implement this intent"

**Trigger:** The user asks you to implement an existing intent in \`specs/active/\`.

### Implement Mode Flow

1. Find the relevant intent under \`specs/active/\`.
2. Read \`intent.yml\` — understand scope, type, risk, owner.
3. Read \`spec.md\` — understand the problem and constraints.
4. Read \`acceptance.md\` — this defines what "done" means.
5. Read \`plan.md\` — follow the implementation approach.
6. Read \`tasks.md\` — work through tasks in order.
7. Implement only the listed scope.
8. Add or update tests per \`tests.md\`.
9. Check off completed tasks in \`tasks.md\`.
10. Record any architectural decisions made in \`decisions.md\`.
11. Run \`intent check\` to confirm spec files are still valid.
12. Report completion summary.

---

## Do Not (Both Modes)

- Do not implement code unless an intent exists in \`specs/active/\`.
- Do not invent requirements not present in the spec.
- Do not silently change acceptance criteria.
- Do not delete intent files.
- Do not skip tests unless \`tests.md\` explicitly explains why.
- Do not include unrelated refactors in a feature change.
- Do not make broad architecture changes without recording them in \`decisions.md\`.

---

## Drift Handling

If during implementation you discover the spec is wrong or incomplete:

1. Stop implementation.
2. Update \`spec.md\`, \`acceptance.md\`, or \`plan.md\` to reflect reality.
3. Record why it changed in \`decisions.md\`.
4. Continue only after the intent is internally consistent.

---

## Completion Report Format

When finishing either mode, always output:

\\\`\\\`\\\`
Intent: <id> — <title>
Mode: Spec / Implement

[Spec Mode] Files written:
  ✓ spec.md
  ✓ acceptance.md
  ✓ plan.md
  ✓ tasks.md
  ✓ decisions.md
  ✓ tests.md

[Implement Mode] Files changed:
  - src/...

Tasks completed:
  ✓ task description

Tests added:
  - test description

Spec drift: None / <description>
Open risks: None / <description>
\\\`\\\`\\\`
`;

export const PR_TEMPLATE_MD = `## Intent

<!-- Link to the intent this PR implements -->

Related Intent: \`specs/active/XXX-your-intent/\`

## Summary

<!-- What does this PR do? -->

-
-

## Verification

<!-- How was this tested or verified? -->

- [ ] Manual verification performed
- [ ] Automated tests pass
- [ ] \`intent check\` passes locally

## Checklist

- [ ] I have read the intent spec (\`spec.md\`)
- [ ] I have verified the acceptance criteria (\`acceptance.md\`)
- [ ] I have updated task checkboxes in \`tasks.md\`
- [ ] I have updated \`decisions.md\` if architectural decisions were made
- [ ] Tests are added or updated

## Spec Drift

<!-- Did the implementation drift from the original spec? -->

- [ ] No drift from spec
- [ ] Drift found — described in \`decisions.md\`

## Open Risks

<!-- List any outstanding risks or follow-up items -->

-
`;

export const CI_YML = `name: CI

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]

jobs:
  check:
    name: Intent Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint --if-present

      - name: Run tests
        run: npm test --if-present

      - name: Run intent check
        run: npx intent check
`;

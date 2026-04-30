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

## Core Rule

Do not implement non-trivial code changes unless there is an active intent under \`specs/active\`.

## Required Flow

For every feature, bugfix, refactor, infrastructure change, or behavior change:

1. Find the relevant intent under \`specs/active\`.
2. Read \`intent.yml\`.
3. Read \`spec.md\`.
4. Read \`acceptance.md\`.
5. Read \`plan.md\`.
6. Read \`tasks.md\`.
7. Implement only the listed scope.
8. Add or update tests.
9. Update task checkboxes if appropriate.
10. Report any drift between implementation and the intent.

## Do Not

- Do not invent requirements not present in the spec.
- Do not silently change acceptance criteria.
- Do not delete intent files.
- Do not skip tests unless \`tests.md\` explicitly explains why.
- Do not include unrelated refactors in a feature change.
- Do not make broad architecture changes without recording them in \`decisions.md\` or an ADR.

## Drift Handling

If implementation requires changing the original intent:

1. Stop implementation.
2. Update \`spec.md\`, \`acceptance.md\`, or \`plan.md\`.
3. Explain the reason in \`decisions.md\`.
4. Continue only after the intent is internally consistent.

## Final Response Format

When completing implementation, summarize:

- Intent ID
- Files changed
- Tasks completed
- Tests added or updated
- Spec drift found
- Open risks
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

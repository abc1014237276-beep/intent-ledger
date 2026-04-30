# intent-ledger

> **Git-native intent versioning for human and AI software teams.**

Intent Ledger turns vague product and engineering intent into versioned specs, plans, tasks, decisions, and acceptance criteria that live beside your code — and can be validated in CI.

[![npm version](https://badge.fury.io/js/intent-ledger.svg)](https://www.npmjs.com/package/intent-ledger)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 60-Second Demo

```
$ intent init
Initializing Intent Ledger...

  created  specs/active/
  created  specs/archived/
  created  .intentledger/config.yml
  created  AGENTS.md
✔ Intent Ledger initialized successfully!

$ intent new "user login" --type feature --risk high
✔ Created intent: 001-user-login

$ intent status
┌─────┬────────────┬────────┬─────────┬──────┬───────┐
│ ID  │ Title      │ Status │ Type    │ Risk │ Owner │
├─────┼────────────┼────────┼─────────┼──────┼───────┤
│ 001 │ user login │ draft  │ feature │ high │  —    │
└─────┴────────────┴────────┴─────────┴──────┴───────┘

$ intent check
✓ Intent Ledger config found
✓ Found 1 active intent(s)
✓ 001-user-login passed
Intent check passed.
```

---

## Why Not a Wiki or Ticket?

| Tool | What it lacks |
|------|--------------|
| Jira / Linear ticket | Not versioned with code; goes stale; no CI validation |
| Confluence / Notion wiki | Disconnected from the commit that implements it |
| PR description | Ephemeral; not machine-readable; no structure enforced |
| **intent-ledger** | Lives in the repo, versioned with code, validated in CI, readable by AI agents |

---

## The Problem with AI Coding from Chat History

Modern development teams use AI coding agents — Claude Code, Cursor, Copilot, Codex — to write significant amounts of code. But most teams give these agents nothing more than a chat message:

> "Add user login to the app"

The agent does something. It writes code. But:

- It invents requirements you never specified
- It misses constraints you never wrote down
- It doesn't know what "done" looks like
- It can't tell you when it's drifting from your intent

The result is code that passes tests but fails your actual requirements. You end up debugging the AI's interpretation of your problem instead of reviewing whether your problem was actually solved.

**intent-ledger** solves this by giving developers and AI agents a structured, versioned source of truth that lives directly in the repository.

---

## Core Concept

Every non-trivial code change is linked to an explicit **intent folder**:

```
specs/
  active/
    001-user-login/
      intent.yml      ← metadata: id, title, status, type, risk, owner
      spec.md         ← problem, goal, non-goals, user stories, constraints
      plan.md         ← implementation approach, affected files
      tasks.md        ← phased task checklist
      acceptance.md   ← testable acceptance criteria
      decisions.md    ← architectural and product decisions
      tests.md        ← test coverage plan
      contracts/      ← API schemas, JSON contracts
  archived/
```

These files are **versioned with your code**, **reviewable in pull requests**, and **validated in CI**.

---

## Installation

```bash
npm install -g intent-ledger
```

Or use it without installing via `npx`:

```bash
npx intent init
```

**Requirements:** Node.js 18 or later.

---

## 5-Minute Quickstart

Copy and run these commands top to bottom in your repository:

```bash
# 1. Install intent-ledger globally
npm install -g intent-ledger

# 2. Initialize in your repo (creates config, templates, AGENTS.md, and CI workflow)
intent init

# 3. Create your first intent
intent new "add user login" --type feature --risk high --owner alice

# 4. Open the generated spec and fill it in
#    specs/active/001-add-user-login/spec.md
#    specs/active/001-add-user-login/acceptance.md
#    specs/active/001-add-user-login/tasks.md

# 5. Validate your intent files
intent check

# 6. Review the status table
intent status

# 7. Mark as reviewed when the spec is complete
intent promote 001 reviewed

# 8. Mark as active when implementation begins
intent promote 001 active

# 9. After implementation is complete, mark as implemented
intent promote 001 implemented

# 10. Archive when verified
intent archive 001
```

---

## CLI Commands

### `intent init`

Initializes Intent Ledger in the current repository. Creates:

- `.intentledger/config.yml` — project configuration
- `.intentledger/templates/` — default templates for all intent files
- `specs/active/` — directory for active intents
- `specs/archived/` — directory for archived intents
- `docs/adr/` — directory for Architecture Decision Records
- `AGENTS.md` — instructions for AI coding agents
- `.github/PULL_REQUEST_TEMPLATE.md` — PR template with intent checklist
- `.github/workflows/ci.yml` — CI workflow that runs `intent check`

**Options:**
- `--force` — overwrite existing files

**Examples:**
```bash
$ intent init
$ intent init --force   # re-create files in an existing repo
```

### `intent new <title>`

Creates a new intent with a sequential ID and a slug derived from the title.

**Options:**
- `--type <type>` — one of `feature`, `bugfix`, `refactor`, `research`, `docs`, `infra` (default: `feature`)
- `--risk <risk>` — one of `low`, `medium`, `high` (default: `medium`)
- `--owner <owner>` — the intent owner (optional)

**Examples:**
```bash
$ intent new "payment gateway integration"
$ intent new "fix rate limiting bug" --type bugfix --risk high
$ intent new "refactor auth module" --type refactor --owner alice
```

Creates a folder like `specs/active/001-payment-gateway-integration/` containing:

| File | Purpose |
|------|---------|
| `intent.yml` | Structured metadata (id, title, status, type, risk, etc.) |
| `spec.md` | Problem statement, goals, constraints, user stories |
| `plan.md` | Implementation approach, affected files, data model changes |
| `tasks.md` | Checkbox-based task list organized by phase |
| `acceptance.md` | Acceptance criteria and edge cases |
| `decisions.md` | Decision log for architectural choices |
| `tests.md` | Test plan for automated and manual testing |

### `intent check`

Validates all active intents. Checks:

- All required files exist
- `intent.yml` is valid
- `spec.md` has required sections (`## Problem`, `## Goal`, `## Non-goals`, `## Constraints`)
- `acceptance.md` has at least one bullet or checklist item
- `tasks.md` has at least one checkbox

Returns exit code `0` if all checks pass, `1` otherwise. Suitable for CI.

**Examples:**
```bash
$ intent check
$ intent check   # returns exit code 1 on failure — safe to use in CI scripts
```

### `intent status`

Displays a table of all active intents with their status, type, risk, and owner.

**Examples:**
```bash
$ intent status            # active intents only
$ intent status --all      # include archived intents
$ intent status --json     # output as JSON
$ intent status --json | jq '.[] | select(.status == "active")'
```

### `intent promote <id> <status>`

Updates the status of an intent.

Valid statuses: `draft`, `reviewed`, `active`, `implemented`, `verified`, `archived`

**Examples:**
```bash
$ intent promote 001 reviewed
$ intent promote 001 active
$ intent promote 001 implemented
$ intent promote 001 verified
```

### `intent archive <id>`

Moves an intent from `specs/active/` to `specs/archived/` and sets its status to `archived`.

**Examples:**
```bash
$ intent archive 001
```

### `intent doctor`

Checks your project setup and reports errors, warnings, and suggestions.

```bash
$ intent doctor
```

---

## Intent Lifecycle

```
draft → reviewed → active → implemented → verified → archived
```

| Status | Meaning |
|--------|---------|
| `draft` | Initial creation, spec not yet reviewed |
| `reviewed` | Spec reviewed and approved |
| `active` | Implementation in progress |
| `implemented` | Code complete, awaiting verification |
| `verified` | Acceptance criteria confirmed |
| `archived` | Complete or abandoned, moved to `specs/archived/` |

---

## Intent Schema

`intent.yml` fields:

```yaml
id: "001"
title: "User authentication flow"
status: "draft"
owner: "alice"
created_at: "2026-04-30"
type: "feature"
risk: "medium"

linked_issues: ["GH-42"]
linked_prs: []
related_adrs: []

required_checks:
  - spec-reviewed
  - acceptance-defined
  - tasks-defined
  - tests-defined
  - implementation-linked
```

---

## Configuration

`.intentledger/config.yml`:

```yaml
version: "1"
project: "my-app"
specs_dir: "specs"
docs_dir: "docs"
```

---

## AI Agent Integration

`intent init` creates an `AGENTS.md` at the repo root that defines a **two-mode workflow** for AI coding agents.

### Mode 1: Spec Mode — AI writes the spec from your requirement

You just describe what you want. AI creates the intent and fills every file.

```
按 AGENTS.md 的 Spec Mode，帮我为"用户登录功能，邮箱+密码，JWT 存 cookie"
创建意图并填写所有规格文件。
```

AI runs `intent new`, then writes `spec.md`, `acceptance.md`, `plan.md`, `tasks.md`, `decisions.md`, `tests.md` — all from your one-line requirement. It waits for your review before writing any code.

### Mode 2: Implement Mode — AI implements from the spec

After you approve the spec:

```
按 AGENTS.md 的 Implement Mode，实现 specs/active/001-user-login/ 里的意图。
```

AI reads every spec file, implements only what's listed, checks off tasks, and reports any drift.

### Full flow in one prompt

```
按 AGENTS.md，先用 Spec Mode 为"[你的需求]"写规格，
写完等我确认，确认后再用 Implement Mode 实现。
```

### Why the two-step matters

| Without intent-ledger | With intent-ledger |
|----------------------|-------------------|
| AI guesses your requirements | AI writes a spec you review first |
| Result surprises you | Result matches what you approved |
| Back-and-forth to fix | One clean implementation pass |

See [docs/ai-agents.md](docs/ai-agents.md) for full setup with Claude Code, Cursor, and Copilot.

---

## Project Structure

```
your-repo/
├── .intentledger/
│   ├── config.yml
│   └── templates/
│       ├── intent.yml
│       ├── spec.md
│       ├── plan.md
│       ├── tasks.md
│       ├── acceptance.md
│       ├── decisions.md
│       └── tests.md
├── specs/
│   ├── active/
│   │   └── 001-user-auth/
│   │       ├── intent.yml
│   │       ├── spec.md
│   │       ├── plan.md
│   │       ├── tasks.md
│   │       ├── acceptance.md
│   │       ├── decisions.md
│   │       ├── tests.md
│   │       └── contracts/
│   └── archived/
│       └── 000-initial-setup/
├── docs/
│   └── adr/
├── AGENTS.md
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
        └── ci.yml
```

---

## Example Workflow

```bash
# 1. Initialize intent-ledger in your repo
intent init

# 2. Create an intent before writing any code
intent new "add OAuth login" --type feature --risk high --owner alice

# 3. Fill in the generated files
# - specs/active/001-add-oauth-login/spec.md
# - specs/active/001-add-oauth-login/acceptance.md
# - specs/active/001-add-oauth-login/plan.md
# - specs/active/001-add-oauth-login/tasks.md

# 4. Validate before handing off to a human or AI agent
intent check

# 5. Mark as reviewed and active
intent promote 001 reviewed
intent promote 001 active

# 6. Implement the feature (by human or AI agent)
# AI agent: "Implement the intent in specs/active/001-add-oauth-login/"

# 7. Mark as implemented
intent promote 001 implemented

# 8. Verify against acceptance criteria
intent promote 001 verified

# 9. Archive when done
intent archive 001

# 10. Check again (CI will do this on every push)
intent check
```

---

## Using with AI Coding Agents

### Claude Code / CLAUDE.md

`intent init` creates `AGENTS.md` at your repo root. Claude Code automatically reads `AGENTS.md` and `CLAUDE.md`. The generated file tells Claude:

- Always find and read the intent before implementing
- Only implement what is scoped in the spec
- Update task checkboxes as work progresses
- Record architectural decisions in `decisions.md`
- Report spec drift explicitly

**Prompt template for Claude Code:**

```
Implement the intent in specs/active/001-add-oauth-login/

Before writing any code:
1. Read intent.yml
2. Read spec.md
3. Read acceptance.md
4. Read plan.md
5. Read tasks.md

Follow the rules in AGENTS.md.
```

### Cursor

Add to `.cursorrules`:

```
Before implementing any feature or bugfix, read the relevant
intent in specs/active/. Follow the rules in AGENTS.md.
Do not invent requirements. Do not skip tests.
```

### GitHub Copilot Workspace

Reference the intent folder in your workspace context and include AGENTS.md in workspace instructions.

See [docs/ai-agents.md](docs/ai-agents.md) for a complete guide.

---

## AGENTS.md

The `AGENTS.md` file created by `intent init` defines the rules for AI coding agents in your repository. Key rules:

- **Do not implement** non-trivial code changes without an active intent
- **Read before implementing**: `intent.yml`, `spec.md`, `acceptance.md`, `plan.md`, `tasks.md`
- **Do not invent** requirements not present in the spec
- **Record decisions** in `decisions.md` for any architectural choices
- **Report drift** explicitly — don't silently change scope

You can customize `AGENTS.md` for your team's specific needs.

---

## CI Integration

`intent init` creates `.github/workflows/ci.yml` that runs `intent check` on every push and PR:

```yaml
- name: Run intent check
  run: npx intent check
```

This means:
- Every PR must have valid, complete intent files
- Missing sections in `spec.md` fail CI
- Intents without task checkboxes fail CI
- Intents without acceptance criteria fail CI

You can add intent-ledger to an existing project incrementally — `intent check` only validates active intents.

---

## Philosophy

See [docs/philosophy.md](docs/philosophy.md) for the full design rationale.

The core ideas:

1. **Intent is not the same as implementation.** A git commit tells you what changed. An intent tells you why.
2. **Structured intent enables validation.** Because intent is machine-readable, you can check it in CI.
3. **Intent anchors AI agents.** Without a spec, AI agents drift. With one, they stay on track.
4. **The lifecycle matters.** A spec that never moves from `draft` is a warning sign.

---

## Roadmap

- [ ] `intent link <id> <issue-url>` — link intents to GitHub issues
- [ ] `intent diff <id>` — show what changed in an intent since last commit
- [ ] `intent report` — generate a markdown report of all intents
- [ ] VS Code extension — side panel showing current intent
- [ ] `intent validate --strict` — enforce all `required_checks` are marked done
- [ ] Git hooks integration — block commits when intent check fails
- [ ] Template customization — per-repo templates from `.intentledger/templates/`
- [ ] Import from GitHub issues — create intent from a GitHub issue URL

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

Bug reports and feature requests welcome at [GitHub Issues](https://github.com/your-org/intent-ledger/issues).

---

## License

MIT. See [LICENSE](LICENSE).

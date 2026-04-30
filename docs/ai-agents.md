# Using Intent Ledger with AI Coding Agents

## The Problem with Vague Prompts

AI coding agents — Claude Code, Cursor, GitHub Copilot, Codex, and others — are powerful tools for implementing code. But they are only as good as the context they receive.

Given a vague prompt like "add user login", an agent will:

1. Make assumptions about the implementation
2. Invent requirements not in the spec
3. Miss constraints it wasn't told about
4. Produce code that passes tests but fails acceptance criteria that were never written down

Intent Ledger solves this by giving agents a structured, versioned source of truth before they write a single line of code.

## How Agents Should Use Intent Ledger

When an agent picks up a task, it should:

1. Find the relevant intent in `specs/active/`
2. Read `intent.yml` to understand the scope and metadata
3. Read `spec.md` to understand the problem, goal, and constraints
4. Read `acceptance.md` to understand what "done" looks like
5. Read `plan.md` to understand the implementation approach
6. Read `tasks.md` to understand the discrete steps
7. Implement **only** what is described in these files
8. Report any drift between what was implemented and what was specified

This flow is documented in the `AGENTS.md` file that `intent init` creates at the root of your repository.

## AGENTS.md

The `AGENTS.md` file is read by AI agents that support agent instruction files (Claude Code supports `AGENTS.md` and `CLAUDE.md`). It tells the agent:

- What the rules are for this codebase
- What files to read before implementing
- What not to do (invent requirements, skip tests, etc.)
- How to handle drift
- What to report when done

Review the `AGENTS.md` that Intent Ledger generates and customize it for your team's needs.

## Setting Up for Claude Code

Claude Code reads `CLAUDE.md` and `AGENTS.md` files in the repository root. To integrate Intent Ledger:

1. Run `intent init` to create `AGENTS.md`
2. Optionally copy the content into `CLAUDE.md` or reference it
3. Create intents before asking Claude Code to implement features

Example workflow:

```bash
# Create an intent
intent new "add OAuth login" --type feature --risk high --owner alice

# Fill in the spec, acceptance, and plan files
# Then ask Claude Code to implement:
# "Implement the intent in specs/active/001-add-oauth-login/"
```

## Setting Up for Cursor

Cursor reads `.cursorrules` files. Add a reference to Intent Ledger:

```
# .cursorrules
Before implementing any feature or bugfix, read the relevant intent in specs/active/.
Follow the rules in AGENTS.md.
Do not invent requirements. Do not skip tests.
```

## Setting Up for GitHub Copilot

Copilot Workspace can be guided with context files. Include the intent folder path in your workspace configuration and reference `AGENTS.md` in your workspace instructions.

## Drift Detection

One of the most valuable behaviors an agent can exhibit is recognizing when the implementation diverges from the spec and surfacing that explicitly.

When an agent reports:

```
Spec drift detected in 001-user-login:
- spec.md requires OAuth 2.0, but no OAuth library is in the dependency list
- acceptance.md requires rate limiting, but no rate limiting was implemented
```

...that's not a failure. That's the system working correctly. The agent caught a gap between intent and implementation and surfaced it for human review.

Encourage your agents to be explicit about drift rather than silently implementing something different.

## Checking Agent Output

After an agent completes implementation:

1. Run `intent check` to validate the intent files are still well-formed
2. Review `decisions.md` to see if the agent recorded any architectural decisions
3. Review `tasks.md` to see which checkboxes were updated
4. Review the diff in `spec.md` and `acceptance.md` to check for unauthorized changes

## Recommended Agent Prompt Template

When starting an implementation task, provide this context to your agent:

```
Implement the intent in specs/active/{{folder-name}}/.

Read the following files before writing any code:
1. specs/active/{{folder-name}}/intent.yml
2. specs/active/{{folder-name}}/spec.md
3. specs/active/{{folder-name}}/acceptance.md
4. specs/active/{{folder-name}}/plan.md
5. specs/active/{{folder-name}}/tasks.md

Follow the rules in AGENTS.md.

When done, report:
- Files changed
- Tasks completed (update checkboxes in tasks.md)
- Tests added or updated
- Any spec drift found
- Open risks
```

# Basic Repo Example

This directory is a sample repository initialized with Intent Ledger. It demonstrates the folder structure, file conventions, and a realistic example intent.

## Structure

```
basic-repo/
  .intentledger/
    config.yml              # Intent Ledger configuration
  specs/
    active/
      001-user-authentication/
        intent.yml          # Metadata: id, title, status, type, risk, owner
        spec.md             # Problem, goal, non-goals, user stories, constraints
        plan.md             # Implementation approach, affected files, data model
        tasks.md            # Phased task checklist
        acceptance.md       # Testable acceptance criteria
        decisions.md        # Architectural and product decisions
        tests.md            # Test coverage plan
        contracts/          # API contracts (OpenAPI, JSON schema, etc.)
    archived/               # Completed intents moved here
  docs/
    adr/                    # Architecture Decision Records
  AGENTS.md                 # Rules for AI coding agents
```

## The Example Intent

`specs/active/001-user-authentication/` is a realistic example of a feature intent for adding user authentication to a web application. It demonstrates:

- A well-formed `spec.md` with all required sections
- Concrete, testable acceptance criteria in `acceptance.md`
- A phased task list with some tasks already checked off in `tasks.md`
- Two real architectural decisions recorded in `decisions.md`
- A complete test coverage plan in `tests.md`

## How to Use This Example

1. Browse the files to understand the conventions
2. Run `intent init` in your own repository to set up the same structure
3. Run `intent new "your feature"` to create your first intent
4. Run `intent check` to validate your intents

# Philosophy

## Why Intent Ledger Exists

Software development is an act of translation. Someone has an idea — a user need, a business goal, a technical improvement — and developers translate that idea into running code. The quality of that translation depends entirely on how well everyone understands the original intent.

For most of software history, intent lived in human memory. Experienced developers internalized the "why" behind architectural decisions and feature constraints. When they left, the context left with them.

As software teams grew, intent moved to tickets, wikis, and chat threads — systems that were disconnected from the code itself. A developer looking at a function had no direct path to understanding *why* it was written the way it was, *what constraints* shaped it, or *what outcome* it was supposed to achieve.

## The AI Coding Agent Problem

AI coding agents make this problem worse, not better.

When a human developer picks up a task, they read the ticket, ask questions, and build context over time. They notice when something feels wrong. They push back when requirements seem incomplete.

An AI agent given a vague prompt will do something. It will produce code. It will solve *some* version of the problem. But without structured intent, it has no way to know:

- Whether the problem it's solving is the *right* problem
- What constraints it must respect
- What "done" actually looks like
- What decisions have already been made and why

The result is code that looks correct but drifts from the actual need. You end up debugging the AI's interpretation of your requirements instead of reviewing whether your requirements were met.

## Intent as a First-Class Artifact

Intent Ledger treats engineering intent as a first-class versioned artifact — like code, but documenting purpose.

Every non-trivial code change has a corresponding intent folder in `specs/active/`. That folder contains:

- **spec.md** — What problem are we solving and why?
- **acceptance.md** — What does "done" look like, in testable terms?
- **plan.md** — How will we implement this?
- **tasks.md** — What are the discrete steps?
- **decisions.md** — What choices were made and why?
- **tests.md** — How do we verify correctness?

These files live in the repository. They are reviewed in pull requests. They are archived when the work is complete. They form a permanent record of what was built and why.

## Git-Native Means Always Current

Storing intent in the repo means intent is always synchronized with the code. When you check out a branch, you get the intent for that branch. When you revert a commit, you revert the intent too.

This is fundamentally different from ticketing systems and wikis, which exist in a separate system with a separate lifecycle.

## For Humans and Agents

Intent Ledger is designed to serve two audiences equally:

**Human developers** get a structured format that forces clarity before implementation begins. Writing a spec before writing code is a discipline that reduces bugs, reduces re-work, and increases collaboration quality.

**AI coding agents** get machine-readable constraints they can validate against. The `AGENTS.md` file tells agents what the rules are. The intent files give them the context they need to implement correctly — and to know when they're drifting.

## The Validation Discipline

The `intent check` command exists not just to catch errors, but to enforce a discipline. If your spec is missing a `## Non-goals` section, that's not a formatting problem — it's a signal that someone hasn't thought through the scope. If your `tasks.md` has no checkboxes, it's not ready for implementation.

Failing CI because of an incomplete spec is a feature, not a bug.

## Lightweight by Design

Intent Ledger does not require a database, a server, or a SaaS subscription. It works with any Git repository. It produces plain Markdown files that render beautifully on GitHub and are readable without any tooling.

The goal is not to add process overhead. The goal is to crystallize the thinking that should happen anyway — and make it visible, shareable, and persistent.

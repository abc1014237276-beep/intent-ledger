# Using Intent Ledger with AI Coding Agents

## The Two-Mode Workflow

Intent Ledger defines two modes for AI agents:

| Mode | Trigger | What AI does |
|------|---------|-------------|
| **Spec Mode** | "I want to add user login" | Creates intent folder, fills all spec files from your requirement |
| **Implement Mode** | "Implement intent 001" | Reads existing spec files, implements the code, checks off tasks |

This separation means you can review the spec before a single line of code is written.

---

## Mode 1: Spec Mode

You give AI a plain-language requirement. AI writes a structured spec.

### Example

Tell Claude Code (or any agent that reads `AGENTS.md`):

```
我要做一个用户登录功能，支持邮箱+密码，用 JWT 存 cookie。
请按 AGENTS.md 的 Spec Mode 创建意图并填写所有文件。
```

AI will:
1. Run `intent new "user login" --type feature --risk high`
2. Fill in `spec.md` with problem statement, goals, constraints
3. Write concrete acceptance criteria in `acceptance.md`
4. Draft an implementation plan in `plan.md`
5. Break down tasks in `tasks.md`
6. Record any decisions in `decisions.md`
7. Plan tests in `tests.md`
8. Run `intent check` to validate
9. Show you a summary and wait for your approval

You review the spec. If something is wrong, tell AI to adjust it.
Only after you approve does implementation begin.

---

## Mode 2: Implement Mode

Once you're happy with the spec, trigger implementation:

```
请实现 specs/active/001-user-login/ 里的意图。
```

AI will:
1. Read all spec files before writing any code
2. Only implement what's in the spec — nothing more
3. Check off tasks in `tasks.md` as it goes
4. Record architectural decisions in `decisions.md`
5. Add tests per `tests.md`
6. Report what was done and flag any spec drift

---

## Why the Two-Step Matters

Without this separation:
> You say "add login" → AI builds something → you discover it's wrong → you explain again → repeat

With this separation:
> You say "add login" → AI writes a spec → **you review it** → AI implements → result matches what you wanted

The spec review is the quality gate. It costs 2 minutes and saves hours.

---

## Setting Up for Claude Code

Claude Code reads `AGENTS.md` and `CLAUDE.md` automatically. After running `intent init`, the `AGENTS.md` file is ready.

Optionally, copy the contents into `CLAUDE.md` if you prefer that filename:

```bash
cp AGENTS.md CLAUDE.md
```

### Useful phrases for Claude Code

**Spec Mode:**
```
按 AGENTS.md 的 Spec Mode，帮我为"[你的需求]"创建意图并填写所有规格文件。
```

**Implement Mode:**
```
按 AGENTS.md 的 Implement Mode，实现 specs/active/[folder-name]/ 里的意图。
```

**Full flow in one shot:**
```
按 AGENTS.md，先用 Spec Mode 为"[需求]"写规格，写完后等我确认，
确认后再用 Implement Mode 实现。
```

---

## Setting Up for Cursor

Add to `.cursorrules`:

```
This project uses Intent Ledger. Before any implementation:
1. Check AGENTS.md for the two-mode workflow.
2. In Spec Mode: create intent with `intent new`, fill all spec files.
3. In Implement Mode: read all spec files before writing code.
4. Never invent requirements. Never skip tests.
```

---

## Checking AI Output

After Spec Mode:
- Read `spec.md` — does it accurately describe your requirement?
- Read `acceptance.md` — are these criteria concrete enough to verify?
- Read `plan.md` — does the approach make sense for your codebase?
- Run `intent check` — all files should pass validation

After Implement Mode:
- Run your test suite
- Run `intent check`
- Review `decisions.md` for any architectural choices AI made
- Review `tasks.md` to confirm all tasks are checked off

---

## Anti-patterns to Avoid

| Anti-pattern | Problem | Fix |
|-------------|---------|-----|
| Skipping Spec Mode | AI guesses requirements | Always spec first |
| Approving spec without reading it | Garbage in, garbage out | Actually review `acceptance.md` |
| Asking AI to "just do it quickly" | Bypasses the quality gate | Trust the process |
| Editing spec during implementation | Causes drift | Update spec first, then implement |

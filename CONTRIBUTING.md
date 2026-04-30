# Contributing to intent-ledger

Thank you for your interest in contributing to intent-ledger! This guide covers everything you need to get up and running.

---

## Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/intent-ledger.git
cd intent-ledger

# 2. Install dependencies
npm install

# 3. Build the project (compiles TypeScript to dist/)
npm run build

# 4. Run tests to confirm everything works
npm test
```

**Requirements:** Node.js 18 or later, npm 9 or later.

---

## Running the CLI Locally

After building, you can run the CLI locally using `ts-node` (no build step needed):

```bash
# Run a command directly with ts-node
npm run dev -- init
npm run dev -- new "my feature"
npm run dev -- check
npm run dev -- status
```

Or build first and run the compiled output:

```bash
npm run build
node dist/cli.js init
node dist/cli.js new "my feature"
```

---

## Development Workflow

```bash
npm run build        # compile TypeScript
npm test             # run all tests with vitest
npm run test:watch   # run tests in watch mode (re-runs on file save)
npm run lint         # ESLint — check for code issues
npm run format       # Prettier — auto-format all source files
```

---

## Project Structure

```
intent-ledger/
├── src/
│   ├── cli.ts                  ← Entry point; registers all commands
│   ├── index.ts                ← Public API exports
│   ├── commands/
│   │   ├── init.ts             ← `intent init`
│   │   ├── new.ts              ← `intent new`
│   │   ├── check.ts            ← `intent check`
│   │   ├── status.ts           ← `intent status`
│   │   ├── promote.ts          ← `intent promote`
│   │   ├── archive.ts          ← `intent archive`
│   │   └── doctor.ts           ← `intent doctor`
│   ├── lib/
│   │   ├── schema.ts           ← Zod schemas for intent.yml and config
│   │   ├── intent.ts           ← Load/save intent.yml helpers
│   │   ├── config.ts           ← Load .intentledger/config.yml
│   │   ├── templates.ts        ← Default file templates
│   │   ├── slug.ts             ← Title-to-slug conversion
│   │   ├── id.ts               ← Sequential ID generation
│   │   └── fs.ts               ← Filesystem helpers
│   └── __tests__/
│       ├── slug.test.ts
│       ├── id.test.ts
│       ├── init.test.ts
│       ├── new.test.ts
│       ├── check.test.ts
│       ├── archive.test.ts
│       ├── promote.test.ts
│       ├── status.test.ts
│       └── doctor.test.ts
├── docs/
│   ├── philosophy.md
│   ├── ai-agents.md
│   └── spec-lifecycle.md
├── .github/
│   └── workflows/
│       ├── ci.yml              ← Build, test, lint, intent-check on every PR
│       └── publish.yml         ← Publish to npm on version tags
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

---

## Adding a New Command

1. Create `src/commands/your-command.ts` — export an async function
2. Register the command in `src/cli.ts` using Commander.js
3. Export from `src/index.ts` if it's part of the public API
4. Write tests in `src/__tests__/your-command.test.ts`

Follow the pattern of existing commands:
- Accept `root: string` as the first positional parameter (the working directory)
- Throw `Error` objects with helpful messages (never call `process.exit` from a command function)
- Use `chalk` for colored output

---

## Adding a New Feature

Before implementing any non-trivial feature, create an intent:

```bash
intent new "your feature description" --type feature
```

Then edit the intent files in `specs/active/` to define the scope before writing code.

---

## Pull Request Guidelines

- Keep PRs focused on a single concern
- All tests must pass: `npm test`
- Include tests for new functionality
- Update documentation if adding new commands or options
- Fill out the PR template completely
- Add an entry to `CHANGELOG.md` if applicable

---

## Code Style

- TypeScript strict mode is enabled
- Prettier for formatting (run `npm run format`)
- ESLint for linting (run `npm run lint`)
- Async/await preferred over promise chains
- Functions should throw `Error` objects with helpful messages — include what went wrong and what the user can do about it
- Never call `process.exit()` from command functions — only from `cli.ts`

---

## Writing Tests

Tests use [Vitest](https://vitest.dev/). Each test creates a temporary directory and runs the command against it:

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';

describe('myCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-my-test-'));
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('does what it says', async () => {
    // ...
  });
});
```

---

## Reporting Issues

Please include:

- Node.js version (`node --version`)
- npm version (`npm --version`)
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- The full error message if one was shown

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import { initCommand } from './commands/init';
import { newCommand } from './commands/new';
import { checkCommand } from './commands/check';
import { statusCommand } from './commands/status';
import { archiveCommand } from './commands/archive';
import { promoteCommand } from './commands/promote';
import { doctorCommand } from './commands/doctor';

const root = process.cwd();

program
  .name('intent')
  .description('Git-native intent versioning for human and AI software teams')
  .version('0.1.0')
  .addHelpText(
    'after',
    `
Examples:
  $ intent init
  $ intent new "user login" --type feature --risk high
  $ intent check
  $ intent status
  $ intent promote 001 active
  $ intent archive 001
  $ intent doctor

Docs: https://github.com/your-org/intent-ledger`
  );

program
  .command('init')
  .description('Initialize Intent Ledger in the current repository')
  .option('--force', 'Overwrite existing files')
  .addHelpText(
    'after',
    `
Examples:
  $ intent init
  $ intent init --force   # re-create files in an already-initialized repo`
  )
  .action(async (options) => {
    try {
      await initCommand(root, options);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('new <title>')
  .description('Create a new intent')
  .option('--type <type>', 'Intent type (feature|bugfix|refactor|research|docs|infra)', 'feature')
  .option('--risk <risk>', 'Risk level (low|medium|high)', 'medium')
  .option('--owner <owner>', 'Intent owner')
  .addHelpText(
    'after',
    `
Examples:
  $ intent new "user login"
  $ intent new "fix payment bug" --type bugfix --risk high --owner alice
  $ intent new "refactor auth module" --type refactor --owner bob`
  )
  .action(async (title, options) => {
    try {
      await newCommand(title, root, options);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('check')
  .description('Validate all active intents')
  .addHelpText(
    'after',
    `
Examples:
  $ intent check
  $ intent check   # returns exit code 1 on failure (use in CI)

Checks:
  - All required files exist (intent.yml, spec.md, plan.md, tasks.md, acceptance.md, decisions.md, tests.md)
  - intent.yml has valid fields
  - spec.md contains required sections (## Problem, ## Goal, ## Non-goals, ## Constraints)
  - acceptance.md has at least one checklist or bullet item
  - tasks.md has at least one checkbox`
  )
  .action(async () => {
    try {
      const passed = await checkCommand(root);
      if (!passed) process.exit(1);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('status')
  .description('Show status of all intents')
  .option('--all', 'Include archived intents')
  .option('--json', 'Output as JSON')
  .addHelpText(
    'after',
    `
Examples:
  $ intent status
  $ intent status --all
  $ intent status --json | jq '.[] | select(.status == "active")'`
  )
  .action(async (options) => {
    try {
      await statusCommand(root, options);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('archive <id>')
  .description('Archive an intent (moves it from specs/active/ to specs/archived/)')
  .addHelpText(
    'after',
    `
Examples:
  $ intent archive 001
  $ intent archive 42    # leading zeros are optional`
  )
  .action(async (id) => {
    try {
      await archiveCommand(id, root);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('promote <id> <status>')
  .description('Update the status of an intent')
  .addHelpText(
    'after',
    `
Examples:
  $ intent promote 001 reviewed
  $ intent promote 001 active
  $ intent promote 001 implemented
  $ intent promote 001 verified

Valid statuses: draft, reviewed, active, implemented, verified, archived`
  )
  .action(async (id, status) => {
    try {
      await promoteCommand(id, status, root);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program
  .command('doctor')
  .description('Check project setup and get suggestions')
  .addHelpText(
    'after',
    `
Examples:
  $ intent doctor

Checks for:
  - .intentledger/ directory and config
  - specs/active/ and specs/archived/ directories
  - AGENTS.md presence
  - GitHub PR template
  - Active intents`
  )
  .action(async () => {
    try {
      await doctorCommand(root);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }
  });

program.parse();

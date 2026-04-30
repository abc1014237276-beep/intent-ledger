import * as path from 'path';
import chalk from 'chalk';
import { ensureDir, writeFileIfNotExists, fileExists } from '../lib/fs';
import {
  DEFAULT_CONFIG_YML,
  DEFAULT_AGENTS_MD,
  DEFAULT_INTENT_YML,
  DEFAULT_SPEC_MD,
  DEFAULT_ACCEPTANCE_MD,
  DEFAULT_PLAN_MD,
  DEFAULT_TASKS_MD,
  DEFAULT_DECISIONS_MD,
  DEFAULT_TESTS_MD,
  PR_TEMPLATE_MD,
  CI_YML,
} from '../lib/templates';

interface InitOptions {
  force?: boolean;
}

export async function initCommand(root: string, options: InitOptions = {}): Promise<void> {
  const force = options.force ?? false;

  console.log(chalk.bold('Initializing Intent Ledger...\n'));

  const files: Array<{ path: string; content: string }> = [
    { path: '.intentledger/config.yml', content: DEFAULT_CONFIG_YML },
    { path: '.intentledger/templates/intent.yml', content: DEFAULT_INTENT_YML },
    { path: '.intentledger/templates/spec.md', content: DEFAULT_SPEC_MD },
    { path: '.intentledger/templates/acceptance.md', content: DEFAULT_ACCEPTANCE_MD },
    { path: '.intentledger/templates/plan.md', content: DEFAULT_PLAN_MD },
    { path: '.intentledger/templates/tasks.md', content: DEFAULT_TASKS_MD },
    { path: '.intentledger/templates/decisions.md', content: DEFAULT_DECISIONS_MD },
    { path: '.intentledger/templates/tests.md', content: DEFAULT_TESTS_MD },
    { path: 'AGENTS.md', content: DEFAULT_AGENTS_MD },
    { path: '.github/PULL_REQUEST_TEMPLATE.md', content: PR_TEMPLATE_MD },
    { path: '.github/workflows/ci.yml', content: CI_YML },
  ];

  const dirs = ['specs/active', 'specs/archived', 'docs/adr'];

  // Create directories
  for (const dir of dirs) {
    const fullPath = path.join(root, dir);
    const alreadyExists = await fileExists(fullPath);
    await ensureDir(fullPath);
    if (alreadyExists) {
      console.log(chalk.gray('  exists ') + '  ' + dir + '/');
    } else {
      console.log(chalk.green('  created') + '  ' + dir + '/');
    }
  }

  // Create files
  for (const file of files) {
    const fullPath = path.join(root, file.path);
    const created = await writeFileIfNotExists(fullPath, file.content, force);
    if (created) {
      console.log(chalk.green('  created') + '  ' + file.path);
    } else {
      console.log(chalk.yellow('  skipped') + '  ' + file.path + ' (already exists)');
    }
  }

  console.log('');
  console.log(chalk.bold.green('Intent Ledger initialized successfully!'));
  console.log('');
  console.log('Next steps:');
  console.log('  ' + chalk.cyan('intent new "my first feature"') + '  Create your first intent');
  console.log('  ' + chalk.cyan('intent status') + '                   View all intents');
  console.log('  ' + chalk.cyan('intent check') + '                    Validate your intents');
}

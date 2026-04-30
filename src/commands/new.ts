import * as path from 'path';
import chalk from 'chalk';
import { ensureDir, writeFile } from '../lib/fs';
import { loadConfig, getActiveDir } from '../lib/config';
import { slugify } from '../lib/slug';
import { getNextId } from '../lib/id';
import {
  render,
  DEFAULT_INTENT_YML,
  DEFAULT_SPEC_MD,
  DEFAULT_ACCEPTANCE_MD,
  DEFAULT_PLAN_MD,
  DEFAULT_TASKS_MD,
  DEFAULT_DECISIONS_MD,
  DEFAULT_TESTS_MD,
} from '../lib/templates';
import type { IntentType, IntentRisk } from '../lib/schema';

interface NewOptions {
  type?: string;
  risk?: string;
  owner?: string;
}

export async function newCommand(title: string, root: string, options: NewOptions = {}): Promise<void> {
  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);

  const type = (options.type ?? 'feature') as IntentType;
  const risk = (options.risk ?? 'medium') as IntentRisk;
  const owner = options.owner ?? '';

  // Validate type and risk
  const validTypes = ['feature', 'bugfix', 'refactor', 'research', 'docs', 'infra'];
  const validRisks = ['low', 'medium', 'high'];

  if (!validTypes.includes(type)) {
    throw new Error(
      `Invalid type: "${type}".\n` +
        `Valid types: ${validTypes.join(', ')}`
    );
  }

  if (!validRisks.includes(risk)) {
    throw new Error(
      `Invalid risk: "${risk}".\n` +
        `Valid risk levels: ${validRisks.join(', ')}`
    );
  }

  const id = await getNextId(activeDir);
  const slug = slugify(title);
  const folderName = `${id}-${slug}`;
  const intentDir = path.join(activeDir, folderName);
  const createdAt = new Date().toISOString().split('T')[0];

  const vars = {
    id,
    title,
    owner,
    created_at: createdAt,
    type,
    risk,
    status: 'draft',
  };

  await ensureDir(intentDir);
  await ensureDir(path.join(intentDir, 'contracts'));

  const fileMap: Array<{ name: string; template: string }> = [
    { name: 'intent.yml', template: DEFAULT_INTENT_YML },
    { name: 'spec.md', template: DEFAULT_SPEC_MD },
    { name: 'plan.md', template: DEFAULT_PLAN_MD },
    { name: 'tasks.md', template: DEFAULT_TASKS_MD },
    { name: 'acceptance.md', template: DEFAULT_ACCEPTANCE_MD },
    { name: 'decisions.md', template: DEFAULT_DECISIONS_MD },
    { name: 'tests.md', template: DEFAULT_TESTS_MD },
  ];

  for (const file of fileMap) {
    const content = render(file.template, vars);
    await writeFile(path.join(intentDir, file.name), content);
  }

  console.log(chalk.bold.green(`\nCreated intent: ${folderName}\n`));
  console.log(`  ID:      ${chalk.cyan(id)}`);
  console.log(`  Title:   ${chalk.cyan(title)}`);
  console.log(`  Type:    ${chalk.cyan(type)}`);
  console.log(`  Risk:    ${chalk.cyan(risk)}`);
  console.log(`  Owner:   ${chalk.cyan(owner || '(unassigned)')}`);
  console.log(`  Status:  ${chalk.cyan('draft')}`);
  console.log('');
  console.log(`  Path: ${path.relative(root, intentDir)}`);
  console.log('');
  console.log('Next steps:');
  console.log(`  1. Edit ${chalk.cyan(`specs/active/${folderName}/spec.md`)}`);
  console.log(`  2. Define acceptance criteria in ${chalk.cyan('acceptance.md')}`);
  console.log(`  3. List tasks in ${chalk.cyan('tasks.md')}`);
  console.log(`  4. Run ${chalk.cyan('intent check')} to validate`);
}

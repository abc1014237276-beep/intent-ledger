import * as path from 'path';
import chalk from 'chalk';
import { fileExists, listDirs, readFile } from '../lib/fs';
import { loadConfig, getActiveDir } from '../lib/config';
import { loadIntentWithErrors, REQUIRED_FILES } from '../lib/intent';

interface CheckError {
  intent: string;
  message: string;
}

export async function checkCommand(root: string): Promise<boolean> {
  const errors: CheckError[] = [];

  // Check config
  const configPath = path.join(root, '.intentledger', 'config.yml');
  if (await fileExists(configPath)) {
    console.log(chalk.green('✓') + ' Intent Ledger config found');
  } else {
    console.log(
      chalk.red('✗') +
        ' Intent Ledger is not initialized in this directory. Run `intent init` to get started.'
    );
    return false;
  }

  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);

  if (!(await fileExists(activeDir))) {
    console.log(chalk.red('✗') + ' specs/active directory not found');
    return false;
  }

  const intentDirs = await listDirs(activeDir);
  console.log(chalk.green('✓') + ` Found ${intentDirs.length} active intent(s)`);

  if (intentDirs.length === 0) {
    console.log(chalk.yellow('⚠') + '  No active intents found. Create one with `intent new "<title>"`');
    console.log('\n' + chalk.bold.green('Intent check passed.'));
    return true;
  }

  for (const dirName of intentDirs.sort()) {
    const intentDir = path.join(activeDir, dirName);
    const intentErrors: string[] = [];

    // Check required files
    for (const requiredFile of REQUIRED_FILES) {
      const filePath = path.join(intentDir, requiredFile);
      if (!(await fileExists(filePath))) {
        intentErrors.push(`missing required file: ${requiredFile}`);
      }
    }

    // Load and validate intent.yml
    const intentResult = await loadIntentWithErrors(intentDir);
    if (!intentResult.intent) {
      if (intentResult.errors.length > 0) {
        for (const fieldError of intentResult.errors) {
          intentErrors.push(`intent.yml invalid field: ${fieldError}`);
        }
      } else {
        intentErrors.push('intent.yml is missing or could not be parsed');
      }
    }

    // Check spec.md sections
    const specPath = path.join(intentDir, 'spec.md');
    if (await fileExists(specPath)) {
      const specContent = await readFile(specPath);
      const requiredSections = ['## Problem', '## Goal', '## Non-goals', '## Constraints'];
      for (const section of requiredSections) {
        if (!specContent.includes(section)) {
          intentErrors.push(`spec.md missing section: ${section}`);
        }
      }
    }

    // Check acceptance.md has at least one checklist or bullet
    const acceptancePath = path.join(intentDir, 'acceptance.md');
    if (await fileExists(acceptancePath)) {
      const acceptanceContent = await readFile(acceptancePath);
      const hasItem = /^- \[[ x]\]/m.test(acceptanceContent) || /^- .+/m.test(acceptanceContent);
      if (!hasItem) {
        intentErrors.push('acceptance.md has no checklist or bullet items');
      }
    }

    // Check tasks.md has at least one task checkbox
    const tasksPath = path.join(intentDir, 'tasks.md');
    if (await fileExists(tasksPath)) {
      const tasksContent = await readFile(tasksPath);
      const hasCheckbox = /^- \[[ x]\]/m.test(tasksContent);
      if (!hasCheckbox) {
        intentErrors.push('tasks.md has no task checkboxes');
      }
    }

    if (intentErrors.length === 0) {
      console.log(chalk.green('✓') + ` ${dirName} passed`);
    } else {
      for (const err of intentErrors) {
        console.log(chalk.red('✗') + ` ${dirName}/${err}`);
        errors.push({ intent: dirName, message: err });
      }
    }
  }

  console.log('');
  if (errors.length === 0) {
    console.log(chalk.bold.green('Intent check passed.'));
    return true;
  } else {
    console.log(chalk.bold.red(`Intent check failed with ${errors.length} error(s).`));
    return false;
  }
}

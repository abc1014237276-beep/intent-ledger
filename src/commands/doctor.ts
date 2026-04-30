import * as path from 'path';
import chalk from 'chalk';
import { fileExists, listDirs } from '../lib/fs';
import { loadConfig, getActiveDir } from '../lib/config';

interface DoctorIssue {
  severity: 'error' | 'warning' | 'info';
  message: string;
  fix?: string;
}

export async function doctorCommand(root: string): Promise<void> {
  const issues: DoctorIssue[] = [];

  console.log(chalk.bold('Running Intent Ledger Doctor...\n'));

  // Check .intentledger directory
  const intentledgerDir = path.join(root, '.intentledger');
  if (!(await fileExists(intentledgerDir))) {
    issues.push({
      severity: 'error',
      message: '.intentledger/ directory not found',
      fix: 'Run `intent init` to initialize Intent Ledger',
    });
  } else {
    console.log(chalk.green('✓') + ' .intentledger/ directory found');

    // Check config
    const configPath = path.join(intentledgerDir, 'config.yml');
    const config = await loadConfig(root);
    if (config) {
      console.log(chalk.green('✓') + ' config.yml is valid');
    } else if (await fileExists(configPath)) {
      issues.push({
        severity: 'error',
        message: '.intentledger/config.yml is present but invalid',
        fix: 'Check the YAML syntax in .intentledger/config.yml',
      });
    } else {
      issues.push({
        severity: 'error',
        message: '.intentledger/config.yml not found',
        fix: 'Run `intent init` to create config',
      });
    }

    // Check templates
    const templates = [
      'intent.yml',
      'spec.md',
      'plan.md',
      'tasks.md',
      'acceptance.md',
      'decisions.md',
      'tests.md',
    ];
    let missingTemplates = 0;
    for (const t of templates) {
      if (!(await fileExists(path.join(intentledgerDir, 'templates', t)))) {
        missingTemplates++;
      }
    }
    if (missingTemplates === 0) {
      console.log(chalk.green('✓') + ' All templates present');
    } else {
      issues.push({
        severity: 'warning',
        message: `${missingTemplates} template(s) missing from .intentledger/templates/`,
        fix: 'Run `intent init --force` to restore default templates',
      });
    }
  }

  // Check specs directories
  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);
  if (await fileExists(activeDir)) {
    console.log(chalk.green('✓') + ' specs/active/ directory found');
  } else {
    issues.push({
      severity: 'error',
      message: 'specs/active/ directory not found',
      fix: 'Run `intent init` to create specs directories',
    });
  }

  const archivedDir = path.join(root, 'specs', 'archived');
  if (!(await fileExists(archivedDir))) {
    issues.push({
      severity: 'warning',
      message: 'specs/archived/ directory not found',
      fix: 'Run `mkdir -p specs/archived`',
    });
  }

  // Check AGENTS.md
  const agentsPath = path.join(root, 'AGENTS.md');
  if (await fileExists(agentsPath)) {
    console.log(chalk.green('✓') + ' AGENTS.md found');
  } else {
    issues.push({
      severity: 'warning',
      message: 'AGENTS.md not found',
      fix: 'Run `intent init` to create AGENTS.md for AI agent instructions',
    });
  }

  // Check GitHub PR template
  const prTemplatePath = path.join(root, '.github', 'PULL_REQUEST_TEMPLATE.md');
  if (await fileExists(prTemplatePath)) {
    console.log(chalk.green('✓') + ' GitHub PR template found');
  } else {
    issues.push({
      severity: 'info',
      message: '.github/PULL_REQUEST_TEMPLATE.md not found',
      fix: 'Run `intent init` to create the GitHub PR template',
    });
  }

  // Check active intents count
  const activeDirs = await listDirs(activeDir);
  if (activeDirs.length > 0) {
    console.log(chalk.green('✓') + ` ${activeDirs.length} active intent(s) found`);
  } else {
    issues.push({
      severity: 'info',
      message: 'No active intents found',
      fix: 'Create your first intent with `intent new "my feature"`',
    });
  }

  // Print issues
  console.log('');
  if (issues.length === 0) {
    console.log(chalk.bold.green('Everything looks great! Intent Ledger is properly configured.'));
    return;
  }

  for (const issue of issues) {
    const icon =
      issue.severity === 'error'
        ? chalk.red('✗')
        : issue.severity === 'warning'
        ? chalk.yellow('⚠')
        : chalk.blue('ℹ');

    console.log(icon + '  ' + issue.message);
    if (issue.fix) {
      console.log('   ' + chalk.gray('→ ' + issue.fix));
    }
  }

  console.log('');
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warnCount = issues.filter((i) => i.severity === 'warning').length;

  if (errorCount > 0) {
    console.log(chalk.red(`Doctor found ${errorCount} error(s) and ${warnCount} warning(s).`));
  } else {
    console.log(chalk.yellow(`Doctor found ${warnCount} warning(s). Run the suggested fixes above.`));
  }
}

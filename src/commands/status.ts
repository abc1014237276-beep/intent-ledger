import * as path from 'path';
import chalk from 'chalk';
import Table from 'cli-table3';
import { listDirs, fileExists } from '../lib/fs';
import { loadConfig, getActiveDir, getArchivedDir, getConfigPath } from '../lib/config';
import { loadIntent } from '../lib/intent';

interface StatusOptions {
  all?: boolean;
  json?: boolean;
}

export async function statusCommand(root: string, options: StatusOptions = {}): Promise<void> {
  // Check if initialized
  const configPath = getConfigPath(root);
  if (!(await fileExists(configPath))) {
    throw new Error(
      'Intent Ledger is not initialized in this directory. Run `intent init` to get started.'
    );
  }

  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);
  const archivedDir = getArchivedDir(root, config);

  const intents: Array<{ dir: string; location: 'active' | 'archived' }> = [];

  const activeDirs = await listDirs(activeDir);
  for (const d of activeDirs) {
    intents.push({ dir: path.join(activeDir, d), location: 'active' });
  }

  if (options.all) {
    const archivedDirs = await listDirs(archivedDir);
    for (const d of archivedDirs) {
      intents.push({ dir: path.join(archivedDir, d), location: 'archived' });
    }
  }

  const rows: Array<{
    id: string;
    title: string;
    status: string;
    type: string;
    risk: string;
    owner: string;
  }> = [];

  for (const { dir } of intents) {
    const intent = await loadIntent(dir);
    if (intent) {
      rows.push({
        id: intent.id,
        title: intent.title,
        status: intent.status,
        type: intent.type,
        risk: intent.risk,
        owner: intent.owner || '',
      });
    } else {
      const dirName = path.basename(dir);
      rows.push({
        id: dirName.split('-')[0] || '???',
        title: dirName,
        status: 'unknown',
        type: 'unknown',
        risk: 'unknown',
        owner: '',
      });
    }
  }

  rows.sort((a, b) => a.id.localeCompare(b.id));

  if (options.json) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  if (rows.length === 0) {
    console.log(chalk.yellow('No intents found.'));
    if (!options.all) {
      console.log('Use --all to include archived intents.');
    }
    return;
  }

  const table = new Table({
    head: [
      chalk.bold('ID'),
      chalk.bold('Title'),
      chalk.bold('Status'),
      chalk.bold('Type'),
      chalk.bold('Risk'),
      chalk.bold('Owner'),
    ],
    style: { head: [], border: [] },
  });

  for (const row of rows) {
    const statusColor =
      row.status === 'active' || row.status === 'verified'
        ? chalk.green
        : row.status === 'draft'
        ? chalk.yellow
        : row.status === 'archived'
        ? chalk.gray
        : chalk.white;

    const riskColor =
      row.risk === 'high' ? chalk.red : row.risk === 'medium' ? chalk.yellow : chalk.green;

    table.push([
      row.id,
      row.title,
      statusColor(row.status),
      row.type,
      riskColor(row.risk),
      row.owner || chalk.gray('—'),
    ]);
  }

  console.log(table.toString());
}

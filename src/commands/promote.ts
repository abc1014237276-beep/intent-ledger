import * as path from 'path';
import chalk from 'chalk';
import { loadConfig, getActiveDir } from '../lib/config';
import { loadIntent, saveIntent } from '../lib/intent';
import { listDirs } from '../lib/fs';
import type { IntentStatus as IntentStatusType } from '../lib/schema';

export async function promoteCommand(id: string, status: string, root: string): Promise<void> {
  const validStatuses: IntentStatusType[] = [
    'draft',
    'reviewed',
    'active',
    'implemented',
    'verified',
    'archived',
  ];

  if (!validStatuses.includes(status as IntentStatusType)) {
    throw new Error(
      `Invalid status: "${status}".\n` +
        `Valid statuses: ${validStatuses.join(', ')}`
    );
  }

  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);

  const activeDirs = await listDirs(activeDir);
  const paddedId = id.padStart(3, '0');
  const targetDir = activeDirs.find((d) => d.startsWith(paddedId + '-') || d.startsWith(id + '-'));

  if (!targetDir) {
    throw new Error(
      `Intent "${id}" not found in specs/active/.\n` +
        `Run \`intent status\` to see available intents.`
    );
  }

  const intentDir = path.join(activeDir, targetDir);
  const intent = await loadIntent(intentDir);

  if (!intent) {
    throw new Error(`Failed to load intent.yml for ${targetDir}`);
  }

  const oldStatus = intent.status;
  intent.status = status as IntentStatusType;
  await saveIntent(intentDir, intent);

  console.log(chalk.green('✓') + ` Promoted intent: ${targetDir}`);
  console.log(`  Status: ${chalk.yellow(oldStatus)} → ${chalk.green(status)}`);
}

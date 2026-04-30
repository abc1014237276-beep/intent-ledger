import * as path from 'path';
import chalk from 'chalk';
import { moveDir, listDirs } from '../lib/fs';
import { loadConfig, getActiveDir, getArchivedDir } from '../lib/config';
import { loadIntent, saveIntent } from '../lib/intent';

export async function archiveCommand(id: string, root: string): Promise<void> {
  const config = await loadConfig(root);
  const activeDir = getActiveDir(root, config);
  const archivedDir = getArchivedDir(root, config);

  // Find the intent folder by ID prefix
  const activeDirs = await listDirs(activeDir);
  const paddedId = id.padStart(3, '0');
  const targetDir = activeDirs.find((d) => d.startsWith(paddedId + '-') || d.startsWith(id + '-'));

  if (!targetDir) {
    // Check if already archived
    const archivedDirs = await listDirs(archivedDir);
    const alreadyArchived = archivedDirs.find(
      (d) => d.startsWith(paddedId + '-') || d.startsWith(id + '-')
    );
    if (alreadyArchived) {
      throw new Error(
        `Intent "${id}" is already archived (found in specs/archived/).\n` +
          `Run \`intent status --all\` to see all intents including archived.`
      );
    } else {
      throw new Error(
        `Intent "${id}" not found in specs/active/.\n` +
          `Run \`intent status\` to see available intents.`
      );
    }
  }

  const srcDir = path.join(activeDir, targetDir);
  const destDir = path.join(archivedDir, targetDir);

  // Update status in intent.yml
  const intent = await loadIntent(srcDir);
  if (intent) {
    intent.status = 'archived';
    await saveIntent(srcDir, intent);
  }

  // Move directory
  await moveDir(srcDir, destDir);

  console.log(chalk.green('✓') + ` Archived intent: ${targetDir}`);
  console.log(`  Moved to: specs/archived/${targetDir}`);
}

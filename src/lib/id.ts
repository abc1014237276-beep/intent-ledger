import * as fs from 'fs/promises';

export async function getNextId(activeDir: string): Promise<string> {
  let maxId = 0;
  try {
    const entries = await fs.readdir(activeDir);
    for (const entry of entries) {
      const match = entry.match(/^(\d+)-/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxId) maxId = num;
      }
    }
  } catch {
    // directory doesn't exist yet
  }
  return String(maxId + 1).padStart(3, '0');
}

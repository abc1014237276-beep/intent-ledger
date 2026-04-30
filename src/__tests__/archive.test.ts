import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';
import { archiveCommand } from '../commands/archive';

describe('archiveCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-archive-test-'));
    await initCommand(tmpDir);
    await newCommand('user login', tmpDir);
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('moves intent to archived directory', async () => {
    await archiveCommand('001', tmpDir);
    const archivedPath = path.join(tmpDir, 'specs', 'archived', '001-user-login');
    const stat = await fs.stat(archivedPath);
    expect(stat.isDirectory()).toBe(true);
  });

  it('removes intent from active directory', async () => {
    await archiveCommand('001', tmpDir);
    const activePath = path.join(tmpDir, 'specs', 'active', '001-user-login');
    await expect(fs.stat(activePath)).rejects.toThrow();
  });

  it('updates status to archived', async () => {
    await archiveCommand('001', tmpDir);
    const intentPath = path.join(tmpDir, 'specs', 'archived', '001-user-login', 'intent.yml');
    const content = await fs.readFile(intentPath, 'utf8');
    expect(content).toContain('status: archived');
  });

  it('exits with error when intent not found', async () => {
    await expect(archiveCommand('999', tmpDir)).rejects.toThrow();
  });
});

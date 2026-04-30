import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';
import { promoteCommand } from '../commands/promote';

describe('promoteCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-promote-test-'));
    await initCommand(tmpDir);
    await newCommand('user login', tmpDir);
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('updates status to active', async () => {
    await promoteCommand('001', 'active', tmpDir);
    const intentPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'intent.yml');
    const content = await fs.readFile(intentPath, 'utf8');
    expect(content).toContain('status: active');
  });

  it('updates status to implemented', async () => {
    await promoteCommand('001', 'implemented', tmpDir);
    const intentPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'intent.yml');
    const content = await fs.readFile(intentPath, 'utf8');
    expect(content).toContain('status: implemented');
  });

  it('exits with error for invalid status', async () => {
    await expect(promoteCommand('001', 'invalid-status', tmpDir)).rejects.toThrow();
  });

  it('exits with error when intent not found', async () => {
    await expect(promoteCommand('999', 'active', tmpDir)).rejects.toThrow();
  });
});

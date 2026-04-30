import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';

describe('initCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-init-test-'));
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('creates .intentledger/config.yml', async () => {
    await initCommand(tmpDir);
    const configPath = path.join(tmpDir, '.intentledger', 'config.yml');
    const stat = await fs.stat(configPath);
    expect(stat.isFile()).toBe(true);
  });

  it('creates specs/active directory', async () => {
    await initCommand(tmpDir);
    const activeDir = path.join(tmpDir, 'specs', 'active');
    const stat = await fs.stat(activeDir);
    expect(stat.isDirectory()).toBe(true);
  });

  it('creates specs/archived directory', async () => {
    await initCommand(tmpDir);
    const archivedDir = path.join(tmpDir, 'specs', 'archived');
    const stat = await fs.stat(archivedDir);
    expect(stat.isDirectory()).toBe(true);
  });

  it('creates AGENTS.md', async () => {
    await initCommand(tmpDir);
    const agentsPath = path.join(tmpDir, 'AGENTS.md');
    const stat = await fs.stat(agentsPath);
    expect(stat.isFile()).toBe(true);
  });

  it('creates all template files', async () => {
    await initCommand(tmpDir);
    const templates = [
      'intent.yml',
      'spec.md',
      'plan.md',
      'tasks.md',
      'acceptance.md',
      'decisions.md',
      'tests.md',
    ];
    for (const t of templates) {
      const tPath = path.join(tmpDir, '.intentledger', 'templates', t);
      const stat = await fs.stat(tPath);
      expect(stat.isFile()).toBe(true);
    }
  });

  it('does not overwrite existing files by default', async () => {
    await initCommand(tmpDir);
    const configPath = path.join(tmpDir, '.intentledger', 'config.yml');
    await fs.writeFile(configPath, 'CUSTOM');
    await initCommand(tmpDir);
    const content = await fs.readFile(configPath, 'utf8');
    expect(content).toBe('CUSTOM');
  });

  it('overwrites existing files with --force', async () => {
    await initCommand(tmpDir);
    const configPath = path.join(tmpDir, '.intentledger', 'config.yml');
    await fs.writeFile(configPath, 'CUSTOM');
    await initCommand(tmpDir, { force: true });
    const content = await fs.readFile(configPath, 'utf8');
    expect(content).not.toBe('CUSTOM');
  });
});

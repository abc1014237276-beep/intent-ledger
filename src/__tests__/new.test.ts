import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import * as yaml from 'js-yaml';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';

describe('newCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-new-test-'));
    await initCommand(tmpDir);
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('creates intent directory with correct slug', async () => {
    await newCommand('user login', tmpDir);
    const entries = await fs.readdir(path.join(tmpDir, 'specs', 'active'));
    expect(entries).toContain('001-user-login');
  });

  it('creates all required files', async () => {
    await newCommand('user login', tmpDir);
    const intentDir = path.join(tmpDir, 'specs', 'active', '001-user-login');
    const files = [
      'intent.yml',
      'spec.md',
      'plan.md',
      'tasks.md',
      'acceptance.md',
      'decisions.md',
      'tests.md',
    ];
    for (const f of files) {
      const stat = await fs.stat(path.join(intentDir, f));
      expect(stat.isFile()).toBe(true);
    }
  });

  it('creates contracts directory', async () => {
    await newCommand('user login', tmpDir);
    const contractsDir = path.join(tmpDir, 'specs', 'active', '001-user-login', 'contracts');
    const stat = await fs.stat(contractsDir);
    expect(stat.isDirectory()).toBe(true);
  });

  it('generates sequential IDs', async () => {
    await newCommand('first feature', tmpDir);
    await newCommand('second feature', tmpDir);
    await newCommand('third feature', tmpDir);
    const entries = await fs.readdir(path.join(tmpDir, 'specs', 'active'));
    expect(entries).toContain('001-first-feature');
    expect(entries).toContain('002-second-feature');
    expect(entries).toContain('003-third-feature');
  });

  it('stores title and metadata in intent.yml', async () => {
    await newCommand('user login', tmpDir, { type: 'feature', risk: 'high', owner: 'alice' });
    const intentPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'intent.yml');
    const raw = await fs.readFile(intentPath, 'utf8');
    const parsed = yaml.load(raw) as Record<string, string>;
    expect(parsed.title).toBe('user login');
    expect(parsed.type).toBe('feature');
    expect(parsed.risk).toBe('high');
    expect(parsed.owner).toBe('alice');
  });

  it('sets default status to draft', async () => {
    await newCommand('user login', tmpDir);
    const intentPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'intent.yml');
    const raw = await fs.readFile(intentPath, 'utf8');
    const parsed = yaml.load(raw) as Record<string, string>;
    expect(parsed.status).toBe('draft');
  });

  it('throws on invalid type', async () => {
    await expect(newCommand('user login', tmpDir, { type: 'invalid-type' })).rejects.toThrow(
      'Invalid type'
    );
  });

  it('throws on invalid risk', async () => {
    await expect(newCommand('user login', tmpDir, { risk: 'extreme' })).rejects.toThrow(
      'Invalid risk'
    );
  });

  it('error message for invalid type lists valid types', async () => {
    await expect(newCommand('user login', tmpDir, { type: 'task' })).rejects.toThrow(
      'feature, bugfix, refactor, research, docs, infra'
    );
  });

  it('error message for invalid risk lists valid risk levels', async () => {
    await expect(newCommand('user login', tmpDir, { risk: 'critical' })).rejects.toThrow(
      'low, medium, high'
    );
  });
});

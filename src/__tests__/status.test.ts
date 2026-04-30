import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';
import { archiveCommand } from '../commands/archive';
import { statusCommand } from '../commands/status';

describe('statusCommand', () => {
  let tmpDir: string;
  let stdoutLines: string[];

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-status-test-'));
    await initCommand(tmpDir);
    stdoutLines = [];
    vi.spyOn(console, 'log').mockImplementation((...args) => {
      stdoutLines.push(args.map(String).join(' '));
    });
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('shows a no intents message when empty', async () => {
    await statusCommand(tmpDir, {});
    const output = stdoutLines.join('\n');
    expect(output).toContain('No intents found');
  });

  it('shows active intents in table', async () => {
    await newCommand('user login', tmpDir, { type: 'feature', risk: 'high' });
    await statusCommand(tmpDir, {});
    const output = stdoutLines.join('\n');
    expect(output).toContain('user login');
  });

  it('shows archived intents with --all flag', async () => {
    await newCommand('user login', tmpDir);
    await archiveCommand('001', tmpDir);
    // Without --all: should show no intents
    await statusCommand(tmpDir, { all: false });
    const withoutAll = stdoutLines.join('\n');
    stdoutLines = [];
    // With --all: should show the archived intent
    await statusCommand(tmpDir, { all: true });
    const withAll = stdoutLines.join('\n');
    expect(withoutAll).toContain('No intents found');
    expect(withAll).toContain('user login');
  });

  it('outputs valid JSON with --json flag', async () => {
    // newCommand runs before spy is active so its output won't pollute
    vi.restoreAllMocks();
    await newCommand('user login', tmpDir, { type: 'feature', risk: 'high', owner: 'alice' });
    // Now re-capture only statusCommand output
    const jsonLines: string[] = [];
    vi.spyOn(console, 'log').mockImplementation((...args) => {
      jsonLines.push(args.map(String).join(' '));
    });
    await statusCommand(tmpDir, { json: true });
    vi.restoreAllMocks();
    const output = jsonLines.join('\n');
    const parsed = JSON.parse(output);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBe(1);
    expect(parsed[0].title).toBe('user login');
    expect(parsed[0].owner).toBe('alice');
  });

  it('throws when intent-ledger is not initialized', async () => {
    const emptyDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-status-empty-'));
    try {
      await expect(statusCommand(emptyDir, {})).rejects.toThrow('not initialized');
    } finally {
      await fs.rm(emptyDir, { recursive: true, force: true });
    }
  });
});

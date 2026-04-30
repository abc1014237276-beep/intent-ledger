import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';
import { doctorCommand } from '../commands/doctor';

describe('doctorCommand', () => {
  let tmpDir: string;
  let stdoutLines: string[];

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-doctor-test-'));
    stdoutLines = [];
    vi.spyOn(console, 'log').mockImplementation((...args) => {
      stdoutLines.push(args.map(String).join(' '));
    });
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('passes in a fully initialized repo', async () => {
    await initCommand(tmpDir);
    await newCommand('test feature', tmpDir);
    await doctorCommand(tmpDir);
    const output = stdoutLines.join('\n');
    expect(output).toContain('Everything looks great');
  });

  it('detects missing .intentledger directory', async () => {
    // No init — raw empty directory
    await doctorCommand(tmpDir);
    const output = stdoutLines.join('\n');
    expect(output).toContain('.intentledger/');
    expect(output).toContain('intent init');
  });

  it('detects missing AGENTS.md', async () => {
    await initCommand(tmpDir);
    // Remove AGENTS.md after init
    await fs.rm(path.join(tmpDir, 'AGENTS.md'));
    await doctorCommand(tmpDir);
    const output = stdoutLines.join('\n');
    expect(output).toContain('AGENTS.md');
  });

  it('reports no active intents as an info issue', async () => {
    await initCommand(tmpDir);
    await doctorCommand(tmpDir);
    const output = stdoutLines.join('\n');
    // With no intents, doctor should note that no active intents were found.
    // It surfaces this as an info-level issue, so the overall result is still ok.
    // Check that it mentions creating an intent.
    expect(output).toContain('intent new');
  });

  it('reports active intents count when present', async () => {
    await initCommand(tmpDir);
    await newCommand('test feature', tmpDir);
    await doctorCommand(tmpDir);
    const output = stdoutLines.join('\n');
    expect(output).toMatch(/1 active intent/);
  });
});

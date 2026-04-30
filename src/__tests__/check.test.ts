import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { initCommand } from '../commands/init';
import { newCommand } from '../commands/new';
import { checkCommand } from '../commands/check';

describe('checkCommand', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-check-test-'));
    await initCommand(tmpDir);
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('passes with no intents', async () => {
    const result = await checkCommand(tmpDir);
    expect(result).toBe(true);
  });

  it('passes with valid intent', async () => {
    await newCommand('user login', tmpDir);
    // Templates already contain required sections, so it should pass
    const result = await checkCommand(tmpDir);
    expect(result).toBe(true);
  });

  it('fails when config is missing', async () => {
    const emptyDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-empty-'));
    try {
      const result = await checkCommand(emptyDir);
      expect(result).toBe(false);
    } finally {
      await fs.rm(emptyDir, { recursive: true, force: true });
    }
  });

  it('fails when required file is missing', async () => {
    await newCommand('user login', tmpDir);
    const specPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'spec.md');
    await fs.rm(specPath);
    const result = await checkCommand(tmpDir);
    expect(result).toBe(false);
  });

  it('fails when spec.md is missing required sections', async () => {
    await newCommand('user login', tmpDir);
    const specPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'spec.md');
    await fs.writeFile(
      specPath,
      '# spec without required sections\n\n## Problem\nSome problem.\n\n## Goal\nSome goal.\n'
    );
    const result = await checkCommand(tmpDir);
    expect(result).toBe(false);
  });

  it('fails when tasks.md has no checkboxes', async () => {
    await newCommand('user login', tmpDir);
    const tasksPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'tasks.md');
    await fs.writeFile(tasksPath, '# Tasks\n\nNo checkboxes here.\n');
    const result = await checkCommand(tmpDir);
    expect(result).toBe(false);
  });

  it('fails when acceptance.md has no items', async () => {
    await newCommand('user login', tmpDir);
    const acceptancePath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'acceptance.md');
    await fs.writeFile(acceptancePath, '# Acceptance Criteria\n\nNo items defined yet.\n');
    const result = await checkCommand(tmpDir);
    expect(result).toBe(false);
  });

  it('fails when spec.md is missing ## Goal section', async () => {
    await newCommand('user login', tmpDir);
    const specPath = path.join(tmpDir, 'specs', 'active', '001-user-login', 'spec.md');
    await fs.writeFile(
      specPath,
      '# spec\n\n## Problem\nSome problem.\n\n## Non-goals\n-\n\n## Constraints\n-\n'
    );
    const result = await checkCommand(tmpDir);
    expect(result).toBe(false);
  });
});

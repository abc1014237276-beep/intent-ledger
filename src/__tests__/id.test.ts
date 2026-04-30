import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import { getNextId } from '../lib/id';

describe('getNextId', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'intent-id-test-'));
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('returns 001 for empty directory', async () => {
    expect(await getNextId(tmpDir)).toBe('001');
  });

  it('returns 002 when 001 exists', async () => {
    await fs.mkdir(path.join(tmpDir, '001-my-feature'));
    expect(await getNextId(tmpDir)).toBe('002');
  });

  it('returns next sequential ID', async () => {
    await fs.mkdir(path.join(tmpDir, '001-feature-a'));
    await fs.mkdir(path.join(tmpDir, '002-feature-b'));
    await fs.mkdir(path.join(tmpDir, '003-feature-c'));
    expect(await getNextId(tmpDir)).toBe('004');
  });

  it('handles non-existent directory', async () => {
    const nonExistent = path.join(tmpDir, 'does-not-exist');
    expect(await getNextId(nonExistent)).toBe('001');
  });

  it('pads IDs to 3 digits', async () => {
    for (let i = 1; i <= 9; i++) {
      await fs.mkdir(path.join(tmpDir, `00${i}-feature-${i}`));
    }
    expect(await getNextId(tmpDir)).toBe('010');
  });
});

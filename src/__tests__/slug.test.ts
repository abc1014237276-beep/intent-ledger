import { describe, it, expect } from 'vitest';
import { slugify } from '../lib/slug';

describe('slugify', () => {
  it('converts to lowercase', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('replaces spaces with hyphens', () => {
    expect(slugify('user login flow')).toBe('user-login-flow');
  });

  it('removes special characters', () => {
    expect(slugify('fix: payment timeout!')).toBe('fix-payment-timeout');
  });

  it('collapses multiple spaces', () => {
    expect(slugify('a  b   c')).toBe('a-b-c');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  hello world  ')).toBe('hello-world');
  });

  it('handles empty string', () => {
    expect(slugify('')).toBe('');
  });

  it('handles already slugified string', () => {
    expect(slugify('user-login')).toBe('user-login');
  });
});

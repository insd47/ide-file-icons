import { describe, expect, it } from 'vitest';
import { getFileIcon } from '../src/index.js';

describe('getFileIcon', () => {
  it('resolves by extension', () => {
    expect(getFileIcon('index.ts', 'dark').id).toBe('typescript');
    expect(getFileIcon('page.mdx', 'light').id).toBe('mdx');
  });

  it('resolves by file name before extension', () => {
    expect(getFileIcon('Dockerfile', 'dark').id).toBe('docker');
    expect(getFileIcon('package.json', 'light').id).toBe('npm');
  });

  it('falls back to text', () => {
    const icon = getFileIcon('whatever.unknownext', 'dark');
    expect(icon.id).toBe('text');
    expect(icon.matched).toBe('fallback');
  });
});

import { describe, expect, it } from 'vitest';
import { getFileIconPath } from '../src/index.js';

describe('getFileIconPath', () => {
  it('resolves by extension', () => {
    expect(getFileIconPath('index.ts')).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript',
    );
    expect(getFileIconPath('page.mdx')).toBe('AllIcons/fileTypes/mdx');
  });

  it('resolves compound extensions before the final extension', () => {
    expect(getFileIconPath('component.test.tsx')).toBe(
      'JavaScriptLanguageIcons/icons/expui/fileTypes/tsxTest',
    );
  });

  it('resolves by file name before extension', () => {
    expect(getFileIconPath('Dockerfile')).toBe('DockerIcons/icons/dockerFile');
    expect(getFileIconPath('package.json')).toBe(
      'JavaScriptLanguageIcons/icons/expui/fileTypes/npm',
    );
  });

  it('normalizes paths and falls back to text', () => {
    expect(getFileIconPath('/workspace/src/INDEX.TS')).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript',
    );
    expect(getFileIconPath('whatever.unknownext')).toBe('AllIcons/expui/fileTypes/text');
  });
});

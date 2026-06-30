import { describe, expect, it } from 'vitest';
import { getFileIconPath, getThemedFileIconPath } from '../src/index.js';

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
    expect(getFileIconPath('Dockerfile')).toBe(
      'ToolboxPlatformFileTypeImagesAssetsIcons/file-types/docker',
    );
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

  it('returns themed paths with light-only fallbacks', () => {
    expect(getThemedFileIconPath('index.ts', true)).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript_dark.svg',
    );
    expect(getThemedFileIconPath('Dockerfile', true)).toBe(
      'ToolboxPlatformFileTypeImagesAssetsIcons/file-types/docker.svg',
    );
    expect(getThemedFileIconPath('.gitignore', true)).toBe(
      'AllIcons/expui/fileTypes/ignored_dark.svg',
    );
  });
});

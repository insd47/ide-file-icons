import { describe, expect, it } from 'vitest';
import { resolveFileIcon } from '../src/index.js';

describe('resolveFileIcon', () => {
  it('resolves by extension', () => {
    expect(resolveFileIcon('index.ts')).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript.svg',
    );
    expect(resolveFileIcon('page.mdx')).toBe('AllIcons/fileTypes/mdx.svg');
  });

  it('resolves compound extensions before the final extension', () => {
    expect(resolveFileIcon('component.test.tsx')).toBe(
      'JavaScriptLanguageIcons/icons/expui/fileTypes/tsxTest.svg',
    );
  });

  it('resolves by file name before extension', () => {
    expect(resolveFileIcon('Dockerfile')).toBe(
      'ToolboxPlatformFileTypeImagesAssetsIcons/file-types/docker.svg',
    );
    expect(resolveFileIcon('yarn.lock')).toBe(
      'JavaScriptLanguageIcons/icons/expui/fileTypes/npm.svg',
    );
  });

  it('normalizes paths and falls back to text', () => {
    expect(resolveFileIcon('/workspace/src/INDEX.TS')).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript.svg',
    );
    expect(resolveFileIcon('whatever.unknownext')).toBe('AllIcons/expui/fileTypes/text.svg');
  });

  it('returns themed paths with light-only fallbacks', () => {
    expect(resolveFileIcon('index.ts', 'dark')).toBe(
      'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript_dark.svg',
    );
    expect(resolveFileIcon('Dockerfile', 'dark')).toBe(
      'ToolboxPlatformFileTypeImagesAssetsIcons/file-types/docker.svg',
    );
    expect(resolveFileIcon('.gitignore', 'dark')).toBe(
      'AllIcons/expui/fileTypes/ignored_dark.svg',
    );
  });
});

export type FileIconTheme = 'dark' | 'light';

export interface FileIconSource {
  readonly set: string;
  readonly section: string;
  readonly name: string;
  readonly url: string;
  readonly license: 'Apache-2.0';
  readonly copyright: string;
}

export interface FileIconDefinition {
  readonly id: string;
  readonly theme: FileIconTheme;
  readonly width: number;
  readonly height: number;
  readonly viewBox: string;
  readonly svg: string;
  readonly body: string;
  readonly source: FileIconSource;
}

export interface FileIconResult extends FileIconDefinition {
  readonly matched: 'fileName' | 'extension' | 'fallback';
  readonly key: string;
}

export { getFileIcon, getFileIconById, hasFileIcon } from './resolver.js';
export { fileIconIds, fileIconManifest, fileNameIconMap, fileExtensionIconMap } from './generated/icons.js';

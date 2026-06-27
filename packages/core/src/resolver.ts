import { fileExtensionIconMap, fileIconManifest, fileNameIconMap } from './generated/icons.js';
import type { FileIconDefinition, FileIconResult, FileIconTheme } from './index.js';

const fallbackIconId = 'text';

export function getFileIcon(filename: string, theme: FileIconTheme): FileIconResult {
  const normalized = normalizeFileName(filename);
  const byName = findByFileName(normalized);
  if (byName) return toResult(byName, theme, 'fileName', normalized);

  const extension = findExtension(normalized);
  if (extension) {
    const byExtension = fileExtensionIconMap[extension];
    if (byExtension) return toResult(byExtension, theme, 'extension', extension);
  }

  return toResult(fallbackIconId, theme, 'fallback', fallbackIconId);
}

export function getFileIconById(id: string, theme: FileIconTheme): FileIconDefinition | null {
  const icon = fileIconManifest[id]?.[theme] ?? fileIconManifest[id]?.light ?? fileIconManifest[fallbackIconId]?.[theme];
  return icon ? { id, theme, ...icon } : null;
}

export function hasFileIcon(id: string): boolean {
  return id in fileIconManifest;
}

function toResult(id: string, theme: FileIconTheme, matched: FileIconResult['matched'], key: string): FileIconResult {
  const icon = getFileIconById(id, theme) ?? getFileIconById(fallbackIconId, theme);
  if (!icon) throw new Error('Generated icon manifest is missing the fallback text icon.');
  return { ...icon, matched, key };
}

function findByFileName(filename: string): string | undefined {
  if (fileNameIconMap[filename]) return fileNameIconMap[filename];
  const lower = filename.toLowerCase();
  return fileNameIconMap[lower];
}

function findExtension(filename: string): string | null {
  const lower = filename.toLowerCase();
  const parts = lower.split('.').filter(Boolean);
  for (let index = 0; index < parts.length; index += 1) {
    const candidate = parts.slice(index).join('.');
    if (fileExtensionIconMap[candidate]) return candidate;
  }
  return parts.at(-1) ?? null;
}

function normalizeFileName(filename: string): string {
  const trimmed = filename.trim();
  const slash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
  return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
}

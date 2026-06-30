import { extensions, fallback, names } from './manifest.js';

export function getFileIconPath(filename: string): string {
  const normalized = normalizeFileName(filename);
  const byName = findByFileName(normalized);
  if (byName) return byName;

  const byExtension = findByExtension(normalized);
  return byExtension ?? fallback;
}

function findByFileName(filename: string): string | undefined {
  return names[filename] ?? names[filename.toLowerCase()];
}

function findByExtension(filename: string): string | undefined {
  const parts = filename.toLowerCase().split('.').filter(Boolean);

  for (let index = 0; index < parts.length; index += 1) {
    const candidate = parts.slice(index).join('.');
    const iconPath = extensions[candidate];
    if (iconPath) return iconPath;
  }

  return undefined;
}

function normalizeFileName(filename: string): string {
  const trimmed = filename.trim();
  const slash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
  return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
}

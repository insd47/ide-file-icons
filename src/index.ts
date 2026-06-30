import { extensions, fallback, names, lightners } from './manifest.js';

export function getFileIconPath(filename: string): string {
  const trimmed = filename.trim();
  const slash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
  filename = slash >= 0 ? trimmed.slice(slash + 1) : trimmed;

  const result = names[filename] ?? names[filename.toLowerCase()];
  if (result) return result;

  const parts = filename.toLowerCase().split('.').filter(Boolean);

  for (let i = 0; i < parts.length; i += 1) {
    const candidate = parts.slice(i).join('.');
    const result = extensions[candidate];
    if (result) return result;
  }

  return fallback;
}

export function getThemedFileIconPath(filename: string, dark: boolean = false) {
  let path = getFileIconPath(filename);

  if (!dark || lightners.includes(path)) {
    path = `${path}.svg`;
  } else {
    path = `${path}_dark.svg`;
  }

  return path;
}

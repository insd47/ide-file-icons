import { extensions, fallback, names, lightners } from './manifest.js';

export function resolveFileIcon(filename: string, theme: Theme = 'light'): string {
  const trimmed = filename.trim();
  const slash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
  filename = slash >= 0 ? trimmed.slice(slash + 1) : trimmed;

  const result = names[filename] ?? names[filename.toLowerCase()];
  if (result) return darken(result, theme);

  const parts = filename.toLowerCase().split('.').filter(Boolean);

  for (let i = 0; i < parts.length; i += 1) {
    const candidate = parts.slice(i).join('.');
    const result = extensions[candidate];
    if (result) return darken(result, theme);
  }

  return darken(fallback, theme);
}

function darken(path: string, theme: Theme = 'dark') {
  if (theme !== 'dark' || lightners.includes(path)) {
    path = `${path}.svg`;
  } else {
    path = `${path}_dark.svg`;
  }

  return path;
}

type Theme = 'dark' | 'light';

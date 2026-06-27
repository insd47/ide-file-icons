import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const catalogUrl = 'https://intellij-icons.jetbrains.design/data.json';
const iconBaseUrl = 'https://intellij-icons.jetbrains.design/icons';
const generatedPath = path.resolve('src/generated/icons.ts');
const excludedPath = path.resolve('EXCLUDED_ICONS.md');

type IconTheme = 'dark' | 'light';

interface CatalogSet {
  set: string;
  icons: CatalogIcon[];
}

interface CatalogIcon {
  name: string;
  section: string;
  kind: string;
  dark?: boolean;
  variants?: number;
}

interface SourceIcon {
  id: string;
  theme: IconTheme;
  svg: string;
  width: number;
  height: number;
  viewBox: string;
  body: string;
  source: {
    set: string;
    section: string;
    name: string;
    url: string;
    license: 'Apache-2.0';
    copyright: string;
  };
}

interface ExcludedIcon {
  id: string;
  reason: string;
}

const aliases = {
  text: ['AllIcons/expui/fileTypes/text', 'AllIcons/fileTypes/text'],
  unknown: ['AllIcons/expui/fileTypes/unknown', 'AllIcons/fileTypes/unknown'],
  typescript: ['JavaScriptCoreIcons/icons/expui/fileTypes/typeScript', 'JavaScriptCoreIcons/icons/fileTypes/TypeScriptFile'],
  tsx: ['JavaScriptCoreIcons/icons/expui/fileTypes/tsx', 'JavaScriptCoreIcons/icons/fileTypes/TSX'],
  javascript: ['AllIcons/expui/fileTypes/javaScript', 'AllIcons/fileTypes/javaScript'],
  jsx: ['JavaScriptCoreIcons/icons/expui/fileTypes/jsx', 'JavaScriptCoreIcons/icons/fileTypes/jsx'],
  json: ['AllIcons/expui/fileTypes/json', 'AllIcons/fileTypes/json'],
  yaml: ['AllIcons/expui/fileTypes/yaml', 'AllIcons/fileTypes/yaml'],
  html: ['AllIcons/expui/fileTypes/html', 'AllIcons/fileTypes/html'],
  css: ['AllIcons/expui/fileTypes/css', 'AllIcons/fileTypes/css'],
  markdown: ['AllIcons/fileTypes/mdx', 'LocalTestManagementIcons/icons/TestCasesMdFile'],
  mdx: ['AllIcons/fileTypes/mdx'],
  java: ['AllIcons/expui/fileTypes/java', 'AllIcons/fileTypes/java'],
  shell: ['AllIcons/expui/fileTypes/shell'],
  xml: ['AllIcons/expui/fileTypes/xml', 'AllIcons/fileTypes/xml'],
  properties: ['AllIcons/expui/fileTypes/properties', 'AllIcons/fileTypes/properties'],
  archive: ['AllIcons/expui/fileTypes/archive', 'AllIcons/fileTypes/archive'],
  image: ['AllIcons/expui/fileTypes/image', 'AllIcons/fileTypes/image'],
  font: ['AllIcons/expui/fileTypes/font'],
  config: ['AllIcons/expui/fileTypes/config', 'AllIcons/expui/ide/configFile'],
  gitignore: ['AllIcons/expui/fileTypes/gitignore', 'AllIcons/vcs/ignore_file'],
  http: ['AllIcons/expui/fileTypes/http'],
  csv: ['AllIcons/expui/fileTypes/csv'],
  sql: ['JpaIcons/icons/newui/sqlFile', 'JpaIcons/icons/sqlFile'],
  python: ['PythonParserIcons/icons/com/jetbrains/python/parser/pythonFile', 'AllIcons/language/python'],
  kotlin: ['KotlinBaseResourcesIcons/org/jetbrains/kotlin/idea/icons/kotlin_file'],
  ruby: ['RubyIcons/icons/ruby/rubyFile'],
  erb: ['RubyIcons/icons/expui/erb/erbFile', 'RubyIcons/icons/erb/erbFile'],
  c: ['CidrLangIcons/icons/expui/fileTypes/c', 'CidrLangIcons/icons/fileTypes/c'],
  cpp: ['CidrLangIcons/icons/expui/fileTypes/cpp', 'CidrLangIcons/icons/fileTypes/cpp'],
  h: ['CidrLangIcons/icons/expui/fileTypes/h', 'CidrLangIcons/icons/fileTypes/h'],
  cuda: ['CidrLangIcons/icons/expui/fileTypes/cu', 'CidrLangIcons/icons/fileTypes/cu'],
  makefile: ['MakefileIcons/icons/expui/makefile', 'ClionMakefileIcons/icons/expui/makefile'],
  rust: ['RustroverCommonIcons/icons/expui/rustFile', 'RustroverCommonIcons/icons/rustFile', 'AllIcons/language/rust'],
  go: ['GoGeneratedIcons/icons/expui/go', 'AllIcons/language/go'],
  dart: ['DartIcons/icons/dart_file'],
  gradle: ['GradleIcons/icons/gradleFile'],
  protobuf: ['ProtoeditorCoreIcons/icons/newui/protoFile'],
  graphql: ['GraphQLIcons/icons/graphqlFile', 'AllIcons/expui/fileTypes/json'],
  docker: ['DockerIcons/icons/dockerFile', 'AllIcons/expui/fileTypes/config'],
  vue: ['AquaFrameworksCypressIcons/icons/frameworks/vueJs'],
  svelte: ['AquaFrameworksCypressIcons/icons/frameworks/svelte'],
  react: ['AquaFrameworksCypressIcons/icons/frameworks/react'],
  eslint: ['JavaScriptLanguageIcons/icons/expui/fileTypes/eslint'],
  prettier: ['JavaScriptLanguageIcons/icons/expui/fileTypes/prettier'],
  npm: ['JavaScriptLanguageIcons/icons/expui/fileTypes/npm'],
  testJs: ['JavaScriptLanguageIcons/icons/expui/fileTypes/jsTest'],
  testJsx: ['JavaScriptLanguageIcons/icons/expui/fileTypes/jsxTest'],
  testTs: ['JavaScriptLanguageIcons/icons/expui/fileTypes/tsTest'],
  testTsx: ['JavaScriptLanguageIcons/icons/expui/fileTypes/tsxTest']
} as const;

const fileNames: Record<string, string> = {
  dockerfile: 'docker',
  '.dockerignore': 'gitignore',
  '.gitignore': 'gitignore',
  '.gitattributes': 'gitignore',
  '.gitmodules': 'gitignore',
  '.editorconfig': 'config',
  'package.json': 'npm',
  'package-lock.json': 'npm',
  'pnpm-lock.yaml': 'npm',
  'yarn.lock': 'npm',
  'tsconfig.json': 'typescript',
  'jsconfig.json': 'javascript',
  readme: 'markdown',
  'readme.md': 'markdown',
  makefile: 'makefile',
  'cmakelists.txt': 'cpp',
  'cargo.toml': 'rust',
  'cargo.lock': 'rust',
  'go.mod': 'go',
  'go.sum': 'go',
  'build.gradle': 'gradle',
  'build.gradle.kts': 'gradle',
  '.eslintrc': 'eslint',
  '.eslintrc.js': 'eslint',
  '.eslintrc.cjs': 'eslint',
  '.eslintrc.json': 'eslint',
  '.prettierrc': 'prettier',
  '.prettierrc.json': 'prettier'
};

const extensions: Record<string, string> = {
  ts: 'typescript',
  mts: 'typescript',
  cts: 'typescript',
  tsx: 'react',
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  jsx: 'react',
  'test.ts': 'testTs',
  'test.tsx': 'testTsx',
  'test.js': 'testJs',
  'test.jsx': 'testJsx',
  json: 'json',
  jsonc: 'json',
  json5: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  html: 'html',
  htm: 'html',
  css: 'css',
  md: 'markdown',
  markdown: 'markdown',
  mdx: 'mdx',
  java: 'java',
  kt: 'kotlin',
  kts: 'kotlin',
  py: 'python',
  pyi: 'python',
  rb: 'ruby',
  erb: 'erb',
  sh: 'shell',
  bash: 'shell',
  zsh: 'shell',
  fish: 'shell',
  ps1: 'shell',
  bat: 'shell',
  xml: 'xml',
  xhtml: 'xml',
  properties: 'properties',
  toml: 'config',
  ini: 'config',
  conf: 'config',
  cfg: 'config',
  c: 'c',
  h: 'h',
  hh: 'h',
  hpp: 'h',
  hxx: 'h',
  cc: 'cpp',
  cpp: 'cpp',
  cxx: 'cpp',
  ccm: 'cpp',
  cppm: 'cpp',
  ixx: 'cpp',
  cu: 'cuda',
  cuh: 'cuda',
  rs: 'rust',
  go: 'go',
  dart: 'dart',
  gradle: 'gradle',
  proto: 'protobuf',
  gql: 'graphql',
  graphql: 'graphql',
  dockerfile: 'docker',
  vue: 'vue',
  svelte: 'svelte',
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  gif: 'image',
  webp: 'image',
  svg: 'image',
  ico: 'image',
  ttf: 'font',
  woff: 'font',
  woff2: 'font',
  eot: 'font',
  zip: 'archive',
  rar: 'archive',
  gz: 'archive',
  tar: 'archive',
  '7z': 'archive',
  csv: 'csv',
  sql: 'sql',
  http: 'http',
  rest: 'http'
};

async function main() {
  const catalog = await fetchJson<CatalogSet[]>(catalogUrl);
  const byKey = new Map<string, CatalogIcon & { set: string }>();

  for (const group of catalog) {
    for (const icon of group.icons) {
      if (icon.kind !== 'svg') continue;
      byKey.set(toKey(group.set, icon.section, icon.name), { ...icon, set: group.set });
    }
  }

  const manifest: Record<string, Partial<Record<IconTheme, Omit<SourceIcon, 'id' | 'theme'>>>> = {};
  const excluded: ExcludedIcon[] = [];

  for (const [id, candidates] of Object.entries(aliases)) {
    const failures: string[] = [];

    for (const key of candidates) {
      const candidate = byKey.get(key);
      if (!candidate) {
        failures.push(`${key}: no catalog candidate`);
        continue;
      }

      const collected: Partial<Record<IconTheme, Omit<SourceIcon, 'id' | 'theme'>>> = {};

      for (const theme of ['light', 'dark'] as const) {
        const downloaded = await downloadTheme(candidate, theme);
        if (!downloaded) continue;

        const parsed = parseSvg(downloaded.svg);
        if (!parsed) {
          failures.push(`${key}/${theme}: invalid svg`);
          continue;
        }

        if (!isApacheLicensed(downloaded.svg)) {
          failures.push(`${key}/${theme}: missing Apache 2.0 header (${downloaded.url})`);
          continue;
        }

        collected[theme] = {
          svg: downloaded.svg,
          width: parsed.width,
          height: parsed.height,
          viewBox: parsed.viewBox,
          body: parsed.body,
          source: {
            set: candidate.set,
            section: candidate.section,
            name: candidate.name,
            url: downloaded.url,
            license: 'Apache-2.0',
            copyright: extractCopyright(downloaded.svg)
          }
        };
      }

      if (collected.light || collected.dark) {
        if (!collected.dark && collected.light) collected.dark = collected.light;
        if (!collected.light && collected.dark) collected.light = collected.dark;
        manifest[id] = collected;
        break;
      }
    }

    if (!manifest[id]) excluded.push({ id, reason: failures.join('; ') });
  }

  const usableIds = new Set(Object.keys(manifest).filter(id => manifest[id]?.light || manifest[id]?.dark));
  const normalizedFileNames = filterMap(fileNames, usableIds);
  const normalizedExtensions = filterMap(extensions, usableIds);

  await mkdir(path.dirname(generatedPath), { recursive: true });
  await writeFile(generatedPath, renderGenerated(manifest, normalizedFileNames, normalizedExtensions), 'utf8');
  await writeFile(excludedPath, renderExcluded(excluded), 'utf8');

  console.log(`Generated ${Object.keys(manifest).length} icon aliases at ${generatedPath}`);
  if (excluded.length) {
    console.log(`Excluded ${excluded.length} candidates:\n${excluded.map(item => `- ${item.id}: ${item.reason}`).join('\n')}`);
  }
}

async function downloadTheme(icon: CatalogIcon & { set: string }, theme: IconTheme): Promise<{ url: string; svg: string } | null> {
  const suffix = theme === 'dark' ? '_dark' : '';
  const url = `${iconBaseUrl}/${toKey(icon.set, icon.section, icon.name)}${suffix}.svg`;
  const response = await fetch(url);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Failed to download ${url}: ${response.status}`);
  return { url, svg: await response.text() };
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
  return await response.json() as T;
}

function toKey(set: string, section: string, name: string): string {
  return [set, section, name].filter(Boolean).join('/').replace(/\/+/g, '/');
}

function parseSvg(svg: string) {
  const tag = svg.match(/<svg\b([^>]*)>/i);
  const close = svg.match(/<\/svg>\s*$/i);
  if (!tag || !close) return null;

  const attrs = tag[1] ?? '';
  const width = Number(attrs.match(/\bwidth="(\d+)"/)?.[1] ?? 16);
  const height = Number(attrs.match(/\bheight="(\d+)"/)?.[1] ?? 16);
  const viewBox = attrs.match(/\bviewBox="([^"]+)"/)?.[1] ?? `0 0 ${width} ${height}`;
  const body = svg.slice((tag.index ?? 0) + tag[0].length, close.index).trim();
  return { width, height, viewBox, body };
}

function isApacheLicensed(svg: string): boolean {
  return /Apache\s*2\.0|Apache License,? Version 2\.0|Apache-2\.0/i.test(svg) && /JetBrains/i.test(svg);
}

function extractCopyright(svg: string): string {
  return svg.match(/<!--\s*([^]*?Copyright[^]*?)\s*-->/i)?.[1]?.replace(/\s+/g, ' ').trim() ?? 'Copyright JetBrains s.r.o. and contributors.';
}

function filterMap(source: Record<string, string>, usableIds: Set<string>) {
  return Object.fromEntries(Object.entries(source).filter(([, id]) => usableIds.has(id)));
}

function renderGenerated(
  manifest: Record<string, Partial<Record<IconTheme, Omit<SourceIcon, 'id' | 'theme'>>>>,
  names: Record<string, string>,
  exts: Record<string, string>
): string {
  const ids = Object.keys(manifest).sort();
  return `/* This file is generated by scripts/sync-icons.ts. Do not edit by hand. */\n` +
    `import type { FileIconDefinition } from '../index.js';\n\n` +
    `type GeneratedIcon = Omit<FileIconDefinition, 'id' | 'theme'>;\n\n` +
    `const rawFileIconManifest = ${JSON.stringify(sortObject(manifest), null, 2)} as const;\n\n` +
    `export const fileIconManifest = rawFileIconManifest as Record<string, Partial<Record<'dark' | 'light', GeneratedIcon>>>;\n\n` +
    `export const fileIconIds = ${JSON.stringify(ids, null, 2)} as const;\n\n` +
    `const rawFileNameIconMap = ${JSON.stringify(sortObject(names), null, 2)} as const;\n\n` +
    `export const fileNameIconMap = rawFileNameIconMap as Record<string, string>;\n\n` +
    `const rawFileExtensionIconMap = ${JSON.stringify(sortObject(exts), null, 2)} as const;\n\n` +
    `export const fileExtensionIconMap = rawFileExtensionIconMap as Record<string, string>;\n`;
}

function renderExcluded(excluded: ExcludedIcon[]): string {
  if (!excluded.length) return '# Excluded Icons\n\nNo candidate icons were excluded.\n';

  return '# Excluded Icons\n\n' +
    'These aliases were not included because no candidate SVG could be verified with an Apache 2.0 JetBrains license header.\n\n' +
    excluded
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(item => `- \`${item.id}\`: ${item.reason}`)
      .join('\n') +
    '\n';
}

function sortObject<T>(object: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
}

await main();

# @insd47/ide-file-icons

Resolve filenames to [IntelliJ Platform Icons](https://intellij-icons.jetbrains.design) SVG paths.

This package does not include SVG files, React components, bundler asset imports, or runtime
dependencies. It only returns path strings that can be used with the JetBrains icon CDN or with a
local mirror that follows the same directory structure.

## Usage

```ts
import { resolveFileIcon } from '@insd47/ide-file-icons';

const path = resolveFileIcon('archive.zip');
// => 'AllIcons/expui/fileTypes/archive.svg'

const src = `https://intellij-icons.jetbrains.design/icons/${path}`;
```

Use the second argument to request a dark icon.

```ts
const path = resolveFileIcon('index.ts', 'dark');
// => 'JavaScriptCoreIcons/icons/expui/fileTypes/typeScript_dark.svg'
```

Some JetBrains icons do not provide a separate dark variant. In those cases, `resolveFileIcon`
returns the light `.svg` path even when `theme` is `"dark"`.

```ts
resolveFileIcon('Dockerfile', "dark");
// => 'ToolboxPlatformFileTypeImagesAssetsIcons/file-types/docker.svg'
```

For a fully local app, mirror the same path structure under your public assets:

```ts
const src = `/icons/${resolveFileIcon('index.ts', "dark")}`;
```

## Resolution

`resolveFileIcon(filename: string, dark?: boolean): string`

Resolution runs in this order:

1. Exact filename match, e.g. `Dockerfile`, `.gitignore`, `cargo.toml`.
2. Longest extension match, so `component.test.tsx` is checked as `test.tsx` before `tsx`.
3. Fallback to a generic text-file icon.

Leading directories are ignored, so `index.ts`, `src/index.ts`, and `/workspace/src/index.ts`
resolve the same way.

## License

MIT. See [LICENSE](./LICENSE) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for attribution
and usage notes on the JetBrains icons.

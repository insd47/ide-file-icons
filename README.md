# @insd47/ide-file-icons

Resolve filenames to [IntelliJ Platform Icons](https://intellij-icons.jetbrains.design) source paths.
No SVGs, no React components, no bundler-specific asset imports, and zero runtime dependencies — just
a filename in, a path out.

```ts
import {getFileIconPath} from '@insd47/ide-file-icons';

const path = getFileIconPath('archive.zip');
// => 'AllIcons/expui/fileTypes/archive'
```

This package does not include SVG files. It only maps a filename to a source path, which you combine
with a JetBrains icon URL or a local mirror that follows the same path structure.

## Building icon URLs

Append the path to the JetBrains icon host:

```ts
import {getThemedFileIconPath} from '@insd47/ide-file-icons';

const path = getThemedFileIconPath('index.ts', true);
const src = `https://intellij-icons.jetbrains.design/icons/${path}`;
```

Or serve the icons from your own app by mirroring the same path structure under your public assets:

```ts
const path = getFileIconPath('index.ts');
const src = `/icons/${path}.svg`;
```

Some JetBrains icons do not provide a separate dark variant. `getThemedFileIconPath(filename, true)`
falls back to the light SVG filename for those paths.

## API

### `getFileIconPath(filename: string): string`

Returns the icon source path for `filename`. Resolution runs in this order:

1. **Exact filename match** — e.g. `Dockerfile`, `package.json`, `.gitignore` (case-insensitive).
2. **Extension match** — the longest matching extension wins, so `index.test.ts` is tried as
   `test.ts` before `ts`.
3. **Fallback** — a generic text-file icon path when nothing matches.

Any leading directory is ignored, so both `index.ts` and `src/index.ts` resolve the same way.

### `getThemedFileIconPath(filename: string, dark?: boolean): string`

Returns the same source path with a `.svg` or `_dark.svg` filename suffix. When the selected icon has
no dark variant, the helper returns the light `.svg` filename even if `dark` is `true`.

## License

MIT. See [LICENSE](./LICENSE) and the [Third Party Notices](./THIRD_PARTY_NOTICES.md) for
attribution and usage notes on the JetBrains icons.

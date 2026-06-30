# @insd47/ide-file-icons

Resolve filenames to JetBrains icon source paths.

```ts
import { getFileIconPath } from '@insd47/ide-file-icons';

const path = getFileIconPath('archive.zip');
const src = `https://intellij-icons.jetbrains.design/icons/${path}.svg`;
```

This package does not include SVG files, React components, or bundler-specific asset imports. It only maps a filename to
a source path such as `AllIcons/expui/fileTypes/archive`.

```ts
const path = getFileIconPath('index.ts');
const light = `https://intellij-icons.jetbrains.design/icons/${path}.svg`;
const dark = `https://intellij-icons.jetbrains.design/icons/${path}_dark.svg`;
```

For a fully local app, mirror the same path structure under your public assets:

```ts
const path = getFileIconPath('index.ts');
const src = `/icons/${path}.svg`;
```

Some JetBrains icons do not provide separate dark variants. If you construct dark URLs with the `_dark` suffix, keep a
light URL fallback in the consuming app.

See [Third Party Notices](./THIRD_PARTY_NOTICES.md) for attribution and usage notes.

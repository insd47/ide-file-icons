# @insd47/ide-file-icons

Framework-agnostic resolver for selected IDE-style file icons.

`getFileIcon(filename, theme)` requires an explicit theme because a plain JavaScript package cannot infer user color scheme.

```ts
import { getFileIcon } from '@insd47/ide-file-icons';

const icon = getFileIcon('page.mdx', 'dark');
console.log(icon.svg);
```

This package only includes source SVGs that retain a JetBrains Apache 2.0 license header. See `THIRD_PARTY_NOTICES.md` for attribution and `EXCLUDED_ICONS.md` for skipped aliases.

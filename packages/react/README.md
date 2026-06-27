# @insd47/ide-file-icons-react

React 19+ components for `@insd47/ide-file-icons`.

```tsx
import { FileIcon, FileIconProvider } from '@insd47/ide-file-icons-react';

export function Example() {
  return (
    <FileIconProvider theme="dark">
      <FileIcon name="page.mdx" aria-label="MDX file" />
    </FileIconProvider>
  );
}
```

`FileIcon` accepts normal SVG props. Pass a `theme` prop for one-off overrides, or set the default with `FileIconProvider`.

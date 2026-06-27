'use client';

import { createContext, use, type ComponentProps, type PropsWithChildren } from 'react';
import { getFileIcon, type FileIconTheme } from '@insd47/ide-file-icons';

export function FileIconProvider({ theme, children }: ProviderProps) {
  return <Context value={theme}>{children}</Context>;
}

export function FileIcon({ name, theme, width, height, viewBox, ...props }: FileIconProps) {
  const contextTheme = use(Context);
  const icon = getFileIcon(name, theme ?? contextTheme);

  return (
    <svg
      {...props}
      width={width ?? icon.width}
      height={height ?? icon.height}
      viewBox={viewBox ?? icon.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

export interface ProviderProps extends PropsWithChildren {
  theme: FileIconTheme;
}

export interface FileIconProps extends Omit<
  ComponentProps<'svg'>,
  'children' | 'dangerouslySetInnerHTML'
> {
  name: string;
  theme?: FileIconTheme;
}

const Context = createContext<FileIconTheme>('dark');

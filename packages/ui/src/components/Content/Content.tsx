import type { ReactNode } from 'react';
import './Content.css';

export type ContentProps = {
  children: ReactNode;
};

/** 应用外壳内容区：占据剩余空间。 */
export function Content({ children }: ContentProps) {
  return <main className="ds-content">{children}</main>;
}

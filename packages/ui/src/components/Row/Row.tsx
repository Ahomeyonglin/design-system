import type { ReactNode } from 'react';
import './Row.css';

export type RowGutter = 'sm' | 'md' | 'lg' | 'xl';

export type RowProps = {
  gutter?: RowGutter;
  children: ReactNode;
};

/** 24 栅格行容器：只放 Col，gutter 为列与行间距。 */
export function Row({ gutter, children }: RowProps) {
  return <div className={`ds-row${gutter ? ` ds-row--${gutter}` : ''}`}>{children}</div>;
}

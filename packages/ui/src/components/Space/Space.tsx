import type { ReactNode } from 'react';
import './Space.css';

export type SpaceDirection = 'horizontal' | 'vertical';
export type SpaceSize = 'sm' | 'md' | 'lg' | 'xl';

export type SpaceProps = {
  direction?: SpaceDirection;
  size?: SpaceSize;
  children: ReactNode;
};

/** 间距容器：给一组元素统一行内或纵向间隔，替代手写 margin。 */
export function Space({ direction = 'horizontal', size = 'md', children }: SpaceProps) {
  return <div className={`ds-space ds-space--${direction} ds-space--${size}`}>{children}</div>;
}

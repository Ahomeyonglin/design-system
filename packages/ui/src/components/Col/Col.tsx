import type { ReactNode } from 'react';
import './Col.css';

export type ColProps = {
  span: number;
  offset?: number;
  children: ReactNode;
};

/** 24 栅格列：span 为占列数（1–24），offset 为向右偏移列数（0–23）。 */
export function Col({ span, offset = 0, children }: ColProps) {
  const classes = ['ds-col', `ds-col--span-${span}`];
  if (offset > 0) {
    classes.push(`ds-col--offset-${offset}`);
  }
  return <div className={classes.join(' ')}>{children}</div>;
}

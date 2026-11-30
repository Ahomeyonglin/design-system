import type { ReactNode } from 'react';
import './Divider.css';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerProps =
  | {
      orientation?: 'horizontal';
      children?: ReactNode;
    }
  | {
      orientation: 'vertical';
    };

export function Divider(props: DividerProps) {
  const vertical = props.orientation === 'vertical';
  const children = props.orientation === 'vertical' ? undefined : props.children;
  const labeled = children !== undefined;

  return (
    <div
      className={`ds-divider ds-divider--${vertical ? 'vertical' : 'horizontal'}${
        labeled ? ' ds-divider--labeled' : ''
      }`}
      role="separator"
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
    >
      {labeled ? <span className="ds-divider__text">{children}</span> : null}
    </div>
  );
}

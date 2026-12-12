import { Children, isValidElement, type ReactNode } from 'react';
import { Sider } from '../Sider/Sider.js';
import './Layout.css';

export type LayoutProps = {
  children: ReactNode;
};

/** 应用外壳容器：检测直接子元素是否含 Sider，有则横向排列，否则纵向。 */
export function Layout({ children }: LayoutProps) {
  const hasSider = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === Sider,
  );

  return <div className={`ds-layout${hasSider ? ' ds-layout--has-sider' : ''}`}>{children}</div>;
}

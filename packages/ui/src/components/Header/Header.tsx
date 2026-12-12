import type { ReactNode } from 'react';
import './Header.css';

export type HeaderProps = {
  children: ReactNode;
};

/** 应用外壳顶栏：固定高度，放品牌、导航或全局操作。 */
export function Header({ children }: HeaderProps) {
  return <header className="ds-header">{children}</header>;
}

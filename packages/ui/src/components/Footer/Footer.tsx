import type { ReactNode } from 'react';
import './Footer.css';

export type FooterProps = {
  children: ReactNode;
};

/** 应用外壳底栏：放版权或次要信息。 */
export function Footer({ children }: FooterProps) {
  return <footer className="ds-footer">{children}</footer>;
}

import type { ReactNode } from 'react';
import './Link.css';

export type LinkProps = {
  href: string;
  external?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

export function Link({ href, external = false, onClick, children }: LinkProps) {
  return (
    <a
      className="ds-link"
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
    >
      {children}
    </a>
  );
}

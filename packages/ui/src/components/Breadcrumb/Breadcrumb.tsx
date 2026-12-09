import type { ReactNode } from 'react';
import { Link } from '../Link/Link.js';
import './Breadcrumb.css';

export type BreadcrumbItem = {
  label: ReactNode;
  href?: string;
};

export type BreadcrumbProps = {
  label: string;
  items: BreadcrumbItem[];
};

export function Breadcrumb({ label, items }: BreadcrumbProps) {
  return (
    <nav className="ds-breadcrumb" aria-label={label}>
      <ol className="ds-breadcrumb__list">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li className="ds-breadcrumb__item" key={`${index}-${item.href ?? ''}`}>
              {last || !item.href ? (
                <span className="ds-breadcrumb__current" aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
              {last ? null : (
                <span className="ds-breadcrumb__separator" aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

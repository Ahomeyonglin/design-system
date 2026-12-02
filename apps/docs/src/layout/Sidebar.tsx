import { useEffect, useState } from 'react';
import { Icon } from '@ahomeyonglin/ui/Icon';
import { PAGES, type RouteMatch } from '../router';
import type { Theme } from '../lib/support';
import { hrefFor } from '../lib/url-state';
import { isMobileViewport, mobileQuery } from '../lib/viewport';

interface SidebarProps {
  route: RouteMatch;
  theme: Theme;
  brand: string;
}

function isActive(route: RouteMatch, name: string): boolean {
  if (name === 'components') {
    return route.name === 'components' || route.name === 'component-detail';
  }
  return route.name === name;
}

export function Sidebar({ route, theme, brand }: SidebarProps) {
  const [navOpen, setNavOpen] = useState(() => !isMobileViewport());

  useEffect(() => {
    const query = mobileQuery();
    if (!query) {
      return;
    }
    const mediaQuery = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => setNavOpen(!event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isMobileViewport()) {
      setNavOpen(false);
    }
  }, [route.name]);

  return (
    <aside className="docs-sidebar">
      <a className="docs-brand" href={hrefFor('/', { theme, brand })}>
        <span>Design System</span>
        <span className="docs-brand__meta">Token 验收台与查询台</span>
      </a>

      <details
        className="docs-nav-details"
        open={navOpen}
        onToggle={(event) => setNavOpen(event.currentTarget.open)}
      >
        <summary className="docs-nav-details__toggle">
          <span>主导航</span>
          <span className="docs-nav-details__chevron">
            <Icon name="chevron-down" />
          </span>
        </summary>

        <nav className="docs-nav" aria-label="主导航">
          <ul>
            {PAGES.filter((page) => !page.hidden).map((page) => {
              const active = isActive(route, page.name);
              return (
                <li key={page.path}>
                  <a
                    href={hrefFor(page.path, { theme, brand })}
                    aria-current={active ? 'page' : undefined}
                  >
                    {page.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </details>
    </aside>
  );
}

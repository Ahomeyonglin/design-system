import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import './Anchor.css';

export type AnchorItem = {
  key: string;
  href: string;
  title: ReactNode;
  children?: AnchorItem[];
};

export type AnchorProps = {
  items: AnchorItem[];
  offsetTop?: number;
};

function flattenItems(items: AnchorItem[]): AnchorItem[] {
  return items.flatMap((item) => [
    item,
    ...(item.children ? flattenItems(item.children) : []),
  ]);
}

/** 页内锚点：点击平滑滚动到目标，IntersectionObserver 高亮当前 section。 */
export function Anchor({ items, offsetTop = 0 }: AnchorProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const flatItems = flattenItems(items);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const targets = new Map<string, Element>();
    for (const item of flatItems) {
      const target = document.querySelector(item.href);
      if (target) {
        targets.set(item.key, target);
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          for (const [key, target] of targets) {
            if (target === entry.target) {
              setActiveKey(key);
            }
          }
        }
      },
      { rootMargin: `${-offsetTop}px 0px -70% 0px` },
    );
    for (const target of targets.values()) {
      observer.observe(target);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, offsetTop]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, item: AnchorItem) => {
    const target = document.querySelector(item.href);
    if (!target) {
      return;
    }
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - offsetTop;
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveKey(item.key);
  };

  const renderItems = (list: AnchorItem[], depth: number): ReactNode => (
    <ul className={depth === 0 ? 'ds-anchor__root' : 'ds-anchor__group'}>
      {list.map((item) => (
        <li key={item.key} className="ds-anchor__item">
          <a
            className={`ds-anchor__link${activeKey === item.key ? ' ds-anchor__link--active' : ''}`}
            href={item.href}
            aria-current={activeKey === item.key ? 'location' : undefined}
            onClick={(event) => handleClick(event, item)}
          >
            {item.title}
          </a>
          {item.children?.length ? renderItems(item.children, depth + 1) : null}
        </li>
      ))}
    </ul>
  );

  return <nav className="ds-anchor">{renderItems(items, 0)}</nav>;
}

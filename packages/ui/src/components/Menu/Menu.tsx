import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon.js';
import './Menu.css';

export type MenuItem =
  | { type?: 'item'; key: string; label: ReactNode; icon?: IconName; disabled?: boolean }
  | {
      type: 'submenu';
      key: string;
      label: ReactNode;
      icon?: IconName;
      children: MenuItem[];
      disabled?: boolean;
    }
  | { type: 'group'; key: string; label: ReactNode; children: MenuItem[] };

export type MenuMode = 'vertical' | 'horizontal';

export type MenuProps = {
  items: MenuItem[];
  selectedKeys?: string[];
  onSelect?: (key: string) => void;
  openKeys?: string[];
  onOpenChange?: (keys: string[]) => void;
  mode?: MenuMode;
};

type SelectableItem = Exclude<MenuItem, { type: 'group' }>;

type FlatEntry = {
  item: SelectableItem;
  depth: number;
  parentKey: string | null;
};

function flatten(
  items: MenuItem[],
  openKeys: string[],
  depth = 0,
  parentKey: string | null = null,
): FlatEntry[] {
  return items.flatMap((item) => {
    if (item.type === 'group') {
      return flatten(item.children, openKeys, depth, parentKey);
    }
    const entry: FlatEntry = { item, depth, parentKey };
    if (item.type === 'submenu' && openKeys.includes(item.key)) {
      return [entry, ...flatten(item.children, openKeys, depth + 1, item.key)];
    }
    return [entry];
  });
}

/** 导航菜单：支持子菜单展开与分组，受控 selectedKeys / openKeys。 */
export function Menu({
  items,
  selectedKeys = [],
  onSelect,
  openKeys = [],
  onOpenChange,
  mode = 'vertical',
}: MenuProps) {
  const visible = flatten(items, openKeys);
  const itemRefs = useRef(new Map<string, HTMLButtonElement>());

  const isSelected = (key: string) => selectedKeys.includes(key);
  const isOpen = (key: string) => openKeys.includes(key);

  const toggle = (key: string) => {
    onOpenChange?.(isOpen(key) ? openKeys.filter((item) => item !== key) : [...openKeys, key]);
  };

  const focusItem = (key: string) => {
    itemRefs.current.get(key)?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, entry: FlatEntry) => {
    const enabled = visible.filter((item) => !item.item.disabled);
    const index = enabled.findIndex((item) => item.item.key === entry.item.key);
    const verticalMove = mode === 'vertical';
    const nextKey = verticalMove
      ? enabled[index + 1]?.item.key
      : enabled[index + 1]?.item.key;
    const prevKey = verticalMove
      ? enabled[index - 1]?.item.key
      : enabled[index - 1]?.item.key;

    if (event.key === 'ArrowDown' || (mode === 'horizontal' && event.key === 'ArrowRight')) {
      event.preventDefault();
      if (nextKey) {
        focusItem(nextKey);
      }
      return;
    }
    if (event.key === 'ArrowUp' || (mode === 'horizontal' && event.key === 'ArrowLeft')) {
      event.preventDefault();
      if (prevKey) {
        focusItem(prevKey);
      }
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      if (enabled[0]) {
        focusItem(enabled[0].item.key);
      }
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      if (enabled[enabled.length - 1]) {
        focusItem(enabled[enabled.length - 1].item.key);
      }
      return;
    }
    if (event.key === 'ArrowRight' && entry.item.type === 'submenu') {
      event.preventDefault();
      if (!isOpen(entry.item.key)) {
        toggle(entry.item.key);
      } else if (enabled[index + 1]) {
        focusItem(enabled[index + 1].item.key);
      }
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (entry.item.type === 'submenu' && isOpen(entry.item.key)) {
        toggle(entry.item.key);
      } else if (entry.parentKey) {
        focusItem(entry.parentKey);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (entry.item.type === 'submenu') {
        toggle(entry.item.key);
      } else if (!entry.item.disabled) {
        onSelect?.(entry.item.key);
      }
    }
  };

  const renderItems = (list: MenuItem[], depth: number): ReactNode => (
    <ul className={depth === 0 ? 'ds-menu__root' : 'ds-menu__group'} role="menu">
      {list.map((item) => {
        if (item.type === 'group') {
          return (
            <li key={item.key} className="ds-menu__group-item" role="none">
              <div className="ds-menu__group-title">{item.label}</div>
              {renderItems(item.children, depth + 1)}
            </li>
          );
        }

        const hasChildren = item.type === 'submenu';
        const open = hasChildren && isOpen(item.key);
        const selected = isSelected(item.key);
        const index = visible.findIndex((entry) => entry.item.key === item.key);
        const tabbable = index === 0;

        return (
          <li
            key={item.key}
            className={`ds-menu__item${hasChildren ? ' ds-menu__item--submenu' : ''}`}
            role="none"
          >
            <button
              ref={(node) => {
                if (node) {
                  itemRefs.current.set(item.key, node);
                } else {
                  itemRefs.current.delete(item.key);
                }
              }}
              className="ds-menu__label"
              type="button"
              role="menuitem"
              tabIndex={tabbable ? 0 : -1}
              aria-haspopup={hasChildren ? 'menu' : undefined}
              aria-expanded={hasChildren ? open : undefined}
              aria-current={selected ? 'page' : undefined}
              disabled={item.disabled}
              onClick={() => {
                if (hasChildren) {
                  toggle(item.key);
                } else if (!item.disabled) {
                  onSelect?.(item.key);
                }
              }}
              onKeyDown={(event) => {
                const entry = visible.find((visibleItem) => visibleItem.item.key === item.key);
                if (entry) {
                  handleKeyDown(event, entry);
                }
              }}
            >
              {item.icon ? <Icon name={item.icon} /> : null}
              <span className="ds-menu__text">{item.label}</span>
              {hasChildren ? (
                <span className="ds-menu__caret" aria-hidden="true">
                  <Icon name={open || mode === 'horizontal' ? 'chevron-down' : 'chevron-right'} />
                </span>
              ) : null}
            </button>
            {hasChildren && open ? renderItems(item.children, depth + 1) : null}
          </li>
        );
      })}
    </ul>
  );

  return <nav className={`ds-menu ds-menu--${mode}`}>{renderItems(items, 0)}</nav>;
}

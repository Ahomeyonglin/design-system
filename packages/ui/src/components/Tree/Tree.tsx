import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Tree.css';

export type TreeNode = {
  key: string;
  label: ReactNode;
  children?: TreeNode[];
  disabled?: boolean;
};

export type TreeProps = {
  label: string;
  items: TreeNode[];
  expandedKeys: string[];
  onExpandedChange: (keys: string[]) => void;
  selectedKey: string | null;
  onSelect: (key: string) => void;
};

type FlatNode = {
  node: TreeNode;
  depth: number;
  parentKey: string | null;
  expanded: boolean;
};

function flatten(items: TreeNode[], expandedKeys: string[], depth = 0, parentKey: string | null = null): FlatNode[] {
  return items.flatMap((node) => {
    const expanded = expandedKeys.includes(node.key);
    const current: FlatNode = { node, depth, parentKey, expanded };
    if (!expanded || !node.children?.length) {
      return [current];
    }
    return [current, ...flatten(node.children, expandedKeys, depth + 1, node.key)];
  });
}

export function Tree({
  label,
  items,
  expandedKeys,
  onExpandedChange,
  selectedKey,
  onSelect,
}: TreeProps) {
  const visible = flatten(items, expandedKeys);
  const nodeRefs = useRef(new Map<string, HTMLLIElement>());

  const toggle = (key: string) => {
    onExpandedChange(
      expandedKeys.includes(key)
        ? expandedKeys.filter((item) => item !== key)
        : [...expandedKeys, key],
    );
  };

  const focusNode = (key: string) => {
    nodeRefs.current.get(key)?.focus();
  };

  useEffect(() => {
    if (selectedKey && visible.some((entry) => entry.node.key === selectedKey)) {
      return;
    }
    const first = visible[0];
    if (first) {
      focusNode(first.node.key);
    }
    // 只在首次挂载与外部数据变化时把焦点落到首个可见节点
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, current: FlatNode) => {
    const index = visible.findIndex((entry) => entry.node.key === current.node.key);
    const neighbors = visible.filter((entry) => !entry.node.disabled);
    const neighborIndex = neighbors.findIndex((entry) => entry.node.key === current.node.key);

    const move = (next?: FlatNode) => {
      if (!next) {
        return;
      }
      event.preventDefault();
      focusNode(next.node.key);
    };

    if (event.key === 'ArrowDown') {
      move(neighbors[neighborIndex + 1]);
      return;
    }
    if (event.key === 'ArrowUp') {
      move(neighbors[neighborIndex - 1]);
      return;
    }
    if (event.key === 'Home') {
      move(neighbors[0]);
      return;
    }
    if (event.key === 'End') {
      move(neighbors[neighbors.length - 1]);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (!current.expanded && current.node.children?.length) {
        toggle(current.node.key);
        return;
      }
      if (current.expanded) {
        move(visible[index + 1]);
      }
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (current.expanded) {
        toggle(current.node.key);
        return;
      }
      if (current.parentKey) {
        focusNode(current.parentKey);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!current.node.disabled) {
        onSelect(current.node.key);
      }
    }
  };

  const renderNodes = (nodes: TreeNode[], depth: number): ReactNode => (
    <ul className={depth === 0 ? 'ds-tree__root' : 'ds-tree__group'} role={depth === 0 ? 'tree' : 'group'} aria-label={depth === 0 ? label : undefined}>
      {nodes.map((node) => {
        const expanded = expandedKeys.includes(node.key);
        const hasChildren = Boolean(node.children?.length);
        return (
          <li
            key={node.key}
            ref={(element) => {
              if (element) {
                nodeRefs.current.set(node.key, element);
              } else {
                nodeRefs.current.delete(node.key);
              }
            }}
            className="ds-tree__item"
            role="treeitem"
            aria-level={depth + 1}
            aria-expanded={hasChildren ? expanded : undefined}
            aria-selected={selectedKey === node.key}
            aria-disabled={node.disabled || undefined}
            tabIndex={selectedKey === node.key || (!selectedKey && depth === 0) ? 0 : -1}
            onClick={() => {
              if (!node.disabled) {
                onSelect(node.key);
              }
            }}
            onKeyDown={(event) => {
              const entry = visible.find((item) => item.node.key === node.key);
              if (entry) {
                handleKeyDown(event, entry);
              }
              if (event.key === 'Enter' || event.key === ' ') {
                event.stopPropagation();
              }
            }}
          >
            <span className="ds-tree__row">
              <span
                className="ds-tree__toggle"
                aria-hidden="true"
                data-hidden={hasChildren ? undefined : true}
                onClick={(event) => {
                  event.stopPropagation();
                  if (hasChildren) {
                    toggle(node.key);
                  }
                }}
              >
                <Icon name={expanded ? 'chevron-down' : 'chevron-right'} />
              </span>
              <span className="ds-tree__label">{node.label}</span>
            </span>
            {hasChildren && expanded ? renderNodes(node.children ?? [], depth + 1) : null}
          </li>
        );
      })}
    </ul>
  );

  return <div className="ds-tree">{renderNodes(items, 0)}</div>;
}

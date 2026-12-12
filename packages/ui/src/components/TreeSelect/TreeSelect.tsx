import { useEffect, useRef, useState } from 'react';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import { FieldTrigger } from '../../lib/field/FieldTrigger.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import { Tree, type TreeNode } from '../Tree/Tree.js';
import './TreeSelect.css';

export type TreeSelectProps = {
  label: string;
  placeholder: string;
  items: TreeNode[];
  value: string | null;
  onChange: (key: string) => void;
  disabled?: boolean;
  error?: string;
  description?: string;
  required?: boolean;
  name?: string;
  id?: string;
};

function findLabel(items: TreeNode[], key: string | null): string | null {
  if (!key) {
    return null;
  }
  for (const node of items) {
    if (node.key === key) {
      return typeof node.label === 'string' ? node.label : key;
    }
    if (node.children) {
      const found = findLabel(node.children, key);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

export function TreeSelect({
  label,
  placeholder,
  items,
  value,
  onChange,
  disabled = false,
  error,
  description,
  required = false,
  name,
  id,
}: TreeSelectProps) {
  const [open, setOpen] = useState(false);
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);
  const wasOpen = useRef(false);

  const overlay = useOverlay({
    open,
    onOpenChange: (next) => {
      if (next && value) {
        const chain: string[] = [];
        const walk = (nodes: TreeNode[], path: string[]): boolean =>
          nodes.some((node) => {
            const current = [...path, node.key];
            if (node.key === value) {
              chain.push(...current.slice(0, -1));
              return true;
            }
            return node.children ? walk(node.children, current) : false;
          });
        walk(items, []);
        setExpandedKeys((keys) => Array.from(new Set([...keys, ...chain])));
      }
      setOpen(next);
    },
  });

  useEffect(() => {
    if (wasOpen.current && !open) {
      (overlay.refs.reference.current as HTMLElement | null)?.focus();
    }
    wasOpen.current = open;
  }, [open, overlay.refs.reference]);

  return (
    <FieldFrame
      label={label}
      description={description}
      error={error}
      required={required}
      id={id}
    >
      {({ id: controlId, describedBy, invalid }) => (
        <>
          <FieldTrigger
            id={controlId}
            display={findLabel(items, value)}
            placeholder={placeholder}
            icon="chevron-down"
            describedBy={describedBy}
            invalid={invalid}
            disabled={disabled}
            name={name}
            setReference={overlay.refs.setReference}
            referenceProps={overlay.getReferenceProps({
              'aria-haspopup': 'tree',
              'aria-expanded': open,
            })}
          />
          {open ? (
            <OverlayPortal context={overlay.context} open={open} manageFocus={false}>
              <FloatingSurface
                className="ds-tree-select__panel"
                floatingRef={overlay.refs.setFloating}
                floatingStyles={overlay.floatingStyles}
                floatingProps={overlay.getFloatingProps({
                  role: 'dialog',
                  'aria-label': label,
                })}
              >
                <Tree
                  label={label}
                  items={items}
                  expandedKeys={expandedKeys}
                  onExpandedChange={setExpandedKeys}
                  selectedKey={value}
                  onSelect={(key) => {
                    onChange(key);
                    setOpen(false);
                  }}
                />
              </FloatingSurface>
            </OverlayPortal>
          ) : null}
        </>
      )}
    </FieldFrame>
  );
}

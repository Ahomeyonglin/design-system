import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import { useCollapseGroup } from '../../lib/collapse-group/collapse-group.js';
import './CollapseItem.css';

export type CollapseItemProps = {
  value: string;
  title: ReactNode;
  children: ReactNode;
  disabled?: boolean;
};

export function CollapseItem({ value, title, children, disabled = false }: CollapseItemProps) {
  const group = useCollapseGroup();

  if (!group) {
    throw new Error('CollapseItem 必须放在 Collapse 内使用。');
  }

  const open = group.isOpen(value) && !disabled;

  return (
    <div className="ds-collapse-item" data-open={open || undefined} data-disabled={disabled || undefined}>
      <button
        className="ds-collapse-item__trigger"
        type="button"
        id={group.triggerId(value)}
        aria-expanded={open}
        aria-controls={group.panelId(value)}
        disabled={disabled}
        onClick={() => group.toggle(value)}
      >
        <span className="ds-collapse-item__title">{title}</span>
        <span className="ds-collapse-item__icon" aria-hidden="true">
          <Icon name="chevron-down" />
        </span>
      </button>
      <div
        className="ds-collapse-item__panel"
        id={group.panelId(value)}
        role="region"
        aria-labelledby={group.triggerId(value)}
        inert={!open}
      >
        <div className="ds-collapse-item__content">{children}</div>
      </div>
    </div>
  );
}

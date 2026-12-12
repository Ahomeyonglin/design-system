import type { HTMLAttributes, ReactNode } from 'react';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useControllableOpen } from '../../lib/overlay/useControllableOpen.js';
import { useOverlay, type OverlayTrigger } from '../../lib/overlay/useOverlay.js';
import { Icon, type IconName } from '../Icon/Icon.js';
import './Dropdown.css';

export type DropdownItem = {
  key: string;
  label: ReactNode;
  icon?: IconName;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
};

export type DropdownProps = {
  items: DropdownItem[];
  children: ReactNode;
  trigger?: OverlayTrigger;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 命令下拉：触发器 + 浮层命令列表，click / hover 触发，Esc 与点击外部关闭。 */
export function Dropdown({ items, children, trigger = 'click', open, onOpenChange }: DropdownProps) {
  const [visible, setVisible] = useControllableOpen(open, onOpenChange);
  const overlay = useOverlay({
    open: visible,
    onOpenChange: setVisible,
    trigger,
    placement: 'bottom-start',
    offset: 4,
  });

  const referenceProps = overlay.getReferenceProps() as HTMLAttributes<HTMLSpanElement>;

  return (
    <span
      className="ds-dropdown__reference"
      ref={overlay.refs.setReference}
      {...referenceProps}
      aria-haspopup="menu"
      aria-expanded={visible}
    >
      {children}
      {visible ? (
        <OverlayPortal context={overlay.context} open={visible} manageFocus={false}>
          <FloatingSurface
            className="ds-dropdown"
            floatingRef={overlay.refs.setFloating}
            floatingStyles={overlay.floatingStyles}
            floatingProps={overlay.getFloatingProps({ role: 'menu' })}
          >
            <ul className="ds-dropdown__list">
              {items.map((item) => (
                <li key={item.key} role="none">
                  <button
                    className="ds-dropdown__item"
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    data-danger={item.danger || undefined}
                    onClick={() => {
                      if (!item.disabled) {
                        item.onClick?.();
                        setVisible(false);
                      }
                    }}
                  >
                    {item.icon ? <Icon name={item.icon} /> : null}
                    <span className="ds-dropdown__text">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </FloatingSurface>
        </OverlayPortal>
      ) : null}
    </span>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useControllableOpen } from '../../lib/overlay/useControllableOpen.js';
import { useOverlay, type OverlayPlacement } from '../../lib/overlay/useOverlay.js';
import './Popover.css';

export type PopoverProps = {
  content: ReactNode;
  placement?: OverlayPlacement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

/** 交互气泡：click 切换，内容可以是任意节点；Esc 与点击外部关闭。 */
export function Popover({
  content,
  placement = 'bottom-start',
  open,
  onOpenChange,
  children,
}: PopoverProps) {
  const [visible, setVisible] = useControllableOpen(open, onOpenChange);
  const overlay = useOverlay({
    open: visible,
    onOpenChange: setVisible,
    placement,
    trigger: 'click',
    offset: 8,
  });

  const referenceProps = overlay.getReferenceProps() as HTMLAttributes<HTMLSpanElement>;

  return (
    <span
      className="ds-popover__reference"
      ref={overlay.refs.setReference}
      {...referenceProps}
      aria-expanded={visible}
      aria-haspopup="dialog"
    >
      {children}
      {visible ? (
        <OverlayPortal context={overlay.context} open={visible} manageFocus={false}>
          <FloatingSurface
            className="ds-popover"
            floatingRef={overlay.refs.setFloating}
            floatingStyles={overlay.floatingStyles}
            floatingProps={overlay.getFloatingProps({ role: 'dialog' })}
          >
            {content}
          </FloatingSurface>
        </OverlayPortal>
      ) : null}
    </span>
  );
}

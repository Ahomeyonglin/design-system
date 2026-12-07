import type { HTMLAttributes, ReactNode } from 'react';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useControllableOpen } from '../../lib/overlay/useControllableOpen.js';
import { useOverlay, type OverlayPlacement } from '../../lib/overlay/useOverlay.js';
import './Tooltip.css';

export type TooltipProps = {
  content: string;
  placement?: OverlayPlacement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

/** 就近说明：hover 与 focus 触发，只承载纯文本，不接收交互内容。 */
export function Tooltip({
  content,
  placement = 'top',
  open,
  onOpenChange,
  children,
}: TooltipProps) {
  const [visible, setVisible] = useControllableOpen(open, onOpenChange);
  const overlay = useOverlay({
    open: visible,
    onOpenChange: setVisible,
    placement,
    trigger: 'hover',
    offset: 8,
  });

  const referenceProps = overlay.getReferenceProps() as HTMLAttributes<HTMLSpanElement>;

  return (
    <span
      className="ds-tooltip__reference"
      ref={overlay.refs.setReference}
      {...referenceProps}
    >
      {children}
      {visible ? (
        <OverlayPortal context={overlay.context} open={visible} manageFocus={false}>
          <FloatingSurface
            className="ds-tooltip"
            floatingRef={overlay.refs.setFloating}
            floatingStyles={overlay.floatingStyles}
            floatingProps={overlay.getFloatingProps({ role: 'tooltip' })}
          >
            {content}
          </FloatingSurface>
        </OverlayPortal>
      ) : null}
    </span>
  );
}

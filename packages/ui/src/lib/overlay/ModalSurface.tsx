import type { ReactElement } from 'react';
import { useDismiss, useFloating, useInteractions } from '@floating-ui/react';
import { OverlayPortal } from './OverlayPortal.js';

export interface ModalSurfaceProps {
  open: boolean;
  onClose: () => void;
  /** 是否允许 Esc 与点击遮罩关闭，默认开启。 */
  dismissible?: boolean;
  /** 标题元素 id，供 aria-labelledby 引用。 */
  labelledBy: string;
  scrimClassName: string;
  surfaceClassName: string;
  children: ReactElement;
}

/**
 * 模态底座：遮罩 + 面板 + 焦点捕获 + 滚动锁定 + Esc / 遮罩关闭。
 * Modal 与 Drawer 共用，组件内不再直接引用 Floating UI。
 */
export function ModalSurface({
  open,
  onClose,
  dismissible = true,
  labelledBy,
  scrimClassName,
  surfaceClassName,
  children,
}: ModalSurfaceProps) {
  const { refs, context } = useFloating({
    open,
    onOpenChange: (next) => {
      if (!next) {
        onClose();
      }
    },
  });

  const dismiss = useDismiss(context, {
    escapeKey: dismissible,
    outsidePress: dismissible,
  });
  const { getFloatingProps } = useInteractions([dismiss]);

  if (!open) {
    return null;
  }

  return (
    <OverlayPortal context={context} open={open} modal>
      <div className={scrimClassName}>
        <div
          ref={refs.setFloating}
          className={surfaceClassName}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          {...getFloatingProps()}
        >
          {children}
        </div>
      </div>
    </OverlayPortal>
  );
}

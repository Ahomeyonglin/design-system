import type { ReactElement, ReactNode } from 'react';
import { FloatingFocusManager, FloatingPortal, type FloatingContext } from '@floating-ui/react';
import { useScrollLock } from './useScrollLock.js';

export interface OverlayPortalProps {
  context: FloatingContext;
  open: boolean;
  /** 模态浮层：捕获焦点、关闭后还原焦点，并锁定页面滚动。 */
  modal?: boolean;
  /** 只读浮层（说明气泡等）不接管焦点，避免焦点被拉进内容。 */
  manageFocus?: boolean;
  children: ReactElement;
}

/**
 * 浮层挂载点：portal 到 body，按需管理焦点与滚动。
 * 只给组件内部使用，不进 registry，也不暴露给页面。
 */
export function OverlayPortal({
  context,
  open,
  modal = false,
  manageFocus = true,
  children,
}: OverlayPortalProps) {
  useScrollLock(open && modal);

  const content: ReactNode = manageFocus ? (
    <FloatingFocusManager context={context} modal={modal} disabled={!open}>
      {children}
    </FloatingFocusManager>
  ) : (
    children
  );

  return <FloatingPortal>{content}</FloatingPortal>;
}

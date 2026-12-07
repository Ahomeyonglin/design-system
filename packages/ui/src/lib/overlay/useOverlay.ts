import type { CSSProperties } from 'react';
import {
  autoUpdate,
  flip,
  offset as offsetMiddleware,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  type FloatingContext,
  type UseFloatingReturn,
  type UseInteractionsReturn,
} from '@floating-ui/react';

/** 组件可用的朝向子集：只暴露常规四向与两个对齐端点。 */
export type OverlayPlacement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end';

/** 触发方式：click 用于气泡与确认，hover 用于只读说明。 */
export type OverlayTrigger = 'click' | 'hover';

export interface UseOverlayOptions {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  placement?: OverlayPlacement;
  trigger?: OverlayTrigger;
  /** 浮层与触发元素的间距，由调用组件按场景传入。 */
  offset?: number;
  /** 是否响应 Esc 与点击外部关闭，默认开启。 */
  dismissible?: boolean;
  /** 浮层最小宽度对齐触发元素，用于下拉列表这类需要与输入框等宽的浮层。 */
  matchReferenceWidth?: boolean;
}

export interface Overlay {
  refs: UseFloatingReturn['refs'];
  floatingStyles: CSSProperties;
  context: FloatingContext;
  getReferenceProps: UseInteractionsReturn['getReferenceProps'];
  getFloatingProps: UseInteractionsReturn['getFloatingProps'];
}

/**
 * 浮层定位与交互底座：Floating UI 的定位、翻转、平移，加点击切换与关闭行为。
 * 只给组件内部使用，不进 registry，也不暴露给页面。
 */
export function useOverlay({
  open,
  onOpenChange,
  placement = 'bottom-start',
  trigger = 'click',
  offset = 0,
  dismissible = true,
  matchReferenceWidth = false,
}: UseOverlayOptions): Overlay {
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange,
    placement,
    middleware: matchReferenceWidth
      ? [
          offsetMiddleware(offset),
          flip(),
          shift(),
          size({
            apply({ rects, elements }) {
              elements.floating.style.minWidth = `${rects.reference.width}px`;
            },
          }),
        ]
      : [offsetMiddleware(offset), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(context, { enabled: trigger === 'click' });
  const hover = useHover(context, { enabled: trigger === 'hover', move: false });
  const focus = useFocus(context, { enabled: trigger === 'hover' });
  const dismiss = useDismiss(context, {
    escapeKey: dismissible,
    outsidePress: dismissible && trigger === 'click',
  });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    hover,
    focus,
    dismiss,
  ]);

  return { refs, floatingStyles, context, getReferenceProps, getFloatingProps };
}


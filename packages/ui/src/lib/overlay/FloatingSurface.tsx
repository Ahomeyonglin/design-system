import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export interface FloatingSurfaceProps {
  floatingRef: (node: HTMLElement | null) => void;
  floatingStyles: CSSProperties;
  floatingProps: Record<string, unknown>;
  className: string;
  children: ReactNode;
}

/**
 * 浮层元素：统一挂载定位 ref、定位样式与 Floating UI 的交互属性。
 * 组件层不允许内联样式，浮层定位只能经过这里。
 */
export function FloatingSurface({
  floatingRef,
  floatingStyles,
  floatingProps,
  className,
  children,
}: FloatingSurfaceProps) {
  const interactionProps = floatingProps as HTMLAttributes<HTMLElement>;

  return (
    <div ref={floatingRef} className={className} style={floatingStyles} {...interactionProps}>
      {children}
    </div>
  );
}

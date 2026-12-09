import { createContext, useContext } from 'react';

export interface CollapseGroup {
  isOpen: (value: string) => boolean;
  toggle: (value: string) => void;
  triggerId: (value: string) => string;
  panelId: (value: string) => string;
}

/**
 * 折叠组的下行通道：Collapse 提供，CollapseItem 消费。
 * 展开态只由 Collapse 持有，CollapseItem 只负责渲染与触发。
 */
export const CollapseGroupContext = createContext<CollapseGroup | null>(null);

export function useCollapseGroup(): CollapseGroup | null {
  return useContext(CollapseGroupContext);
}

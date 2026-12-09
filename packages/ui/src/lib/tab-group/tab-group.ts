import { createContext, useContext } from 'react';

export interface TabGroup {
  value: string;
  isSelected: (value: string) => boolean;
  tabId: (value: string) => string;
  panelId: (value: string) => string;
}

/**
 * 标签组的下行通道：Tabs 提供，Tab 消费。
 * 选中态只由 Tabs 持有，Tab 不自行维护，且脱离 Tabs 时无法取到通道。
 */
export const TabGroupContext = createContext<TabGroup | null>(null);

export function useTabGroup(): TabGroup | null {
  return useContext(TabGroupContext);
}

import type { ReactNode } from 'react';
import { useTabGroup } from '../../lib/tab-group/tab-group.js';
import './Tab.css';

export type TabProps = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  children: ReactNode;
};

export function Tab({ value, children }: TabProps) {
  const group = useTabGroup();

  if (!group) {
    throw new Error('Tab 必须放在 Tabs 内使用。');
  }

  return (
    <div
      className="ds-tab"
      id={group.panelId(value)}
      role="tabpanel"
      aria-labelledby={group.tabId(value)}
      hidden={!group.isSelected(value)}
    >
      {children}
    </div>
  );
}

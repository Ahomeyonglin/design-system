import { useId, type ReactNode } from 'react';
import {
  CollapseGroupContext,
  type CollapseGroup,
} from '../../lib/collapse-group/collapse-group.js';
import './Collapse.css';

export type CollapseProps = {
  openKeys: string[];
  onChange: (openKeys: string[]) => void;
  children: ReactNode;
};

export function Collapse({ openKeys, onChange, children }: CollapseProps) {
  const baseId = useId();
  const group: CollapseGroup = {
    isOpen: (value) => openKeys.includes(value),
    toggle: (value) => {
      onChange(
        openKeys.includes(value)
          ? openKeys.filter((item) => item !== value)
          : [...openKeys, value],
      );
    },
    triggerId: (value) => `${baseId}-trigger-${encodeURIComponent(value)}`,
    panelId: (value) => `${baseId}-panel-${encodeURIComponent(value)}`,
  };

  return (
    <CollapseGroupContext.Provider value={group}>
      <div className="ds-collapse">{children}</div>
    </CollapseGroupContext.Provider>
  );
}

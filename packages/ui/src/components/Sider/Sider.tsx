import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Sider.css';

type SiderBaseProps = {
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  children: ReactNode;
};

export type SiderProps = SiderBaseProps &
  (
    | { collapsible?: false; collapseLabel?: string }
    | { collapsible: true; collapseLabel: string }
  );

/** 应用外壳侧栏：可折叠，展开宽 240px、折叠宽 80px。 */
export function Sider(props: SiderProps) {
  const { collapsed = false, onCollapseChange, children } = props;
  const collapsible = props.collapsible === true;
  const collapseLabel = collapsible ? props.collapseLabel : undefined;

  return (
    <aside className={`ds-sider${collapsed ? ' ds-sider--collapsed' : ''}`}>
      <div className="ds-sider__body">{children}</div>
      {collapsible ? (
        <button
          className="ds-sider__toggle"
          type="button"
          aria-label={collapseLabel}
          aria-expanded={!collapsed}
          onClick={() => onCollapseChange?.(!collapsed)}
        >
          <Icon name={collapsed ? 'chevron-right' : 'chevron-left'} />
        </button>
      ) : null}
    </aside>
  );
}
